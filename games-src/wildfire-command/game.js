"use strict";(()=>{var Wd=0,Yh=1,Xd=2;var Ls=1,qd=2,Ir=3,is=0,Dn=1,Zn=2,Ds=0,ss=1,Ya=2,$h=3,Zh=4,Ol=5;var Ns=100,Yd=101,$d=102,Zd=103,Jd=104,Kd=200,$a=201,jd=202,Qd=203,Jh=204,Pr=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,jo=0,Qo=1,el=2,pr=3,tl=4,nl=5,il=6,sl=7,Za=0,hf=1,uf=2,bi=0,Kh=1,jh=2,Qh=3,eu=4,tu=5,nu=6,iu=7;var su=300,Us=301,Lr=302,Bl=303,kl=304,rl=1e3,yi=1001,al=1002,gn=1003,df=1004;var Ja=1005;var xn=1006,zl=1007;var zi=1008;var On=1009,ru=1010,au=1011,Dr=1012,Hl=1013,mi=1014,ii=1015,gi=1016,Gl=1017,Vl=1018,Fs=1020,ou=35902,lu=35899,cu=1021,hu=1022,Jn=1023,Oi=1026,Hi=1027,Wl=1028,Xl=1029,rs=1030,ql=1031;var Yl=1033,Ka=33776,ja=33777,Qa=33778,eo=33779,$l=35840,Zl=35841,Jl=35842,Kl=35843,jl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,to=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,yc=36492,_c=36494,vc=36495,Mc=36283,Sc=36284,no=36285,bc=36286;var ha=2300,ol=2301,Jo=2302,Nh=2303,Uh=2400,Fh=2401,Oh=2402;var ff=3200;var io=0,pf=1,Gi="",mn="srgb",ua="srgb-linear",da="linear",kt="srgb";var Ko=7680;var mf=519,gf=512,xf=513,yf=514,uu=515,_f=516,vf=517,du=518,fu=519,pu=35044,mu=35048;var gu="300 es",ti=2e3,mr=2001;function fm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=fa("canvas");return i.style.display="block",i}var sd={},gr=null;function pa(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function Sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function gt(...i){i=Sf(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=Sf(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oa(...i){let e=i.join(" ");e in sd||(sd[e]=!0,gt(...i))}function bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wf={[jo]:jo,[el]:il,[tl]:tl,[pr]:nl,[Qo]:Qo,[il]:el,[sl]:sl,[nl]:pr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,ll=180/Math.PI;function as(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function mm(i,e){return(i%e+e)%e}function lh(i,e,t){return(1-t)*i+t*e}function Ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Af(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su=class Su{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var Pe=Su,Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],T=r[a+3];if(f!==T||l!==u||c!==p||d!==x){let g=l*u+c*p+d*x+f*T;g<0&&(u=-u,p=-p,x=-x,T=-T,g=-g);let y=1-o;if(g<.9995){let _=Math.acos(g),R=Math.sin(_);y=Math.sin(y*_)/R,o=Math.sin(o*_)/R,l=l*y+u*o,c=c*y+p*o,d=d*y+x*o,f=f*y+T*o}else{l=l*y+u*o,c=c*y+p*o,d=d*y+x*o,f=f*y+T*o;let _=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=_,c*=_,d*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+d*f+l*p-c*u,e[t+1]=l*x+d*u+c*f-o*p,e[t+2]=c*x+d*p+o*u-l*f,e[t+3]=d*x-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*d*f+c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f-u*p*x;break;case"YXZ":this._x=u*d*f+c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f+u*p*x;break;case"ZXY":this._x=u*d*f-c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f-u*p*x;break;case"ZYX":this._x=u*d*f-c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f+u*p*x;break;case"YZX":this._x=u*d*f+c*p*x,this._y=c*p*f+u*d*x,this._z=c*d*x-u*p*f,this._w=c*d*f-u*p*x;break;case"XZY":this._x=u*d*f-c*p*x,this._y=c*p*f-u*d*x,this._z=c*d*x+u*p*f,this._w=c*d*f+u*p*x;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*d,this.y=n+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var V=bu,ch=new V,rd=new Wn,wu=class wu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],p=n[5],x=n[8],T=s[0],g=s[3],y=s[6],_=s[1],R=s[4],v=s[7],M=s[2],A=s[5],m=s[8];return r[0]=a*T+o*_+l*M,r[3]=a*g+o*R+l*A,r[6]=a*y+o*v+l*m,r[1]=c*T+d*_+f*M,r[4]=c*g+d*R+f*A,r[7]=c*y+d*v+f*m,r[2]=u*T+p*_+x*M,r[5]=u*g+p*R+x*A,r[8]=u*y+p*v+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,u=o*l-d*r,p=c*r-a*l,x=t*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=f*T,e[1]=(s*c-d*n)*T,e[2]=(o*n-s*a)*T,e[3]=u*T,e[4]=(d*t-s*l)*T,e[5]=(s*r-o*t)*T,e[6]=p*T,e[7]=(n*l-c*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(e,t)),this}rotate(e){return oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-e)),this}translate(e,t){return oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var bt=wu,hh=new bt,ad=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gm(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:e,whitePoint:n,transfer:da,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:ad,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Dt=gm();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=fa("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xm=0,xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var ym=0,dh=new V,Ln=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=xn,a=zi,o=Jn,l=On,c=i.DEFAULT_ANISOTROPY,d=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=as(),this.name="",this.source=new xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=su;Ln.DEFAULT_ANISOTROPY=1;var Eu=class Eu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],p=l[5],x=l[9],T=l[2],g=l[6],y=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-T)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+T)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,v=(p+1)/2,M=(y+1)/2,A=(d+u)/4,m=(f+T)/4,w=(x+g)/4;return R>v&&R>M?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=m/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=w/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=m/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-x)*(g-x)+(f-T)*(f-T)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(f-T)/_,this.z=(u-d)/_,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eu.prototype.isVector4=!0;var Jt=Eu,hl=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fl=class Fl{constructor(e,t,n,s,r,a,o,l,c,d,f,u,p,x,T,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,f,u,p,x,T,g)}set(e,t,n,s,r,a,o,l,c,d,f,u,p,x,T,g){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=d,y[10]=f,y[14]=u,y[3]=p,y[7]=x,y[11]=T,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*f,x=o*d,T=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=u-T*c,t[9]=-o*l,t[2]=T-u*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,p=l*f,x=c*d,T=c*f;t[0]=u+T*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=p*o-x,t[6]=T+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,p=l*f,x=c*d,T=c*f;t[0]=u-T*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*d,t[9]=T-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,p=a*f,x=o*d,T=o*f;t[0]=l*d,t[4]=x*c-p,t[8]=u*c+T,t[1]=l*f,t[5]=T*c+u,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,x=o*l,T=o*c;t[0]=l*d,t[4]=T-u*f,t[8]=x*f+p,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*f+x,t[10]=u-T*f}else if(e.order==="XZY"){let u=a*l,p=a*c,x=o*l,T=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+T,t[5]=a*d,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*d,t[10]=T*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,vm)}lookAt(e,t,n){let s=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Yi.crossVectors(n,Hn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Yi.crossVectors(n,Hn)),Yi.normalize(),So.crossVectors(Hn,Yi),s[0]=Yi.x,s[4]=So.x,s[8]=Hn.x,s[1]=Yi.y,s[5]=So.y,s[9]=Hn.y,s[2]=Yi.z,s[6]=So.z,s[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],p=n[13],x=n[2],T=n[6],g=n[10],y=n[14],_=n[3],R=n[7],v=n[11],M=n[15],A=s[0],m=s[4],w=s[8],N=s[12],E=s[1],I=s[5],U=s[9],B=s[13],S=s[2],H=s[6],G=s[10],F=s[14],Z=s[3],q=s[7],te=s[11],ee=s[15];return r[0]=a*A+o*E+l*S+c*Z,r[4]=a*m+o*I+l*H+c*q,r[8]=a*w+o*U+l*G+c*te,r[12]=a*N+o*B+l*F+c*ee,r[1]=d*A+f*E+u*S+p*Z,r[5]=d*m+f*I+u*H+p*q,r[9]=d*w+f*U+u*G+p*te,r[13]=d*N+f*B+u*F+p*ee,r[2]=x*A+T*E+g*S+y*Z,r[6]=x*m+T*I+g*H+y*q,r[10]=x*w+T*U+g*G+y*te,r[14]=x*N+T*B+g*F+y*ee,r[3]=_*A+R*E+v*S+M*Z,r[7]=_*m+R*I+v*H+M*q,r[11]=_*w+R*U+v*G+M*te,r[15]=_*N+R*B+v*F+M*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],p=e[14],x=e[3],T=e[7],g=e[11],y=e[15],_=l*p-c*u,R=o*p-c*f,v=o*u-l*f,M=a*p-c*d,A=a*u-l*d,m=a*f-o*d;return t*(T*_-g*R+y*v)-n*(x*_-g*M+y*A)+s*(x*R-T*M+y*m)-r*(x*v-T*A+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],p=e[11],x=e[12],T=e[13],g=e[14],y=e[15],_=t*o-n*a,R=t*l-s*a,v=t*c-r*a,M=n*l-s*o,A=n*c-r*o,m=s*c-r*l,w=d*T-f*x,N=d*g-u*x,E=d*y-p*x,I=f*g-u*T,U=f*y-p*T,B=u*y-p*g,S=_*B-R*U+v*I+M*E-A*N+m*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/S;return e[0]=(o*B-l*U+c*I)*H,e[1]=(s*U-n*B-r*I)*H,e[2]=(T*m-g*A+y*M)*H,e[3]=(u*A-f*m-p*M)*H,e[4]=(l*E-a*B-c*N)*H,e[5]=(t*B-s*E+r*N)*H,e[6]=(g*v-x*m-y*R)*H,e[7]=(d*m-u*v+p*R)*H,e[8]=(a*U-o*E+c*w)*H,e[9]=(n*E-t*U-r*w)*H,e[10]=(x*A-T*v+y*_)*H,e[11]=(f*v-d*A-p*_)*H,e[12]=(o*N-a*I-l*w)*H,e[13]=(t*I-n*N+s*w)*H,e[14]=(T*R-x*M-g*_)*H,e[15]=(d*M-f*R+u*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,f=o+o,u=r*c,p=r*d,x=r*f,T=a*d,g=a*f,y=o*f,_=l*c,R=l*d,v=l*f,M=n.x,A=n.y,m=n.z;return s[0]=(1-(T+y))*M,s[1]=(p+v)*M,s[2]=(x-R)*M,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(u+y))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(x+R)*m,s[9]=(g-_)*m,s[10]=(1-(u+T))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,d=1/o,f=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=d,hi.elements[5]*=d,hi.elements[6]*=d,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,d=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,T;if(l)x=r/(a-r),T=a*r/(a-r);else if(o===ti)x=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===mr)x=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ti,l=!1){let c=this.elements,d=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,T;if(l)x=1/(a-r),T=a/(a-r);else if(o===ti)x=-2/(a-r),T=-(a+r)/(a-r);else if(o===mr)x=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fl.prototype.isMatrix4=!0;var Ut=Fl,Js=new V,hi=new Ut,_m=new V(0,0,0),vm=new V(1,1,1),Yi=new V,So=new V,Hn=new V,ld=new Ut,cd=new Wn,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mm=0,hd=new V,Ks=new Wn,Ii=new Ut,bo=new V,Jr=new V,Sm=new V,bm=new Wn,ud=new V(1,0,0),dd=new V(0,1,0),fd=new V(0,0,1),pd={type:"added"},wm={type:"removed"},js={type:"childadded",child:null},fh={type:"childremoved",child:null},yn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new qn,n=new Wn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new bt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(ud,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(fd,e)}translateOnAxis(e,t){return hd.copy(e).applyQuaternion(this.quaternion),this.position.add(hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ud,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Jr,bo,this.up):Ii.lookAt(bo,Jr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),js.child=e,this.dispatchEvent(js),js.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new V(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let T of e.hand.values()){let g=t.getJointPose(T,n),y=this._getHandJoint(c,T);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},wo={h:0,s:0,l:0};function ph(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=mm(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ph(a,r,e+1/3),this.g=ph(a,r,e),this.b=ph(a,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=Rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Dt.workingToColorSpace(En.copy(this),e),Math.round(Pt(En.r*255,0,255))*65536+Math.round(Pt(En.g*255,0,255))*256+Math.round(Pt(En.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=mn){Dt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(wo);let n=lh($i.h,wo.h,t),s=lh($i.s,wo.s,t),r=lh($i.l,wo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ut;ut.NAMES=Rf;var ga=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new V,Pi=new V,mh=new V,Li=new V,Qs=new V,er=new V,md=new V,gh=new V,xh=new V,yh=new V,_h=new Jt,vh=new Jt,Mh=new Jt,Ui=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Pi.subVectors(n,t),mh.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Pi),l=ui.dot(mh),c=Pi.dot(Pi),d=Pi.dot(mh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*d)*u,x=(a*d-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _h.setScalar(0),vh.setScalar(0),Mh.setScalar(0),_h.fromBufferAttribute(e,t),vh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_h,r.x),a.addScaledVector(vh,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Pi.subVectors(e,t),ui.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ui.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),er.subVectors(r,n),gh.subVectors(e,n);let l=Qs.dot(gh),c=er.dot(gh);if(l<=0&&c<=0)return t.copy(n);xh.subVectors(e,s);let d=Qs.dot(xh),f=er.dot(xh);if(d>=0&&f<=d)return t.copy(s);let u=l*f-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Qs,a);yh.subVectors(e,r);let p=Qs.dot(yh),x=er.dot(yh);if(x>=0&&p<=x)return t.copy(r);let T=p*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(er,o);let g=d*x-p*f;if(g<=0&&f-d>=0&&p-x>=0)return md.subVectors(r,s),o=(f-d)/(f-d+(p-x)),t.copy(s).addScaledVector(md,o);let y=1/(g+T+u);return a=T*y,o=u*y,t.copy(n).addScaledVector(Qs,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),To.subVectors(this.max,Kr),tr.subVectors(e.a,Kr),nr.subVectors(e.b,Kr),ir.subVectors(e.c,Kr),Zi.subVectors(nr,tr),Ji.subVectors(ir,nr),_s.subVectors(tr,ir);let t=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-_s.y,_s.x,0];return!Sh(t,tr,nr,ir,To)||(t=[1,0,0,0,1,0,0,0,1],!Sh(t,tr,nr,ir,To))?!1:(Ao.crossVectors(Zi,Ji),t=[Ao.x,Ao.y,Ao.z],Sh(t,tr,nr,ir,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new V,new V,new V,new V,new V,new V,new V,new V],di=new V,Eo=new Mi,tr=new V,nr=new V,ir=new V,Zi=new V,Ji=new V,_s=new V,Kr=new V,To=new V,Ao=new V,vs=new V;function Sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vs.fromArray(i,r);let o=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),d=n.dot(vs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var an=new V,Ro=new Pe,Tm=0,Gt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ro.fromBufferAttribute(this,t),Ro.applyMatrix3(e),this.setXY(t,Ro.x,Ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.array)}};var ya=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Am=new Mi,jr=new V,bh=new V,Bi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Am.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(bh)),this.expandByPoint(jr.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rm=0,ei=new Ut,wh=new yn,sr=new V,Gn=new Mi,Qr=new Mi,pn=new V,Vt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fm(e)?_a:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new bt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return wh.lookAt(e),wh.updateMatrix(),this.applyMatrix4(wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Gn.min,Qr.min),Gn.expandByPoint(pn),pn.addVectors(Gn.max,Qr.max),Gn.expandByPoint(pn)):(Gn.expandByPoint(Qr.min),Gn.expandByPoint(Qr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)pn.fromBufferAttribute(o,c),l&&(sr.fromBufferAttribute(e,c),pn.add(sr)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new V,l[N]=new V;let d=new V,f=new V,u=new V,p=new Pe,x=new Pe,T=new Pe,g=new V,y=new V;function _(N,E,I){c[N]=c[E]=c[I]=1,d.fromBufferAttribute(n,N),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),p.fromBufferAttribute(r,N),x.fromBufferAttribute(r,E),T.fromBufferAttribute(r,I),f.sub(d),u.sub(d),x.sub(p),T.sub(p);let U=1/(x.x*T.y-T.x*x.y);isFinite(U)&&(g.copy(f).multiplyScalar(T.y).addScaledVector(u,-x.y).multiplyScalar(U),y.copy(u).multiplyScalar(x.x).addScaledVector(f,-T.x).multiplyScalar(U),o[N].add(g),o[E].add(g),o[I].add(g),l[N].add(y),l[E].add(y),l[I].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let N=0,E=R.length;N<E;++N){let I=R[N],U=I.start,B=I.count;for(let S=U,H=U+B;S<H;S+=3)_(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let v=new V,M=new V,A=new V,m=new V;function w(N){A.fromBufferAttribute(s,N),m.copy(A);let E=o[N];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),M.crossVectors(m,E);let U=M.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,U)}for(let N=0,E=n.count;N<E;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,d=new V,f=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),T=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,f=o.normalized,u=new c.constructor(l.length*d),p=0,x=0;for(let T=0,g=l.length;T<g;T++){o.isInterleavedBufferAttribute?p=l[T]*o.data.stride+o.offset:p=l[T]*d;for(let y=0;y<d;y++)u[x++]=c[p++]}return new Gt(u,d,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],f=r[c];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pu,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=as()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new V,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Af(e,this.data.array)}},Eh=new V,Cm=new V,Im=new bt,Vn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eh.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Im.getNormalMatrix(e),s=this.coplanarPoint(Eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pm=0,fi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=ss,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=Pr,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mr=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rr,ea=new V,ar=new V,or=new V,lr=new Pe,ta=new Pe,Cf=new Ut,Co=new V,na=new V,Io=new V,xd=new Pe,Th=new Pe,yd=new Pe,Ma=class extends yn{constructor(e=new Mr){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new va(t,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new vr(n,3,0,!1)),rr.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=rr,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),Cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Po(Co.set(-.5,-.5,0),or,a,ar,s,r),Po(na.set(.5,-.5,0),or,a,ar,s,r),Po(Io.set(.5,.5,0),or,a,ar,s,r),xd.set(0,0),Th.set(1,0),yd.set(1,1);let o=e.ray.intersectTriangle(Co,na,Io,!1,ea);if(o===null&&(Po(na.set(-.5,.5,0),or,a,ar,s,r),Th.set(0,1),o=e.ray.intersectTriangle(Co,Io,na,!1,ea),o===null))return;let l=e.ray.origin.distanceTo(ea);l<e.near||l>e.far||t.push({distance:l,point:ea.clone(),uv:Ui.getInterpolation(ea,Co,na,Io,xd,Th,yd,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Po(i,e,t,n,s,r){lr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ta.x=r*lr.x-s*lr.y,ta.y=s*lr.x+r*lr.y):ta.copy(lr),i.copy(e),i.x+=ta.x,i.y+=ta.y,i.applyMatrix4(Cf)}var Ni=new V,Ah=new V,Lo=new V,Do=new V,Sr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ah.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(Ah);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),d=Math.abs(1-a*a),f,u,p,x;if(d>0)if(f=a*l-o,u=a*o-l,x=r*d,f>=0)if(u>=-x)if(u<=x){let T=1/d;f*=T,u*=T,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ah).addScaledVector(Lo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,T=t.y-a.y,g=t.z-a.z,y=n.x-a.x,_=n.y-a.y,R=n.z-a.z,v=Math.abs(l),M=Math.abs(c),A=Math.abs(d),m,w,N,E,I,U,B,S,H,G,F,Z;if(v>=M&&v>=A?(N=l,U=f,H=x,Z=y,l>=0?(m=c,w=d,E=u,I=p,B=T,S=g,G=_,F=R):(m=d,w=c,E=p,I=u,B=g,S=T,G=R,F=_)):M>=A?(N=c,U=u,H=T,Z=_,c>=0?(m=d,w=l,E=p,I=f,B=g,S=x,G=R,F=y):(m=l,w=d,E=f,I=p,B=x,S=g,G=y,F=R)):(N=d,U=p,H=g,Z=R,d>=0?(m=l,w=c,E=f,I=u,B=x,S=T,G=y,F=_):(m=c,w=l,E=u,I=f,B=T,S=x,G=_,F=y)),N===0)return null;let q=m/N,te=w/N,ee=1/N,Te=E-q*U,Oe=I-te*U,re=B-q*H,we=S-te*H,Ae=G-q*Z,ze=F-te*Z,Re=Ae*we-ze*re,et=Te*ze-Oe*Ae,Ke=re*Oe-we*Te;if(s){if(Re<0||et<0||Ke<0)return null}else if((Re<0||et<0||Ke<0)&&(Re>0||et>0||Ke>0))return null;let ge=Re+et+Ke;if(ge===0)return null;let He=ee*(Re*U+et*H+Ke*Z);return(ge>0?He<0:He>0)?null:this.at(He/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new Ut,Ms=new Sr,No=new Bi,vd=new V,Uo=new V,Fo=new V,Oo=new V,Rh=new V,Bo=new V,Md=new V,ko=new V,Ot=class extends yn{constructor(e=new Vt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],f=r[l];d!==0&&(Rh.fromBufferAttribute(f,e),a?Bo.addScaledVector(Rh,d):Bo.addScaledVector(Rh.sub(t),d))}t.add(Bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(No.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(No,vd)===null||Ms.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(_d.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let g=u[x],y=a[g.materialIndex],_=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,M=R;v<M;v+=3){let A=o.getX(v),m=o.getX(v+1),w=o.getX(v+2);s=zo(this,y,e,n,c,d,f,A,m,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),T=Math.min(o.count,p.start+p.count);for(let g=x,y=T;g<y;g+=3){let _=o.getX(g),R=o.getX(g+1),v=o.getX(g+2);s=zo(this,a,e,n,c,d,f,_,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let g=u[x],y=a[g.materialIndex],_=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=_,M=R;v<M;v+=3){let A=v,m=v+1,w=v+2;s=zo(this,y,e,n,c,d,f,A,m,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),T=Math.min(l.count,p.start+p.count);for(let g=x,y=T;g<y;g+=3){let _=g,R=g+1,v=g+2;s=zo(this,a,e,n,c,d,f,_,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lm(i,e,t,n,s,r,a,o){let l;if(e.side===Dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===is,o),l===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Uo),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Oo);let d=Lm(i,e,t,n,Uo,Fo,Oo,Md);if(d){let f=new V;Ui.getBarycoord(Md,Uo,Fo,Oo,f),s&&(d.uv=Ui.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(d.uv1=Ui.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(d.normal=Ui.getInterpolatedAttribute(a,o,l,c,f,new V),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Ui.getNormal(Uo,Fo,Oo,u.normal),d.face=u,d.barycoord=f}return d}var ws=class extends Ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gn,d=gn,f,u){super(null,a,o,l,c,d,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Ut,Sd=new Ut,Ho=[],bd=new Mi,Dm=new Ut,ia=new Ot,sa=new Bi,ni=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),bd.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(bd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),sa.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),Sd.multiplyMatrices(n,cr),ia.matrixWorld=Sd,ia.raycast(e,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=r,l.object=this,t.push(l)}Ho.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Wl,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new Bi,Nm=new Pe(.5,.5),Go=new V,ji=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],p=r[7],x=r[8],T=r[9],g=r[10],y=r[11],_=r[12],R=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-a,p-d,y-x,M-_).normalize(),s[1].setComponents(c+a,p+d,y+x,M+_).normalize(),s[2].setComponents(c+o,p+f,y+T,M+R).normalize(),s[3].setComponents(c-o,p-f,y-T,M-R).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,p-u,y-g,M-v).normalize();else if(s[4].setComponents(c-l,p-u,y-g,M-v).normalize(),t===ti)s[5].setComponents(c+l,p+u,y+g,M+v).normalize();else if(t===mr)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Nm.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Go.x=s.normal.x>0?e.max.x:e.min.x,Go.y=s.normal.y>0?e.max.y:e.min.y,Go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new Ut,dl=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Es=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new V,pl=new V,Ed=new Ut,ra=new Sr,Vo=new Bi,Ch=new V,Td=new V,br=class extends yn{constructor(e=new Vt,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);e.setAttribute("lineDistance",new Nt(n,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Ed.copy(s).invert(),ra.copy(e.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let T=p,g=x-1;T<g;T+=c){let y=d.getX(T),_=d.getX(T+1),R=Wo(this,e,ra,l,y,_,T);R&&t.push(R)}if(this.isLineLoop){let T=d.getX(x-1),g=d.getX(p),y=Wo(this,e,ra,l,T,g,x-1);y&&t.push(y)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let T=p,g=x-1;T<g;T+=c){let y=Wo(this,e,ra,l,T,T+1,T);y&&t.push(y)}if(this.isLineLoop){let T=Wo(this,e,ra,l,x-1,p,x-1);T&&t.push(T)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fl.fromBufferAttribute(o,s),pl.fromBufferAttribute(o,r),t.distanceSqToSegment(fl,pl,Ch,Td)>n)return;Ch.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ch);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ad=new V,Rd=new V,Ts=class extends br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ad.fromBufferAttribute(t,s),Rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Rd);e.setAttribute("lineDistance",new Nt(n,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends Ln{constructor(e=[],t=Us,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wr=class extends Ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Ln{constructor(e,t,n=mi,s,r,a,o=gn,l=gn,c,d=Oi,f=1){if(d!==Oi&&d!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends ki{constructor(e,t=mi,n=Us,s,r,a=gn,o=gn,l,c=Oi){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function x(T,g,y,_,R,v,M,A,m,w,N){let E=v/m,I=M/w,U=v/2,B=M/2,S=A/2,H=m+1,G=w+1,F=0,Z=0,q=new V;for(let te=0;te<G;te++){let ee=te*I-B;for(let Te=0;Te<H;Te++){let Oe=Te*E-U;q[T]=Oe*_,q[g]=ee*R,q[y]=S,c.push(q.x,q.y,q.z),q[T]=0,q[g]=0,q[y]=A>0?1:-1,d.push(q.x,q.y,q.z),f.push(Te/m),f.push(1-te/w),F+=1}}for(let te=0;te<w;te++)for(let ee=0;ee<m;ee++){let Te=u+ee+H*te,Oe=u+ee+H*(te+1),re=u+(ee+1)+H*(te+1),we=u+(ee+1)+H*te;l.push(Te,Oe,we),l.push(Oe,re,we),Z+=6}o.addGroup(p,Z,N),p+=Z,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ea=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,d=new Pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},As=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],p=[],x=0,T=[],g=n/2,y=0;_(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(p,2));function _(){let v=new V,M=new V,A=0,m=(t-e)/n;for(let w=0;w<=r;w++){let N=[],E=w/r,I=E*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,S=B*l+o,H=Math.sin(S),G=Math.cos(S);M.x=I*H,M.y=-E*n+g,M.z=I*G,f.push(M.x,M.y,M.z),v.set(H,m,G).normalize(),u.push(v.x,v.y,v.z),p.push(B,1-E),N.push(x++)}T.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let E=T[N][w],I=T[N+1][w],U=T[N+1][w+1],B=T[N][w+1];(e>0||N!==0)&&(d.push(E,I,B),A+=3),(t>0||N!==r-1)&&(d.push(I,U,B),A+=3)}c.addGroup(y,A,0),y+=A}function R(v){let M=x,A=new Pe,m=new V,w=0,N=v===!0?e:t,E=v===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*E,0),u.push(0,E,0),p.push(.5,.5),x++;let I=x;for(let U=0;U<=s;U++){let S=U/s*l+o,H=Math.cos(S),G=Math.sin(S);m.x=N*G,m.y=g*E,m.z=N*H,f.push(m.x,m.y,m.z),u.push(0,E,0),A.x=H*.5+.5,A.y=G*.5*E+.5,p.push(A.x,A.y),x++}for(let U=0;U<s;U++){let B=M+U,S=I+U;v===!0?d.push(S,S+1,B):d.push(S+1,S,B),w+=3}c.addGroup(y,w,v===!0?1:2),y+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ta=class i extends As{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ml=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let R=new V,v=new V,M=new V;for(let A=0;A<t.length;A+=3)p(t[A+0],R),p(t[A+1],v),p(t[A+2],M),l(R,v,M,_)}function l(_,R,v,M){let A=M+1,m=[];for(let w=0;w<=A;w++){m[w]=[];let N=_.clone().lerp(v,w/A),E=R.clone().lerp(v,w/A),I=A-w;for(let U=0;U<=I;U++)U===0&&w===A?m[w][U]=N:m[w][U]=N.clone().lerp(E,U/I)}for(let w=0;w<A;w++)for(let N=0;N<2*(A-w)-1;N++){let E=Math.floor(N/2);N%2===0?(u(m[w][E+1]),u(m[w+1][E]),u(m[w][E])):(u(m[w][E+1]),u(m[w+1][E+1]),u(m[w+1][E]))}}function c(_){let R=new V;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(_),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function d(){let _=new V;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let v=g(_)/2/Math.PI+.5,M=y(_)/Math.PI+.5;a.push(v,1-M)}x(),f()}function f(){for(let _=0;_<a.length;_+=6){let R=a[_+0],v=a[_+2],M=a[_+4],A=Math.max(R,v,M),m=Math.min(R,v,M);A>.9&&m<.1&&(R<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function p(_,R){let v=_*3;R.x=e[v+0],R.y=e[v+1],R.z=e[v+2]}function x(){let _=new V,R=new V,v=new V,M=new V,A=new Pe,m=new Pe,w=new Pe;for(let N=0,E=0;N<r.length;N+=9,E+=6){_.set(r[N+0],r[N+1],r[N+2]),R.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),A.set(a[E+0],a[E+1]),m.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),M.copy(_).add(R).add(v).divideScalar(3);let I=g(M);T(A,E+0,_,I),T(m,E+2,R,I),T(w,E+4,v,I)}}function T(_,R,v,M){M<0&&_.x===1&&(a[R]=_.x-1),v.x===0&&v.z===0&&(a[R]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function y(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new Ut;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*f+this.aX,c=u*f+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Er{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Cd=new V,Id=new V,Ih=new xu,Ph=new xu,Lh=new xu,xl=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Id.subVectors(s[0],s[1]).add(s[0]),c=Id);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),T=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);T<1e-4&&(T=1),x<1e-4&&(x=T),g<1e-4&&(g=T),Ih.initNonuniformCatmullRom(c.x,f.x,u.x,d.x,x,T,g),Ph.initNonuniformCatmullRom(c.y,f.y,u.y,d.y,x,T,g),Lh.initNonuniformCatmullRom(c.z,f.z,u.z,d.z,x,T,g)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,f.x,u.x,d.x,this.tension),Ph.initCatmullRom(c.y,f.y,u.y,d.y,this.tension),Lh.initCatmullRom(c.z,f.z,u.z,d.z,this.tension));return n.set(Ih.calc(l),Ph.calc(l),Lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Um(i,e){let t=1-i;return t*t*e}function Fm(i,e){return 2*(1-i)*i*e}function Om(i,e){return i*i*e}function la(i,e,t,n){return Um(i,e)+Fm(i,t)+Om(i,n)}function Bm(i,e){let t=1-i;return t*t*t*e}function km(i,e){let t=1-i;return 3*t*t*i*e}function zm(i,e){return 3*(1-i)*i*i*e}function Hm(i,e){return i*i*i*e}function ca(i,e,t,n,s){return Bm(i,e)+km(i,t)+zm(i,n)+Hm(i,s)}var Aa=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Yn{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ca(e,s.x,r.x,a.x,o.x),ca(e,s.y,r.y,a.y,o.y),ca(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Yn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Yn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Yn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Yn{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(la(e,s.x,r.x,a.x),la(e,s.y,r.y,a.y),la(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Pd(o,l.x,c.x,d.x,f.x),Pd(o,l.y,c.y,d.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:Aa,CubicBezierCurve3:yl,EllipseCurve:Er,LineCurve:Ra,LineCurve3:_l,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:vl,SplineCurve:Ia}),Ml=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends Ml{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ca(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Aa(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Er(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Tr=class extends Pa{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pa().fromJSON(s))}return this}};function Gm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=If(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ym(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,f=l;for(let u=t;u<s;u+=t){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>d&&(d=p),x>f&&(f=x)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return La(r,a,t,o,l,c,0),a}function If(i,e,t,n,s){let r;if(s===s0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ld(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ld(a/n|0,i[a],i[a+1],r);return r&&Ar(r,r.next)&&(Na(r),r=r.next),r}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ar(t,t.next)||en(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function La(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wm(i,n,s,r):Vm(i)){e.push(l.i,i.i,c.i),Na(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xm(Rs(i),e),La(i,e,t,n,s,r,2)):a===2&&qm(i,e,t,n,s,r):La(Rs(i),e,t,n,s,r,1);break}}}function Vm(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=u&&x.y>=f&&x.y<=p&&aa(s,o,r,l,a,c,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Wm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(d,f,u),T=Math.max(o,l,c),g=Math.max(d,f,u),y=kh(p,x,e,t,n),_=kh(T,g,e,t,n),R=i.prevZ,v=i.nextZ;for(;R&&R.z>=y&&v&&v.z<=_;){if(R.x>=p&&R.x<=T&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&aa(o,d,l,f,c,u,R.x,R.y)&&en(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=T&&v.y>=x&&v.y<=g&&v!==s&&v!==a&&aa(o,d,l,f,c,u,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=y;){if(R.x>=p&&R.x<=T&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&aa(o,d,l,f,c,u,R.x,R.y)&&en(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=T&&v.y>=x&&v.y<=g&&v!==s&&v!==a&&aa(o,d,l,f,c,u,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Xm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ar(n,s)&&Lf(n,t,t.next,s)&&Da(n,s)&&Da(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return Rs(t)}function qm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&t0(a,o)){let l=Df(a,o);a=Rs(a,a.next),l=Rs(l,l.next),La(a,e,t,n,s,r,0),La(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ym(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=If(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(e0(c))}s.sort($m);for(let r=0;r<s.length;r++)t=Zm(s[r],t);return t}function $m(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zm(i,e){let t=Jm(i,e);if(!t)return e;let n=Df(t,i);return Rs(n,n.next),Rs(t,t.next)}function Jm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ar(i,t))return t;do{if(Ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Da(t,i)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&Km(a,t)))&&(a=t,d=f)}t=t.next}while(t!==o);return a}function Km(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function jm(i,e,t,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qm(s)}function Qm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function kh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function e0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function aa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pf(i,e,t,n,s,r,a,o)}function t0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!n0(i,e)&&(Da(i,e)&&Da(e,i)&&i0(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Ar(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ar(i,e){return i.x===e.x&&i.y===e.y}function Lf(i,e,t,n){let s=qo(en(i,e,t)),r=qo(en(i,e,n)),a=qo(en(t,n,i)),o=qo(en(t,n,e));return!!(s!==r&&a!==o||s===0&&Xo(i,t,e)||r===0&&Xo(i,n,e)||a===0&&Xo(t,i,n)||o===0&&Xo(t,e,n))}function Xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qo(i){return i>0?1:i<0?-1:0}function n0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Da(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function i0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Df(i,e){let t=zh(i.i,i.x,i.y),n=zh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ld(i,e,t,n){let s=zh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hh=class{static triangulate(e,t,n=2){return Gm(e,t,n)}},bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dd(e),Nd(n,e);let a=e.length;t.forEach(Dd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nd(n,t[l]);let o=Hh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ua=class i extends Vt{constructor(e=new Tr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Nt(s,3)),this.setAttribute("uv",new Nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:r0,R,v=!1,M,A,m,w;if(y){R=y.getSpacedPoints(d),v=!0,u=!1;let le=y.isCatmullRomCurve3?y.closed:!1;M=y.computeFrenetFrames(d,le),A=new V,m=new V,w=new V}u||(g=0,p=0,x=0,T=0);let N=o.extractPoints(c),E=N.shape,I=N.holes;if(!bs.isClockWise(E)){E=E.reverse();for(let le=0,xe=I.length;le<xe;le++){let ve=I[le];bs.isClockWise(ve)&&(I[le]=ve.reverse())}}function B(le){let ve=10000000000000001e-36,Le=le[0];for(let Fe=1;Fe<=le.length;Fe++){let ct=Fe%le.length,je=le[ct],ft=je.x-Le.x,Mt=je.y-Le.y,pt=ft*ft+Mt*Mt,k=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(Le.x),Math.abs(Le.y)),X=ve*k*k;if(pt<=X){le.splice(ct,1),Fe--;continue}Le=je}}B(E),I.forEach(B);let S=I.length,H=E;for(let le=0;le<S;le++){let xe=I[le];E=E.concat(xe)}function G(le,xe,ve){return xe||xt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(xe,ve)}let F=E.length;function Z(le,xe,ve){let Le,Fe,ct,je=le.x-xe.x,ft=le.y-xe.y,Mt=ve.x-le.x,pt=ve.y-le.y,k=je*je+ft*ft,X=je*pt-ft*Mt;if(Math.abs(X)>Number.EPSILON){let K=Math.sqrt(k),ue=Math.sqrt(Mt*Mt+pt*pt),Y=xe.x-ft/K,Ve=xe.y+je/K,_e=ve.x-pt/ue,Me=ve.y+Mt/ue,P=((_e-Y)*pt-(Me-Ve)*Mt)/(je*pt-ft*Mt);Le=Y+je*P-le.x,Fe=Ve+ft*P-le.y;let b=Le*Le+Fe*Fe;if(b<=2)return new Pe(Le,Fe);ct=Math.sqrt(b/2)}else{let K=!1;je>Number.EPSILON?Mt>Number.EPSILON&&(K=!0):je<-Number.EPSILON?Mt<-Number.EPSILON&&(K=!0):Math.sign(ft)===Math.sign(pt)&&(K=!0),K?(Le=-ft,Fe=je,ct=Math.sqrt(k)):(Le=je,Fe=ft,ct=Math.sqrt(k/2))}return new Pe(Le/ct,Fe/ct)}let q=[];for(let le=0,xe=H.length,ve=xe-1,Le=le+1;le<xe;le++,ve++,Le++)ve===xe&&(ve=0),Le===xe&&(Le=0),q[le]=Z(H[le],H[ve],H[Le]);let te=[],ee,Te=q.concat();for(let le=0,xe=S;le<xe;le++){let ve=I[le];ee=[];for(let Le=0,Fe=ve.length,ct=Fe-1,je=Le+1;Le<Fe;Le++,ct++,je++)ct===Fe&&(ct=0),je===Fe&&(je=0),ee[Le]=Z(ve[Le],ve[ct],ve[je]);te.push(ee),Te=Te.concat(ee)}let Oe;if(g===0)Oe=bs.triangulateShape(H,I);else{let le=[],xe=[];for(let ve=0;ve<g;ve++){let Le=ve/g,Fe=p*Math.cos(Le*Math.PI/2),ct=x*Math.sin(Le*Math.PI/2)+T;for(let je=0,ft=H.length;je<ft;je++){let Mt=G(H[je],q[je],ct);et(Mt.x,Mt.y,-Fe),Le===0&&le.push(Mt)}for(let je=0,ft=S;je<ft;je++){let Mt=I[je];ee=te[je];let pt=[];for(let k=0,X=Mt.length;k<X;k++){let K=G(Mt[k],ee[k],ct);et(K.x,K.y,-Fe),Le===0&&pt.push(K)}Le===0&&xe.push(pt)}}Oe=bs.triangulateShape(le,xe)}let re=Oe.length,we=x+T;for(let le=0;le<F;le++){let xe=u?G(E[le],Te[le],we):E[le];v?(m.copy(M.normals[0]).multiplyScalar(xe.x),A.copy(M.binormals[0]).multiplyScalar(xe.y),w.copy(R[0]).add(m).add(A),et(w.x,w.y,w.z)):et(xe.x,xe.y,0)}for(let le=1;le<=d;le++)for(let xe=0;xe<F;xe++){let ve=u?G(E[xe],Te[xe],we):E[xe];v?(m.copy(M.normals[le]).multiplyScalar(ve.x),A.copy(M.binormals[le]).multiplyScalar(ve.y),w.copy(R[le]).add(m).add(A),et(w.x,w.y,w.z)):et(ve.x,ve.y,f/d*le)}for(let le=g-1;le>=0;le--){let xe=le/g,ve=p*Math.cos(xe*Math.PI/2),Le=x*Math.sin(xe*Math.PI/2)+T;for(let Fe=0,ct=H.length;Fe<ct;Fe++){let je=G(H[Fe],q[Fe],Le);et(je.x,je.y,f+ve)}for(let Fe=0,ct=I.length;Fe<ct;Fe++){let je=I[Fe];ee=te[Fe];for(let ft=0,Mt=je.length;ft<Mt;ft++){let pt=G(je[ft],ee[ft],Le);v?et(pt.x,pt.y+R[d-1].y,R[d-1].x+ve):et(pt.x,pt.y,f+ve)}}}Ae(),ze();function Ae(){let le=s.length/3;if(u){let xe=0,ve=F*xe;for(let Le=0;Le<re;Le++){let Fe=Oe[Le];Ke(Fe[2]+ve,Fe[1]+ve,Fe[0]+ve)}xe=d+g*2,ve=F*xe;for(let Le=0;Le<re;Le++){let Fe=Oe[Le];Ke(Fe[0]+ve,Fe[1]+ve,Fe[2]+ve)}}else{for(let xe=0;xe<re;xe++){let ve=Oe[xe];Ke(ve[2],ve[1],ve[0])}for(let xe=0;xe<re;xe++){let ve=Oe[xe];Ke(ve[0]+F*d,ve[1]+F*d,ve[2]+F*d)}}n.addGroup(le,s.length/3-le,0)}function ze(){let le=s.length/3,xe=0;Re(H,xe),xe+=H.length;for(let ve=0,Le=I.length;ve<Le;ve++){let Fe=I[ve];Re(Fe,xe),xe+=Fe.length}n.addGroup(le,s.length/3-le,1)}function Re(le,xe){let ve=le.length;for(;--ve>=0;){let Le=ve,Fe=ve-1;Fe<0&&(Fe=le.length-1);for(let ct=0,je=d+g*2;ct<je;ct++){let ft=F*ct,Mt=F*(ct+1),pt=xe+Le+ft,k=xe+Fe+ft,X=xe+Fe+Mt,K=xe+Le+Mt;ge(pt,k,X,K)}}}function et(le,xe,ve){l.push(le),l.push(xe),l.push(ve)}function Ke(le,xe,ve){He(le),He(xe),He(ve);let Le=s.length/3,Fe=_.generateTopUV(n,s,Le-3,Le-2,Le-1);Qe(Fe[0]),Qe(Fe[1]),Qe(Fe[2])}function ge(le,xe,ve,Le){He(le),He(xe),He(Le),He(xe),He(ve),He(Le);let Fe=s.length/3,ct=_.generateSideWallUV(n,s,Fe-6,Fe-3,Fe-2,Fe-1);Qe(ct[0]),Qe(ct[1]),Qe(ct[3]),Qe(ct[1]),Qe(ct[2]),Qe(ct[3])}function He(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Qe(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return a0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bh[s.type]().fromJSON(s)),new i(n,e.options)}},r0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],x=e[s*3+2],T=e[r*3],g=e[r*3+1],y=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-f),new Pe(u,1-x),new Pe(T,1-y)]:[new Pe(o,1-l),new Pe(d,1-f),new Pe(p,1-x),new Pe(g,1-y)]}};function a0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fa=class i extends ml{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Si=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,f=e/o,u=t/l,p=[],x=[],T=[],g=[];for(let y=0;y<d;y++){let _=y*u-a;for(let R=0;R<c;R++){let v=R*f-r;x.push(v,-_,0),T.push(0,0,1),g.push(R/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<o;_++){let R=_+c*y,v=_+c*(y+1),M=_+1+c*(y+1),A=_+1+c*y;p.push(R,v,A),p.push(v,M,A)}this.setIndex(p),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(T,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],f=e,u=(t-e)/s,p=new V,x=new Pe;for(let T=0;T<=s;T++){for(let g=0;g<=n;g++){let y=r+g/n*a;p.x=f*Math.cos(y),p.y=f*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,d.push(x.x,x.y)}f+=u}for(let T=0;T<s;T++){let g=T*(n+1);for(let y=0;y<n;y++){let _=y+g,R=_,v=_+n+1,M=_+n+2,A=_+1;o.push(R,v,A),o.push(v,M,A)}}this.setIndex(o),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Is=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],f=new V,u=new V,p=[],x=[],T=[],g=[];for(let y=0;y<=n;y++){let _=[],R=y/n,v=a+R*o,M=e*Math.cos(v),A=Math.sqrt(e*e-M*M),m=0;y===0&&a===0?m=.5/t:y===n&&l===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let N=w/t,E=s+N*r;f.x=-A*Math.cos(E),f.y=M,f.z=A*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),T.push(u.x,u.y,u.z),g.push(N+m,1-R),_.push(c++)}d.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let R=d[y][_+1],v=d[y][_],M=d[y+1][_],A=d[y+1][_+1];(y!==0||a>0)&&p.push(R,v,A),(y!==n-1||l<Math.PI)&&p.push(v,M,A)}this.setIndex(p),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(T,3)),this.setAttribute("uv",new Nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var Nf={clone:Os,merge:Rn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sl=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oa=class extends fi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ut(16777215),this.specular=new ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ps=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,o=2*t-n;break;case Oh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fh:a=e,l=2*n-t;break;case Oh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),T=x*x,g=T*x,y=-u*g+2*u*T-u*x,_=(1+u)*g+(-1.5-2*u)*T+(-.5+u)*x+1,R=(-1-p)*g+(1.5+p)*T+.5*x,v=p*g-p*T;for(let M=0;M!==o;++M)r[M]=y*a[d+M]+_*a[c+M]+R*a[l+M]+v*a[f+M];return r}},Tl=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),f=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*d;return r}},Al=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let x=(n-t)/(s-t),T=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*T+a[l+g]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let T=a[c+x],g=a[l+x],y=p*u+x*2,_=f[y],R=f[y+1],v=e*u+x*2,M=d[v],A=d[v+1],m=u0(n,t,_,M,s);r[x]=Uf(m,T,R,A,g)}return r}};function Uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function h0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function u0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Uf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=h0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hr(t,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hr(e.times,Array),values:hr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yo(e.settings)&&(n.settings={inTangents:hr(e.settings.inTangents,Array),outTangents:hr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case Nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yo(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yo(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){xt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let T=t[f+x];if(T!==t[u+x]||T!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=ol;var ts=class extends $n{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ha;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="color";var Il=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ba=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends $n{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ha;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new Dl,Nl=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ka=class extends Rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dh=new Ut,Bd=new V,kd=new V,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$o=new V,Zo=new Wn,xi=new V,Ha=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($o,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Zo,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose($o,Zo,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Zo,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new V,zd=new Pe,Hd=new Pe,Tn=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,zd,Hd),t.subVectors(Hd,zd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gh=class extends za{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends Rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends za{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xa=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ur=-90,dr=1,Cr=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(ur,dr,e,t);s.layers=this.layers,this.add(s);let r=new Tn(ur,dr,e,t);r.layers=this.layers,this.add(r);let a=new Tn(ur,dr,e,t);a.layers=this.layers,this.add(a);let o=new Tn(ur,dr,e,t);o.layers=this.layers,this.add(o);let l=new Tn(ur,dr,e,t);l.layers=this.layers,this.add(l);let c=new Tn(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ul=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",d0=new RegExp("["+_u+"]","g"),vu="[^"+_u+"]",f0="[^"+_u.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",vu),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),y0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],Wh=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Wh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Gd=new Ut,qa=class{constructor(e,t,n=0,s=1/0){this.ray=new Sr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,n=[]){return Xh(e,this,n,t),n.sort(Vd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xh(e[s],this,n,t);return n.sort(Vd),n}};function Vd(i,e){return i.distance-e.distance}function Xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xh(r[a],e,t,!0)}}var Tu=class Tu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Tu.prototype.isMatrix2=!0;var qh=Tu;function Mu(i,e,t,n){let s=v0(n);switch(t){case cu:return i*e;case Wl:return i*e/s.components*s.byteLength;case Xl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case ql:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case Yl:return i*e*4/s.components*s.byteLength;case Ka:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case $l:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case to:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(i){switch(i){case On:case ru:return{byteLength:1,components:1};case Dr:case au:case gi:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case mi:case Hl:case ii:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let d=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,d);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],T=f[p];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++u,f[u]=T)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let T=f[p];i.bufferSubData(c,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J0=`#define PI 3.141592653589793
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
} // validated`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,$x=`#define PHONG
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,ey=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:I0,alphatest_fragment:P0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:k0,iridescence_fragment:z0,bumpmap_pars_fragment:H0,clipping_planes_fragment:G0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:$0,color_vertex:Z0,common:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:yg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:vg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:kg,morphcolor_vertex:zg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:$g,normalmap_pars_fragment:Zg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:yx,tonemapping_pars_fragment:_x,transmission_fragment:vx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:wx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Ix,cube_frag:Px,depth_vert:Lx,depth_frag:Dx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:zx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:$x,meshphong_frag:Zx,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:ey,points_frag:ty,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},Je={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ei={basic:{uniforms:Rn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Rn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Rn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Rn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Rn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new ut(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Rn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Rn([Je.points,Je.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Rn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Rn([Je.common,Je.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Rn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Rn([Je.sprite,Je.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Rn([Je.common,Je.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Rn([Je.lights,Je.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Ei.physical={uniforms:Rn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Ec={r:0,b:0,g:0},ay=new Ut,rp=new bt;rp.set(-1,0,0,0,1,0,0,0,1);function oy(i,e,t,n,s,r){let a=new ut(0),o=s===!0?0:1,l,c,d=null,f=0,u=null;function p(_){let R=_.isScene===!0?_.background:null;if(R&&R.isTexture){let v=_.backgroundBlurriness>0;R=e.get(R,v)}return R}function x(_){let R=!1,v=p(_);v===null?g(a,o):v&&v.isColor&&(g(v,1),R=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(_,R){let v=p(R);v&&v.isCubeTexture?(c===void 0&&(c=new Ot(new Qi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Os(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ay.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=Dt.getTransfer(v.colorSpace)!==kt,(d!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ot(new Si(2,2),new Fn({name:"BackgroundMaterial",uniforms:Os(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,R){_.getRGB(Ec,yu(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,R,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,R=1){a.set(_),o=R,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:x,addToRenderList:T,dispose:y}}function ly(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,U,B,S,H){let G=!1,F=f(I,S,B,U);r!==F&&(r=F,c(r.object)),G=p(I,S,B,H),G&&x(I,S,B,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(I,U,B,S),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function f(I,U,B,S){let H=S.wireframe===!0,G=n[U.id];G===void 0&&(G={},n[U.id]=G);let F=I.isInstancedMesh===!0?I.id:0,Z=G[F];Z===void 0&&(Z={},G[F]=Z);let q=Z[B.id];q===void 0&&(q={},Z[B.id]=q);let te=q[H];return te===void 0&&(te=u(l()),q[H]=te),te}function u(I){let U=[],B=[],S=[];for(let H=0;H<t;H++)U[H]=0,B[H]=0,S[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:S,object:I,attributes:{},index:null}}function p(I,U,B,S){let H=r.attributes,G=U.attributes,F=0,Z=B.getAttributes();for(let q in Z)if(Z[q].location>=0){let ee=H[q],Te=G[q];if(Te===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor)),ee===void 0||ee.attribute!==Te||Te&&ee.data!==Te.data)return!0;F++}return r.attributesNum!==F||r.index!==S}function x(I,U,B,S){let H={},G=U.attributes,F=0,Z=B.getAttributes();for(let q in Z)if(Z[q].location>=0){let ee=G[q];ee===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor));let Te={};Te.attribute=ee,ee&&ee.data&&(Te.data=ee.data),H[q]=Te,F++}r.attributes=H,r.attributesNum=F,r.index=S}function T(){let I=r.newAttributes;for(let U=0,B=I.length;U<B;U++)I[U]=0}function g(I){y(I,0)}function y(I,U){let B=r.newAttributes,S=r.enabledAttributes,H=r.attributeDivisors;B[I]=1,S[I]===0&&(i.enableVertexAttribArray(I),S[I]=1),H[I]!==U&&(i.vertexAttribDivisor(I,U),H[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let B=0,S=U.length;B<S;B++)U[B]!==I[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function R(I,U,B,S,H,G,F){F===!0?i.vertexAttribIPointer(I,U,B,H,G):i.vertexAttribPointer(I,U,B,S,H,G)}function v(I,U,B,S){T();let H=S.attributes,G=B.getAttributes(),F=U.defaultAttributeValues;for(let Z in G){let q=G[Z];if(q.location>=0){let te=H[Z];if(te===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),te!==void 0){let ee=te.normalized,Te=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let re=Oe.buffer,we=Oe.type,Ae=Oe.bytesPerElement,ze=we===i.INT||we===i.UNSIGNED_INT||te.gpuType===Hl;if(te.isInterleavedBufferAttribute){let Re=te.data,et=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Ke=te.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)y(q.location+ge,Re.meshPerAttribute);I.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let ge=0;ge<q.locationSize;ge++)g(q.location+ge);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ge=0;ge<q.locationSize;ge++)R(q.location+ge,Te/q.locationSize,we,ee,et*Ae,(Ke+Te/q.locationSize*ge)*Ae,ze)}else{if(te.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)y(q.location+Re,te.meshPerAttribute);I.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<q.locationSize;Re++)g(q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Re=0;Re<q.locationSize;Re++)R(q.location+Re,Te/q.locationSize,we,ee,Te*Ae,Te/q.locationSize*Re*Ae,ze)}}else if(F!==void 0){let ee=F[Z];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(q.location,ee);break;case 3:i.vertexAttrib3fv(q.location,ee);break;case 4:i.vertexAttrib4fv(q.location,ee);break;default:i.vertexAttrib1fv(q.location,ee)}}}}_()}function M(){N();for(let I in n){let U=n[I];for(let B in U){let S=U[B];for(let H in S){let G=S[H];for(let F in G)d(G[F].object),delete G[F];delete S[H]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let U=n[I.id];for(let B in U){let S=U[B];for(let H in S){let G=S[H];for(let F in G)d(G[F].object),delete G[F];delete S[H]}}delete n[I.id]}function m(I){for(let U in n){let B=n[U];for(let S in B){let H=B[S];if(H[I.id]===void 0)continue;let G=H[I.id];for(let F in G)d(G[F].object),delete G[F];delete H[I.id]}}}function w(I){for(let U in n){let B=n[U],S=I.isInstancedMesh===!0?I.id:0,H=B[S];if(H!==void 0){for(let G in H){let F=H[G];for(let Z in F)d(F[Z].object),delete F[Z];delete H[G]}delete B[S],Object.keys(B).length===0&&delete n[U]}}}function N(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:g,disableUnusedAttributes:_}}function cy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Jn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==On&&m!==ii&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(gt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:v,maxSamples:M,samples:A}}function uy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,T=f.clipIntersection,g=f.clipShadows,y=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):c();else{let _=r?0:n,R=_*4,v=y.clippingState||null;l.value=v,v=d(x,u,R,p);for(let M=0;M!==R;++M)v[M]=t[M];y.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,p,x){let T=f!==null?f.length:0,g=null;if(T!==0){if(g=l.value,x!==!0||g===null){let y=p+T*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<y)&&(g=new Float32Array(y));for(let R=0,v=p;R!==T;++R,v+=4)a.copy(f[R]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,g}}var ao=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Ds});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===zi&&(t.minFilter=xn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Of=256,dy=3,fy=20,ap=256,op=16,py=3,my=new V,gy=new ut,Ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ot(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=my}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(gy));let g=new Cr(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,e.background=T,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,Ef(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===Lr?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bf(e,!1,!1),n=Math.log2(e)-dy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xy(),this._integrationMaterial=yy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/op);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-py)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_y());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Bf(i,e,t){return new ao(i,{minFilter:zi,generateMipmaps:e,type:gi,colorSpace:ua,depthBuffer:t})}function oo(i,e,t){return new Fn({name:i,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:Dn,blending:Ds,depthTest:!1,depthWrite:!1})}function xy(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function yy(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function _y(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fy}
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
	`)}function kf(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Bl||p===kl)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let T=new ao(x.height);return T.fromEquirectangularTexture(i,u),e.set(u,T),u.addEventListener("dispose",c),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Bl||p===kl,T=p===Us||p===Lr;if(x||T){let g=t.get(u),y=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return n===null&&(n=new Ac(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return x&&_&&_.height>0||T&&_&&l(_)?(n===null&&(n=new Ac(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,p){return p===Bl?u.mapping=Us:p===kl&&(u.mapping=Lr),u}function l(u){let p=0,x=6;for(let T=0;T<x;T++)u[T]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function My(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oa("WebGLRenderer: "+n+" extension not supported."),s}}}function Sy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let T=r.get(x);T&&(e.remove(T),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function d(x){let T=x.attributes;for(let g in T)e.update(T[g],i.ARRAY_BUFFER)}function f(x){let T=x.index,g=x.attributes.position,y=0;if(g===void 0)return;let _=T!==null?T.array.length:g.array.length/3-1,R=g.count>=65535?_a:ya,v=new R(Math.ceil(_/3)*6,1),M=v.array;if(T!==null){let m=T.array;y=T.version;for(let w=0,N=0;w<_;w+=3){let E=m[w+0],I=m[w+1],U=m[w+2];M[N++]=E,M[N++]=I,M[N++]=I,M[N++]=U,M[N++]=U,M[N++]=E}}else{y=g.version;for(let m=0,w=0;m<_;m+=3){let N=m+0,E=m+1,I=m+2;M[w++]=N,M[w++]=E,M[w++]=E,M[w++]=I,M[w++]=I,M[w++]=N}}v.version=y;let A=r.get(x);A&&e.remove(A),r.set(x,v)}function u(x){let T=r.get(x);if(T){let g=x.index;g!==null&&T.version<g.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let T=s[x].deref();T!==void 0&&l(T)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function by(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),t.update(u,n,p))}function d(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let T=0;for(let g=0;g<p;g++)T+=u[g];t.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function wy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ey(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==f){let N=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),T===!0&&(R=3);let v=o.attributes.position.count*R,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*M*4*f),m=new ma(A,v,M,f);m.type=ii,m.needsUpdate=!0;let w=R*4;for(let E=0;E<f;E++){let I=g[E],U=y[E],B=_[E],S=v*M*4*E;for(let H=0;H<I.count;H++){let G=H*w;p===!0&&(s.fromBufferAttribute(I,H),A[S+G+0]=s.x,A[S+G+1]=s.y,A[S+G+2]=s.z,A[S+G+3]=0),x===!0&&(s.fromBufferAttribute(U,H),A[S+G+4]=s.x,A[S+G+5]=s.y,A[S+G+6]=s.z,A[S+G+7]=0),T===!0&&(s.fromBufferAttribute(B,H),A[S+G+8]=s.x,A[S+G+9]=s.y,A[S+G+10]=s.z,A[S+G+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new Pe(v,M)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let T=0;T<c.length;T++)p+=c[T];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ty(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Ay={[Kh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function Ry(i,e,t,n,s,r){let a=new Xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Vt;d.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(d,f),p=new Va(-1,1,1,-1,0,1),x=null,T=null,g=!1,y,_=null,R=[],v=!1;this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let m=0;m<R.length;m++){let w=R[m];w.setSize&&w.setSize(M,A)}},this.setEffects=function(M){R=M,v=R.length>0&&R[0].isRenderPass===!0;let A=a.width,m=a.height;R.length>0&&o===null&&(o=new Xn(A,m,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(A,m,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&R.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ki(A,m),r===!0&&(c.format=Hi,c.type=Fs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<R.length;N++){let E=R[N];E.setSize&&E.setSize(A,m),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,A){if(g||M.toneMapping===bi&&R.length===0)return!1;if(_=A,A!==null){let m=A.width,w=A.height;(a.width!==m||a.height!==w)&&this.setSize(m,w)}return v===!1&&M.setRenderTarget(a),y=M.toneMapping,M.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(M,A){M.toneMapping=y,g=!0;let m=a,w=o;for(let N=0;N<R.length;N++){let E=R[N];E.enabled!==!1&&(E.render(M,w,m,A),E.needsSwap!==!1&&(m=w,w=w===o?l:o))}if(x!==M.outputColorSpace||T!==M.toneMapping){x=M.outputColorSpace,T=M.toneMapping,f.defines={},Dt.getTransfer(x)===kt&&(f.defines.SRGB_TRANSFER="");let N=Ay[T];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=m.texture,M.setRenderTarget(_),M.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var lp=new Ln,cp=new ki(1,1),hp=new ba(1),up=new ma,dp=new ul,fp=new Sa,Hf=[],Gf=[],Vf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Ur(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),hn(t,n)}}function Ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),hn(t,n)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),hn(t,n)}}function Fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(cp):r=lp,t.setTexture2D(e||r,s)}function Xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dp,s)}function qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(hp):r=fp,t.setTextureCube(e||r,s)}function Yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||up,s)}function $y(i){switch(i){case 5126:return Cy;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return ky;case 5125:return zy;case 36294:return Hy;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function Zy(i,e){i.uniform1fv(this.addr,e)}function Jy(i,e){let t=Ur(e,this.size,2);i.uniform2fv(this.addr,t)}function Ky(i,e){let t=Ur(e,this.size,3);i.uniform3fv(this.addr,t)}function jy(i,e){let t=Ur(e,this.size,4);i.uniform4fv(this.addr,t)}function Qy(i,e){let t=Ur(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=Ur(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=Ur(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function a_(i,e){i.uniform1uiv(this.addr,e)}function o_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(cp):a=lp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function u_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dp,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(hp):a=fp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=Cc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||up,r[a])}function p_(i){switch(i){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return jy;case 35674:return Qy;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$y(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function qf(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),a=Au.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qf(t,c===void 0?new Cu(o,i,e):new Iu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Pu(o),qf(t,f)),t=f}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);m_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function y_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $f=new bt;function __(i){Dt._getMatrix($f,Dt.workingColorSpace,i);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case da:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+y_(i.getShaderSource(e),o)}else return r}function v_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Kh]:"Linear",[jh]:"Reinhard",[Qh]:"Cineon",[eu]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[tu]:"Custom"};function S_(i,e){let t=M_[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new V;function b_(){Dt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function E_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function Jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(A_,R_)}function R_(i,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(C_,I_)}function I_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var P_={[Ls]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function L_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Lr]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Za]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=L_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=N_(t),f=F_(t),u=w_(t),p=E_(r),x=s.createProgram(),T,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),T.length>0&&(T+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(T=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[Qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?At.tonemapping_pars_fragment:"",t.toneMapping!==bi?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Lu(a),a=Jf(a,t),a=Kf(a,t),o=Lu(o),o=Jf(o,t),o=Kf(o,t),a=jf(a),o=jf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=y+T+a,R=y+g+o,v=Yf(s,s.VERTEX_SHADER,_),M=Yf(s,s.FRAGMENT_SHADER,R);s.attachShader(x,v),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(M)||"",S=I.trim(),H=U.trim(),G=B.trim(),F=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,M);else{let q=Zf(s,v,"vertex"),te=Zf(s,M,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+S+`
`+q+`
`+te)}else S!==""?gt("WebGLProgram: Program Info Log:",S):(H===""||G==="")&&(Z=!1);Z&&(E.diagnostics={runnable:F,programLog:S,vertexShader:{log:H,prefix:T},fragmentShader:{log:G,prefix:g}})}s.deleteShader(v),s.deleteShader(M),m=new Nr(s,x),w=T_(s,x)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,g_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=M,this}var B_=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(i){return i===rs||i===to||i===no}function z_(i,e,t,n,s,r){let a=new yr,o=new Du,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,w,N,E,I,U){let B=E.fog,S=I.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||H,G),Z=u[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&gt("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let te=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,ee=te!==void 0?te.length:0,Te=0;S.morphAttributes.position!==void 0&&(Te=1),S.morphAttributes.normal!==void 0&&(Te=2),S.morphAttributes.color!==void 0&&(Te=3);let Oe,re,we,Ae;if(Z){let ae=Ei[Z];Oe=ae.vertexShader,re=ae.fragmentShader}else{Oe=m.vertexShader,re=m.fragmentShader;let ae=o.getVertexShaderStage(m),h=o.getFragmentShaderStage(m);o.update(m,ae,h),we=ae.id,Ae=h.id}let ze=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),et=I.isInstancedMesh===!0,Ke=I.isBatchedMesh===!0,ge=!!m.map,He=!!m.matcap,Qe=!!F,le=Qe&&F.isPMREMTexture===!0,xe=!!m.aoMap,ve=!!m.lightMap,Le=!!m.bumpMap&&m.wireframe===!1,Fe=!!m.normalMap,ct=!!m.displacementMap,je=!!m.emissiveMap,ft=!!m.metalnessMap,Mt=!!m.roughnessMap,pt=m.anisotropy>0,k=m.clearcoat>0,X=m.diffuseRoughness>0,K=m.dispersion>0,ue=m.retroreflectivity>0,Y=m.iridescence>0,Ve=m.sheen>0,_e=m.transmission>0,Me=pt&&!!m.anisotropyMap,P=k&&!!m.clearcoatMap,b=k&&!!m.clearcoatNormalMap,$=k&&!!m.clearcoatRoughnessMap,ye=X&&!!m.diffuseRoughnessMap,ie=Y&&!!m.iridescenceMap,Se=Y&&!!m.iridescenceThicknessMap,be=Ve&&!!m.sheenColorMap,he=Ve&&!!m.sheenRoughnessMap,fe=!!m.specularMap,De=!!m.specularColorMap,z=!!m.specularIntensityMap,pe=_e&&!!m.transmissionMap,de=_e&&!!m.thicknessMap,ke=!!m.gradientMap,Ue=!!m.alphaMap,Be=m.alphaTest>0,it=!!m.alphaHash,yt=!!m.extensions,Ne=bi;m.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let ht=le?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ne={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Oe,fragmentShader:re,defines:m.defines,customVertexShaderID:we,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Ke,batchingColor:Ke&&I._colorsTexture!==null,instancing:et,instancingColor:et&&I.instanceColor!==null,instancingMorph:et&&I.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ge,matcap:He,envMap:Qe,envMapMode:Qe&&F.mapping,envMapPMREM:le,envMapMaxLod:le?ht.length-1:null,envMapSize:le?ht[0].width:null,aoMap:xe,lightMap:ve,bumpMap:Le,normalMap:Fe,displacementMap:ct,emissiveMap:je,normalMapObjectSpace:Fe&&m.normalMapType===pf,normalMapTangentSpace:Fe&&m.normalMapType===io,packedNormalMap:Fe&&m.normalMapType===io&&k_(m.normalMap.format),metalnessMap:ft,roughnessMap:Mt,anisotropy:pt,anisotropyMap:Me,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:X,diffuseRoughnessMap:ye,dispersion:K,retroreflection:ue,iridescence:Y,iridescenceMap:ie,iridescenceThicknessMap:Se,sheen:Ve,sheenColorMap:be,sheenRoughnessMap:he,specularMap:fe,specularColorMap:De,specularIntensityMap:z,transmission:_e,transmissionMap:pe,thicknessMap:de,gradientMap:ke,opaque:m.transparent===!1&&m.blending===ss&&m.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Be,alphaHash:it,combine:m.combine,mapUv:ge&&p(m.map.channel),aoMapUv:xe&&p(m.aoMap.channel),lightMapUv:ve&&p(m.lightMap.channel),bumpMapUv:Le&&p(m.bumpMap.channel),normalMapUv:Fe&&p(m.normalMap.channel),displacementMapUv:ct&&p(m.displacementMap.channel),emissiveMapUv:je&&p(m.emissiveMap.channel),metalnessMapUv:ft&&p(m.metalnessMap.channel),roughnessMapUv:Mt&&p(m.roughnessMap.channel),anisotropyMapUv:Me&&p(m.anisotropyMap.channel),clearcoatMapUv:P&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(m.sheenRoughnessMap.channel),specularMapUv:fe&&p(m.specularMap.channel),specularColorMapUv:De&&p(m.specularColorMap.channel),specularIntensityMapUv:z&&p(m.specularIntensityMap.channel),transmissionMapUv:pe&&p(m.transmissionMap.channel),thicknessMapUv:de&&p(m.thicknessMap.channel),alphaMapUv:Ue&&p(m.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Fe||pt),vertexNormals:!!S.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!S.attributes.uv&&(ge||Ue),fog:!!B,useFog:m.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||S.attributes.normal===void 0&&Fe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Re,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:ge&&m.map.isVideoTexture===!0&&Dt.getTransfer(m.map.colorSpace)===kt,decodeVideoTextureEmissive:je&&m.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(m.emissiveMap.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Zn,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:yt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&m.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function T(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)w.push(N),w.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(g(w,m),y(w,m),w.push(i.outputColorSpace)),w.push(m.customProgramCacheKey),w.join()}function g(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbes),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function y(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let w=u[m.type],N;if(w){let E=Ei[w];N=Nf.clone(E.uniforms)}else N=m.uniforms;return N}function R(m,w){let N=d.get(w);return N!==void 0?++N.usedTimes:(N=new O_(i,w,m,s),c.push(N),d.set(w,N)),N}function v(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function M(m){o.remove(m)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:_,acquireProgram:R,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:A}}function H_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,T,g,y){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:g,group:y},i[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=x,_.materialVariant=a(u),_.groupOrder=T,_.renderOrder=u.renderOrder,_.z=g,_.group=y),e++,_}function l(u,p,x,T,g,y,_){_.reversedDepth===!0&&(g=-g);let R=o(u,p,x,T,g,y);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(u,p,x,T,g,y){let _=o(u,p,x,T,g,y);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function d(u,p){t.length>1&&t.sort(u||G_),n.length>1&&n.sort(p||ep),s.length>1&&s.sort(p||ep)}function f(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function V_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tp,i.set(n,[a])):s>=r.length?(a=new tp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ut};break;case"SpotLight":t={position:new V,direction:new V,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $_(i){let e=new W_,t=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Ut,a=new Ut;function o(c){let d=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,x=0,T=0,g=0,y=0,_=0,R=0,v=0,M=0,A=0,m=0,w=0,N=0,E=0;c.sort(Y_);for(let U=0,B=c.length;U<B;U++){let S=c[U],H=S.color,G=S.intensity,F=S.distance,Z=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===rs?Z=S.shadow.map.texture:Z=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)d+=H.r*G,f+=H.g*G,u+=H.b*G;else if(S.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(S.sh.coefficients[q],G);E++}else if(S.isSunLight){let q=e.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let te=S.shadow,ee=t.get(S);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[x]=ee,n.sunShadowMap[x]=Z;let Te=te.getViewportCount();for(let Oe=0;Oe<Te;Oe++)n.sunShadowMatrix[T+Oe]=te.getMatrix(Oe),n.sunShadowCascade[T+Oe]=te._cascadeData[Oe];T+=Te,x++}n.sun[p]=q,p++}else if(S.isDirectionalLight){let q=e.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let te=S.shadow,ee=t.get(S);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=S.shadow.matrix,M++}n.directional[g]=q,g++}else if(S.isSpotLight){let q=e.get(S);q.position.setFromMatrixPosition(S.matrixWorld),q.color.copy(H).multiplyScalar(G),q.distance=F,q.coneCos=Math.cos(S.angle),q.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),q.decay=S.decay,n.spot[_]=q;let te=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,te.updateMatrices(S),S.castShadow&&N++),n.spotLightMatrix[_]=te.matrix,S.castShadow){let ee=t.get(S);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,n.spotShadow[_]=ee,n.spotShadowMap[_]=Z,m++}_++}else if(S.isRectAreaLight){let q=e.get(S);q.color.copy(H).multiplyScalar(G),q.halfWidth.set(S.width*.5,0,0),q.halfHeight.set(0,S.height*.5,0),n.rectArea[R]=q,R++}else if(S.isPointLight){let q=e.get(S);if(q.color.copy(S.color).multiplyScalar(S.intensity),q.distance=S.distance,q.decay=S.decay,S.castShadow){let te=S.shadow,ee=t.get(S);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,ee.shadowCameraNear=te.camera.near,ee.shadowCameraFar=te.camera.far,n.pointShadow[y]=ee,n.pointShadowMap[y]=Z,n.pointShadowMatrix[y]=S.shadow.matrix,A++}n.point[y]=q,y++}else if(S.isHemisphereLight){let q=e.get(S);q.skyColor.copy(S.color).multiplyScalar(G),q.groundColor.copy(S.groundColor).multiplyScalar(G),n.hemi[v]=q,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==y||I.spotLength!==_||I.rectAreaLength!==R||I.hemiLength!==v||I.numSunShadows!==x||I.numDirectionalShadows!==M||I.numPointShadows!==A||I.numSpotShadows!==m||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=R,n.point.length=y,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=E,I.sunLength=p,I.directionalLength=g,I.pointLength=y,I.spotLength=_,I.rectAreaLength=R,I.hemiLength=v,I.numSunShadows=x,I.numDirectionalShadows=M,I.numPointShadows=A,I.numSpotShadows=m,I.numSpotMaps=w,I.numLightProbes=E,n.version=q_++)}function l(c,d){let f=0,u=0,p=0,x=0,T=0,g=0,y=d.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let v=c[_];if(v.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(y),f++}else if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),u++}else if(v.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(y),x++}else if(v.isRectAreaLight){let M=n.rectArea[T];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),a.identity(),r.copy(v.matrixWorld),r.premultiply(y),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),T++}else if(v.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(y),p++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(y),g++}}}return{setup:o,setupView:l,state:n}}function np(i){let e=new $_(i),t=[],n=[],s=[];function r(f){d.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new np(i),e.set(s,[o])):r>=a.length?(o=new np(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,j_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Q_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ip=new Ut,so=new V,Ru=new V;function ev(i,e,t){let n=new ji,s=new Pe,r=new Pe,a=new Jt,o=new bl,l=new wl,c={},d=t.maxTextureSize,f={[is]:Dn,[Dn]:is,[Zn]:Zn},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ot(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let y=this.type;this.render=function(A,m,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===qd&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);let N=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ds),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=y!==this.type;B&&m.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(H=>H.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,H=A.length;S<H;S++){let G=A[S],F=G.shadow;if(F===void 0){gt("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Z=F.getFrameExtents();s.multiply(Z),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,F.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=q,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ir){if(G.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Xn(s.x,s.y,{format:rs,type:gi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new ki(s.x,s.y,ii),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Oi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=gn,F.map.depthTexture.magFilter=gn}else G.isPointLight?(F.map=new ao(s.x),F.map.depthTexture=new ba(s.x,mi)):(F.map=new Xn(s.x,s.y),F.map.depthTexture=new ki(s.x,s.y,mi)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Oi,this.type===Ls?(F.map.depthTexture.compareFunction=q?du:uu,F.map.depthTexture.minFilter=xn,F.map.depthTexture.magFilter=xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=gn,F.map.depthTexture.magFilter=gn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let te=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,w);let ee=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let Te=0;Te<te;Te++){let Oe=F.getCamera(Te);if(G.isPointLight){let re=F.camera,we=F.matrix,Ae=G.distance||re.far;Ae!==re.far&&(re.far=Ae,re.updateProjectionMatrix()),so.setFromMatrixPosition(G.matrixWorld),re.position.copy(so),Ru.copy(re.position),Ru.add(j_[Te]),re.up.copy(Q_[Te]),re.lookAt(Ru),re.updateMatrixWorld(),we.makeTranslation(-so.x,-so.y,-so.z),ip.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ip,re.coordinateSystem,re.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(F.map),i.clear());let re=F.getViewport(Te);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),U.viewport(a)}n=F.getFrustum(Te),v(m,w,Oe,G,ee,this.type)}F.isPointLightShadow!==!0&&this.type===Ir&&_(F,w),F.needsUpdate=!1}y=this.type,g.needsUpdate=!1,i.setRenderTarget(N,E,I)};function _(A,m){let w=e.update(T);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Xn(s.x,s.y,{format:rs,type:gi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,w,u,T,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,w,p,T,null)}function R(A,m,w,N){let E=null,I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=E.uuid,B=m.uuid,S=c[U];S===void 0&&(S={},c[U]=S);let H=S[B];H===void 0&&(H=E.clone(),S[B]=H,m.addEventListener("dispose",M)),E=H}if(E.visible=m.visible,E.wireframe=m.wireframe,N===Ir?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:f[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=w}return E}function v(A,m,w,N,E,I){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Ir)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let S=e.update(A),H=A.material;if(Array.isArray(H)){let G=S.groups;for(let F=0,Z=G.length;F<Z;F++){let q=G[F],te=H[q.materialIndex];if(te&&te.visible){let ee=R(A,te,N,I);A.onBeforeShadow(i,A,m,w,S,ee,q),i.renderBufferDirect(w,null,S,ee,A,q),A.onAfterShadow(i,A,m,w,S,ee,q)}}}else if(H.visible){let G=R(A,H,N,I);A.onBeforeShadow(i,A,m,w,S,G,null),i.renderBufferDirect(w,null,S,G,A,null),A.onAfterShadow(i,A,m,w,S,G,null)}}let B=A.children;for(let S=0,H=B.length;S<H;S++)v(B[S],m,w,N,E,I)}function M(A){A.target.removeEventListener("dispose",M);for(let w in c){let N=c[w],E=A.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function tv(i,e){function t(){let z=!1,pe=new Jt,de=null,ke=new Jt(0,0,0,0);return{setMask:function(Ue){de!==Ue&&!z&&(i.colorMask(Ue,Ue,Ue,Ue),de=Ue)},setLocked:function(Ue){z=Ue},setClear:function(Ue,Be,it,yt,Ne){Ne===!0&&(Ue*=yt,Be*=yt,it*=yt),pe.set(Ue,Be,it,yt),ke.equals(pe)===!1&&(i.clearColor(Ue,Be,it,yt),ke.copy(pe))},reset:function(){z=!1,de=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,de=null,ke=null,Ue=null;return{setReversed:function(Be){if(pe!==Be){let it=e.get("EXT_clip_control");Be?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),pe=Be;let yt=Ue;Ue=null,this.setClear(yt)}},getReversed:function(){return pe},setTest:function(Be){Be?Re(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Be){de!==Be&&!z&&(i.depthMask(Be),de=Be)},setFunc:function(Be){if(pe&&(Be=wf[Be]),ke!==Be){switch(Be){case jo:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=Be}},setLocked:function(Be){z=Be},setClear:function(Be){Ue!==Be&&(Ue=Be,pe&&(Be=1-Be),i.clearDepth(Be))},reset:function(){z=!1,de=null,ke=null,Ue=null,pe=!1}}}function s(){let z=!1,pe=null,de=null,ke=null,Ue=null,Be=null,it=null,yt=null,Ne=null;return{setTest:function(ht){z||(ht?Re(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(ht){pe!==ht&&!z&&(i.stencilMask(ht),pe=ht)},setFunc:function(ht,ne,ae){(de!==ht||ke!==ne||Ue!==ae)&&(i.stencilFunc(ht,ne,ae),de=ht,ke=ne,Ue=ae)},setOp:function(ht,ne,ae){(Be!==ht||it!==ne||yt!==ae)&&(i.stencilOp(ht,ne,ae),Be=ht,it=ne,yt=ae)},setLocked:function(ht){z=ht},setClear:function(ht){Ne!==ht&&(i.clearStencil(ht),Ne=ht)},reset:function(){z=!1,pe=null,de=null,ke=null,Ue=null,Be=null,it=null,yt=null,Ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},f={},u={},p=new WeakMap,x=[],T=null,g=!1,y=null,_=null,R=null,v=null,M=null,A=null,m=null,w=new ut(0,0,0),N=0,E=!1,I=null,U=null,B=null,S=null,H=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=Z>=2);let te=null,ee={},Te=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),re=new Jt().fromArray(Te),we=new Jt().fromArray(Oe);function Ae(z,pe,de,ke){let Ue=new Uint8Array(4),Be=i.createTexture();i.bindTexture(z,Be),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let it=0;it<de;it++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(pe+it,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Be}let ze={};ze[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(i.DEPTH_TEST),a.setFunc(pr),Le(!1),Fe(Yh),Re(i.CULL_FACE),xe(Ds);function Re(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function et(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function Ke(z,pe){return u[z]!==pe?(i.bindFramebuffer(z,pe),u[z]=pe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function ge(z,pe){let de=x,ke=!1;if(z){de=p.get(pe),de===void 0&&(de=[],p.set(pe,de));let Ue=z.textures;if(de.length!==Ue.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,it=Ue.length;Be<it;Be++)de[Be]=i.COLOR_ATTACHMENT0+Be;de.length=Ue.length,ke=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ke=!0);ke&&i.drawBuffers(de)}function He(z){return T!==z?(i.useProgram(z),T=z,!0):!1}let Qe={[Ns]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};Qe[Zd]=i.MIN,Qe[Jd]=i.MAX;let le={[Kd]:i.ZERO,[$a]:i.ONE,[jd]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[Pr]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(z,pe,de,ke,Ue,Be,it,yt,Ne,ht){if(z===Ds){g===!0&&(et(i.BLEND),g=!1);return}if(g===!1&&(Re(i.BLEND),g=!0),z!==Ol){if(z!==y||ht!==E){if((_!==Ns||M!==Ns)&&(i.blendEquation(i.FUNC_ADD),_=Ns,M=Ns),ht)switch(z){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",z);break}else switch(z){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $h:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",z);break}R=null,v=null,A=null,m=null,w.set(0,0,0),N=0,y=z,E=ht}return}Ue=Ue||pe,Be=Be||de,it=it||ke,(pe!==_||Ue!==M)&&(i.blendEquationSeparate(Qe[pe],Qe[Ue]),_=pe,M=Ue),(de!==R||ke!==v||Be!==A||it!==m)&&(i.blendFuncSeparate(le[de],le[ke],le[Be],le[it]),R=de,v=ke,A=Be,m=it),(yt.equals(w)===!1||Ne!==N)&&(i.blendColor(yt.r,yt.g,yt.b,Ne),w.copy(yt),N=Ne),y=z,E=!1}function ve(z,pe){z.side===Zn?et(i.CULL_FACE):Re(i.CULL_FACE);let de=z.side===Dn;pe&&(de=!de),Le(de),z.blending===ss&&z.transparent===!1?xe(Ds):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;o.setTest(ke),ke&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),je(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Re(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Fe(z){z!==Wd?(Re(i.CULL_FACE),z!==U&&(z===Yh?i.cullFace(i.BACK):z===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),U=z}function ct(z){z!==B&&(F&&i.lineWidth(z),B=z)}function je(z,pe,de){z?(Re(i.POLYGON_OFFSET_FILL),(S!==pe||H!==de)&&(S=pe,H=de,a.getReversed()&&(pe=-pe,de=-de),i.polygonOffset(pe,de))):et(i.POLYGON_OFFSET_FILL)}function ft(z){z?Re(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=i.TEXTURE0+G-1),te!==z&&(i.activeTexture(z),te=z)}function pt(z,pe,de){de===void 0&&(te===null?de=i.TEXTURE0+G-1:de=te);let ke=ee[de];ke===void 0&&(ke={type:void 0,texture:void 0},ee[de]=ke),(ke.type!==z||ke.texture!==pe)&&(te!==de&&(i.activeTexture(de),te=de),i.bindTexture(z,pe||ze[z]),ke.type=z,ke.texture=pe)}function k(){let z=ee[te];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function X(){try{i.compressedTexImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function ue(){try{i.texSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function Y(){try{i.texSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function Me(){try{i.texStorage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function b(){try{i.texImage2D(...arguments)}catch(z){xt("WebGLState:",z)}}function $(){try{i.texImage3D(...arguments)}catch(z){xt("WebGLState:",z)}}function ye(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function ie(z,pe){f[z]!==pe&&(i.pixelStorei(z,pe),f[z]=pe)}function Se(z){re.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function be(z){we.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),we.copy(z))}function he(z,pe){let de=c.get(pe);de===void 0&&(de=new WeakMap,c.set(pe,de));let ke=de.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(pe,z.name),i.uniformBlockBinding(pe,ke,ke),de.set(z,ke))}function fe(z,pe,de){let Ue=c.get(pe).get(z);l[Ue]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,de),l[Ue]=de)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},te=null,ee={},u={},l={},p=new WeakMap,x=[],T=null,g=!1,y=null,_=null,R=null,v=null,M=null,A=null,m=null,w=new ut(0,0,0),N=0,E=!1,I=null,U=null,B=null,S=null,H=null,re.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:et,bindFramebuffer:Ke,drawBuffers:ge,useProgram:He,setBlending:xe,setMaterial:ve,setFlipSided:Le,setCullFace:Fe,setLineWidth:ct,setPolygonOffset:je,setScissorTest:ft,activeTexture:Mt,bindTexture:pt,unbindTexture:k,compressedTexImage2D:X,compressedTexImage3D:K,texImage2D:b,texImage3D:$,pixelStorei:ie,getParameter:ye,updateUBOMapping:he,uniformBlockBinding:fe,texStorage2D:Me,texStorage3D:P,texSubImage2D:ue,texSubImage3D:Y,compressedTexSubImage2D:Ve,compressedTexSubImage3D:_e,scissor:Se,viewport:be,reset:De}}function nv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,d=new WeakMap,f=new Set,u,p=new WeakMap,x=new Set,T=new FinalizationRegistry(P=>x.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,b){return g?new OffscreenCanvas(P,b):fa("canvas")}function _(P,b,$){let ye=1,ie=Me(P);if((ie.width>$||ie.height>$)&&(ye=$/Math.max(ie.width,ie.height)),ye<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Se=Math.floor(ye*ie.width),be=Math.floor(ye*ie.height);u===void 0&&(u=y(Se,be));let he=b?y(Se,be):u;return he.width=Se,he.height=be,he.getContext("2d").drawImage(P,0,0,Se,be),gt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Se+"x"+be+")."),he}else return"data"in P&&gt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function R(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,b,$,ye,ie,Se=!1){if(P!==null){if(i[P]!==void 0)return i[P];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;ye&&(be=e.get("EXT_texture_norm16"),be||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=b;if(b===i.RED&&($===i.FLOAT&&(he=i.R32F),$===i.HALF_FLOAT&&(he=i.R16F),$===i.UNSIGNED_BYTE&&(he=i.R8),$===i.UNSIGNED_SHORT&&be&&(he=be.R16_EXT),$===i.SHORT&&be&&(he=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(he=i.R8UI),$===i.UNSIGNED_SHORT&&(he=i.R16UI),$===i.UNSIGNED_INT&&(he=i.R32UI),$===i.BYTE&&(he=i.R8I),$===i.SHORT&&(he=i.R16I),$===i.INT&&(he=i.R32I)),b===i.RG&&($===i.FLOAT&&(he=i.RG32F),$===i.HALF_FLOAT&&(he=i.RG16F),$===i.UNSIGNED_BYTE&&(he=i.RG8),$===i.UNSIGNED_SHORT&&be&&(he=be.RG16_EXT),$===i.SHORT&&be&&(he=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(he=i.RG8UI),$===i.UNSIGNED_SHORT&&(he=i.RG16UI),$===i.UNSIGNED_INT&&(he=i.RG32UI),$===i.BYTE&&(he=i.RG8I),$===i.SHORT&&(he=i.RG16I),$===i.INT&&(he=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(he=i.RGB8UI),$===i.UNSIGNED_SHORT&&(he=i.RGB16UI),$===i.UNSIGNED_INT&&(he=i.RGB32UI),$===i.BYTE&&(he=i.RGB8I),$===i.SHORT&&(he=i.RGB16I),$===i.INT&&(he=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),$===i.UNSIGNED_INT&&(he=i.RGBA32UI),$===i.BYTE&&(he=i.RGBA8I),$===i.SHORT&&(he=i.RGBA16I),$===i.INT&&(he=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_SHORT&&be&&(he=be.RGB16_EXT),$===i.SHORT&&be&&(he=be.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),b===i.RGBA){let fe=Se?da:Dt.getTransfer(ie);$===i.FLOAT&&(he=i.RGBA32F),$===i.HALF_FLOAT&&(he=i.RGBA16F),$===i.UNSIGNED_BYTE&&(he=fe===kt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&be&&(he=be.RGBA16_EXT),$===i.SHORT&&be&&(he=be.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function m(P,b){let $;return P?b===null||b===mi||b===Fs?$=i.DEPTH24_STENCIL8:b===ii?$=i.DEPTH32F_STENCIL8:b===Dr&&($=i.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Fs?$=i.DEPTH_COMPONENT24:b===ii?$=i.DEPTH_COMPONENT32F:b===Dr&&($=i.DEPTH_COMPONENT16),$}function w(P,b){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==xn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function N(P){let b=new WeakRef(P);n.get(P).__ref=b,x.add(b),T.register(P,b,b)}function E(P){let b=n.get(P).__ref;b!==void 0&&(x.delete(b),T.unregister(b))}function I(P){B(P.target)}function U(P){S(P.target)}function B(P){P.removeEventListener("dispose",I),E(P),G(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&f.delete(P)}function S(P){P.removeEventListener("dispose",U),E(P),Z(P)}function H(){for(let P of x){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?S(b):B(b))}x.clear(),f.clear()}function G(P){let b=n.get(P);if(b.__webglInit===void 0)return;let $=P.source,ye=p.get($);if(ye){let ie=ye[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(P),Object.keys(ye).length===0&&p.delete($)}n.remove(P)}function F(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let $=P.source,ye=p.get($);delete ye[b.__cacheKey],a.memory.textures--}function Z(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&B($),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let Se=0;Se<b.__webglFramebuffer[ie].length;Se++)i.deleteFramebuffer(b.__webglFramebuffer[ie][Se]);else i.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[ie]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=P.textures;for(let ie=0,Se=ye.length;ie<Se;ie++){let be=n.get(ye[ie]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ye[ie])}n.remove(P)}let q=0;function te(){q=0}function ee(){return q}function Te(P){q=P}function Oe(){let P=q;return P>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,P}function re(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function we(P,b){let $=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let ye=P.image;if(ye===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve($,P,b);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function Ae(P,b){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){ve($,P,b);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function ze(P,b){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){ve($,P,b);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function Re(P,b){let $=n.get(P);if(P.version>0&&$.__version!==P.version){Le($,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}let et={[rl]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[al]:i.MIRRORED_REPEAT},Ke={[gn]:i.NEAREST,[df]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},ge={[gf]:i.NEVER,[fu]:i.ALWAYS,[xf]:i.LESS,[uu]:i.LEQUAL,[yf]:i.EQUAL,[du]:i.GEQUAL,[_f]:i.GREATER,[vf]:i.NOTEQUAL};function He(P,b){if(b.type===ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xn||b.magFilter===zl||b.magFilter===Ja||b.magFilter===zi||b.minFilter===xn||b.minFilter===zl||b.minFilter===Ja||b.minFilter===zi)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ke[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ke[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ge[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Ja&&b.minFilter!==zi||b.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qe(P,b){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",I),N(b));let ye=b.source,ie=p.get(ye);ie===void 0&&(ie={},p.set(ye,ie));let Se=re(b);if(Se!==P.__cacheKey){ie[Se]===void 0&&(ie[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ie[Se].usedTimes++;let be=ie[P.__cacheKey];be!==void 0&&(ie[P.__cacheKey].usedTimes--,be.usedTimes===0&&F(b)),P.__cacheKey=Se,P.__webglTexture=ie[Se].texture}return $}function le(P,b,$){return Math.floor(Math.floor(P/$)/b)}function xe(P,b,$,ye){let Se=P.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,ye,b.data);else{Se.sort((z,pe)=>z.start-pe.start);let be=0;for(let z=1;z<Se.length;z++){let pe=Se[be],de=Se[z],ke=pe.start+pe.count,Ue=le(de.start,b.width,4),Be=le(pe.start,b.width,4);de.start<=ke+1&&Ue===Be&&le(de.start+de.count-1,b.width,4)===Ue?pe.count=Math.max(pe.count,de.start+de.count-pe.start):(++be,Se[be]=de)}Se.length=be+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let z=0,pe=Se.length;z<pe;z++){let de=Se[z],ke=Math.floor(de.start/4),Ue=Math.ceil(de.count/4),Be=ke%b.width,it=Math.floor(ke/b.width),yt=Ue,Ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,it),t.texSubImage2D(i.TEXTURE_2D,0,Be,it,yt,Ne,$,ye,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function ve(P,b,$){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let ie=Qe(P,b),Se=b.source;t.bindTexture(ye,P.__webglTexture,i.TEXTURE0+$);let be=n.get(Se);if(Se.version!==be.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Ne=Dt.getPrimaries(Dt.workingColorSpace),ht=b.colorSpace===Gi?null:Dt.getPrimaries(b.colorSpace),ne=b.colorSpace===Gi||Ne===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=_(b.image,!1,s.maxTextureSize);fe=_e(b,fe);let De=r.convert(b.format,b.colorSpace),z=r.convert(b.type),pe=A(b.internalFormat,De,z,b.normalized,b.colorSpace,b.isVideoTexture);He(ye,b);let de,ke=b.mipmaps,Ue=b.isVideoTexture!==!0,Be=be.__version===void 0||ie===!0,it=Se.dataReady,yt=w(b,fe);if(b.isDepthTexture)pe=m(b.format===Hi,b.type),Be&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,pe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,pe,fe.width,fe.height,0,De,z,null));else if(b.isDataTexture)if(ke.length>0){Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,yt,pe,ke[0].width,ke[0].height);for(let Ne=0,ht=ke.length;Ne<ht;Ne++)de=ke[Ne],Ue?it&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,de.width,de.height,De,z,de.data):t.texImage2D(i.TEXTURE_2D,Ne,pe,de.width,de.height,0,De,z,de.data);b.generateMipmaps=!1}else Ue?(Be&&t.texStorage2D(i.TEXTURE_2D,yt,pe,fe.width,fe.height),it&&xe(b,fe,De,z)):t.texImage2D(i.TEXTURE_2D,0,pe,fe.width,fe.height,0,De,z,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ue&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,pe,ke[0].width,ke[0].height,fe.depth);for(let Ne=0,ht=ke.length;Ne<ht;Ne++)if(de=ke[Ne],b.format!==Jn)if(De!==null)if(Ue){if(it)if(b.layerUpdates.size>0){let ne=Mu(de.width,de.height,b.format,b.type);for(let ae of b.layerUpdates){let h=de.data.subarray(ae*ne/de.data.BYTES_PER_ELEMENT,(ae+1)*ne/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,ae,de.width,de.height,1,De,h)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,de.width,de.height,fe.depth,De,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ne,pe,de.width,de.height,fe.depth,0,de.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?it&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,de.width,de.height,fe.depth,De,z,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ne,pe,de.width,de.height,fe.depth,0,De,z,de.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,yt,pe,ke[0].width,ke[0].height);for(let Ne=0,ht=ke.length;Ne<ht;Ne++)de=ke[Ne],b.format!==Jn?De!==null?Ue?it&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ne,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Ne,pe,de.width,de.height,0,de.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?it&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,de.width,de.height,De,z,de.data):t.texImage2D(i.TEXTURE_2D,Ne,pe,de.width,de.height,0,De,z,de.data)}else if(b.isDataArrayTexture)if(Ue){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,pe,fe.width,fe.height,fe.depth),it)if(b.layerUpdates.size>0){let Ne=Mu(fe.width,fe.height,b.format,b.type);for(let ht of b.layerUpdates){let ne=fe.data.subarray(ht*Ne/fe.data.BYTES_PER_ELEMENT,(ht+1)*Ne/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,fe.width,fe.height,1,De,z,ne)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,z,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,fe.width,fe.height,fe.depth,0,De,z,fe.data);else if(b.isData3DTexture)Ue?(Be&&t.texStorage3D(i.TEXTURE_3D,yt,pe,fe.width,fe.height,fe.depth),it&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,z,fe.data)):t.texImage3D(i.TEXTURE_3D,0,pe,fe.width,fe.height,fe.depth,0,De,z,fe.data);else if(b.isFramebufferTexture){if(Be)if(Ue)t.texStorage2D(i.TEXTURE_2D,yt,pe,fe.width,fe.height);else{let Ne=fe.width,ht=fe.height;for(let ne=0;ne<yt;ne++)t.texImage2D(i.TEXTURE_2D,ne,pe,Ne,ht,0,De,z,null),Ne>>=1,ht>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Ne=i.canvas;if(Ne.hasAttribute("layoutsubtree")||Ne.setAttribute("layoutsubtree","true"),fe.parentNode!==Ne){Ne.appendChild(fe),f.add(b),Ne.onpaint=ht=>{let ne=ht.changedElements;for(let ae of f)ne.includes(ae.image)&&(ae.needsUpdate=!0)},Ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ne=i.RGBA,ae=i.RGBA,h=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,ae,h,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ue&&Be){let Ne=Me(ke[0]);t.texStorage2D(i.TEXTURE_2D,yt,pe,Ne.width,Ne.height)}for(let Ne=0,ht=ke.length;Ne<ht;Ne++)de=ke[Ne],Ue?it&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,De,z,de):t.texImage2D(i.TEXTURE_2D,Ne,pe,De,z,de);b.generateMipmaps=!1}else if(Ue){if(Be){let Ne=Me(fe);t.texStorage2D(i.TEXTURE_2D,yt,pe,Ne.width,Ne.height)}it&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,z,fe)}else t.texImage2D(i.TEXTURE_2D,0,pe,De,z,fe);R(b)&&b.mipmapsAutoUpdate===!0&&v(ye),be.__version=Se.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Le(P,b,$){if(b.image.length!==6)return;let ye=Qe(P,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let Se=n.get(ie);if(ie.version!==Se.__version||ye===!0){t.activeTexture(i.TEXTURE0+$);let be=Dt.getPrimaries(Dt.workingColorSpace),he=b.colorSpace===Gi?null:Dt.getPrimaries(b.colorSpace),fe=b.colorSpace===Gi||be===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let De=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let ae=0;ae<6;ae++)!De&&!z?pe[ae]=_(b.image[ae],!0,s.maxCubemapSize):pe[ae]=z?b.image[ae].image:b.image[ae],pe[ae]=_e(b,pe[ae]);let de=pe[0],ke=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),Be=A(b.internalFormat,ke,Ue,b.normalized,b.colorSpace),it=b.isVideoTexture!==!0,yt=Se.__version===void 0||ye===!0,Ne=ie.dataReady,ht=w(b,de);He(i.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(Be=m(b.format===Hi,b.type),yt)if(it)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Be,de.width,de.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,de.width,de.height,0,ke,Ue,null)}else if(De){it&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Be,de.width,de.height);for(let ae=0;ae<6;ae++){ne=pe[ae].mipmaps;for(let h=0;h<ne.length;h++){let D=ne[h];b.format!==Jn?ke!==null?it?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h,0,0,D.width,D.height,ke,D.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h,Be,D.width,D.height,0,D.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h,0,0,D.width,D.height,ke,Ue,D.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h,Be,D.width,D.height,0,ke,Ue,D.data)}}}else{if(ne=b.mipmaps,it&&yt){ne.length>0&&ht++;let ae=Me(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(z){it?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,pe[ae].width,pe[ae].height,ke,Ue,pe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,pe[ae].width,pe[ae].height,0,ke,Ue,pe[ae].data);for(let h=0;h<ne.length;h++){let L=ne[h].image[ae].image;it?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h+1,0,0,L.width,L.height,ke,Ue,L.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h+1,Be,L.width,L.height,0,ke,Ue,L.data)}}else{it?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ke,Ue,pe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,ke,Ue,pe[ae]);for(let h=0;h<ne.length;h++){let D=ne[h];it?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h+1,0,0,ke,Ue,D.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,h+1,Be,ke,Ue,D.image[ae])}}}R(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Se.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Fe(P,b,$,ye,ie,Se){let be=r.convert($.format,$.colorSpace),he=r.convert($.type),fe=A($.internalFormat,be,he,$.normalized,$.colorSpace),De=n.get(b),z=n.get($);if(z.__renderTarget=b,!De.__hasExternalTextures){let pe=Math.max(1,b.width>>Se),de=Math.max(1,b.height>>Se);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Se,fe,pe,de,b.depth,0,be,he,null):t.texImage2D(ie,Se,fe,pe,de,0,be,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Y(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ie,z.__webglTexture,0,ue(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ie,z.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let ye=b.depthTexture,ie=ye&&ye.isDepthTexture?ye.type:null,Se=m(b.stencilBuffer,ie),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(b),Se,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(b),Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,P)}else{let ye=b.textures;for(let ie=0;ie<ye.length;ie++){let Se=ye[ie],be=r.convert(Se.format,Se.colorSpace),he=r.convert(Se.type),fe=A(Se.internalFormat,be,he,Se.normalized,Se.colorSpace);Y(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(b),fe,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(P,b,$){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(b.depthTexture);ie.__renderTarget=b;let Se=ye?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),ye?Re(b.depthTexture,0):we(b.depthTexture,0);let be=ie.__webglTexture,he=ue(b),fe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,De=b.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Oi)Y(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,be,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,be,0);else if(b.depthTexture.format===Hi)Y(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,be,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(P){let b=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ye=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",ie)};ye.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=ye}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let ye=0;ye<6;ye++)je(b.__webglFramebuffer[ye],P,ye);else P.texture.mipmaps.length>0?je(b.__webglFramebuffer[0],P,0):je(b.__webglFramebuffer,P,0);else if($){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),ct(b.__webglDepthbuffer[ye],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Se)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ct(b.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(P,b,$){let ye=n.get(P);b!==void 0&&Fe(ye.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ft(P)}function pt(P){let b=P.texture,$=n.get(P),ye=n.get(b);P.addEventListener("dispose",U),N(P);let ie=P.textures,Se=P.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,a.memory.textures++),Se){$.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps.length>0){$.__webglFramebuffer[he]=[];for(let fe=0;fe<b.mipmaps.length;fe++)$.__webglFramebuffer[he][fe]=i.createFramebuffer()}else $.__webglFramebuffer[he]=i.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)$.__webglFramebuffer[he]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(be)for(let he=0,fe=ie.length;he<fe;he++){let De=n.get(ie[he]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Y(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let fe=ie[he];$.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[he]);let De=r.convert(fe.format,fe.colorSpace),z=r.convert(fe.type),pe=A(fe.internalFormat,De,z,fe.normalized,fe.colorSpace,P.isXRRenderTarget===!0),de=ue(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,$.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ct($.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),He(i.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Fe($.__webglFramebuffer[he][fe],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else Fe($.__webglFramebuffer[he],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);R(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let he=0,fe=ie.length;he<fe;he++){let De=ie[he],z=n.get(De),pe=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,z.__webglTexture),He(pe,De),Fe($.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+he,pe,0),R(De)&&v(pe)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ye.__webglTexture),He(he,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Fe($.__webglFramebuffer[fe],P,b,i.COLOR_ATTACHMENT0,he,fe);else Fe($.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,he,0);R(b)?v(he):b.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ft(P)}function k(P){let b=P.textures;for(let $=0,ye=b.length;$<ye;$++){let ie=b[$];if(R(ie)&&ie.mipmapsAutoUpdate===!0){let Se=M(P),be=n.get(ie).__webglTexture;t.bindTexture(Se,be),v(Se),t.unbindTexture()}}}let X=[];function K(P){if(P.samples>0){if(Y(P)===!1){let b=P.textures,$=P.width,ye=P.height,ie=i.COLOR_BUFFER_BIT,Se=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(P),he=b.length>1;if(he)for(let De=0;De<b.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let De=0;De<b.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[De]);let z=n.get(b[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,$,ye,0,0,$,ye,ie,i.NEAREST),l===!0&&(X.length=0,X.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&X.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<b.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,be.__webglColorRenderbuffer[De]);let z=n.get(b[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ue(P){return Math.min(s.maxSamples,P.samples)}function Y(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ve(P){let b=a.render.frame;d.get(P)!==b&&(d.set(P,b),P.update())}function _e(P,b){let $=P.colorSpace,ye=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==ua&&$!==Gi&&(Dt.getTransfer($)===kt?(ye!==Jn||ie!==On)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",$)),b}function Me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=te,this.getTextureUnits=ee,this.setTextureUnits=Te,this.setTexture2D=we,this.setTexture2DArray=Ae,this.setTexture3D=ze,this.setTextureCube=Re,this.rebindTextures=Mt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Y,this.dispose=H}function iv(i,e){function t(n,s=Gi){let r,a=Dt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===au)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Jn)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===ql)return i.RG_INTEGER;if(n===Yl)return i.RGBA_INTEGER;if(n===Ka||n===ja||n===Qa||n===eo)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===to||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Ql)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===_c||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===no||n===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,u=null,p=null,x=null,T=typeof XRWebGLBinding<"u",g=new Uu,y={},_=t.getContextAttributes(),R=null,v=null,M=[],A=[],m=new Pe,w=null,N=null,E=new Tn;E.viewport=new Jt;let I=new Tn;I.viewport=new Jt;let U=[E,I],B=new Ul,S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let we=M[re];return we===void 0&&(we=new _r,M[re]=we),we.getTargetRaySpace()},this.getControllerGrip=function(re){let we=M[re];return we===void 0&&(we=new _r,M[re]=we),we.getGripSpace()},this.getHand=function(re){let we=M[re];return we===void 0&&(we=new _r,M[re]=we),we.getHandSpace()};function G(re){let we=A.indexOf(re.inputSource);if(we===-1)return;let Ae=M[we];Ae!==void 0&&(Ae.update(re.inputSource,re.frame,c||a),Ae.dispatchEvent({type:re.type,data:re.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Z);for(let re=0;re<M.length;re++){let we=A[re];we!==null&&(A[re]=null,M[re].disconnect(we))}S=null,H=null,g.reset();for(let re in y)delete y[re];if(e.setRenderTarget(R),p=null,u=null,f=null,s=null,v=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),N!==null){let re=N.camera;re.fov=N.fov,re.zoom=N.zoom,re.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ze=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?Hi:Oi,ze=_.stencil?Fs:mi);let et={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(et),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Xn(u.textureWidth,u.textureHeight,{format:Jn,type:On,depthTexture:new ki(u.textureWidth,u.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(re){for(let we=0;we<re.removed.length;we++){let Ae=re.removed[we],ze=A.indexOf(Ae);ze>=0&&(A[ze]=null,M[ze].disconnect(Ae))}for(let we=0;we<re.added.length;we++){let Ae=re.added[we],ze=A.indexOf(Ae);if(ze===-1){for(let et=0;et<M.length;et++)if(et>=A.length){A.push(Ae),ze=et;break}else if(A[et]===null){A[et]=Ae,ze=et;break}if(ze===-1)break}let Re=M[ze];Re&&Re.connect(Ae)}}function q(re,we){we===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(we.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let we=re.near,Ae=re.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),B.near=I.near=E.near=we,B.far=I.far=E.far=Ae,(S!==B.near||H!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),S=B.near,H=B.far),B.layers.mask=re.layers.mask|6,E.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let ze=re.parent,Re=B.cameras;q(B,ze);for(let et=0;et<Re.length;et++)q(Re[et],ze);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&re.isPerspectiveCamera&&(N={camera:re,fov:re.fov,zoom:re.zoom}),te(re,B,ze)};function te(re,we,Ae){Ae===null?re.matrix.copy(we.matrixWorld):(re.matrix.copy(Ae.matrixWorld),re.matrix.invert(),re.matrix.multiply(we.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(we.projectionMatrix),re.projectionMatrixInverse.copy(we.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=ll*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(re){l=re,u!==null&&(u.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(re){return y[re]};let ee=null;function Te(re,we){if(d=we.getViewerPose(c||a),x=we,d!==null){let Ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ze=!1;Ae.length!==B.cameras.length&&(B.cameras.length=0,ze=!0);for(let ge=0;ge<Ae.length;ge++){let He=Ae[ge],Qe=null;if(p!==null)Qe=p.getViewport(He);else{let xe=f.getViewSubImage(u,He);Qe=xe.viewport,ge===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let le=U[ge];le===void 0&&(le=new Tn,le.layers.enable(ge),le.viewport=new Jt,U[ge]=le),le.matrix.fromArray(He.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(He.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ge===0&&(B.matrix.copy(le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ze===!0&&B.cameras.push(le)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){f=n.getBinding();let ge=f.getDepthInformation(Ae[0]);ge&&ge.isValid&&ge.texture&&g.init(ge,s.renderState)}if(Re&&Re.includes("camera-access")&&T){e.state.unbindTexture(),f=n.getBinding();for(let ge=0;ge<Ae.length;ge++){let He=Ae[ge].camera;if(He){let Qe=y[He];Qe||(Qe=new wa,y[He]=Qe);let le=f.getCameraImage(He);Qe.sourceTexture=le}}}}for(let Ae=0;Ae<M.length;Ae++){let ze=A[Ae],Re=M[Ae];ze!==null&&Re!==void 0&&Re.update(ze,we,c||a)}ee&&ee(re,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),x=null}let Oe=new sp;Oe.setAnimationLoop(Te),this.setAnimationLoop=function(re){ee=re},this.dispose=function(){}}},av=new Ut,pp=new bt;pp.set(-1,0,0,0,1,0,0,0,1);function ov(i,e){function t(g,y){g.matrixAutoUpdate===!0&&g.updateMatrix(),y.value.copy(g.matrix)}function n(g,y){y.color.getRGB(g.fogColor.value,yu(i)),y.isFog?(g.fogNear.value=y.near,g.fogFar.value=y.far):y.isFogExp2&&(g.fogDensity.value=y.density)}function s(g,y,_,R,v){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(g,y):y.isMeshLambertMaterial?(r(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(g,y),f(g,y)):y.isMeshPhongMaterial?(r(g,y),d(g,y),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(g,y),u(g,y),y.isMeshPhysicalMaterial&&p(g,y,v)):y.isMeshMatcapMaterial?(r(g,y),x(g,y)):y.isMeshDepthMaterial?r(g,y):y.isMeshDistanceMaterial?(r(g,y),T(g,y)):y.isMeshNormalMaterial?r(g,y):y.isLineBasicMaterial?(a(g,y),y.isLineDashedMaterial&&o(g,y)):y.isPointsMaterial?l(g,y,_,R):y.isSpriteMaterial?c(g,y):y.isShadowMaterial?(g.color.value.copy(y.color),g.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(g,y){g.opacity.value=y.opacity,y.color&&g.diffuse.value.copy(y.color),y.emissive&&g.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.bumpMap&&(g.bumpMap.value=y.bumpMap,t(y.bumpMap,g.bumpMapTransform),g.bumpScale.value=y.bumpScale,y.side===Dn&&(g.bumpScale.value*=-1)),y.normalMap&&(g.normalMap.value=y.normalMap,t(y.normalMap,g.normalMapTransform),g.normalScale.value.copy(y.normalScale),y.side===Dn&&g.normalScale.value.negate()),y.displacementMap&&(g.displacementMap.value=y.displacementMap,t(y.displacementMap,g.displacementMapTransform),g.displacementScale.value=y.displacementScale,g.displacementBias.value=y.displacementBias),y.emissiveMap&&(g.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,g.emissiveMapTransform)),y.specularMap&&(g.specularMap.value=y.specularMap,t(y.specularMap,g.specularMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest);let _=e.get(y),R=_.envMap,v=_.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pp),g.reflectivity.value=y.reflectivity,g.ior.value=y.ior,g.refractionRatio.value=y.refractionRatio),y.lightMap&&(g.lightMap.value=y.lightMap,g.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,g.lightMapTransform)),y.aoMap&&(g.aoMap.value=y.aoMap,g.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,g.aoMapTransform))}function a(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform))}function o(g,y){g.dashSize.value=y.dashSize,g.totalSize.value=y.dashSize+y.gapSize,g.scale.value=y.scale}function l(g,y,_,R){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.size.value=y.size*_,g.scale.value=R*.5,y.map&&(g.map.value=y.map,t(y.map,g.uvTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function c(g,y){g.diffuse.value.copy(y.color),g.opacity.value=y.opacity,g.rotation.value=y.rotation,y.map&&(g.map.value=y.map,t(y.map,g.mapTransform)),y.alphaMap&&(g.alphaMap.value=y.alphaMap,t(y.alphaMap,g.alphaMapTransform)),y.alphaTest>0&&(g.alphaTest.value=y.alphaTest)}function d(g,y){g.specular.value.copy(y.specular),g.shininess.value=Math.max(y.shininess,1e-4)}function f(g,y){y.gradientMap&&(g.gradientMap.value=y.gradientMap)}function u(g,y){g.metalness.value=y.metalness,y.metalnessMap&&(g.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,g.metalnessMapTransform)),g.roughness.value=y.roughness,y.roughnessMap&&(g.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,g.roughnessMapTransform)),y.envMap&&(g.envMapIntensity.value=y.envMapIntensity)}function p(g,y,_){g.ior.value=y.ior,y.diffuseRoughness>0&&(g.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),y.sheen>0&&(g.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),g.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(g.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,g.sheenColorMapTransform)),y.sheenRoughnessMap&&(g.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,g.sheenRoughnessMapTransform))),y.clearcoat>0&&(g.clearcoat.value=y.clearcoat,g.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(g.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,g.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(g.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Dn&&g.clearcoatNormalScale.value.negate())),y.dispersion>0&&(g.dispersion.value=y.dispersion),y.retroreflectivity>0&&(g.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(g.iridescence.value=y.iridescence,g.iridescenceIOR.value=y.iridescenceIOR,g.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(g.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,g.iridescenceMapTransform)),y.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),y.transmission>0&&(g.transmission.value=y.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),y.transmissionMap&&(g.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,g.transmissionMapTransform)),g.thickness.value=y.thickness,y.thicknessMap&&(g.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=y.attenuationDistance,g.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(g.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(g.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=y.specularIntensity,g.specularColor.value.copy(y.specularColor),y.specularColorMap&&(g.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,g.specularColorMapTransform)),y.specularIntensityMap&&(g.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,y){y.matcap&&(g.matcap.value=y.matcap)}function T(g,y){let _=e.get(y).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function a(_,R){let v=R.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,R){let v=s[_.id];v===void 0&&(x(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let M=R.program;n.updateUBOMapping(_,M);let A=e.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let R=i.createBuffer(),v=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],v=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,m=v.length;A<m;A++){let w=v[A];if(Array.isArray(w))for(let N=0,E=w.length;N<E;N++)d(w[N],A,N,M);else d(w,A,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,R,v,M){if(u(_,R,v,M)===!0){let A=_.__offset,m=_.value;if(Array.isArray(m)){let w=0;for(let N=0;N<m.length;N++){let E=m[N],I=T(E,!0);f(E,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function f(_,R,v){typeof _=="number"||typeof _=="boolean"?R[v]=_:_.isMatrix3?(R[v]=_.elements[0],R[v+1]=_.elements[1],R[v+2]=_.elements[2],R[v+3]=0,R[v+4]=_.elements[3],R[v+5]=_.elements[4],R[v+6]=_.elements[5],R[v+7]=0,R[v+8]=_.elements[6],R[v+9]=_.elements[7],R[v+10]=_.elements[8],R[v+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-v),v):_.toArray(R,v)}function u(_,R,v,M){let A=_.value,m=R+"_"+v;if(Array.isArray(A)){M[m]===void 0&&(M[m]=[]);let w=M[m],N=!1;for(let E=0;E<A.length;E++)p(A[E],w,E)===!0&&(N=!0);return N}return p(A,M,m)}function p(_,R,v){if(R[v]===void 0)return typeof _=="number"||typeof _=="boolean"?R[v]=_:ArrayBuffer.isView(_)?R[v]=_.slice():R[v]=_.clone(),!0;{let M=R[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return R[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function x(_){let R=_.uniforms,v=0,M=16;for(let m=0,w=R.length;m<w;m++){let N=Array.isArray(R[m])?R[m]:[R[m]];for(let E=0,I=N.length;E<I;E++){let U=N[E],B=Array.isArray(U.value)?U.value:[U.value],S=Array.isArray(R[m])||Array.isArray(U.value),H=v;for(let F=0,Z=B.length;F<Z;F++){let q=B[F],te=T(q,S),ee=v%M,Te=ee%te.boundary,Oe=ee+Te;v+=Te,Oe!==0&&M-Oe<te.storage&&(v+=M-Oe),F===0&&(H=v),v+=te.storage}let G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((v-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let A=v%M;return A>0&&(v+=M-A),_.__size=v,_.__cache={},this}function T(_,R){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let R=_.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function y(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:y}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function hv(){return wi===null&&(wi=new ws(cv,16,16,rs,gi),wi.name="DFG_LUT",wi.minFilter=xn,wi.magFilter=xn,wi.wrapS=yi,wi.wrapT=yi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Rc=class{constructor(e={}){let{canvas:t=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let T=p,g=new Set([Yl,ql,Xl]),y=new Set([On,mi,Dr,Fs,Gl,Vl]),_=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,A=null,m=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,U=null,B=null,S=null,H=null;this._outputColorSpace=mn;let G=0,F=0,Z=null,q=-1,te=null,ee=new Jt,Te=new Jt,Oe=null,re=new ut(0),we=0,Ae=t.width,ze=t.height,Re=1,et=null,Ke=null,ge=new Jt(0,0,Ae,ze),He=new Jt(0,0,Ae,ze),Qe=!1,le=new ji,xe=new dl,ve=!1,Le=!1,Fe=new Ut,ct=new V,je=new Jt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function pt(){return Z===null?Re:1}let k=n;function X(C,W){return t.getContext(C,W)}let K,ue,Y,Ve,_e,Me,P,b,$,ye,ie,Se,be,he,fe,De,z,pe,de,ke,Ue,Be,it;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",ae,!1),k===null){let W="webgl2";if(k=X(W,C),k===null)throw X(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(C){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),xt("WebGLRenderer: "+C.message),C}function yt(){K=new My(k),K.init(),Ue=new iv(k,K),ue=new hy(k,K,e,Ue),Y=new tv(k,K),ue.reversedDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),B=k.createFramebuffer(),S=k.createFramebuffer(),H=k.createFramebuffer(),Ve=new wy(k),_e=new H_,Me=new nv(k,K,Y,_e,ue,Ue,Ve),P=new vy(E),b=new T0(k),Be=new ly(k,b),$=new Sy(k,b,Ve,Be),ye=new Ty(k,$,b,Be,Ve),pe=new Ey(k,ue,Me),fe=new uy(_e),ie=new z_(E,P,K,ue,Be,fe),Se=new ov(E,_e),be=new V_,he=new Z_(K),z=new oy(E,P,Y,ye,x,l),De=new ev(E,ye,ue),it=new lv(k,Ve,ue,Y),de=new cy(k,K,Ve),ke=new by(k,K,Ve),Ve.programs=ie.programs,E.capabilities=ue,E.extensions=K,E.properties=_e,E.renderLists=be,E.shadowMap=De,E.state=Y,E.info=Ve}T!==On&&(N=new Ry(T,t.width,t.height,o,s,r));let Ne=new Fu(E,k);this.xr=Ne,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(C){C!==void 0&&(Re=C,this.setSize(Ae,ze,!1))},this.getSize=function(C){return C.set(Ae,ze)},this.setSize=function(C,W,oe=!0){if(Ne.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=C,ze=W,t.width=Math.floor(C*Re),t.height=Math.floor(W*Re),oe===!0&&(t.style.width=C+"px",t.style.height=W+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Ae*Re,ze*Re).floor()},this.setDrawingBufferSize=function(C,W,oe){Ae=C,ze=W,Re=oe,t.width=Math.floor(C*oe),t.height=Math.floor(W*oe),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(T===On){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ee)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,W,oe,J){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,W,oe,J),Y.viewport(ee.copy(ge).multiplyScalar(pt()).round())},this.getScissor=function(C){return C.copy(He)},this.setScissor=function(C,W,oe,J){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,W,oe,J),Y.scissor(Te.copy(He).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(C){Y.setScissorTest(Qe=C)},this.setOpaqueSort=function(C){et=C},this.setTransparentSort=function(C){Ke=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,oe=!0){let J=0;if(C){let se=!1;if(Z!==null){let Xe=Z.texture.format;se=g.has(Xe)}if(se){let Xe=Z.texture.type,nt=y.has(Xe),qe=z.getClearColor(),Ze=z.getClearAlpha(),rt=qe.r,St=qe.g,Rt=qe.b;nt?(_[0]=rt,_[1]=St,_[2]=Rt,_[3]=Ze,k.clearBufferuiv(k.COLOR,0,_)):(R[0]=rt,R[1]=St,R[2]=Rt,R[3]=Ze,k.clearBufferiv(k.COLOR,0,R))}else J|=k.COLOR_BUFFER_BIT}W&&(J|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(J|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&k.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),z.dispose(),be.dispose(),he.dispose(),Me.dispose(),_e.dispose(),P.dispose(),ye.dispose(),$.dispose(),Be.dispose(),it.dispose(),ie.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Ye),Ne.removeEventListener("sessionend",We),Ce.stop()};function ht(C){C.preventDefault(),pa("WebGLRenderer: Context Lost."),I=!0}function ne(){pa("WebGLRenderer: Context Restored."),I=!1;let C=Ve.autoReset,W=De.enabled,oe=De.autoUpdate,J=De.needsUpdate,se=De.type;yt(),Ve.autoReset=C,De.enabled=W,De.autoUpdate=oe,De.needsUpdate=J,De.type=se}function ae(C){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function h(C){let W=C.target;W.removeEventListener("dispose",h),D(W)}function D(C){L(C),_e.remove(C)}function L(C){let W=_e.get(C).programs;W!==void 0&&(W.forEach(function(oe){ie.releaseProgram(oe)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,oe,J,se,Xe){W===null&&(W=ft);let nt=se.isMesh&&se.matrixWorld.determinantAffine()<0,qe=Ys(C,W,oe,J,se);Y.setMaterial(J,nt);let Ze=oe.index,rt=1;if(J.wireframe===!0){if(Ze=$.getWireframeAttribute(oe),Ze===void 0)return;rt=2}let St=oe.drawRange,Rt=oe.attributes.position,at=St.start*rt,Lt=(St.start+St.count)*rt;Xe!==null&&(at=Math.max(at,Xe.start*rt),Lt=Math.min(Lt,(Xe.start+Xe.count)*rt)),Ze!==null?(at=Math.max(at,0),Lt=Math.min(Lt,Ze.count)):Rt!=null&&(at=Math.max(at,0),Lt=Math.min(Lt,Rt.count));let rn=Lt-at;if(rn<0||rn===1/0)return;Be.setup(se,J,qe,oe,Ze);let Wt,Ht=de;if(Ze!==null&&(Wt=b.get(Ze),Ht=ke,Ht.setIndex(Wt)),se.isMesh)J.wireframe===!0?(Y.setLineWidth(J.wireframeLinewidth*pt()),Ht.setMode(k.LINES)):Ht.setMode(k.TRIANGLES);else if(se.isLine){let Sn=J.linewidth;Sn===void 0&&(Sn=1),Y.setLineWidth(Sn*pt()),se.isLineSegments?Ht.setMode(k.LINES):se.isLineLoop?Ht.setMode(k.LINE_LOOP):Ht.setMode(k.LINE_STRIP)}else se.isPoints?Ht.setMode(k.POINTS):se.isSprite&&Ht.setMode(k.TRIANGLES);if(se.isBatchedMesh)if(K.get("WEBGL_multi_draw"))Ht.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let Sn=se._multiDrawStarts,ot=se._multiDrawCounts,In=se._multiDrawCount,Bt=Ze?b.get(Ze).bytesPerElement:1,xs=_e.get(J).currentProgram.getUniforms();for(let bn=0;bn<In;bn++)xs.setValue(k,"_gl_DrawID",bn),Ht.render(Sn[bn]/Bt,ot[bn])}else if(se.isInstancedMesh)Ht.renderInstances(at,rn,se.count);else if(oe.isInstancedBufferGeometry){let Sn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ot=Math.min(oe.instanceCount,Sn);Ht.renderInstances(at,rn,ot)}else Ht.render(at,rn)};function O(C,W,oe,J){U!==null&&C.isNodeMaterial&&U.setObject(J,C),ve===!0&&fe.setState(C,oe,!1),C.transparent===!0&&C.side===Zn&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,vn(C,W,J),C.side=is,C.needsUpdate=!0,vn(C,W,J),C.side=Zn):vn(C,W,J)}this.compile=function(C,W,oe=null){oe===null&&(oe=C),U!==null&&U.renderStart(C,W,oe),A=he.get(oe),A.init(W),w.push(A),oe.traverseVisible(function(se){se.isLight&&se.layers.test(W.layers)&&(A.pushLight(se),se.castShadow&&A.pushShadow(se))}),C!==oe&&C.traverseVisible(function(se){se.isLight&&se.layers.test(W.layers)&&(A.pushLight(se),se.castShadow&&A.pushShadow(se))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),Le=this.localClippingEnabled,ve=fe.init(this.clippingPlanes,Le),ve===!0&&fe.setGlobalState(this.clippingPlanes,W),U!==null&&De.render(A.state.shadowsArray,oe,W);let J=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Xe=se.material;if(Xe)if(Array.isArray(Xe))for(let nt=0;nt<Xe.length;nt++){let qe=Xe[nt];O(qe,oe,W,se),J.add(qe)}else O(Xe,oe,W,se),J.add(Xe)}),A=w.pop(),U!==null&&U.renderEnd(),J},this.compileAsync=function(C,W,oe=null){let J=this.compile(C,W,oe);return new Promise(se=>{function Xe(){if(J.forEach(function(nt){let Ze=_e.get(nt).currentProgram;(Ze===void 0||Ze.isReady())&&J.delete(nt)}),J.size===0){se(C);return}setTimeout(Xe,10)}K.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let j=null;function me(C){j&&j(C)}function Ye(){Ce.stop()}function We(){Ce.start()}let Ce=new sp;Ce.setAnimationLoop(me),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(C){j=C,Ne.setAnimationLoop(C),C===null?Ce.stop():Ce.start()},Ne.addEventListener("sessionstart",Ye),Ne.addEventListener("sessionend",We),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(C,W);let oe=Ne.enabled===!0&&Ne.isPresenting===!0,J=N!==null&&(Z===null||oe)&&N.begin(E,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(W),W=Ne.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,W,Z),A=he.get(C,w.length),A.init(W),A.state.textureUnits=Me.getTextureUnits(),w.push(A),Fe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?xe.setFromArrayCamera(W):le.setFromProjectionMatrix(Fe,ti,W.reversedDepth),Le=this.localClippingEnabled,ve=fe.init(this.clippingPlanes,Le),M=be.get(C,m.length),M.init(),m.push(M),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let nt=E.xr.getDepthSensingMesh();nt!==null&&dt(nt,W,-1/0,E.sortObjects)}dt(C,W,0,E.sortObjects),M.finish(),U!==null&&U.updateLights(A.state.lightsArray),E.sortObjects===!0&&M.sort(et,Ke),Mt=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Mt&&z.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),ve===!0&&fe.beginShadows();let se=A.state.shadowsArray;if(De.render(se,C,W),ve===!0&&fe.endShadows(),(J&&N.hasRenderPass())===!1){let nt=M.opaque,qe=M.transmissive;if(A.setupLights(),W.isArrayCamera){let Ze=W.cameras;if(qe.length>0)for(let rt=0,St=Ze.length;rt<St;rt++){let Rt=Ze[rt];Ie(nt,qe,C,Rt)}Mt&&z.render(C);for(let rt=0,St=Ze.length;rt<St;rt++){let Rt=Ze[rt];Ee(M,C,Rt,Rt.viewport)}}else qe.length>0&&Ie(nt,qe,C,W),Mt&&z.render(C),Ee(M,C,W)}Z!==null&&F===0&&(Me.updateMultisampleRenderTarget(Z),Me.updateRenderTargetMipmap(Z)),J&&N.end(E),C.isScene===!0&&C.onAfterRender(E,C,W),Be.resetDefaultState(),q=-1,te=null,w.pop(),w.length>0?(A=w[w.length-1],Me.setTextureUnits(A.state.textureUnits),ve===!0&&fe.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,U!==null&&U.renderEnd()};function dt(C,W,oe,J){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){let nt=W.isArrayCamera?xe:le;if(!C.frustumCulled||C.intersectsFrustum(nt)){J&&je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Fe);let qe=ye.update(C),Ze=C.material;Ze.visible&&M.push(C,qe,Ze,oe,je.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let nt=W.isArrayCamera?xe:le;if(!C.frustumCulled||C.intersectsFrustum(nt)){let qe=ye.update(C),Ze=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),je.copy(C.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),je.copy(qe.boundingSphere.center)),je.applyMatrix4(C.matrixWorld).applyMatrix4(Fe)),Array.isArray(Ze)){let rt=qe.groups;for(let St=0,Rt=rt.length;St<Rt;St++){let at=rt[St],Lt=Ze[at.materialIndex];Lt&&Lt.visible&&M.push(C,qe,Lt,oe,je.z,at,W)}}else Ze.visible&&M.push(C,qe,Ze,oe,je.z,null,W)}}}let Xe=C.children;for(let nt=0,qe=Xe.length;nt<qe;nt++)dt(Xe[nt],W,oe,J)}function Ee(C,W,oe,J){let{opaque:se,transmissive:Xe,transparent:nt}=C;A.setupLightsView(oe),ve===!0&&fe.setGlobalState(E.clippingPlanes,oe),J&&Y.viewport(ee.copy(J)),se.length>0&&st(se,W,oe),Xe.length>0&&st(Xe,W,oe),nt.length>0&&st(nt,W,oe),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Ie(C,W,oe,J){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){let at=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new Xn(1,1,{generateMipmaps:!0,type:at?gi:On,minFilter:zi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Xe=A.state.transmissionRenderTarget[J.id],nt=J.viewport||ee;Xe.setSize(nt.z*E.transmissionResolutionScale,nt.w*E.transmissionResolutionScale);let qe=E.getRenderTarget(),Ze=E.getActiveCubeFace(),rt=E.getActiveMipmapLevel();E.setRenderTarget(Xe),E.getClearColor(re),we=E.getClearAlpha(),we<1&&E.setClearColor(16777215,.5),E.clear(),Mt&&z.render(oe);let St=E.toneMapping;E.toneMapping=bi;let Rt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),ve===!0&&fe.setGlobalState(E.clippingPlanes,J),st(C,oe,J),Me.updateMultisampleRenderTarget(Xe),Me.updateRenderTargetMipmap(Xe),K.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Lt=0,rn=W.length;Lt<rn;Lt++){let Wt=W[Lt],{object:Ht,geometry:Sn,material:ot,group:In}=Wt;if(ot.side===Zn&&Ht.layers.test(J.layers)){let Bt=ot.side;ot.side=Dn,ot.needsUpdate=!0,mt(Ht,oe,J,Sn,ot,In),ot.side=Bt,ot.needsUpdate=!0,at=!0}}at===!0&&(Me.updateMultisampleRenderTarget(Xe),Me.updateRenderTargetMipmap(Xe))}E.setRenderTarget(qe,Ze,rt),E.setClearColor(re,we),Rt!==void 0&&(J.viewport=Rt),E.toneMapping=St}function st(C,W,oe){let J=W.isScene===!0?W.overrideMaterial:null;for(let se=0,Xe=C.length;se<Xe;se++){let nt=C[se],{object:qe,geometry:Ze,group:rt}=nt,St=nt.material;St.allowOverride===!0&&J!==null&&(St=J),qe.layers.test(oe.layers)&&mt(qe,W,oe,Ze,St,rt)}}function mt(C,W,oe,J,se,Xe){U!==null&&se.isNodeMaterial&&U.setObject(C,se),C.onBeforeRender(E,W,oe,J,se,Xe),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(E,W,oe,J,C,Xe),se.transparent===!0&&se.side===Zn&&se.forceSinglePass===!1?(se.side=Dn,se.needsUpdate=!0,E.renderBufferDirect(oe,W,J,se,C,Xe),se.side=is,se.needsUpdate=!0,E.renderBufferDirect(oe,W,J,se,C,Xe),se.side=Zn):E.renderBufferDirect(oe,W,J,se,C,Xe),C.onAfterRender(E,W,oe,J,se,Xe)}function Kt(C){let W=0;for(let oe of C)oe.texture!==null&&W++;return W}function vn(C,W,oe){W.isScene!==!0&&(W=ft);let J=_e.get(C),se=A.state.lights,Xe=A.state.shadowsArray,nt=se.state.version,qe=ie.getParameters(C,se.state,Xe,W,oe,A.state.lightProbeGridArray),Ze=ie.getProgramCacheKey(qe),rt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let St=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=P.get(C.envMap||J.environment,St),J.envMapRotation=J.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,rt===void 0&&(C.addEventListener("dispose",h),rt=new Map,J.programs=rt,J.programVariants=new Map);let Rt=rt.get(Ze);if(Rt!==void 0){if(J.currentProgram===Rt&&J.lightsStateVersion===nt)return jt(C,qe),Rt}else qe.uniforms=ie.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,oe,qe),C.onBeforeCompile(qe,E),Rt=ie.acquireProgram(qe,Ze),rt.set(Ze,Rt),J.uniforms=qe.uniforms;let at=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=fe.uniform),jt(C,qe),J.needsLights=gs(C),J.lightsStateVersion=nt,J.needsLights&&(at.ambientLightColor.value=se.state.ambient,at.lightProbe.value=se.state.probe,at.sunLights.value=se.state.sun,at.sunLightShadows.value=se.state.sunShadow,at.directionalLights.value=se.state.directional,at.directionalLightShadows.value=se.state.directionalShadow,at.spotLights.value=se.state.spot,at.spotLightShadows.value=se.state.spotShadow,at.rectAreaLights.value=se.state.rectArea,at.ltc_1.value=se.state.rectAreaLTC1,at.ltc_2.value=se.state.rectAreaLTC2,at.pointLights.value=se.state.point,at.pointLightShadows.value=se.state.pointShadow,at.hemisphereLights.value=se.state.hemi,at.sunShadowMatrix.value=se.state.sunShadowMatrix,at.sunShadowCascade.value=se.state.sunShadowCascade,at.directionalShadowMatrix.value=se.state.directionalShadowMatrix,at.spotLightMatrix.value=se.state.spotLightMatrix,at.spotLightMap.value=se.state.spotLightMap,at.pointShadowMatrix.value=se.state.pointShadowMatrix),J.numLightProbeGrids=Kt(A.state.lightProbeGridArray),J.currentProgram=Rt,J.uniformsList=null,Rt}function Qn(C,W,oe,J,se){let Xe=_e.get(C),nt=Xe.currentProgram.id+","+J+","+se,qe=Xe.programVariants.get(nt);return qe===void 0?(qe=vn(C,W,oe),Xe.programVariants.set(nt,qe)):(Xe.currentProgram=qe,Xe.uniformsList=null,Xe.outputColorSpace=J,Xe.toneMapping=se),qe}function li(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Nr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function jt(C,W){let oe=_e.get(C);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Ys(C,W,oe,J,se){W.isScene!==!0&&(W=ft),Me.resetTextureUnits();let Xe=W.fog,nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,qe=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Dt.workingColorSpace,Ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,rt=P.get(J.envMap||nt,Ze),St=J.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Rt=!!oe.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),at=!!oe.morphAttributes.position,Lt=!!oe.morphAttributes.normal,rn=!!oe.morphAttributes.color,Wt=bi;J.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Wt=E.toneMapping);let Ht=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Sn=Ht!==void 0?Ht.length:0,ot=_e.get(J),In=A.state.lights;if(ve===!0&&(Le===!0||C!==te)){let Qt=C===te&&J.id===q;fe.setState(J,C,Qt)}let Bt=!1,xs=!1;J.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==In.state.version||se.isBatchedMesh&&ot.batching===!1||!se.isBatchedMesh&&ot.batching===!0||se.isBatchedMesh&&ot.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ot.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ot.instancing===!1||!se.isInstancedMesh&&ot.instancing===!0||se.isSkinnedMesh&&ot.skinning===!1||!se.isSkinnedMesh&&ot.skinning===!0||se.isInstancedMesh&&ot.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ot.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ot.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ot.instancingMorph===!1&&se.morphTexture!==null||ot.envMap!==rt||J.fog===!0&&ot.fog!==Xe||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==fe.numPlanes||ot.numIntersection!==fe.numIntersection)||ot.vertexAlphas!==St||ot.vertexTangents!==Rt||ot.morphTargets!==at||ot.morphNormals!==Lt||ot.morphColors!==rn||ot.morphTargetsCount!==Sn||ot.numLightProbeGrids!==Kt(A.state.lightProbeGridArray)?Bt=!0:(ot.outputColorSpace!==qe||ot.toneMapping!==Wt)&&(xs=!0):(Bt=!0,ot.__version=J.version);let bn=ot.currentProgram;(Bt===!0||xs===!0)&&(bn=xs===!0?Qn(J,W,se,qe,Wt):vn(J,W,se),U&&J.isNodeMaterial&&U.onUpdateProgram(J,bn,ot));let Mo=!1,qi=!1,ys=!1,Ft=bn.getUniforms(),Mn=ot.uniforms;if(Y.useProgram(bn.program)&&(Mo=!0,qi=!0,ys=!0),J.id!==q&&(q=J.id,qi=!0),Mo||te!==C){Y.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ft.setValue(k,"projectionMatrix",C.projectionMatrix),Ft.setValue(k,"viewMatrix",C.matrixWorldInverse);let fn=Ft.map.cameraPosition;fn!==void 0&&fn.setValue(k,ct.setFromMatrixPosition(C.matrixWorld)),ue.logarithmicDepthBuffer&&Ft.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ft.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),te!==C&&(te=C,qi=!0,ys=!0)}if(ot.needsLights&&(In.state.sunShadowMap.length>0&&Ft.setValue(k,"sunShadowMap",In.state.sunShadowMap,Me),In.state.directionalShadowMap.length>0&&Ft.setValue(k,"directionalShadowMap",In.state.directionalShadowMap,Me),In.state.spotShadowMap.length>0&&Ft.setValue(k,"spotShadowMap",In.state.spotShadowMap,Me),In.state.pointShadowMap.length>0&&Ft.setValue(k,"pointShadowMap",In.state.pointShadowMap,Me)),se.isSkinnedMesh){Ft.setOptional(k,se,"bindMatrix"),Ft.setOptional(k,se,"bindMatrixInverse");let Qt=se.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ft.setValue(k,"boneTexture",Qt.boneTexture,Me))}se.isBatchedMesh&&(Ft.setOptional(k,se,"batchingTexture"),Ft.setValue(k,"batchingTexture",se._matricesTexture,Me),Ft.setOptional(k,se,"batchingIdTexture"),Ft.setValue(k,"batchingIdTexture",se._indirectTexture,Me),Ft.setOptional(k,se,"batchingColorTexture"),se._colorsTexture!==null&&Ft.setValue(k,"batchingColorTexture",se._colorsTexture,Me));let ci=oe.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&pe.update(se,oe,bn),(qi||ot.receiveShadow!==se.receiveShadow)&&(ot.receiveShadow=se.receiveShadow,Ft.setValue(k,"receiveShadow",se.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Mn.envMapIntensity.value=W.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=hv()),qi){if(Ft.setValue(k,"toneMappingExposure",E.toneMappingExposure),ot.needsLights&&Un(Mn,ys),Xe&&J.fog===!0&&Se.refreshFogUniforms(Mn,Xe),Se.refreshMaterialUniforms(Mn,J,Re,ze,A.state.transmissionRenderTarget[C.id]),ot.needsLights&&ot.numLightProbeGrids>0){let Qt=v,fn=0;for(let Ci of A.state.lightProbeGridArray)Ci.texture!==null&&(Qt.textures[fn]=Ci.texture,Qt.min[fn]=Ci.boundingBox.min,Qt.max[fn]=Ci.boundingBox.max,Qt.resolution[fn]=Ci.resolution,fn++);for(let Ci in Qt)Qt[Ci].length=fn;Mn.probesSH.value=Qt.textures,Mn.probesMin.value=Qt.min,Mn.probesMax.value=Qt.max,Mn.probesResolution.value=Qt.resolution}Nr.upload(k,li(ot),Mn,Me)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Nr.upload(k,li(ot),Mn,Me),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ft.setValue(k,"center",se.center),Ft.setValue(k,"modelViewMatrix",se.modelViewMatrix),Ft.setValue(k,"normalMatrix",se.normalMatrix),Ft.setValue(k,"modelMatrix",se.matrixWorld),J.uniformsGroups!==void 0){let Qt=J.uniformsGroups;for(let fn=0,Ci=Qt.length;fn<Ci;fn++){let id=Qt[fn];it.update(id,bn),it.bind(id,bn)}}return bn}function Un(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function gs(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,W,oe){let J=_e.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),_e.get(C.texture).__webglTexture=W,_e.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:oe,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let oe=_e.get(C);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,oe=0){Z=C,G=W,F=oe;let J=null,se=!1,Xe=!1;if(C){let qe=_e.get(C);if(qe.__useDefaultFramebuffer!==void 0){Y.bindFramebuffer(k.FRAMEBUFFER,qe.__webglFramebuffer),ee.copy(C.viewport),Te.copy(C.scissor),Oe=C.scissorTest,Y.viewport(ee),Y.scissor(Te),Y.setScissorTest(Oe),q=-1;return}else if(qe.__webglFramebuffer===void 0)Me.setupRenderTarget(C);else if(qe.__hasExternalTextures)Me.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let St=C.depthTexture;if(qe.__boundDepthTexture!==St){if(St!==null&&_e.has(St)&&(C.width!==St.image.width||C.height!==St.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(C)}}let Ze=C.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Xe=!0);let rt=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(rt[W])?J=rt[W][oe]:J=rt[W],se=!0):C.samples>0&&Me.useMultisampledRTT(C)===!1?J=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(rt)?J=rt[oe]:J=rt,ee.copy(C.viewport),Te.copy(C.scissor),Oe=C.scissorTest}else ee.copy(ge).multiplyScalar(Re).floor(),Te.copy(He).multiplyScalar(Re).floor(),Oe=Qe;if(oe!==0&&(J=B),Y.bindFramebuffer(k.FRAMEBUFFER,J)&&Y.drawBuffers(C,J),Y.viewport(ee),Y.scissor(Te),Y.setScissorTest(Oe),se){let qe=_e.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,qe.__webglTexture,oe)}else if(Xe){let qe=W;for(let Ze=0;Ze<C.textures.length;Ze++){let rt=_e.get(C.textures[Ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ze,rt.__webglTexture,oe,qe)}}else if(C!==null&&oe!==0){let qe=_e.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,oe)}q=-1};function $s(C){let W=_e.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=ue.textureFormatReadable(C.format),W.__typeReadable=ue.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,oe,J,se,Xe,nt,qe=0){if(!(C&&C.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){Y.bindFramebuffer(k.FRAMEBUFFER,Ze);try{let rt=C.textures[qe],St=rt.format,Rt=rt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe);let at=$s(rt);if(at.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-J&&oe>=0&&oe<=C.height-se&&k.readPixels(W,oe,J,se,Ue.convert(St),Ue.convert(Rt),Xe)}finally{let rt=Z!==null?_e.get(Z).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(C,W,oe,J,se,Xe,nt,qe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&nt!==void 0&&(Ze=Ze[nt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(W>=0&&W<=C.width-J&&oe>=0&&oe<=C.height-se){Y.bindFramebuffer(k.FRAMEBUFFER,Ze);let rt=C.textures[qe],St=rt.format,Rt=rt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+qe);let at=$s(rt);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,Xe.byteLength,k.STREAM_READ),k.readPixels(W,oe,J,se,Ue.convert(St),Ue.convert(Rt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let rn=Z!==null?_e.get(Z).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,rn);let Wt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await bf(k,Wt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Xe),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Lt),k.deleteSync(Wt),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,oe=0){let J=Math.pow(2,-oe),se=Math.floor(C.image.width*J),Xe=Math.floor(C.image.height*J),nt=W!==null?W.x:0,qe=W!==null?W.y:0;Me.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,oe,0,0,nt,qe,se,Xe),Y.unbindTexture()},this.copyTextureToTexture=function(C,W,oe=null,J=null,se=0,Xe=0){let nt,qe,Ze,rt,St,Rt,at,Lt,rn,Wt=C.isCompressedTexture?C.mipmaps[Xe]:C.image;if(oe!==null)nt=oe.max.x-oe.min.x,qe=oe.max.y-oe.min.y,Ze=oe.isBox3?oe.max.z-oe.min.z:1,rt=oe.min.x,St=oe.min.y,Rt=oe.isBox3?oe.min.z:0;else{let Ft=Math.pow(2,-se);nt=Math.floor(Wt.width*Ft),qe=Math.floor(Wt.height*Ft),C.isDataArrayTexture?Ze=Wt.depth:C.isData3DTexture?Ze=Math.floor(Wt.depth*Ft):Ze=1,rt=0,St=0,Rt=0}J!==null?(at=J.x,Lt=J.y,rn=J.z):(at=0,Lt=0,rn=0);let Ht=Ue.convert(W.format),Sn=Ue.convert(W.type),ot;W.isData3DTexture?(Me.setTexture3D(W,0),ot=k.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Me.setTexture2DArray(W,0),ot=k.TEXTURE_2D_ARRAY):(Me.setTexture2D(W,0),ot=k.TEXTURE_2D),Y.activeTexture(k.TEXTURE0),Y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),Y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Y.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);let In=Y.getParameter(k.UNPACK_ROW_LENGTH),Bt=Y.getParameter(k.UNPACK_IMAGE_HEIGHT),xs=Y.getParameter(k.UNPACK_SKIP_PIXELS),bn=Y.getParameter(k.UNPACK_SKIP_ROWS),Mo=Y.getParameter(k.UNPACK_SKIP_IMAGES);Y.pixelStorei(k.UNPACK_ROW_LENGTH,Wt.width),Y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Wt.height),Y.pixelStorei(k.UNPACK_SKIP_PIXELS,rt),Y.pixelStorei(k.UNPACK_SKIP_ROWS,St),Y.pixelStorei(k.UNPACK_SKIP_IMAGES,Rt);let qi=C.isDataArrayTexture||C.isData3DTexture,ys=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Ft=_e.get(C),Mn=_e.get(W),ci=_e.get(Ft.__renderTarget),Qt=_e.get(Mn.__renderTarget);Y.bindFramebuffer(k.READ_FRAMEBUFFER,ci.__webglFramebuffer),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let fn=0;fn<Ze;fn++)qi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(C).__webglTexture,se,Rt+fn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(W).__webglTexture,Xe,rn+fn)),k.blitFramebuffer(rt,St,rt+nt,St+qe,at,Lt,at+nt,Lt+qe,k.DEPTH_BUFFER_BIT,k.NEAREST);Y.bindFramebuffer(k.READ_FRAMEBUFFER,null),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||_e.has(C)){let Ft=_e.get(C),Mn=_e.get(W);Y.bindFramebuffer(k.READ_FRAMEBUFFER,S),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let ci=0;ci<Ze;ci++)qi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,se,Rt+ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,se),ys?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,Xe,rn+ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,Xe),se!==0?k.blitFramebuffer(rt,St,rt+nt,St+qe,at,Lt,at+nt,Lt+qe,k.COLOR_BUFFER_BIT,k.NEAREST):ys?k.copyTexSubImage3D(ot,Xe,at,Lt,rn+ci,rt,St,nt,qe):k.copyTexSubImage2D(ot,Xe,at,Lt,rt,St,nt,qe);Y.bindFramebuffer(k.READ_FRAMEBUFFER,null),Y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ys?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(ot,Xe,at,Lt,rn,nt,qe,Ze,Ht,Sn,Wt.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(ot,Xe,at,Lt,rn,nt,qe,Ze,Ht,Wt.data):k.texSubImage3D(ot,Xe,at,Lt,rn,nt,qe,Ze,Ht,Sn,Wt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Xe,at,Lt,nt,qe,Ht,Sn,Wt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Xe,at,Lt,Wt.width,Wt.height,Ht,Wt.data):k.texSubImage2D(k.TEXTURE_2D,Xe,at,Lt,nt,qe,Ht,Sn,Wt);Y.pixelStorei(k.UNPACK_ROW_LENGTH,In),Y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Bt),Y.pixelStorei(k.UNPACK_SKIP_PIXELS,xs),Y.pixelStorei(k.UNPACK_SKIP_ROWS,bn),Y.pixelStorei(k.UNPACK_SKIP_IMAGES,Mo),Xe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&k.generateMipmap(ot),Y.unbindTexture()},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&Me.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Me.setTextureCube(C,0):C.isData3DTexture?Me.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Me.setTexture2DArray(C,0):Me.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){G=0,F=0,Z=null,Y.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var vt=(i,e,t)=>i<e?e:i>t?t:i,os=(i,e,t)=>i+(e-i)*t,Fr=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Bs=i=>i*i*(3-2*i),Ub=Math.PI*2;function uv(i,e=0,t=0,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)^Math.imul(n|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}var _n=(i,e,t,n)=>uv(i,e,t,n)/4294967296;function ks(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>n+Math.floor(t()*(s-n+1)),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.state=()=>e,t.setState=n=>{e=n>>>0},t}function Lc(i){let e=(n,s)=>_n(n,s,i),t=(n,s)=>{let r=Math.floor(n),a=Math.floor(s),o=Bs(n-r),l=Bs(s-a),c=e(r,a),d=e(r+1,a),f=e(r,a+1),u=e(r+1,a+1);return os(os(c,d,o),os(f,u,o),l)};return t.fbm=(n,s,r=4)=>{let a=0,o=.5,l=1,c=0;for(let d=0;d<r;d++)a+=o*t(n*l,s*l),c+=o,o*=.5,l*=2.03;return a/c},t}var tt=ks(1592594996^Date.now()&65535);function Dc(i){let e=new Int32Array(i),t=new Float64Array(i),n=0;return{get size(){return n},clear(){n=0},push(s,r){if(n>=e.length){let o=new Int32Array(e.length*2),l=new Float64Array(e.length*2);o.set(e),l.set(t),e=o,t=l}let a=n++;for(;a>0;){let o=a-1>>1;if(t[o]<=r)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=s,t[a]=r},pop(){let s=e[0],r=e[--n],a=t[n],o=0;for(;;){let l=2*o+1;if(l>=n||(l+1<n&&t[l+1]<t[l]&&l++,t[l]>=a))break;e[o]=e[l],t[o]=t[l],o=l}return e[o]=r,t[o]=a,s}}}var ce={NONE:0,GRASS:1,CROP:2,BRUSH:3,FOREST:4,TOWN:5,HOUSE:6,ROAD:7,WATER:8,ROCK:9,PAD:10,SAND:11},Xt=[];Xt[ce.GRASS]={k:1,burn:7,I:.55,mext:.62,name:"grass"};Xt[ce.CROP]={k:1.15,burn:6,I:.6,mext:.6,name:"crops"};Xt[ce.BRUSH]={k:.6,burn:15,I:.85,mext:.7,name:"brush"};Xt[ce.FOREST]={k:.36,burn:32,I:1,mext:.75,name:"forest"};Xt[ce.TOWN]={k:.75,burn:9,I:.5,mext:.7,name:"gardens"};Xt[ce.HOUSE]={k:.62,burn:45,I:1.25,mext:.95,name:"buildings"};for(let i of[ce.NONE,ce.ROAD,ce.WATER,ce.ROCK,ce.PAD,ce.SAND])Xt[i]={k:0,burn:0,I:0,mext:1,name:"bare"};var mp={n:[.5,0],s:[.5,1],w:[0,.5],e:[1,.5]};function dv(i,e,t){let n=1e9;for(let s=0;s<t.length-1;s++){let[r,a]=t[s],[o,l]=t[s+1],c=o-r,d=l-a,f=c*c+d*d||1,u=vt(((i-r)*c+(e-a)*d)/f,0,1),p=r+c*u-i,x=a+d*u-e,T=p*p+x*x;T<n&&(n=T)}return Math.sqrt(n)}function gp(i,e){let t=i.size||80,n=i.size||80,s=t*n,r=ks(e*2654435761^5369127),a=Lc(e*7+1),o=Lc(e*13+5),l=Lc(e*31+9),c=i.relief??4,d=i.terrain||"hills",f=(i.axis??r.range(0,180))*Math.PI/180,u=Math.cos(f),p=Math.sin(f),x=i.axisAt??.5,T=t+1,g=new Float32Array(T*(n+1)),y=1e9,_=-1e9;for(let X=0;X<=n;X++)for(let K=0;K<=t;K++){let ue=(a.fbm(K/21,X/21,4)-.45)*2,Y=(K/t-.5)*-p+(X/n-x)*u;d==="ridge"?ue=ue*.55+(1-Bs(vt(Math.abs(Y)/.42,0,1)))*1.5:d==="valley"?ue=ue*.5+Bs(vt(Math.abs(Y)/.45,0,1))*1.6:d==="slope"?ue=ue*.5+(Y+.5)*1.4:d==="flat"&&(ue=ue*.35),g[X*T+K]=ue,y=Math.min(y,ue),_=Math.max(_,ue)}let R=Math.max(.3,_-y)/(d==="flat"?.35:1);for(let X=0;X<g.length;X++)g[X]=.35+(g[X]-y)/R*c;let v=(i.lakes||[]).map(([X,K,ue])=>({x:X*t,y:K*n,r:ue*t})),M=null;if(i.river){let X=mp[i.river.from||"n"],K=mp[i.river.to||"s"],ue=(i.river.a??X[0])*t,Y=(i.river.a2??X[1])*n,Ve=(i.river.b??K[0])*t,_e=(i.river.b2??K[1])*n,Me=[],P=24,b=-(_e-Y),$=Ve-ue,ye=Math.hypot(b,$)||1;for(let fe=0;fe<=P;fe++){let De=fe/P,z=(l(De*3.1,7.3)-.5)*t*.32*(i.river.wiggle??1)*Math.sin(De*Math.PI);Me.push([os(ue,Ve,De)+b/ye*z,os(Y,_e,De)+$/ye*z])}let ie=Me[0],Se=Me[1],be=Me[P],he=Me[P-1];Me.unshift([ie[0]*2-Se[0]-(Se[0]-ie[0])*3,ie[1]*2-Se[1]-(Se[1]-ie[1])*3]),Me.push([be[0]*2-he[0]+(be[0]-he[0])*3,be[1]*2-he[1]+(be[1]-he[1])*3]),M={pts:Me,w:i.river.w??1.4}}for(let X=0;X<=n;X++)for(let K=0;K<=t;K++){let ue=X*T+K,Y=g[ue];for(let Ve of v){let _e=Math.hypot(K-Ve.x,X-Ve.y)/Ve.r;_e<1.25&&(Y=Math.min(Y,os(-1.1,Math.max(Y,.5),Bs(vt((_e-.62)/.63,0,1)))))}if(M){let Ve=dv(K,X,M.pts);Ve<M.w+4&&(Y=Math.min(Y,os(-.9,Math.max(Y,.45),Bs(vt((Ve-M.w)/4,0,1))))),Ve<M.w&&(Y=Math.min(Y,-.9))}g[ue]=Y}let A=new Float32Array(s),m=new Uint8Array(s),w=new Uint8Array(s);for(let X=0;X<n;X++)for(let K=0;K<t;K++){let ue=g[X*T+K],Y=g[X*T+K+1],Ve=g[(X+1)*T+K],_e=g[(X+1)*T+K+1],Me=X*t+K;A[Me]=(ue+Y+Ve+_e)/4,m[Me]=A[Me]<0?ce.WATER:ce.GRASS}let N=(X,K)=>X<0||K<0||X>=t||K>=n?-1:K*t+X,E=X=>m[X]===ce.WATER&&!w[X],I=X=>{let K=X%t,ue=X/t|0,Y=0;for(let[Ve,_e]of[[1,0],[0,1],[-1,0],[0,-1]]){let Me=N(K+Ve,ue+_e);Me>=0&&(Y=Math.max(Y,Math.abs(A[Me]-A[X])))}return Y},U=(X,K)=>{let ue=-1,Y=1e9;for(let Ve=Math.max(0,(K|0)-14);Ve<Math.min(n,(K|0)+15);Ve++)for(let _e=Math.max(0,(X|0)-14);_e<Math.min(t,(X|0)+15);_e++){let Me=Ve*t+_e;if(m[Me]===ce.WATER)continue;let P=Math.hypot(_e-X,Ve-K)+I(Me)*6;P<Y&&(Y=P,ue=Me)}return ue},B=Dc(s*4),S=new Float32Array(s),H=new Int32Array(s),G=new Uint8Array(s);function F(X,K,ue){S.fill(1e9),H.fill(-1),G.fill(0),B.clear(),S[X]=0,B.push(X,0);let Y=K%t,Ve=K/t|0;for(;B.size;){let Me=B.pop();if(G[Me])continue;if(G[Me]=1,Me===K)break;let P=Me%t,b=Me/t|0;for(let[$,ye]of[[1,0],[-1,0],[0,1],[0,-1]]){let ie=N(P+$,b+ye);if(ie<0||G[ie])continue;let Se=1+Math.abs(A[ie]-A[Me])*7+(m[ie]===ce.WATER?9:0)+(m[ie]===ce.ROAD?-.55:0)+(m[ie]===ce.HOUSE?1e4:0)+(ue?ue(ie):0),be=S[Me]+Se;be<S[ie]&&(S[ie]=be,H[ie]=Me,B.push(ie,be+(Math.abs(P+$-Y)+Math.abs(b+ye-Ve))*.6))}}let _e=[];for(let Me=K;Me>=0&&(_e.push(Me),Me!==X);Me=H[Me]);return _e.reverse()}let Z=[];function q(X,K="road"){if(!(X.length<2)){for(let ue of X)m[ue]===ce.WATER&&(w[ue]=1),m[ue]=ce.ROAD;Z.push({cells:X,kind:K})}}let te=i.base||"s",ee=i.baseAt??.5,Te=te==="n"?N(Math.round(ee*(t-1)),0):te==="s"?N(Math.round(ee*(t-1)),n-1):N(te==="w"?0:t-1,Math.round(ee*(n-1)));for(let X=0;X<t&&m[Te]===ce.WATER;X++){let K=Te%t,ue=Te/t|0;Te=te==="n"||te==="s"?N((K+1)%t,ue):N(K,(ue+1)%n)}let Oe=Te%t,re=Te/t|0,we=te==="w"?1:te==="e"?-1:0,Ae=te==="n"?1:te==="s"?-1:0,ze={x:Oe+.5+we*3,y:re+.5+Ae*3,entry:{x:Oe+.5,y:re+.5},side:te,cells:[]},Re=Math.round(ze.x-.5)+(Ae?2:0),et=Math.round(ze.y-.5)+(we?2:0);for(let X=-1;X<=1;X++)for(let K=-1;K<=1;K++){let ue=N(Re+K,et+X);ue>=0&&(m[ue]=ce.PAD,w[ue]=0,ze.cells.push(ue))}ze.pad={x:Re+.5,y:et+.5};let Ke=null;if(i.town){let X=U(i.town.x*t,i.town.y*n);Ke={x:X%t+.5,y:(X/t|0)+.5,r:i.town.r??7,houses:[]}}let ge=i.exit||{n:"s",s:"n",e:"w",w:"e"}[te],He=i.exitAt??.5,Qe=ge==="n"?[He*t,0]:ge==="s"?[He*t,n-1]:ge==="w"?[0,He*n]:[t-1,He*n],le=U(Qe[0],Qe[1]),xe=Te;if(!i.noRoads)if(Ke){let X=N(Math.floor(Ke.x),Math.floor(Ke.y));q(F(xe,X)),i.deadEnd||q(F(X,le));let K=4,ue=Math.ceil(Ke.r/K),Y=Math.floor(Ke.x),Ve=Math.floor(Ke.y),_e=!i.town.vertical;for(let Me=-ue;Me<=ue;Me++)for(let P of[_e,!_e]){if(P!==_e&&Me!==0)continue;let b=[];for(let $=-Ke.r;$<=Ke.r;$++){let ye=P?Y+$:Y+Me*K,ie=P?Ve+Me*K:Ve+$,Se=N(ye,ie);Se>=0&&m[Se]!==ce.WATER&&m[Se]!==ce.PAD&&Math.hypot(ye-Y,ie-Ve)<=Ke.r+.5&&I(Se)<.9?b.push(Se):(b.length>3&&q(b.slice(),"street"),b.length=0)}b.length>3&&q(b,"street")}}else q(F(xe,le));for(let X of i.roads||[]){let K=U(X[0]*t,X[1]*n),ue=U(X[2]*t,X[3]*n);q(F(K,ue))}if(!i.noRoads){let X=ze.cells[4]??ze.cells[0],K=-1,ue=1e9;for(let Y=0;Y<s;Y++)if(m[Y]===ce.ROAD){let Ve=Math.abs(Y%t-X%t)+Math.abs((Y/t|0)-(X/t|0));Ve<ue&&(ue=Ve,K=Y)}K>=0&&ue>1&&q(F(X,K).filter(Y=>m[Y]!==ce.PAD),"street")}let ve=[],Le=(X,K,ue)=>{if(m[X]!==ce.GRASS&&m[X]!==ce.TOWN&&m[X]!==ce.CROP)return null;m[X]=ce.HOUSE;let Y=X%t,Ve=X/t|0,_e=0,Me=-1;for(let[b,$,ye]of[[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){let ie=N(Y+b,Ve+$);if(ie>=0&&m[ie]===ce.ROAD){_e=ye,Me=ie;break}}let P={id:ve.length,i:X,x:Y+.5,y:Ve+.5,kind:K,residents:ue,rot:_e,door:Me,state:"ok",burnt:0};return ve.push(P),P};if(Ke){let X=[];for(let Y=0;Y<s;Y++){if(m[Y]!==ce.GRASS)continue;let Ve=Y%t,_e=Y/t|0,Me=Math.hypot(Ve+.5-Ke.x,_e+.5-Ke.y);if(Me>Ke.r+1.2||I(Y)>.8)continue;let P=!1;for(let[b,$]of[[1,0],[-1,0],[0,1],[0,-1]]){let ye=N(Ve+b,_e+$);ye>=0&&m[ye]===ce.ROAD&&(P=!0)}P&&X.push([Me+r()*2.5,Y])}X.sort((Y,Ve)=>Y[0]-Ve[0]);let K=i.town.houses??14,ue=i.town.residents??0;for(let[,Y]of X){if(Ke.houses.length>=K)break;let Ve=Le(Y,r()<.12?"shop":"house",r()<ue?r.int(1,4):0);Ve&&Ke.houses.push(Ve)}for(let Y=0;Y<s;Y++){if(m[Y]!==ce.GRASS)continue;let Ve=Y%t,_e=Y/t|0;Math.hypot(Ve+.5-Ke.x,_e+.5-Ke.y)<=Ke.r+1.5&&(m[Y]=ce.TOWN)}}let Fe=[];for(let X of i.farms||[]){let K=U(X[0]*t,X[1]*n);if(K<0)continue;let ue=K%t,Y=K/t|0,Ve=X[2]??7,_e=X[3]??5;for(let ie=Y-_e;ie<=Y+_e;ie++)for(let Se=ue-Ve;Se<=ue+Ve;Se++){let be=N(Se,ie);be<0||m[be]!==ce.GRASS||I(be)>.7||Math.abs(Se-ue)<=1&&Math.abs(ie-Y)<=1||(Se-ue+100)%5===0&&r()<.8||(m[be]=ce.CROP)}let Me=Le(K,"farm",r()<(X[4]??.9)?r.int(2,4):0),P=N(ue+1,Y)>=0&&m[N(ue+1,Y)]===ce.GRASS?N(ue+1,Y):N(ue-1,Y);P>=0&&(m[P]===ce.CROP&&(m[P]=ce.GRASS),Le(P,"barn",0));let b=-1,$=1e9;for(let ie=0;ie<s;ie++)if(m[ie]===ce.ROAD){let Se=Math.hypot(ie%t-ue,(ie/t|0)-Y);Se<$&&($=Se,b=ie)}let ye=N(ue,Y+1)>=0&&m[N(ue,Y+1)]!==ce.HOUSE?N(ue,Y+1):N(ue,Y-1);if(b>=0&&ye>=0&&q(F(ye,b,ie=>m[ie]===ce.CROP?2:0),"track"),Me){Me.door=-1;for(let[ie,Se,be]of[[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){let he=N(ue+ie,Y+Se);if(he>=0&&m[he]===ce.ROAD){Me.rot=be,Me.door=he;break}}}Fe.push({x:ue+.5,y:Y+.5})}for(let X of[...i.lodge?[[...i.lodge,"lodge"]]:[],...i.cabins||[]]){let K=U(X[0]*t,X[1]*n),ue=Le(K,X[3]||"cabin",X[2]??2);if(ue&&ue.door<0){let Y=-1,Ve=1e9;for(let b=0;b<s;b++)if(m[b]===ce.ROAD){let $=Math.hypot(b%t-K%t,(b/t|0)-(K/t|0));$<Ve&&(Ve=$,Y=b)}let _e=K%t,Me=K/t|0,P=[[0,1],[1,0],[0,-1],[-1,0]].map(([b,$])=>N(_e+b,Me+$)).find(b=>b>=0&&m[b]!==ce.WATER&&m[b]!==ce.HOUSE);Y>=0&&P!==void 0&&(q(F(P,Y),"track"),ue.door=P)}}let ct=new Float32Array(s).fill(99);{let X=[];for(let K=0;K<s;K++)m[K]===ce.WATER&&!w[K]&&(ct[K]=0,X.push(K));for(let K=0;K<X.length;K++){let ue=X[K],Y=ue%t,Ve=ue/t|0;for(let[_e,Me]of[[1,0],[-1,0],[0,1],[0,-1]]){let P=N(Y+_e,Ve+Me);P>=0&&ct[P]>ct[ue]+1&&(ct[P]=ct[ue]+1,X.push(P))}}}let je=[];for(let X=0;X<s;X++){if(m[X]!==ce.GRASS)continue;let K=X%t,ue=X/t|0;if(ct[X]<=1&&A[X]<.3&&i.sand!==!1){m[X]=ce.SAND;continue}if(I(X)>1&&l(K/5,ue/5)>.55){m[X]=ce.ROCK;continue}je.push([o.fbm(K/13,ue/13,3)+A[X]/Math.max(1,c)*.22+(l(K/3.3,ue/3.3)-.5)*.18-(ct[X]<3?.1:0),X])}je.sort((X,K)=>K[0]-X[0]);let ft=Math.round(je.length*(i.forest??.35)),Mt=Math.round(je.length*(i.brush??.2));for(let X=0;X<je.length;X++){let K=je[X][1];m[K]=X<ft?ce.FOREST:X<ft+Mt?ce.BRUSH:ce.GRASS}for(let X of ve){if(X.kind!=="cabin"&&X.kind!=="lodge")continue;let K=X.kind==="lodge"?3.2:2.4;for(let ue=Math.floor(X.y-K);ue<=Math.floor(X.y+K);ue++)for(let Y=Math.floor(X.x-K);Y<=Math.floor(X.x+K);Y++){let Ve=N(Y,ue);Ve<0||Math.hypot(Y+.5-X.x,ue+.5-X.y)<=K&&(m[Ve]===ce.FOREST||m[Ve]===ce.BRUSH)&&(m[Ve]=ce.GRASS)}}for(let X=0;X<s;X++){let K=X%t,ue=X/t|0;Math.hypot(K+.5-ze.pad.x,ue+.5-ze.pad.y)<3.2&&(m[X]===ce.FOREST||m[X]===ce.BRUSH)&&(m[X]=ce.GRASS)}let pt=new Float32Array(s);for(let X=0;X<s;X++){let K=X%t,ue=X/t|0;pt[X]=vt(.1+(ct[X]<6?(6-ct[X])*.035:0)+(l(K/9+11,ue/9)-.5)*.12-A[X]/Math.max(1,c)*.05,0,.5)}let k=[];if(Ke){let X=[];for(let K=0;K<s;K++)m[K]===ce.ROAD&&Math.hypot(K%t+.5-Ke.x,(K/t|0)+.5-Ke.y)<Ke.r&&X.push(K);for(let K of X){if(k.length>=(i.hydrants??4))break;k.every(ue=>Math.hypot(ue%t-K%t,(ue/t|0)-(K/t|0))>5)&&r()<.5&&k.push(K)}}return k.push(ze.cells[4]??ze.cells[0]),{W:t,H:n,N:s,hv:g,h:A,type:m,bridge:w,moist:pt,dist:ct,houses:ve,hydrants:k,base:ze,town:Ke,farms:Fe,roads:Z,river:M,lakes:v,relief:c,isWater:E}}var Ct=.1,Ou=5,zs=Ct*Ou,fv=.36,It={engine:{name:"Engine",plural:"Engines",cost:900,delay:6,speed:2.7,move:"engine",water:100,hp:100},crew:{name:"Hand crew",plural:"Hand crews",cost:500,delay:8,speed:1.05,move:"foot",hp:100,cut:1.5},dozer:{name:"Dozer",plural:"Dozers",cost:1200,delay:12,speed:1.35,move:"dozer",hp:150,cut:.6},heli:{name:"Helicopter",plural:"Helicopters",cost:2200,delay:10,speed:5.2,air:!0,water:1,hp:100},bus:{name:"Bus",plural:"Buses",cost:300,delay:6,speed:2.4,move:"road",hp:100,cap:16},police:{name:"Police car",plural:"Police cars",cost:200,delay:4,speed:3.5,move:"road",hp:100,cap:4}},on={name:"Air tanker",cost:1800,cooldown:70,len:18,speed:10},ho=["engine","crew","dozer","heli","bus","police"],Cn=1e9,lo={engine:[2,2,2.2,3.4,6.5,1.8,Cn,1,Cn,6,1,2.4],dozer:[1.3,1.3,1.4,1.6,2.1,1.4,Cn,1.1,Cn,2.4,1.1,1.5],foot:[1.15,1.15,1.25,1.6,2,1.2,Cn,1,Cn,2.2,1,1.4],road:[6,5,6,12,Cn,4,Cn,1,Cn,Cn,1,8]},pv=[1,1,1,1.6,2.6,1.2,1,1,1,1,1,1],mv=[0,.5,.5,.24,.07,.4,.04,0,0,0,0,0],co=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.4142],[1,-1,1.4142],[-1,1,1.4142],[-1,-1,1.4142]],xp=[];for(let i=-2;i<=2;i++)for(let e=-2;e<=2;e++)Math.max(Math.abs(e),Math.abs(i))===2&&xp.push([e,i,Math.hypot(e,i)]);var gv=["east","south-east","south","south-west","west","north-west","north","north-east"],Or=i=>gv[(Math.round(i/(Math.PI/4))%8+8)%8];function Nc(i){let e=i.seed>>>0,t=gp(i.map,e),{W:n,H:s,N:r,h:a,type:o,moist:l}=t,c=ks(e^15852243),d=new Uint8Array(r),f=new Float32Array(r),u=new Float32Array(r),p=new Float32Array(r),x=new Uint8Array(r),T=new Float32Array(r),g=new Uint8Array(r),y=new Float32Array(r),_=new Uint8Array(r),R=new Uint8Array(r),v=new Int16Array(r).fill(-1);for(let h=0;h<r;h++)y[h]=.78+_n(h,e,3)*.44;let M=t.houses;for(let h of M)v[h.i]=h.id;if(!["bus","police"].some(h=>(i.start||[]).includes(h)||(i.roster||{})[h]>0))for(let h of M)h.residents=0;let m=[],w=[],N=[],E=[],I=[],U=[],B=[],S={def:i,map:t,W:n,H:s,N:r,fire:d,heat:f,wet:u,ret:p,brk:x,crown:g,burnT:T,houses:M,units:[],embers:U,planes:B,events:E,log:I,dirty:N,t:0,step:0,money:i.budget??5e3,spent:0,result:null,reason:"",stars:0,nextId:1,weather:{dir:0,speed:0,hum:40,rain:0,tDir:0,tSpeed:0,tHum:40,tRain:0,gust:0},tankerCd:0,tankerUses:0,pending:[],counts:{},caught:0,evacuated:0,unitsLost:0,peakBurning:0,stats:null,goals:[],firstOut:-1},H=(h,D)=>h<0||D<0||h>=n||D>=s?-1:D*n+h,G=(h,D)=>H(Math.floor(h),Math.floor(D)),F=h=>h%n+.5,Z=h=>(h/n|0)+.5,q=h=>{_[h]||(_[h]=1,N.push(h))},te=h=>{E.push(h),E.length>300&&E.splice(0,E.length-300)},ee=(h,D="info",L,O)=>{I.push({t:S.t,text:h,kind:D,x:L,y:O}),I.length>60&&I.shift(),te({type:"msg",text:h,kind:D})};S.say=ee,S.cellOf=G,S.cx=F,S.cy=Z,S.at=H;let Te=(()=>{let h=0;for(let D=0;D<r;D++)Xt[o[D]].k>0&&h++;return h})();S.burnable=Te;let Oe=i.weather||{},re=h=>(h-90)*Math.PI/180;Object.assign(S.weather,{dir:re(Oe.dir??90),tDir:re(Oe.dir??90),speed:Oe.speed??4,tSpeed:Oe.speed??4,hum:Oe.hum??40,tHum:Oe.hum??40});let we=(i.events||[]).map(h=>({...h,done:!1,warned:!h.warn}));S.eventQueue=we;function Ae(h,D){if(h<0||d[h]!==0||Xt[o[h]].k<=0||x[h]||S.preburning&&v[h]>=0)return!1;d[h]=1,T[h]=Xt[o[h]].burn*(.85+_n(h,e,5)*.3),f[h]=Math.max(f[h],.35),m.push(h),q(h);let L=v[h];if(L>=0){let O=M[L];O.state="burning",ee(O.kind==="barn"?"A barn has caught fire!":O.kind==="farm"?"The farmhouse is on fire!":"A house is on fire!","alert",O.x,O.y),O.residents>0&&(S.caught+=O.residents,ee(`${O.residents} ${O.residents===1?"resident":"residents"} had to flee the flames on their own!`,"alert",O.x,O.y),O.residents=0),te({type:"house",id:L})}return D&&te({type:D,x:F(h),y:Z(h)}),!0}S.ignite=Ae;function ze(h,D){d[h]=D?3:2,f[h]=0,g[h]=0,q(h);let L=v[h];if(L>=0){let O=M[L];O.state=D?"saved":"lost",D?ee("Fire at a house knocked down. Good work.","good",O.x,O.y):ee(O.kind==="barn"?"A barn has burnt down.":"A house has been lost.","alert",O.x,O.y),te({type:"house",id:L})}}function Re(){let h=S.weather,D=h.speed*(1+h.gust),L=Math.cos(h.dir),O=Math.sin(h.dir),j=(h.hum-35)/140,me=h.rain,Ye=zs*.0045*vt(1+(35-h.hum)/45,.25,2.2);for(let Ie=0;Ie<r;Ie++)me>0?u[Ie]=Math.min(1,u[Ie]+me*.05*zs):u[Ie]>0&&(u[Ie]=Math.max(0,u[Ie]-Ye)),p[Ie]>0&&(p[Ie]=Math.max(0,p[Ie]-zs/260));let We=[];for(let Ie of w){if(d[Ie]!==0){R[Ie]=0;continue}f[Ie]=f[Ie]*.9-u[Ie]*.05,f[Ie]>.01?We.push(Ie):(f[Ie]=0,R[Ie]=0)}w=We;let Ce=[],dt=i.embers??1,Ee=m;m=[];for(let Ie=0;Ie<Ee.length;Ie++){let st=Ee[Ie];if(d[st]!==1)continue;let mt=o[st],Kt=Xt[mt],vn=Kt.I*(1-.85*u[st])*(g[st]?1.38:1)*(1+D*.015);if(T[st]<.3*Kt.burn&&(vn*=T[st]/(.3*Kt.burn)*.9+.1),f[st]+=(vn-f[st])*.3-me*.09*zs,f[st]<.06){ze(st,T[st]>Kt.burn*.25);continue}if(T[st]-=zs,T[st]<=0){ze(st,!1);continue}Ce.push(st);let Qn=st%n,li=st/n|0;mt===ce.FOREST&&!g[st]&&f[st]>.85&&D>8.5&&u[st]<.1&&(g[st]=1,q(st));let jt=f[st],Ys=jt>.92;for(let Un=0;Un<2;Un++){let gs=Un?xp:co;for(let $s=0;$s<gs.length;$s++){let[C,W,oe]=gs[$s],J=H(Qn+C,li+W);if(J<0||d[J]!==0||x[J])continue;let se=o[J],Xe=Xt[se];if(Xe.k<=0)continue;let nt=(C*L+W*O)/oe,qe=Un?(Ys?.24:.1)+Math.max(0,nt)*Math.max(0,D-3)*.03:1;if(qe<=0)continue;let Ze=l[J]+j+u[J]*1.15,rt=1-Ze/Xe.mext;if(rt<=0)continue;let St=vt(Math.exp(2.2*(a[J]-a[st])/oe),.5,3),Rt=zs*fv*Xe.k*jt*Math.exp(.12*D*nt)*St*rt*(1-.93*p[J])*qe/(oe*oe);f[J]+=Rt,R[J]||(R[J]=1,w.push(J)),f[J]>=y[J]*(p[J]>.4?1.8:1)&&Ae(J)}}if(D>=3&&jt>.72&&(mt===ce.FOREST||mt===ce.BRUSH||mt===ce.HOUSE)&&U.length<40&&c()<6e-4*(D-3)*jt*dt*(g[st]?2:1)){let Un=2.5+c()*D*.7,gs=h.dir+(c()-.5)*.7;U.push({x0:Qn+.5,y0:li+.5,x1:Qn+.5+Math.cos(gs)*Un,y1:li+.5+Math.sin(gs)*Un,t:0,T:.8+Un/7})}}for(let Ie of m)d[Ie]===1&&Ce.push(Ie);m=Ce,S.peakBurning=Math.max(S.peakBurning,m.length)}function et(){for(let h=U.length-1;h>=0;h--){let D=U[h];if(D.t+=Ct,D.t<D.T)continue;U.splice(h,1);let L=G(D.x1,D.y1);if(L<0||d[L]!==0||x[L]||Xt[o[L]].k<=0)continue;let O=o[L],j=l[L]+(S.weather.hum-35)/140+u[L]*1.15,me=1-j/Xt[O].mext;me>0&&c()<me*.5*(1-p[L])*(O===ce.GRASS||O===ce.CROP?1.2:1)&&Ae(L,"spot")&&S.t-(S.spotMsg??-99)>30&&(S.spotMsg=S.t,ee("Spot fire! Embers have started a new fire ahead of the front.","warn",F(L),Z(L)))}}function Ke(h,D,L,O,j){let me=L*L;for(let Ye=Math.floor(D-L);Ye<=Math.floor(D+L);Ye++)for(let We=Math.floor(h-L);We<=Math.floor(h+L);We++){let Ce=H(We,Ye);if(Ce<0)continue;let dt=(We+.5-h)**2+(Ye+.5-D)**2;if(dt>me)continue;let Ee=1-dt/me*.5;u[Ce]=Math.min(1,u[Ce]+j*Ee),d[Ce]===1?(f[Ce]-=O*Ee,f[Ce]<.06&&ze(Ce,T[Ce]>Xt[o[Ce]].burn*.25)):f[Ce]>0&&(f[Ce]=Math.max(0,f[Ce]-O*Ee)),q(Ce)}}S.water=Ke;let ge=Dc(r*4),He=new Float32Array(r),Qe=new Int32Array(r),le=new Uint8Array(r);function xe(h,D){let L=h[d[D]===2||d[D]===3||x[D]?o[D]===ce.HOUSE?ce.HOUSE:o[D]===ce.ROAD?ce.ROAD:ce.NONE:o[D]];return t.bridge[D]&&(L=h[ce.ROAD]),L>=Cn?Cn:(d[D]===1&&(L+=25),L)}S.moveCost=(h,D)=>xe(lo[It[h.type].move],D);function ve(h,D,L,O){let j=lo[It[h.type].move],me=G(h.x,h.y);me<0&&(me=G(vt(h.x,0,n-.01),vt(h.y,0,s-.01))),He.fill(1e9),Qe.fill(-1),le.fill(0),ge.clear(),He[me]=0,ge.push(me,0);let Ye=-1,We=0,Ce=O*O;for(;ge.size;){let Ie=ge.pop();if(le[Ie])continue;le[Ie]=1;let st=Ie%n,mt=Ie/n|0;if((st+.5-D)**2+(mt+.5-L)**2<=Ce+.01&&(Ie===me||xe(j,Ie)<20)){Ye=Ie;break}if(++We>r*2)break;for(let[vn,Qn,li]of co){let jt=H(st+vn,mt+Qn);if(jt<0||le[jt])continue;let Ys=xe(j,jt);if(Ys>=Cn||vn&&Qn&&(xe(j,H(st+vn,mt))>=Cn||xe(j,H(st,mt+Qn))>=Cn))continue;let Un=He[Ie]+li*(Ys+Math.abs(a[jt]-a[Ie])*1.5);Un<He[jt]&&(He[jt]=Un,Qe[jt]=Ie,ge.push(jt,Un+Math.max(0,Math.hypot(st+vn+.5-D,mt+Qn+.5-L)-O)))}}if(Ye<0)return null;let dt=[];for(let Ie=Ye;Ie>=0&&(dt.push(Ie),Ie!==me);Ie=Qe[Ie]);dt.reverse();let Ee=dt.slice(1).map(Ie=>[F(Ie),Z(Ie)]);return G(D,L)===Ye&&O<.8&&(Ee.length?Ee[Ee.length-1]=[D,L]:Ee.push([D,L])),Le(h,Ee)}function Le(h,D){if(D.length<3)return D;let L=lo[It[h.type].move],O=[],j=h.x,me=h.y,Ye=0;for(;Ye<D.length;){let We=Ye;for(let Ce=Ye+1;Ce<Math.min(D.length,Ye+7)&&Fe(L,j,me,D[Ce][0],D[Ce][1]);Ce++)We=Ce;O.push(D[We]),j=D[We][0],me=D[We][1],Ye=We+1}return O}function Fe(h,D,L,O,j){let me=G(D,L),Ye=Math.max(me>=0?xe(h,me):1,xe(h,G(O,j)))+.01,We=Math.hypot(O-D,j-L),Ce=Math.ceil(We*3);for(let dt=1;dt<Ce;dt++){let Ee=dt/Ce,Ie=G(D+(O-D)*Ee,L+(j-L)*Ee);if(Ie<0||xe(h,Ie)>Ye)return!1}return!0}function ct(h,D,L,O,j=[]){let me=Math.floor(h),Ye=Math.floor(D),We=Math.floor(L),Ce=Math.floor(O),dt=Math.abs(L-h),Ee=Math.abs(O-D),Ie=L>h?1:-1,st=O>D?1:-1,mt=dt?(Ie>0?me+1-h:h-me)/dt:1/0,Kt=Ee?(st>0?Ye+1-D:D-Ye)/Ee:1/0,vn=dt?1/dt:1/0,Qn=Ee?1/Ee:1/0,li=()=>{let jt=H(me,Ye);jt>=0&&j[j.length-1]!==jt&&j.push(jt)};li();for(let jt=0;jt<1e3&&(me!==We||Ye!==Ce);jt++)mt<Kt?(mt+=vn,me+=Ie):(Kt+=Qn,Ye+=st),li();return j}S.lineCells=ct;let je={};function ft(h,D,L){let O=It[h];je[h]=(je[h]||0)+1;let j={id:S.nextId++,type:h,name:`${O.name} ${je[h]}`,x:D,y:L,z:O.air?4:0,hd:-Math.PI/2,path:null,pi:0,job:null,mode:"idle",water:O.water??0,hp:O.hp,cargo:0,t:0,spraying:-1,sprayX:0,sprayY:0,moving:0,cutting:0,repath:0,sel:!1,lost:!1,msgT:0};return S.units.push(j),S.counts[h]=(S.counts[h]||0)+1,j}function Mt(h){let D=t.base.pad,L=h*2.399,O=1.2+Math.sqrt(h)*.9;return[vt(D.x+Math.cos(L)*O,.5,n-.5),vt(D.y+Math.sin(L)*O,.5,s-.5)]}for(let[h,D]of(i.start||[]).entries()){let[L,O]=Mt(h),j=ft(D,L,O);It[D].air&&(j.z=4)}let pt=Object.assign({engine:0,crew:0,dozer:0,heli:0,bus:0,police:0,tanker:0},i.roster||{});S.roster=pt,S.canDispatch=h=>h==="tanker"?pt.tanker>S.tankerUses?S.tankerCd>0?"cooldown":S.money<on.cost?"money":"ok":"none":S.pending.filter(L=>L.type===h).length+(S.dispatched?.[h]||0)>=pt[h]?"none":S.money<It[h].cost?"money":"ok",S.dispatched={},S.dispatch=h=>{if(S.result||S.canDispatch(h)!=="ok")return null;S.money-=It[h].cost,S.spent+=It[h].cost,S.dispatched[h]=(S.dispatched[h]||0)+1;let L={type:h,at:S.t+It[h].delay};return S.pending.push(L),ee(`${It[h].name} dispatched. On scene in ${It[h].delay} s.`,"info"),te({type:"dispatch",unit:h}),L};let k=(h,D,L,O)=>Math.hypot(h-L,D-O);function X(h,D){h.job=D,h.mode="start",h.path=null,h.spraying=-1,h.cutting=0,h.t=0}function K(h,D,L,O=.3){if(It[h.type].air)return h.path=[[vt(D,.3,n-.3),vt(L,.3,s-.3)]],h.pi=0,!0;let me=ve(h,D,L,O);return me?(h.path=me,h.pi=0,h.repath=3,!0):(h.path=null,!1)}function ue(h){if(!h.path)return!0;if(h.pi>=h.path.length)return h.path=null,h.moving=0,!0;let D=It[h.type],[L,O]=h.path[h.pi],j=G(h.x,h.y),me=D.speed;if(!D.air){let Ee=j>=0?xe(lo[D.move],j):1;me=D.speed/Math.min(Ee>=Cn?3:Ee>20?Ee-24:Ee,8)}let Ye=L-h.x,We=O-h.y,Ce=Math.hypot(Ye,We),dt=me*Ct;if(Ce>.001){let Ie=Math.atan2(We,Ye)-h.hd;for(;Ie>Math.PI;)Ie-=2*Math.PI;for(;Ie<-Math.PI;)Ie+=2*Math.PI;h.hd+=Ie*Math.min(1,Ct*(D.air?4:9))}if(Ce<=dt?(h.x=L,h.y=O,h.pi++):(h.x+=Ye/Ce*dt,h.y+=We/Ce*dt),h.moving=1,!D.air&&(h.repath-=Ct)<=0){h.repath=3;for(let Ee=h.pi;Ee<Math.min(h.path.length,h.pi+6);Ee++){let Ie=G(h.path[Ee][0],h.path[Ee][1]);if(Ie>=0&&d[Ie]===1){let st=h.path[h.path.length-1];K(h,st[0],st[1],.6);break}}}return!1}function Y(h){let D=It[h.type],L=null,O=1e9;if(D.air){for(let j=0;j<r;j++)if(o[j]===ce.WATER&&!t.bridge[j]){let me=k(h.x,h.y,F(j),Z(j));me<O&&(O=me,L=[F(j),Z(j),j])}return L}for(let j of t.hydrants){let me=k(h.x,h.y,F(j),Z(j));me<O&&(O=me,L=[F(j),Z(j),j,"hydrant"])}for(let j=0;j<r;j++){if(o[j]!==ce.WATER||t.bridge[j])continue;let me=j%n,Ye=j/n|0;for(let[We,Ce]of[[1,0],[-1,0],[0,1],[0,-1]]){let dt=H(me+We,Ye+Ce);if(dt<0||o[dt]===ce.WATER||xe(lo[D.move],dt)>=20)continue;let Ee=k(h.x,h.y,F(dt),Z(dt))*1.15;Ee<O&&(O=Ee,L=[F(dt),Z(dt),dt,"shore"])}}return L}function Ve(h,D,L,O){let j=-1,me=1e9;for(let Ye of m){if(d[Ye]!==1)continue;let We=k(F(Ye),Z(Ye),h,D);if(We>L)continue;let Ce=O?We+k(F(Ye),Z(Ye),O.x,O.y)*.35:We;Ce<me&&(me=Ce,j=Ye)}return j}S.nearestBurning=Ve;function _e(h,D){D&&ee(`${h.name}: ${D}`,"info",h.x,h.y),h.job=null,h.mode="idle",h.path=null,h.spraying=-1,h.cutting=0}function Me(h,D){X(h,{kind:"refill",then:D})}function P(h){let D=It[h.type],L=h.job;if(h.moving=0,h.spraying=-1,h.cutting=0,h.msgT>0&&(h.msgT-=Ct),!D.air){let O=G(h.x,h.y);if(O>=0&&d[O]===1&&f[O]>.25){if(h.hp-=(h.type==="crew"?16:9)*f[O]*Ct,h.hp<=0){h.lost=!0,S.unitsLost++,ee(`${h.name} was overrun and has been taken off the fire line.`,"alert",h.x,h.y),te({type:"lost",id:h.id});return}h.hp<35&&(!L||L.kind!=="return")&&(X(h,{kind:"return",forced:!0}),ee(`${h.name} is pulling back to the station to recover.`,"warn",h.x,h.y))}}if(!L){h.mode="idle",D.air&&(h.z=4);return}switch(L.kind){case"move":{if(h.mode==="start"){if(!K(h,L.x,L.y,.3)&&!K(h,L.x,L.y,1.3)&&!K(h,L.x,L.y,2.6)){_e(h,"can't get there.");return}h.mode="go"}ue(h)&&_e(h);return}case"return":{if(h.mode==="start"){let[O,j]=Mt(h.id%9);L.x=O,L.y=j,K(h,O,j,1.2)||(h.x=O,h.y=j),h.mode="go"}if(h.mode==="go"){ue(h)&&(h.mode="rest");return}h.hp=Math.min(D.hp,h.hp+12*Ct),D.water&&(h.water=Math.min(D.water,h.water+(D.air?.4:30)*Ct)),h.hp>=D.hp&&(!D.water||h.water>=D.water)&&_e(h,L.forced?"back on duty.":null);return}case"refill":{if(h.mode==="start"){let O=Y(h);if(!O){_e(h,"no water source in reach.");return}if(L.src=O,!K(h,O[0],O[1],D.air?.2:1.1)){_e(h,"can't reach water.");return}h.mode="go"}if(h.mode==="go"){ue(h)&&(h.mode="fill",h.t=0);return}if(D.air){h.z=Math.max(1.2,h.z-Ct*4),h.t+=Ct,h.t>2.6&&(h.water=1,h.z=4,te({type:"scoop",x:h.x,y:h.y}),L.then?X(h,L.then):_e(h));return}h.water=Math.min(D.water,h.water+(L.src[3]==="hydrant"?28:16)*Ct),h.water>=D.water&&(L.then?X(h,L.then):_e(h,"tank full."));return}case"spray":{if(h.water<=.5){Me(h,{kind:"spray",x:L.x,y:L.y,had:L.had}),h.msgT<=0&&(ee(`${h.name}: tank empty, going to refill.`,"info",h.x,h.y),h.msgT=20);return}let O=4.2,j=Ve(L.x,L.y,6.5,h);if(j>=0&&(L.had=!0),h.mode==="start"||h.mode==="reposition"){let We=j>=0?F(j):L.x,Ce=j>=0?Z(j):L.y;if(k(h.x,h.y,We,Ce)<=O-.5)h.mode="work";else if(K(h,We,Ce,O-1.2)||K(h,We,Ce,O+1.5))h.mode="go";else{_e(h,"can't get close enough.");return}}if(h.mode==="go")if(j>=0&&k(h.x,h.y,F(j),Z(j))<O-.5)h.path=null,h.mode="work";else{ue(h)&&(h.mode="work");return}let me=-1,Ye=1e9;for(let We of m){if(d[We]!==1)continue;let Ce=k(F(We),Z(We),h.x,h.y);if(Ce>O)continue;let dt=k(F(We),Z(We),L.x,L.y);if(dt>7)continue;let Ee=dt+Ce*.3;Ee<Ye&&(Ye=Ee,me=We)}if(me>=0)h.spraying=me,h.sprayX=F(me),h.sprayY=Z(me),Ke(h.sprayX,h.sprayY,1.3,.82*Ct,.5*Ct),h.water=Math.max(0,h.water-5*Ct),h.hd=Math.atan2(h.sprayY-h.y,h.sprayX-h.x);else if(j>=0)h.mode="reposition";else if(L.had)_e(h,"fire knocked down here.");else{let We=G(L.x,L.y);We<0||u[We]>=.92?_e(h,"area soaked, standing by."):k(h.x,h.y,L.x,L.y)>O+.3?h.mode="reposition":(h.spraying=We,h.sprayX=L.x,h.sprayY=L.y,Ke(L.x,L.y,1.7,0,.6*Ct),h.water=Math.max(0,h.water-5*Ct),h.hd=Math.atan2(L.y-h.y,L.x-h.x))}return}case"fight":{let O=Ve(L.x,L.y,6.5,h);if(O<0){_e(h,"flames out here.");return}if(k(h.x,h.y,F(O),Z(O))>1.45){if(h.mode!=="go"||!h.path||(h.t-=Ct)<=0){if(!K(h,F(O),Z(O),1.2)){_e(h,"can't reach the flames.");return}h.mode="go",h.t=2}ue(h);return}h.mode="work",h.path=null,h.spraying=O,h.sprayX=F(O),h.sprayY=Z(O),h.hd=Math.atan2(Z(O)-h.y,F(O)-h.x);for(let me of m)d[me]===1&&(k(F(me),Z(me),h.x,h.y)>1.6||(f[me]-=mv[o[me]]*Ct*1.1,f[me]<.06&&ze(me,T[me]>Xt[o[me]].burn*.25)));return}case"drop":{if(h.water<1){Me(h,{kind:"drop",x:L.x,y:L.y});return}let O=Ve(L.x,L.y,4.5,h),j=O>=0?F(O):L.x,me=O>=0?Z(O):L.y;h.path=[[j,me]],h.pi=0,h.z=Math.max(2.2,h.z-Ct*2),ue(h)&&(Ke(j,me,2.4,1.3,.95),h.water=0,h.z=4,te({type:"drop",x:j,y:me,id:h.id}),L.drops=(L.drops||0)+1,Ve(L.x,L.y,5.5)<0&&(X(h,{kind:"refill",then:null}),ee(`${h.name}: target area is out. Refilling.`,"info",h.x,h.y)));return}case"line":{for(;L.k<L.cells.length;){let We=L.cells[L.k];if(x[We]||Xt[o[We]].k<=0||o[We]===ce.HOUSE||d[We]===2)L.k++;else break}if(L.k>=L.cells.length){_e(h,`${h.type==="dozer"?"dozer line":"hand line"} finished.`),te({type:"lineDone",id:h.id});return}let O=L.cells[L.k],j=F(O),me=Z(O);if(d[O]===1){L.k++;return}let Ye=k(h.x,h.y,j,me);if(Ye>.25){if(Ye<1.6&&!h.path)h.path=[[j,me]],h.pi=0;else if(!h.path&&!K(h,j,me,.2)){L.k++;return}ue(h);return}if(h.cutting=1,h.t+=Ct,h.t>=D.cut*pv[o[O]]){if(h.t=0,x[O]=1,f[O]=0,q(O),h.type==="dozer"){let We=L.cells[L.k+1]??L.cells[L.k-1];if(We!==void 0){let Ce=We%n-O%n,dt=(We/n|0)-(O/n|0),Ee=H(O%n+(dt!==0?1:0),(O/n|0)+(Ce!==0?1:0));Ee>=0&&d[Ee]!==1&&Xt[o[Ee]].k>0&&o[Ee]!==ce.HOUSE&&(x[Ee]=1,f[Ee]=0,q(Ee))}}L.k++,h.path=null}return}case"evac":{let O=M[L.house];if(h.mode==="start"){if(h.cargo>=D.cap)h.mode="tosafe";else if(!O||O.residents<=0||O.state==="lost")if(h.cargo>0)h.mode="tosafe";else{_e(h,"nobody left to collect there.");return}else{let j=O.door>=0?F(O.door):O.x,me=O.door>=0?Z(O.door):O.y;if(!K(h,j,me,1.2)){_e(h,"can't reach that house.");return}h.mode="go"}if(h.mode==="tosafe"){let j=t.base.pad;if(!K(h,j.x,j.y,1.6)){_e(h,"can't reach the station.");return}h.mode="safe"}}if(h.mode==="go"){ue(h)&&(h.mode="load",h.t=0);return}if(h.mode==="load"){if(h.t+=Ct,h.t>=.4&&O.residents>0&&h.cargo<D.cap&&O.state!=="lost"&&(h.t=0,O.residents--,h.cargo++,te({type:"board",id:O.id})),O.residents<=0||h.cargo>=D.cap||O.state==="lost"){let j=-1,me=1e9;if(h.cargo<D.cap)for(let Ye of M){if(Ye.residents<=0||Ye.state==="lost")continue;let We=k(Ye.x,Ye.y,O.x,O.y);We<6&&We<me&&!S.units.some(Ce=>Ce!==h&&Ce.job&&Ce.job.kind==="evac"&&Ce.job.house===Ye.id)&&(me=We,j=Ye.id)}if(j>=0)L.house=j,h.mode="start";else if(h.cargo){let Ye=t.base.pad;if(!K(h,Ye.x,Ye.y,1.6)){_e(h,"can't reach the station.");return}h.mode="safe",O.residents<=0&&ee(`${h.name}: house cleared, heading for the station with ${h.cargo} aboard.`,"info",h.x,h.y)}else{_e(h,"nobody left to collect there.");return}}return}if(h.mode==="safe"){if(ue(h)){S.evacuated+=h.cargo,h.cargo&&ee(`${h.name} dropped ${h.cargo} ${h.cargo===1?"resident":"residents"} at the station.`,"good",h.x,h.y),te({type:"unload",id:h.id,n:h.cargo}),h.cargo=0;let j=M.find(me=>me.residents>0&&me.state!=="lost"&&k(me.x,me.y,L.ox??O.x,L.oy??O.y)<7);j?X(h,{kind:"evac",house:j.id,ox:L.ox??O.x,oy:L.oy??O.y}):_e(h)}return}return}}}let b=h=>h.map(D=>S.units.find(L=>L.id===D&&!L.lost)).filter(Boolean),$=h=>{if(!h)return[0,0];let D=h*2.399,L=.55+Math.sqrt(h)*.55;return[Math.cos(D)*L,Math.sin(D)*L]};S.order=(h,D,L,O,j={})=>{let me=b(h);if(!me.length)return 0;let Ye=0;return me.forEach((We,Ce)=>{let dt=It[We.type],Ee=null;if(D==="stop"){_e(We),Ye++;return}if(D==="return")Ee={kind:"return"};else if(D==="refill"){if(!dt.water)return;Ee={kind:"refill"}}else if(D==="move"){let[Ie,st]=$(Ce);Ee={kind:"move",x:L+Ie,y:O+st}}else D==="spray"&&We.type==="engine"?Ee={kind:"spray",x:L,y:O}:D==="drop"&&We.type==="heli"?Ee={kind:"drop",x:L,y:O}:D==="fight"&&We.type==="crew"?Ee={kind:"fight",x:L,y:O}:D==="evac"&&dt.cap&&(Ee={kind:"evac",house:j.house,ox:L,oy:O});Ee&&(X(We,Ee),Ye++)}),Ye},S.act=(h,D,L)=>{let O=b(h);if(!O.length)return[];let j=G(D,L);if(j<0)return[];let me=Ve(D,L,2.6)>=0,Ye=o[j]===ce.WATER&&!t.bridge[j],We=t.hydrants.find(Ie=>k(F(Ie),Z(Ie),D,L)<1.2),Ce=-1,dt=1.6;for(let Ie of M){let st=k(Ie.x,Ie.y,D,L);st<dt&&Ie.residents>0&&(dt=st,Ce=Ie.id)}let Ee=[];return O.forEach((Ie,st)=>{let mt="move";if((Ye||We!==void 0)&&It[Ie.type].water?mt="refill":Ce>=0&&It[Ie.type].cap?mt="evac":me&&Ie.type==="engine"?mt="spray":me&&Ie.type==="heli"?mt="drop":me&&Ie.type==="crew"&&(mt="fight"),mt==="refill"&&It[Ie.type].air&&!Ye&&(mt="move"),mt==="refill")X(Ie,{kind:"refill"});else if(mt==="evac")X(Ie,{kind:"evac",house:Ce,ox:D,oy:L});else if(mt==="move"){let[Kt,vn]=$(st);X(Ie,{kind:"move",x:D+Kt,y:L+vn})}else S.order([Ie.id],mt,D,L);Ee.push(mt)}),Ee},S.line=(h,D)=>{let L=b(h).filter(Ee=>Ee.type==="crew"||Ee.type==="dozer");if(!L.length||D.length<2)return 0;let O=[];for(let Ee=0;Ee<D.length-1;Ee++)ct(D[Ee][0],D[Ee][1],D[Ee+1][0],D[Ee+1][1],O);if(!O.filter(Ee=>!x[Ee]&&Xt[o[Ee]].k>0&&o[Ee]!==ce.HOUSE&&d[Ee]!==2).length)return 0;let me=Ee=>1/It[Ee.type].cut,Ye=L.reduce((Ee,Ie)=>Ee+me(Ie),0),We=Ee=>{let Ie=0,st=1e9;for(let mt=0;mt<O.length;mt++){let Kt=k(Ee.x,Ee.y,F(O[mt]),Z(O[mt]));Kt<st&&(st=Kt,Ie=mt)}return Ie},Ce=L.map(Ee=>[We(Ee),Ee]).sort((Ee,Ie)=>Ee[0]-Ie[0]).map(Ee=>Ee[1]),dt=0;return Ce.forEach((Ee,Ie)=>{let st=Ie===Ce.length-1?O.length-dt:Math.round(O.length*me(Ee)/Ye),mt=O.slice(dt,dt+st);dt+=st,mt.length&&(k(Ee.x,Ee.y,F(mt[mt.length-1]),Z(mt[mt.length-1]))<k(Ee.x,Ee.y,F(mt[0]),Z(mt[0]))&&(mt=mt.reverse()),X(Ee,{kind:"line",cells:mt,k:0,total:mt.length}))}),O.length},S.tanker=(h,D,L,O)=>{if(S.result||S.canDispatch("tanker")!=="ok")return!1;let j=L-h,me=O-D,Ye=Math.hypot(j,me);Ye<.5&&(j=Math.cos(S.weather.dir+Math.PI/2),me=Math.sin(S.weather.dir+Math.PI/2),Ye=1,h-=j*on.len/2,D-=me*on.len/2);let We=vt(Ye,6,on.len);return j/=Ye,me/=Ye,S.money-=on.cost,S.spent+=on.cost,S.tankerUses++,S.tankerCd=on.cooldown,B.push({x0:h,y0:D,dx:j,dy:me,len:We,s:-30,id:S.nextId++,dropping:!1}),ee(`Air tanker inbound with a ${Math.round(We)}-cell retardant line.`,"info",h,D),te({type:"tanker"}),!0};function ye(h){if(h.s+=on.speed*Ct,h.dropping=h.s>=0&&h.s<=h.len,h.dropping){let D=h.x0+h.dx*h.s,L=h.y0+h.dy*h.s;for(let O=Math.floor(L-1.3);O<=Math.floor(L+1.3);O++)for(let j=Math.floor(D-1.3);j<=Math.floor(D+1.3);j++){let me=H(j,O);me<0||Math.hypot(j+.5-D,O+.5-L)>1.25||(p[me]<1&&(p[me]=1,u[me]=Math.min(1,u[me]+.3),q(me)),d[me]===1&&(f[me]-=.12,f[me]<.06&&ze(me,!0)))}}return h.s<h.len+34}let ie=h=>{let D=G(h.x*n,h.y*s);if(D>=0&&Xt[o[D]].k>0&&o[D]!==ce.HOUSE)return D;let L=-1,O=1e9;for(let j=0;j<r;j++){if(Xt[o[j]].k<=0||o[j]===ce.HOUSE)continue;let me=k(F(j),Z(j),h.x*n,h.y*s);me<O&&(O=me,L=j)}return L};S.cellFromRel=ie;for(let h of i.fires||[])if(!h.t){let D=ie(h);Ae(D);for(let L=0;L<(h.n??3);L++){let[O,j]=co[L%8];Ae(H(D%n+O,(D/n|0)+j))}}let Se=(i.fires||[]).filter(h=>h.t).map(h=>({kind:"ignite",t:h.t,x:h.x,y:h.y,warn:h.warn,done:!1,warned:!h.warn,text:h.text}));we.push(...Se),we.sort((h,D)=>h.t-D.t);function be(){for(let h of we){if(h.done||(!h.warned&&S.t>=h.t-h.warn&&(h.warned=!0,ee(h.warnText||he(h),"warn")),S.t<h.t))continue;h.done=!0;let D=S.weather;if(h.kind==="wind")h.dir!==void 0&&(D.tDir=re(h.dir)),h.speed!==void 0&&(D.tSpeed=h.speed),ee(h.text||`The wind has turned: now blowing ${Or(D.tDir)} at ${Math.round(D.tSpeed)} m/s.`,"warn");else if(h.kind==="humid")D.tHum=h.value,ee(h.text||(h.value<D.hum?`Dry air moving in. Humidity falling to ${h.value}%.`:`Humidity rising to ${h.value}%.`),"warn");else if(h.kind==="rain")D.tRain=h.amount??.8,D.tHum=Math.max(D.tHum,75),h.end=S.t+(h.dur??90),ee(h.text||"Rain is falling across the fire ground!","good");else if(h.kind==="ignite"){let L=ie(h);if(Ae(L,"lightning")){for(let O=0;O<2;O++)Ae(H(L%n+co[O][0],(L/n|0)+co[O][1]));ee(h.text||"New fire reported!","alert",F(L),Z(L))}}else h.kind==="msg"?ee(h.text,h.tone||"info"):h.kind==="money"&&(S.money+=h.amount,ee(h.text||`Extra funding: $${h.amount}.`,"good"))}for(let h of we)h.kind==="rain"&&h.end&&S.t>=h.end&&(h.end=0,S.weather.tRain=0,S.weather.tHum=h.after??45,ee("The rain is easing off.","info"))}function he(h){let D=Math.round(h.warn);return h.kind==="wind"?`Forecast: in about ${D} s the wind will turn to blow ${Or(re(h.dir??90))}${h.speed?` at ${h.speed} m/s`:""}.`:h.kind==="rain"?`Forecast: a rain shower is due in about ${D} s.`:h.kind==="humid"?`Forecast: ${h.value<S.weather.hum?"a dry spell":"moister air"} arrives in about ${D} s.`:h.kind==="ignite"?`Lightning in the area. Watch for new fires in about ${D} s.`:h.text||""}function fe(){let h=S.weather,D=h.tDir-h.dir;for(;D>Math.PI;)D-=2*Math.PI;for(;D<-Math.PI;)D+=2*Math.PI;h.dir+=vt(D,-.12*Ct,.12*Ct),h.speed+=vt(h.tSpeed-h.speed,-.6*Ct,.6*Ct),h.hum+=vt(h.tHum-h.hum,-1.2*Ct,1.2*Ct),h.rain+=vt(h.tRain-h.rain,-.05*Ct,.05*Ct),h.gust=.12*Math.sin(S.t*.41+e)*Math.sin(S.t*.093+1.3)}let De=i.goals||[{kind:"houses",pct:80}],z=i.bonus||[],pe=M.filter(h=>h.kind!=="barn").length,de=M.reduce((h,D)=>h+D.residents,0);S.residents0=de,S.housesTotal=pe;let ke=()=>M.filter(h=>h.kind!=="barn"&&h.state==="lost").length,Ue=()=>{let h=0;for(let D=0;D<r;D++)(d[D]===2||d[D]===3)&&h++;return h},Be=i.limit??900;function it(h){return h.kind==="houses"?h.pct>=100?"Save every home":`Save at least ${h.pct}% of homes`:h.kind==="evac"?"Evacuate every resident":h.kind==="contain"?`Put the fire out by ${Br(h.t)}`:h.kind==="area"?`Keep burnt land under ${h.pct}%`:h.kind==="spend"?h.max?`Spend no more than $${h.max.toLocaleString("en")}`:"Win without calling in extra units":h.kind==="protect"?`Save ${h.name||"the lodge"}`:h.kind==="noloss"?"Lose no crews or vehicles":h.kind}S.goalText=it;function yt(h,D){if(h.kind==="houses"){let L=Math.floor(pe*(1-h.pct/100)+1e-6);return ke()>L?"fail":D?"ok":"open"}if(h.kind==="evac")return S.caught>0?"fail":M.every(L=>L.residents===0)&&S.units.every(L=>!L.cargo)||D?"ok":"open";if(h.kind==="contain")return S.firstOut>=0&&S.firstOut<=h.t?"ok":S.t>h.t?"fail":"open";if(h.kind==="area")return Ue()/Te*100>h.pct?"fail":D?"ok":"open";if(h.kind==="spend")return S.spent>h.max?"fail":D?"ok":"open";if(h.kind==="protect"){let L=M.find(O=>O.kind===(h.house||"lodge"));return!L||L.state==="lost"?"fail":D?"ok":"open"}return h.kind==="noloss"?S.unitsLost>0?"fail":D?"ok":"open":"open"}S.goals=De.map(h=>({...h,text:it(h),state:"open",primary:!0})).concat(z.map(h=>({...h,text:it(h),state:"open",primary:!1})));function Ne(){let h=m.length===0&&U.length===0&&!we.some(j=>!j.done&&j.kind==="ignite");h&&S.firstOut<0&&(S.firstOut=S.t),h||(S.firstOut=-1);let D=M.some(j=>j.residents>0&&j.state!=="lost")||S.units.some(j=>j.cargo>0),L=h&&!(De.some(j=>j.kind==="evac")&&D);for(let j of S.goals)j.state=yt(j,L);let O=S.goals.find(j=>j.primary&&j.state==="fail");if(O)return ht("fail",O.kind==="houses"?"Too many homes were lost.":O.kind==="evac"?"Residents were caught by the fire.":O.kind==="contain"?"The fire was still burning at the deadline.":O.kind==="protect"?`${O.name||"The lodge"} burnt down.`:O.kind==="noloss"?"A unit was lost.":"An objective failed.");if(L)return ht("win","Fire out. All units, stand down.");if(S.t>=Be)return ht("fail","Time ran out with the fire still burning.")}function ht(h,D){if(!S.result){if(S.result=h,S.reason=D,h==="win"){for(let L of S.goals)L.state==="open"&&(L.state="ok");S.stars=1+S.goals.filter(L=>!L.primary&&L.state==="ok").length}else S.stars=0;S.stats=ne(),ee(h==="win"?"Fire out. Mission complete.":`Mission failed: ${D}`,h==="win"?"good":"alert"),te({type:"end",result:h})}}function ne(){let h=Ue();return{time:S.t,burntPct:Math.round(h/Te*1e3)/10,burnt:h,houses:pe,saved:pe-ke(),lost:ke(),residents:S.residents0,evacuated:S.evacuated,caught:S.caught,spent:S.spent,unitsLost:S.unitsLost,peak:S.peakBurning}}S.summary=ne,S.limit=Be,S.fmt=Br,S.stepOnce=()=>{if(!S.result){S.step++,S.t=Math.round(S.step*Ct*1e3)/1e3,fe(),be(),S.tankerCd>0&&(S.tankerCd=Math.max(0,S.tankerCd-Ct));for(let h=S.pending.length-1;h>=0;h--){let D=S.pending[h];if(S.t<D.at)continue;S.pending.splice(h,1);let L=t.base.entry,O=ft(D.type,L.x,L.y),[j,me]=Mt(S.units.length%9);X(O,{kind:"move",x:j,y:me}),ee(`${O.name} is on scene.`,"good",L.x,L.y),te({type:"arrive",id:O.id})}for(let h of S.units)h.lost||P(h);S.units.some(h=>h.lost)&&(S.units=S.units.filter(h=>!h.lost));for(let h=B.length-1;h>=0;h--)ye(B[h])||B.splice(h,1);et(),S.step%Ou===0&&Re(),S.step%10===0&&(Ne(),ae())}},S.run=h=>{let D=Math.round(h/Ct);for(let L=0;L<D&&!S.result;L++)S.stepOnce()};function ae(){for(let h of M)h.threat=0;for(let h of m){let D=F(h),L=Z(h);for(let O of M){if(O.state==="lost")continue;let j=k(D,L,O.x,O.y);j<9&&(O.threat=Math.max(O.threat,1-j/9))}}}if(S.burningList=()=>m,S.takeDirty=()=>{let h=N.splice(0);for(let D of h)_[D]=0;return h},S.takeEvents=()=>E.splice(0),S.isOut=()=>m.length===0&&U.length===0,S.hash=()=>{let h=2166136261;for(let D=0;D<r;D++)h^=d[D]*31+x[D]*7+(Math.round(f[D]*50)&255),h=Math.imul(h,16777619)>>>0;return h.toString(16)},S.counts2=()=>{let h=0,D=0,L=0,O=0;for(let j=0;j<r;j++)d[j]===1?h++:d[j]===2?D++:d[j]===3&&O++,x[j]&&L++;return{burning:h,burnt:D,out:O,breaks:L}},S.check=()=>{for(let D of S.units)if(![D.x,D.y,D.hd,D.hp,D.water].every(Number.isFinite))return"unit "+D.name;for(let D=0;D<r;D++)if(!Number.isFinite(f[D])||!Number.isFinite(u[D])||!Number.isFinite(p[D]))return"cell "+D;let h=S.weather;return[h.dir,h.speed,h.hum,h.rain].every(Number.isFinite)?null:"weather"},i.preburn){let h=Math.round(i.preburn/zs);S.preburning=!0;let D=L=>M.some(O=>Math.abs(O.x-F(L))<9&&Math.abs(O.y-Z(L))<9);for(let L=0;L<h;L++){fe(),Re();for(let O=0;O<Ou;O++)et();if(m.some(D))break}S.preburning=!1}for(let h of M)h.residents&&m.some(D=>Math.hypot(F(D)-h.x,Z(D)-h.y)<(i.selfEvac??14))&&(h.residents=0);return S.residents0=M.reduce((h,D)=>h+D.residents,0),I.length=0,E.length=0,ae(),S}function Br(i){return i=Math.max(0,Math.floor(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}var nn=[{id:"first-call",preburn:30,name:"First Call",seed:1101,region:"Larkfield Meadows",brief:"A grass fire has started west of Larkfield hamlet and a light breeze is pushing it east. Two engines are on standby at the station.",tip:"Select an engine (click it, or tap its card), then right-click or tap the flames to spray. Engines refill at red hydrants and at the lake.",map:{size:52,terrain:"flat",relief:2,lakes:[[.3,.82,.07]],town:{x:.72,y:.42,r:5,houses:8,residents:0},forest:.12,brush:.12,base:"e",baseAt:.62,deadEnd:!0},weather:{dir:90,speed:3.5,hum:38},fires:[{x:.3,y:.42,n:4}],start:["engine","engine"],roster:{engine:1},budget:1500,limit:600,goals:[{kind:"houses",pct:100}],bonus:[{kind:"area",pct:10},{kind:"spend",max:0}]},{id:"hand-line",preburn:25,name:"Hand Line",seed:2207,region:"Copper Brook Farm",brief:"Brush is burning on the slope above Copper Brook Farm. Hand crews can scrape a firebreak that grass and brush fires cannot cross.",tip:"Select a hand crew and press Cut line (or L), then drag a line across the fire's path. Anchor it on a road or water so the fire cannot run round the end.",map:{size:56,terrain:"slope",relief:3,axis:90,axisAt:.45,lakes:[[.85,.18,.08]],farms:[[.62,.7,7,5]],forest:.16,brush:.34,base:"s",baseAt:.3,exit:"n",exitAt:.35},weather:{dir:150,speed:4.5,hum:32},fires:[{x:.42,y:.22,n:5}],start:["crew","crew","engine"],roster:{crew:2,engine:1},budget:2e3,limit:720,goals:[{kind:"houses",pct:100}],bonus:[{kind:"area",pct:16},{kind:"spend",max:500}]},{id:"big-blade",preburn:60,name:"Big Blade",seed:3313,region:"Pinegate Hill",brief:"A forest fire is creeping toward the village of Pinegate. Forest fires burn hot and long. A bulldozer cuts a wide break fast, even through trees.",tip:"Dozers clear a two-cell-wide line, which even a hot forest fire struggles to jump. Use crews to beat out small grass flames.",map:{size:60,terrain:"hills",relief:4,lakes:[[.15,.2,.08]],town:{x:.68,y:.64,r:6,houses:12,residents:0},forest:.5,brush:.15,base:"e",baseAt:.8,deadEnd:!0},weather:{dir:135,speed:5,hum:30},fires:[{x:.3,y:.3,n:5}],start:["dozer","crew","engine"],roster:{dozer:1,engine:2,crew:1},budget:3500,limit:900,goals:[{kind:"houses",pct:90}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:1500}]},{id:"bucket-run",preburn:60,name:"Bucket Run",seed:4421,region:"Mirror Lake",brief:"Lightning has lit the forest on the far side of Mirror Lake, where trucks struggle to reach. A water helicopter can scoop from the lake and drop on the flames.",tip:"Select the helicopter and right-click or tap the fire to start bucket drops. It refills from the nearest lake by itself.",map:{size:60,terrain:"hills",relief:5,lakes:[[.42,.55,.14]],town:{x:.78,y:.78,r:5,houses:9,residents:0},cabins:[[.6,.16,2],[.72,.34,2]],forest:.52,brush:.18,base:"e",baseAt:.8,deadEnd:!0},weather:{dir:100,speed:5,hum:34},fires:[{x:.14,y:.3,n:4}],start:["heli","engine"],roster:{heli:1,crew:2,engine:1},budget:4500,limit:900,goals:[{kind:"houses",pct:90}],bonus:[{kind:"area",pct:14},{kind:"spend",max:2500}]},{id:"everyone-out",preburn:30,name:"Everyone Out",seed:5531,region:"Hollin Cross",brief:"A fast grass fire is running at Hollin Cross and people are still at home. Get every resident out by bus and police car while the engines hold the edge.",tip:"Houses with people inside show a figure. Select a bus or police car and tap the house. They drive everyone back to the station by themselves.",map:{size:64,terrain:"flat",relief:2.5,lakes:[[.85,.85,.07]],town:{x:.58,y:.5,r:8,houses:18,residents:.65},farms:[[.22,.75,6,4]],forest:.14,brush:.18,base:"s",baseAt:.7},weather:{dir:80,speed:6,hum:28},fires:[{x:.12,y:.38,n:5}],start:["bus","police","engine","engine"],roster:{bus:1,police:2,engine:1,dozer:1},budget:3500,limit:900,goals:[{kind:"evac"},{kind:"houses",pct:60}],bonus:[{kind:"houses",pct:90},{kind:"spend",max:1500}]},{id:"red-line",preburn:15,name:"Red Line",seed:6637,region:"Saltbush Flats",brief:"Wind is driving a brush fire across Saltbush Flats toward two farms. An air tanker can lay a long line of retardant that slows the fire to a crawl.",tip:"Press the Air tanker card, then drag across the map ahead of the fire to set the drop line. Back the line up with crews and engines before the retardant wears off.",map:{size:68,terrain:"hills",relief:3,farms:[[.8,.32,6,4],[.84,.7,5,4]],lakes:[[.5,.88,.07]],forest:.1,brush:.45,base:"s",baseAt:.55,exit:"e"},weather:{dir:95,speed:7,hum:26},fires:[{x:.08,y:.5,n:5}],start:["engine","crew","crew"],roster:{tanker:3,engine:2,dozer:1,crew:1},budget:7e3,limit:900,goals:[{kind:"houses",pct:75}],bonus:[{kind:"houses",pct:100},{kind:"area",pct:25}]},{id:"turning-wind",preburn:35,name:"Turning Wind",seed:7741,region:"Alder Gap",brief:"The fire above Alder Gap is running north-east, away from town. The forecast says that will not last: the wind will swing round and drive it south, straight at the houses.",tip:"Watch the wind dial and the radio. Build your defences on the side the fire will turn toward before the shift arrives.",map:{size:72,terrain:"valley",relief:4,axis:90,river:{from:"n",to:"s",w:1.2,wiggle:.6,a:.3,b:.25},town:{x:.66,y:.66,r:7,houses:16,residents:.4},forest:.42,brush:.2,base:"e",baseAt:.85,deadEnd:!0},weather:{dir:60,speed:4,hum:30},fires:[{x:.56,y:.3,n:8}],events:[{kind:"wind",t:75,warn:55,dir:180,speed:8}],start:["engine","engine","dozer","bus"],roster:{engine:1,crew:2,dozer:1,heli:1,police:1},budget:6e3,limit:960,goals:[{kind:"houses",pct:80},{kind:"evac"}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:3500}]},{id:"dry-lightning",preburn:30,name:"Dry Lightning",seed:8849,region:"Tamarack Basin",brief:"A dry thunderstorm is rolling over Tamarack Basin. Lightning will start new fires one after another, and the air is getting drier.",tip:"Hit new starts while they are small. A single engine can stop a fresh fire that would take a whole team an hour later.",map:{size:76,terrain:"hills",relief:4,lakes:[[.5,.48,.09],[.15,.85,.06]],town:{x:.8,y:.25,r:6,houses:12,residents:0},farms:[[.25,.3,6,4]],cabins:[[.6,.85,2]],forest:.4,brush:.2,base:"s",baseAt:.55},weather:{dir:60,speed:4,hum:30},fires:[{x:.3,y:.62,n:3},{x:.7,y:.6,t:60,warn:25},{x:.45,y:.2,t:140,warn:25},{x:.82,y:.7,t:230,warn:25}],events:[{kind:"humid",t:120,warn:40,value:18}],start:["engine","engine","heli"],roster:{engine:2,crew:2,heli:1,dozer:1},budget:7e3,limit:1020,goals:[{kind:"houses",pct:90}],bonus:[{kind:"area",pct:12},{kind:"spend",max:4e3}]},{id:"across-the-river",preburn:60,name:"Across the River",seed:9901,region:"Fordwick",brief:"The fire is on the far bank of the Fordwick river, and the wind is strong enough to throw embers across the water at the town.",tip:"Spot fires start ahead of the main front in strong wind. Keep a unit back on the town side to catch them early, and get people out.",map:{size:76,terrain:"valley",relief:3,axis:0,river:{from:"w",to:"e",w:1.8,wiggle:.5},town:{x:.55,y:.78,r:7,houses:16,residents:.5},forest:.42,brush:.2,base:"s",baseAt:.25},weather:{dir:175,speed:9,hum:24},fires:[{x:.5,y:.14,n:5}],embers:1.5,start:["engine","engine","bus","police"],roster:{engine:2,crew:2,heli:1,bus:1,police:1,tanker:1},budget:7e3,limit:960,goals:[{kind:"evac"},{kind:"houses",pct:75}],bonus:[{kind:"houses",pct:95},{kind:"area",pct:30}]},{id:"night-shift",preburn:60,name:"Night Shift",seed:10303,region:"Owlwood Lodge",brief:"A fire broke out in Owlwood after dark. The old lodge and the cabins around it are in its path. At night the glow shows you where the fire is.",tip:"The lodge is the key target. Ring it with breaks and soaked ground early, then fight the head of the fire.",night:!0,map:{size:72,terrain:"hills",relief:4.5,lakes:[[.72,.32,.09]],town:{x:.65,y:.68,r:5,houses:8,residents:.3},lodge:[.48,.48,3],cabins:[[.82,.55,2],[.4,.75,2]],forest:.55,brush:.15,base:"e",baseAt:.85},weather:{dir:120,speed:5,hum:36},fires:[{x:.2,y:.2,n:5}],start:["engine","engine","dozer","crew","police"],roster:{engine:1,crew:2,dozer:1,heli:1,bus:1},budget:6e3,limit:1020,goals:[{kind:"protect",house:"lodge",name:"the lodge"},{kind:"evac"}],bonus:[{kind:"houses",pct:90},{kind:"noloss"}]},{id:"ridgeline",preburn:50,name:"Ridgeline",seed:11411,region:"High Sorrel",brief:"High Sorrel sits on a ridge with brush slopes below. Fire runs uphill much faster than down, and it is climbing toward the town from the valley.",tip:"Cut breaks on the ridge top, not halfway up the slope: the fire slows as it crests. Helicopters can reach the steep ground.",map:{size:80,terrain:"ridge",relief:7,axis:0,axisAt:.4,lakes:[[.85,.85,.07]],town:{x:.5,y:.38,r:7,houses:16,residents:.35},forest:.3,brush:.4,base:"w",baseAt:.38},weather:{dir:0,speed:5,hum:26},fires:[{x:.45,y:.82,n:5},{x:.65,y:.86,n:3}],start:["dozer","engine","engine","crew","bus"],roster:{dozer:1,engine:1,crew:2,heli:2,police:1},budget:8e3,limit:1020,goals:[{kind:"houses",pct:80},{kind:"evac"}],bonus:[{kind:"houses",pct:100},{kind:"spend",max:5e3}]},{id:"lean-year",preburn:40,name:"Lean Year",seed:12517,region:"Dunmore Downs",brief:"The budget has been cut to the bone and a big grass fire is heading for Dunmore. Every dollar has to count.",tip:"Hand crews are cheap and grass fires stop dead at a cut line. Use roads and the lake as anchors, and only call in what you need.",map:{size:76,terrain:"flat",relief:2.5,lakes:[[.45,.6,.08]],town:{x:.72,y:.55,r:8,houses:20,residents:0},farms:[[.3,.25,7,5]],forest:.14,brush:.16,base:"s",baseAt:.72},weather:{dir:100,speed:6,hum:28},fires:[{x:.12,y:.55,n:5}],start:["crew","engine"],roster:{crew:4,engine:2,dozer:1,heli:1},budget:2200,limit:960,goals:[{kind:"houses",pct:80}],bonus:[{kind:"houses",pct:95},{kind:"spend",max:1200}]},{id:"firestorm",preburn:45,name:"Firestorm",seed:13619,region:"Ashby Valley",brief:"The worst day of the season. A gale is driving a crown fire down Ashby Valley toward two towns, throwing embers far ahead. Rain is forecast, but not for a while.",tip:"You cannot stop the head of this fire until the rain comes. Get people out, protect the towns with wide breaks and retardant, and hold on.",map:{size:88,terrain:"valley",relief:4,axis:0,axisAt:.5,river:{from:"w",to:"e",w:1.3,wiggle:.8,a2:.62,b2:.66},town:{x:.68,y:.48,r:7,houses:16,residents:.5},farms:[[.35,.78,7,5]],cabins:[[.82,.8,3]],forest:.45,brush:.2,base:"s",baseAt:.8},weather:{dir:95,speed:10,hum:18},fires:[{x:.1,y:.42,n:6}],embers:1.4,selfEvac:26,events:[{kind:"rain",t:420,warn:120,dur:160,amount:.9},{kind:"wind",t:260,warn:50,dir:110,speed:12}],start:["engine","engine","dozer","bus","police","heli"],roster:{engine:2,crew:2,dozer:1,heli:1,bus:1,police:1,tanker:3},budget:12e3,limit:1080,goals:[{kind:"evac"},{kind:"houses",pct:70}],bonus:[{kind:"houses",pct:90},{kind:"noloss"}]}],xv=["Bramble","Kestrel","Willowmere","Stonecroft","Harrow","Fernley","Cinder","Juniper","Marrow","Elmstead","Gorse","Hazel","Quarry","Rook","Thistle","Wren","Oakhurst","Sedge","Larch","Bracken"],yv=["Hollow","Ridge","Valley","Heights","Downs","Creek","Flats","Park","Springs","Hills"];function Uc(i,e=1){let t=ks(i*7919+e*104729),n=Math.min(1,(e-1)/12),s=64+Math.round(t()*3+n*3)*4,r=t.pick(["hills","hills","valley","ridge","flat","slope"]),a=Math.round(t()*8)*45,o=(a-90)*Math.PI/180,l=Math.cos(o),c=Math.sin(o),d=.5+l*.16+(t()-.5)*.1,f=.5+c*.16+(t()-.5)*.1,u=.5-l*.22+(t()-.5)*.12,p=.5-c*.22+(t()-.5)*.12,x=Math.abs(l)>Math.abs(c)?l>0?"e":"w":c>0?"s":"n",T=t()<.6?.3+t()*.4:0,g=[];for(let w=0;w<1+(t()<.6?1:0);w++)g.push([.15+t()*.7,.15+t()*.7,.05+t()*.05]);let y=t()<.7?[[.2+t()*.6,.2+t()*.6,5+t.int(0,2),4+t.int(0,1)]]:[],_=t()<.5?.16:.84,R=r==="valley"&&t()<.7?Math.abs(l)>Math.abs(c)?{from:"w",to:"e",a2:_,b2:_,w:1.3,wiggle:.3}:{from:"n",to:"s",a:_,b:_,w:1.3,wiggle:.3}:null,v=[{x:kr(u),y:kr(p),n:5+Math.round(n*2)}],M=[];t()<.35+n*.3&&v.push({x:kr(.5+(t()-.5)*.7),y:kr(.5+(t()-.5)*.7),t:90+t.int(0,150),warn:25}),t()<.3+n*.3&&M.push({kind:"wind",t:150+t.int(0,150),warn:60,dir:(a+(t()<.5?45:-45)+360)%360,speed:6+Math.round(n*4)}),t()<.4&&M.push({kind:"rain",t:480+t.int(0,200),warn:90,dur:90+t.int(0,60),amount:.7}),t()<.3+n*.2&&M.push({kind:"humid",t:80+t.int(0,100),warn:40,value:16});let A=Math.round((5e3+n*5e3+(T?1e3:0))/100)*100,m=[{kind:"houses",pct:85-Math.round(n*10)}];return T&&m.push({kind:"evac"}),{id:`season-${i}-${e}`,season:!0,day:e,name:`${t.pick(xv)} ${t.pick(yv)}`,seed:i*31+e*977>>>0,region:"Fire Season",preburn:40+Math.round(n*40),brief:`Day ${e} of the fire season. ${T?"People are still at home in the town.":"The town has already been warned."} Wind toward the ${["north","north-east","east","south-east","south","south-west","west","north-west"][Math.round(a/45)%8]} at ${Math.round(5+n*4.5)} m/s.`,tip:"",night:t()<.2,map:{size:s,terrain:r,relief:2.5+t()*3,axis:t.int(0,179),river:R,lakes:g,farms:y,town:{x:kr(d),y:kr(f),r:6+t.int(0,2),houses:12+t.int(0,6),residents:T},cabins:t()<.4?[[.2+t()*.6,.2+t()*.6,2]]:[],forest:.25+t()*.25,brush:.15+t()*.15,base:x,baseAt:.35+t()*.3,deadEnd:!0},weather:{dir:a,speed:5+n*4.5+t()*1.5,hum:32-n*12},fires:v,events:M,embers:1+n*.4,selfEvac:16+Math.round(n*10),start:["engine","engine",...T?["bus"]:["crew"]],roster:{engine:2,crew:2,dozer:1,heli:1,bus:T?1:0,police:T?2:0,tanker:n>.3?1:0},budget:A,limit:1020,goals:m,bonus:[{kind:"houses",pct:95},{kind:"area",pct:15+Math.round(n*10)}]}}var kr=i=>Math.min(.88,Math.max(.12,i));function _p(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=o;let c=0;for(let d=0;d<i.length;++d){let f=i[d],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(f.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(t){let d=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+d);d+=i[u].attributes.position.count}l.setIndex(f)}for(let d in r){let f=yp(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(let d in a){let f=a[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<f;++u){let p=[];for(let T=0;T<a[d].length;++T)p.push(a[d][T][u]);let x=yp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function yp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new Gt(a,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=d.count;u<p;u++)for(let x=0;x<t;x++){let T=d.getComponent(u,x);o.setComponent(u+f,x,T)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}var Fc=new ut;function Vi(i,e,t=1){i.index&&(i=i.toNonIndexed()),i.deleteAttribute("uv"),Fc.set(e);let n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=Fc.r*t,s[r*3+1]=Fc.g*t,s[r*3+2]=Fc.b*t;return i.setAttribute("color",new Gt(s,3)),i}var $e=(i,e,t,n,s,r,a,o=0)=>{let l=new Qi(i,e,t);return o&&l.rotateY(o),l.translate(n,s,r),Vi(l,a)},un=(i,e,t,n,s,r,a,o,l=0,c=0)=>{let d=new As(i,e,t,n);return l&&d.rotateX(l),c&&d.rotateZ(c),d.translate(s,r,a),Vi(d,o)},Bu=(i,e,t,n,s,r,a)=>{let o=new Ta(i,e,t,1,!0);return o.translate(n,s,r),Vi(o,a)},zr=(i,e,t,n,s,r=1,a=1,o=1)=>{let l=new Fa(i,0);return l.scale(r,a,o),l.translate(e,t,n),Vi(l,s)},tn=i=>{let e=_p(i,!1);return e.computeBoundingSphere(),e},ku=(i,e,t,n=t)=>i.flatMap(s=>[un(t,t,.07,8,s,n,e,2237480,Math.PI/2),un(t,t,.07,8,s,n,-e,2237480,Math.PI/2)]);function _v(i,e,t,n,s){let r=new Tr;r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(0,t),r.lineTo(-e/2,0);let a=new Ua(r,{depth:i,bevelEnabled:!1});return a.rotateY(Math.PI/2),a.translate(-i/2,n,0),Vi(a,s)}function vp(){let i=tn([un(.05,.07,.3,5,0,.15,0,7031342),Bu(.36,.62,6,0,.55,0,3107636),Bu(.27,.5,6,0,.86,0,3833148),Bu(.16,.34,6,0,1.12,0,4623429)]),e=tn([un(.05,.07,.4,5,0,.2,0,7031342),zr(.34,0,.62,0,5212730,1,.85,1),zr(.22,.14,.82,.06,6134339)]),t=tn([zr(.2,0,.12,0,7113276,1.2,.7,1.1),zr(.14,.13,.15,.08,8231749,1,.8,1)]),n=tn([zr(.26,0,.08,0,9209725,1.2,.55,1),zr(.15,.2,.05,.1,10196619,1,.6,1)]),s=tn([un(.13,.13,.24,8,0,.13,0,14267990,Math.PI/2)]);return{conifer:i,broad:e,bush:t,rock:n,bale:s}}function Mp(){let i=tn([$e(.66,.4,.56,0,.2,0,16777215),$e(.12,.22,.02,.12,.11,.285,4863014),$e(.13,.11,.02,-.16,.24,.285,3623258),$e(.13,.11,.02,.12,.24,-.285,3623258),$e(.02,.11,.13,.335,.24,0,3623258),$e(.02,.11,.13,-.335,.24,0,3623258)]),e=tn([_v(.76,.68,.28,.4,16777215),$e(.08,.16,.08,-.18,.6,-.1,10128768)]),t=tn([$e(.11,.09,.012,-.16,.24,.293,16777215),$e(.11,.09,.012,.12,.24,-.293,16777215),$e(.012,.09,.11,.343,.24,0,16777215),$e(.012,.09,.11,-.343,.24,0,16777215)]),n=tn([$e(1.7,.62,1.1,0,.31,0,14209732),$e(1.74,.08,1.14,0,.66,0,10369580),$e(.42,.44,.02,-.5,.22,.56,12071466),$e(.42,.44,.02,0,.22,.56,12071466),$e(.42,.44,.02,.5,.22,.56,12071466),$e(.5,.34,.5,.55,.87,-.2,14209732),$e(.54,.06,.54,.55,1.06,-.2,10369580),un(.015,.015,1.4,4,-.95,.7,.45,14540253),$e(.3,.18,.01,-.8,1.3,.45,14173230),un(.22,.22,.5,10,-1.25,.25,-.3,13223096),un(.24,.24,.05,10,-1.25,.52,-.3,10369580)]),s=tn([un(.05,.06,.2,6,0,.1,0,14170154),un(.06,.06,.04,6,0,.21,0,15781952),un(.025,.025,.12,5,0,.13,0,14170154,0,Math.PI/2)]),r=tn([$e(1,.1,1,0,0,0,9077112),$e(1,.08,.05,0,.09,.47,7037530),$e(1,.08,.05,0,.09,-.47,7037530)]),a=tn([$e(.6,.08,.5,0,.04,0,2236448),$e(.2,.18,.15,-.15,.09,.1,2762276,.4),$e(.08,.3,.08,-.18,.15,-.1,3814448),$e(.25,.06,.3,.15,.1,-.05,1710103,.7)]);return{walls:i,roof:e,windows:t,station:n,hydrant:s,deck:r,rubble:a}}function Sp(i){if(i==="engine")return tn([$e(1,.1,.4,0,.13,0,2763310),$e(.3,.3,.42,.34,.33,0,13970206),$e(.02,.12,.36,.495,.39,0,10474222),$e(.18,.1,.43,.32,.4,0,10474222),$e(.64,.33,.44,-.15,.345,0,13970206),$e(.65,.04,.45,-.15,.29,0,15921906),$e(.58,.05,.08,-.15,.54,.12,13224393),$e(.58,.05,.08,-.15,.54,-.12,13224393),un(.08,.08,.3,8,-.34,.6,0,15263976,Math.PI/2),$e(.06,.04,.26,.36,.5,0,16726832),...ku([.33,-.12,-.36],.21,.09)]);if(i==="crew"){let e=(t,n,s)=>[$e(.07,.13,.1,t,.065,n,3881518),$e(.1,.14,.13,t,.2,n,s),$e(.07,.07,.07,t,.31,n,14857356),un(.06,.065,.04,8,t,.36,n,15909424)];return tn([...e(.16,0,15909424),...e(-.02,.15,15251488),...e(-.02,-.15,15909424),...e(-.2,.02,15251488),$e(.36,.02,.02,.14,.2,.1,9071170,.5),$e(.3,.02,.02,-.06,.2,-.22,9071170,-.4)])}if(i==="dozer")return tn([$e(.72,.15,.13,0,.08,.2,2500138),$e(.72,.15,.13,0,.08,-.2,2500138),$e(.52,.24,.34,-.04,.26,0,15906565),$e(.26,.24,.3,-.12,.5,0,15906565),$e(.2,.14,.31,-.1,.52,0,3623258),$e(.06,.24,.6,.46,.16,0,5921374),$e(.22,.04,.04,.34,.24,.12,5921374),$e(.22,.04,.04,.34,.24,-.12,5921374),un(.025,.025,.22,6,.12,.47,.1,3355443)]);if(i==="heli"){let e=new Is(.3,8,6);e.scale(1.5,.95,.95),e.translate(.05,0,0);let t=new Is(.2,8,6);return t.scale(1,.8,1.05),t.translate(.33,.06,0),tn([Vi(e,13970206),Vi(t,10474222),$e(.7,.07,.07,-.6,.06,0,13970206),$e(.12,.22,.03,-.93,.15,0,15921906),$e(.08,.03,.26,-.9,.06,0,15921906),$e(.7,.03,.03,.03,-.3,.17,3355443),$e(.7,.03,.03,.03,-.3,-.17,3355443),$e(.03,.12,.03,.2,-.24,.15,3355443),$e(.03,.12,.03,-.15,-.24,.15,3355443),$e(.03,.12,.03,.2,-.24,-.15,3355443),$e(.03,.12,.03,-.15,-.24,-.15,3355443),un(.04,.04,.08,6,0,.3,0,3355443),$e(.36,.06,.06,-.05,.05,.3,15921906)])}return tn(i==="bus"?[$e(1.25,.34,.42,0,.29,0,15910171),$e(1.2,.12,.43,0,.36,0,3095626),$e(1.26,.04,.43,0,.47,0,16183512),$e(.02,.14,.36,.63,.34,0,10474222),...ku([.38,-.38],.21,.09)]:i==="police"?[$e(.72,.15,.36,0,.17,0,2574248),$e(.72,.05,.365,0,.27,0,15921906),$e(.38,.13,.32,-.04,.35,0,3095626),$e(.38,.03,.32,-.04,.43,0,15921906),$e(.06,.04,.1,-.04,.46,.08,16726832),$e(.06,.04,.1,-.04,.46,-.08,3111935),...ku([.24,-.24],.19,.075)]:[$e(.4,.4,.4,0,.2,0,16711935)])}function bp(){return tn([$e(1.5,.015,.07,0,0,0,2763310),$e(.07,.015,1.5,0,0,0,2763310)])}function wp(){return tn([un(.008,.008,.7,3,0,.35,0,2236962),un(.13,.09,.18,8,0,-.04,0,15231530)])}function Ep(){let i=new As(.2,.17,2.6,8);i.rotateZ(Math.PI/2);let e=new Is(.2,8,6);return e.scale(1.6,1,1),e.translate(1.3,0,0),tn([Vi(i,15921906),Vi(e,13970206),$e(.6,.05,3.2,.15,.12,0,15921906),$e(.6,.06,.4,.15,.12,1.45,13970206),$e(.6,.06,.4,.15,.12,-1.45,13970206),$e(.4,.5,.05,-1.15,.35,0,13970206),$e(.35,.04,1.1,-1.15,.1,0,15921906),$e(1.8,.06,.41,-.1,0,0,13970206),un(.1,.1,.5,8,.35,.02,.75,10132122,0,Math.PI/2),un(.1,.1,.5,8,.35,.02,-.75,10132122,0,Math.PI/2),$e(.5,.12,.3,.1,-.2,0,6974058)])}var uo=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;function Tp(){let i=new Xa;return i.setAttribute("position",new Gt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i}function Oc(i,e,t,n){let s=new pi(new Float32Array(t*n),n);return s.setUsage(mu),i.setAttribute(e,s),s}function Ap(i,e){let t=Tp(),n=Oc(t,"iPos",e,4),s=Oc(t,"iSize",e,2);t.instanceCount=0;let r={uTime:{value:0},uRight:{value:new V(1,0,0)},uWind:{value:new Pe},uBright:{value:1}},a=new Fn({uniforms:r,transparent:!0,depthWrite:!1,blending:Ol,blendSrc:$a,blendDst:Pr,blendSrcAlpha:$a,blendDstAlpha:Pr,vertexShader:`
      attribute vec4 iPos; attribute vec2 iSize; uniform vec3 uRight; uniform float uTime; uniform vec2 uWind;
      varying vec2 vUv; varying float vSeed; varying float vHeat;
      void main(){
        vec3 p = iPos.xyz + uRight * position.x * iSize.x + vec3(0.0, position.y * iSize.y, 0.0);
        float s = sin(uTime * 3.1 + iPos.w * 37.0) * 0.12;
        p.xz += (uWind + vec2(s, s * 0.6)) * position.y * position.y * iSize.y * 0.55;
        vUv = vec2(position.x + 0.5, position.y); vSeed = iPos.w; vHeat = iSize.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uTime; uniform float uBright; varying vec2 vUv; varying float vSeed; varying float vHeat; ${uo}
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
      }`}),o=new Ot(t,a);o.frustumCulled=!1,o.renderOrder=3,i.add(o);let l=0,c=e;return{mesh:o,uniforms:r,get count(){return l},get max(){return c},set limit(d){c=Math.min(e,d)},begin(){l=0},add(d,f,u,p,x,T){if(l>=c)return!1;let g=l++;return n.array[g*4]=d,n.array[g*4+1]=f,n.array[g*4+2]=u,n.array[g*4+3]=T,s.array[g*2]=p,s.array[g*2+1]=x,!0},end(){t.instanceCount=l,n.needsUpdate=!0,s.needsUpdate=!0,n.addUpdateRange?.(0,l*4),s.addUpdateRange?.(0,l*2)},dispose(){i.remove(o),t.dispose(),a.dispose()}}}function Bc(i,e,{additive:t=!1,soft:n=!1,order:s=2}={}){let r=Tp(),a=Oc(r,"iPos",e,4),o=Oc(r,"iCol",e,4);r.instanceCount=0;let l={uRight:{value:new V(1,0,0)},uUp:{value:new V(0,1,0)},uTime:{value:0}},c=new Fn({uniforms:l,transparent:!0,depthWrite:!1,blending:t?Ya:ss,vertexShader:`
      attribute vec4 iPos; attribute vec4 iCol; uniform vec3 uRight; uniform vec3 uUp;
      varying vec2 vUv; varying vec4 vCol; varying float vSeed;
      void main(){
        vec3 p = iPos.xyz + (uRight * position.x + uUp * (position.y - 0.5)) * iPos.w;
        vUv = vec2(position.x + 0.5, position.y); vCol = iCol; vSeed = fract(iPos.x * 3.7 + iPos.z * 1.3);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      varying vec2 vUv; varying vec4 vCol; varying float vSeed; uniform float uTime; ${uo}
      void main(){
        vec2 d = vUv - 0.5; float r = length(d) * 2.0;
        ${n?`float n = vn(vUv * 3.0 + vec2(vSeed * 13.0, uTime * 0.15)) * 0.55 + vn(vUv * 6.5 - vec2(uTime * 0.1, vSeed * 7.0)) * 0.45;
        float a = smoothstep(1.0, 0.25, r + (n - 0.5) * 0.55) * vCol.a;
        vec3 c = vCol.rgb * (0.82 + n * 0.32);`:"float a = smoothstep(1.0, 0.0, r); a *= a * vCol.a; vec3 c = vCol.rgb;"}
        if (a < 0.004) discard;
        gl_FragColor = ${t?"vec4(c * a, a)":"vec4(c, a)"};
      }`}),d=new Ot(r,c);d.frustumCulled=!1,d.renderOrder=s,i.add(d);let f=16,u=new Float32Array(e*f),p=0,x=e;function T(y,_,R,v,M,A,m,w,N,E,I,U,B,S=0,H=0){let G;p<x?G=p++:G=tt()*p|0;let F=G*f;u[F]=y,u[F+1]=_,u[F+2]=R,u[F+3]=v,u[F+4]=M,u[F+5]=A,u[F+6]=m,u[F+7]=w,u[F+8]=N,u[F+9]=N,u[F+10]=E,u[F+11]=I,u[F+12]=U,u[F+13]=B,u[F+14]=S,u[F+15]=H}function g(y,_,R,v){for(let m=0;m<p;m++){let w=m*f;if(u[w+8]-=y,u[w+8]<=0||v&&u[w+1]<v(u[w],u[w+2])-.2){p--,m!==p&&u.copyWithin(w,p*f,p*f+f),m--;continue}let N=u[w+14],E=u[w+15];if(u[w+4]+=N*y,E){let I=Math.exp(-E*y);u[w+3]=_+(u[w+3]-_)*I,u[w+5]=R+(u[w+5]-R)*I}u[w]+=u[w+3]*y,u[w+1]+=u[w+4]*y,u[w+2]+=u[w+5]*y,u[w+6]+=u[w+7]*y}let M=a.array,A=o.array;for(let m=0;m<p;m++){let w=m*f,N=u[w+8]/u[w+9];M[m*4]=u[w],M[m*4+1]=u[w+1],M[m*4+2]=u[w+2],M[m*4+3]=Math.max(.01,u[w+6]);let E=Math.min(1,(1-N)*8)*Math.min(1,N*2.2);A[m*4]=u[w+10],A[m*4+1]=u[w+11],A[m*4+2]=u[w+12],A[m*4+3]=u[w+13]*E}r.instanceCount=p,a.needsUpdate=!0,o.needsUpdate=!0}return{mesh:d,uniforms:l,emit:T,update:g,get count(){return p},get max(){return x},set limit(y){x=Math.min(e,y),p>x&&(p=x)},clear(){p=0,r.instanceCount=0},dispose(){i.remove(d),r.dispose(),c.dispose()}}}function Rp(i,e=1400){let t=new Float32Array(e*2*3),n=new Float32Array(e*2);for(let l=0;l<e;l++){let c=(tt()-.5)*60,d=tt()*30,f=(tt()-.5)*60,u=tt();t.set([c,d,f,c,d,f],l*6),n[l*2]=0,n[l*2+1]=1}let s=new Vt;s.setAttribute("position",new Gt(t,3)),s.setAttribute("aEnd",new Gt(n,1));let r={uTime:{value:0},uCenter:{value:new V},uAmount:{value:0},uWind:{value:new Pe}},a=new Fn({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,fragmentShader:"uniform float uAmount; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.86, 0.95, (0.15 + vA * 0.3) * uAmount); }"}),o=new Ts(s,a);return o.frustumCulled=!1,o.renderOrder=4,o.visible=!1,i.add(o),{mesh:o,uniforms:r,set count(l){s.setDrawRange(0,Math.min(e,l)*2)}}}var _t=8,kc=-.12,Cp=[15985368,15259573,14279656,15783360,13621440,15321504,16052454],Ip=[11027247,8014390,5595243,9190191,7033924,4151915,10115642],Pp={house:{s:[1,1,1]},shop:{s:[1.1,.95,1],wall:15127459,roof:5203056},farm:{s:[1.1,1.05,1],wall:16184042,roof:7031354},barn:{s:[1.4,1.3,1.15],wall:11022890,roof:4867136},cabin:{s:[.9,.95,.9],wall:9067062,roof:4152634},lodge:{s:[1.6,1.4,1.45],wall:8015406,roof:3099187}};function Lp(i){let e={...vp(),...Mp()},t=new Ps({vertexColors:!0}),n=Object.fromEntries(ho.map(N=>[N,Sp(N)])),s=bp(),r=wp(),a=Ep(),o=new Cs(.58,.72,28);o.rotateX(-Math.PI/2);let l=new Ea(.5,16);l.rotateX(-Math.PI/2);let c=new Si(1,1);c.translate(.5,0,0);let d={value:0},f=null,u=Mv();function p(N,E){x();let I=N.map,{W:U,H:B,N:S,hv:H,type:G}=I,F=U+1,Z=new _i;i.add(Z);let q=(ne,ae)=>{ne=vt(ne,0,U-.001),ae=vt(ae,0,B-.001);let h=Math.floor(ne),D=Math.floor(ae),L=ne-h,O=ae-D,j=H[D*F+h],me=H[D*F+h+1],Ye=H[(D+1)*F+h],We=H[(D+1)*F+h+1];return(j*(1-L)+me*L)*(1-O)+(Ye*(1-L)+We*L)*O},te=(ne,ae)=>Math.max(q(ne,ae),kc),ee=document.createElement("canvas");ee.width=U*_t,ee.height=B*_t;let Te=ee.getContext("2d");vv(Te,N,E);let Oe=new wr(ee);Oe.colorSpace=mn,Oe.anisotropy=4;let re=new Uint8Array(S*4),we=new ws(re,U,B,Jn);we.magFilter=xn,we.minFilter=xn,we.needsUpdate=!0;let Ae=new Float32Array(F*(B+1)*3),ze=new Float32Array(F*(B+1)*2),Re=[];for(let ne=0;ne<=B;ne++)for(let ae=0;ae<=U;ae++){let h=ne*F+ae;Ae[h*3]=ae,Ae[h*3+1]=H[h],Ae[h*3+2]=ne,ze[h*2]=ae/U,ze[h*2+1]=1-ne/B}for(let ne=0;ne<B;ne++)for(let ae=0;ae<U;ae++){let h=ne*F+ae,D=h+1,L=h+F,O=L+1;ae+ne&1?Re.push(h,L,D,D,L,O):Re.push(h,L,O,h,O,D)}let et=new Vt;et.setAttribute("position",new Gt(Ae,3)),et.setAttribute("uv",new Gt(ze,2)),et.setIndex(Re),et.computeVertexNormals(),Oe.flipY=!0;let Ke=new Ps({map:Oe});Ke.onBeforeCompile=ne=>{ne.uniforms.uState={value:we},ne.uniforms.uTime=d,ne.uniforms.uGrid={value:new Pe(U,B)},ne.fragmentShader=ne.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uState; uniform float uTime; uniform vec2 uGrid;
${uo}`).replace("#include <map_fragment>",`#include <map_fragment>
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
          totalEmissiveRadiance += vec3(1.0, 0.33, 0.05) * (hot * st.g * st.g * 2.4 * fl + (1.0 - hot) * st.g * smoothstep(0.8, 0.97, vn(suv * uGrid * 11.0 + uTime * 0.04)) * 1.6);`)};let ge=new Ot(et,Ke);ge.receiveShadow=!0,Z.add(ge);{let ne=[],ae=[],h=[],D=[];for(let Ce=0;Ce<=U;Ce++)D.push([Ce,0]);for(let Ce=1;Ce<=B;Ce++)D.push([U,Ce]);for(let Ce=U-1;Ce>=0;Ce--)D.push([Ce,B]);for(let Ce=B-1;Ce>=1;Ce--)D.push([0,Ce]);D.push([0,0]);let L=new ut(E?3812386:8018492),O=new ut(E?1906193:4863268),j=new ut(2911886);for(let[Ce,dt]of D){let Ee=H[dt*F+Ce],Ie=Math.max(Ee,kc),st=ne.length/3;ne.push(Ce,Ie,dt,Ce,Ee,dt,Ce,-3,dt);let mt=Ee<kc?j:L;if(ae.push(mt.r,mt.g,mt.b,L.r,L.g,L.b,O.r,O.g,O.b),st){let Kt=st-3;h.push(Kt,st,Kt+1,st,st+1,Kt+1,Kt+1,st+1,Kt+2,st+1,st+2,Kt+2)}}let me=new Vt;me.setAttribute("position",new Nt(ne,3)),me.setAttribute("color",new Nt(ae,3)),me.setIndex(h),me.computeVertexNormals();let Ye=new Ot(me,new Ps({vertexColors:!0,side:Zn}));Z.add(Ye);let We=new Ot(new Si(U+30,B+30),new An({color:E?724762:6126179,transparent:!0,opacity:.25}));We.rotation.x=-Math.PI/2,We.position.set(U/2,-3.2,B/2),Z.add(We)}let He=new Oa({color:E?1719637:3114672,transparent:!0,opacity:.84,shininess:90,specular:E?3359829:10471648});He.onBeforeCompile=ne=>{ne.uniforms.uTime=d,ne.vertexShader=ne.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),ne.fragmentShader=ne.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uTime;
${uo}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          float w1 = vn(vW.xz * 1.3 + vec2(uTime * 0.35, uTime * 0.2)), w2 = vn(vW.xz * 2.7 - vec2(uTime * 0.25, -uTime * 0.3));
          normal = normalize(normal + vec3((w1 - 0.5) * 0.35, 0.0, (w2 - 0.5) * 0.35));`)};let Qe=new Si(U,B);Qe.rotateX(-Math.PI/2),Qe.translate(U/2,kc,B/2);let le=new Ot(Qe,He);le.receiveShadow=!0,le.renderOrder=1,Z.add(le);let xe={conifer:0,broad:0,bush:0,rock:0,bale:0},ve=[],Le=3,Fe=new Int32Array(S*Le).fill(-1),ct=new Uint8Array(S),je=["conifer","broad","bush","rock","bale"],ft=(ne,ae,h,D,L,O,j)=>{let me=je.indexOf(ae),Ye=xe[ae]++;ve.push([me,Ye,h,D,L,O,j]),ct[ne]<Le&&(Fe[ne*Le+ct[ne]++]=me<<24|Ye)};for(let ne=0;ne<S;ne++){let ae=G[ne],h=ne%U,D=ne/U|0,L=me=>_n(ne,me,N.def.seed),O=()=>h+.2+L(7)*.6,j=()=>D+.2+L(8)*.6;ae===ce.FOREST?(ft(ne,L(1)<.72?"conifer":"broad",O(),j(),.95+L(2)*.5,L(3)*6.28,L(4)),L(5)<.45&&ft(ne,L(6)<.6?"conifer":"bush",h+.15+L(9)*.7,D+.15+L(10)*.7,.55+L(11)*.35,L(12)*6.28,L(13))):ae===ce.BRUSH?(ft(ne,"bush",O(),j(),.9+L(2)*.6,L(3)*6.28,L(4)),L(5)<.55&&ft(ne,L(6)<.25?"broad":"bush",h+.15+L(9)*.7,D+.15+L(10)*.7,L(6)<.25?.55:.7+L(11)*.4,L(12)*6.28,L(13))):ae===ce.GRASS?L(1)<.035?ft(ne,L(2)<.7?"broad":"conifer",O(),j(),.8+L(3)*.4,L(4)*6.28,L(5)):L(1)<.07&&ft(ne,"bush",O(),j(),.6+L(3)*.4,L(4)*6.28,L(5)):ae===ce.TOWN?L(1)<.16?ft(ne,"broad",O(),j(),.7+L(3)*.35,L(4)*6.28,L(5)):L(1)<.3&&ft(ne,"bush",O(),j(),.6+L(3)*.3,L(4)*6.28,L(5)):ae===ce.CROP?L(1)<.035&&ft(ne,"bale",O(),j(),1,L(4)*6.28,L(5)):ae===ce.ROCK&&ft(ne,"rock",O(),j(),.8+L(2)*.7,L(3)*6.28,L(4))}let Mt=je.map(ne=>{let ae=Math.max(1,xe[ne]),h=new ni(e[ne],t,ae);return h.count=xe[ne],h.castShadow=ne!=="bale"&&ne!=="rock",h.receiveShadow=!1,h.instanceColor=new pi(new Float32Array(ae*3),3),Z.add(h),{m:h,base:new Float32Array(ae*3),tr:new Float32Array(ae*5)}}),pt=new Ut,k=new Wn,X=new qn,K=new V,ue=new V,Y=new ut;for(let[ne,ae,h,D,L,O,j]of ve){let me=Mt[ne],Ye=q(h,D);me.tr.set([h,Ye,D,L,O],ae*5);let We=.82+j*.36,Ce=je[ne]==="bush"?.06*(j-.5):0;me.base.set([We+Ce,We,We-Ce*2],ae*3),me.m.instanceColor.setXYZ(ae,We+Ce,We,We-Ce*2),Ve(me,ae,1,1)}function Ve(ne,ae,h,D,L=0){let O=ae*5;X.set(L,ne.tr[O+4],L*.5),k.setFromEuler(X),K.set(ne.tr[O],ne.tr[O+1]-.02,ne.tr[O+2]),ue.set(ne.tr[O+3]*h,ne.tr[O+3]*D,ne.tr[O+3]*h),pt.compose(K,k,ue),ne.m.setMatrixAt(ae,pt)}for(let ne of Mt)ne.m.instanceMatrix.needsUpdate=!0,ne.m.instanceColor.needsUpdate=!0,ne.m.computeBoundingSphere();let _e=Math.max(1,N.houses.length),Me=new ni(e.walls,t,_e),P=new ni(e.roof,t,_e),b=new ni(e.rubble,t,_e),$=new An({color:16765562}),ye=new ni(e.windows,$,_e);for(let ne of[Me,P,b])ne.castShadow=!0,ne.receiveShadow=!0,ne.instanceColor=new pi(new Float32Array(_e*3),3),Z.add(ne);Z.add(ye),ye.visible=!!E;let ie=[];N.houses.forEach((ne,ae)=>{let h=Pp[ne.kind]||Pp.house,D=Ye=>_n(ne.id,Ye,N.def.seed),L=h.wall??Cp[D(1)*Cp.length|0],O=h.roof??Ip[D(2)*Ip.length|0],j=q(ne.x,ne.y)-.03,me=[0,Math.PI/2,Math.PI,-Math.PI/2][ne.rot]||0;ie.push({x:ne.x,y:j,z:ne.y,rot:me,s:h.s,wall:L,roof:O}),Y.set(L),Me.instanceColor.setXYZ(ae,Y.r,Y.g,Y.b),Y.set(O),P.instanceColor.setXYZ(ae,Y.r,Y.g,Y.b),b.instanceColor.setXYZ(ae,1,1,1),Se(ae,"ok")});function Se(ne,ae){let h=ie[ne];X.set(0,h.rot,0),k.setFromEuler(X),K.set(h.x,h.y,h.z);let D=ae==="lost";ue.set(D?0:h.s[0],D?0:h.s[1],D?0:h.s[2]),pt.compose(K,k,ue),Me.setMatrixAt(ne,pt),P.setMatrixAt(ne,pt),ye.setMatrixAt(ne,pt),ue.set(D?h.s[0]:0,D?1:0,D?h.s[2]:0),pt.compose(K,k,ue),b.setMatrixAt(ne,pt);let L=ae==="burning"?[1.25,.62,.42]:ae==="saved"?[.62,.58,.55]:[1,1,1];Y.set(h.wall),Me.instanceColor.setXYZ(ne,Y.r*L[0],Y.g*L[1],Y.b*L[2]),Y.set(h.roof),P.instanceColor.setXYZ(ne,Y.r*L[0],Y.g*L[1],Y.b*L[2]);for(let O of[Me,P,b,ye])O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0)}for(let ne of[Me,P,b,ye])ne.computeBoundingSphere();let be=new Ot(e.station,t),he=I.base.pad;be.position.set(he.x,q(he.x,he.y)-.02,he.y),be.rotation.y=I.base.side==="n"?Math.PI:I.base.side==="e"?Math.PI/2:I.base.side==="w"?-Math.PI/2:0,be.castShadow=!0,be.receiveShadow=!0,be.scale.setScalar(1.05),Z.add(be);let fe=I.hydrants.slice(0,-1),De=new ni(e.hydrant,t,Math.max(1,fe.length));De.count=fe.length,fe.forEach((ne,ae)=>{let h=ne%U+.82,D=(ne/U|0)+.82;pt.makeTranslation(h,q(h,D),D),De.setMatrixAt(ae,pt)}),Z.add(De);let z=[];for(let ne=0;ne<S;ne++)I.bridge[ne]&&z.push(ne);if(z.length){let ne=new ni(e.deck,t,z.length);ne.castShadow=!0,ne.receiveShadow=!0,z.forEach((ae,h)=>{let D=ae%U+.5,L=(ae/U|0)+.5,O=ae>=U&&I.bridge[ae-U]||ae+U<S&&(I.bridge[ae+U]||G[ae+U]===ce.ROAD)&&!(I.bridge[ae-1]||I.bridge[ae+1]);X.set(0,O?Math.PI/2:0,0),k.setFromEuler(X),K.set(D,.05,L),ue.set(1.02,1,1),pt.compose(K,k,ue),ne.setMatrixAt(h,pt)}),Z.add(ne)}let pe=new ni(new Si(.86,.86).rotateX(-Math.PI/2),new An({color:16765503,transparent:!0,opacity:.38,depthWrite:!1}),900);pe.count=0,pe.renderOrder=2,pe.frustumCulled=!1,Z.add(pe);let de=new Vt;de.setAttribute("position",new Gt(new Float32Array(384),3)),de.setAttribute("color",new Gt(new Float32Array(384),3));let ke=new Ts(de,new Es({vertexColors:!0,transparent:!0,opacity:.85,depthTest:!1}));ke.renderOrder=6,ke.frustumCulled=!1,Z.add(ke);let Ue=new Vt;Ue.setAttribute("position",new Gt(new Float32Array(400*3),3));let Be=new br(Ue,new Es({color:16769126,depthTest:!1}));Be.renderOrder=7,Be.frustumCulled=!1,Be.visible=!1,Z.add(Be);let it=new Vt;it.setAttribute("position",new Gt(new Float32Array(126),3));{let ne=[];for(let ae=0;ae<20;ae++){let h=ae*2;ne.push(h,h+1,h+2,h+1,h+3,h+2)}it.setIndex(ne)}let yt=new Ot(it,new An({color:14697530,transparent:!0,opacity:.45,depthWrite:!1,side:Zn}));yt.renderOrder=6,yt.frustumCulled=!1,yt.visible=!1,Z.add(yt);let Ne=null,ht=N.houses.map(ne=>{let ae=new Ma(new Mr({map:u.res[1],depthTest:!1,transparent:!0,sizeAttenuation:!1}));return ae.scale.set(.05,.05,1),ae.center.set(.5,0),ae.renderOrder=8,ae.position.set(ne.x,q(ne.x,ne.y)+(ne.kind==="lodge"?1.5:1),ne.y),ae.visible=!1,Z.add(ae),ae});return f={sim:N,group:Z,cv:ee,ctx:Te,groundTex:Oe,stData:re,stateTex:we,terrain:ge,tmat:Ke,waterMesh:le,wmat:He,inst:Mt,cellInst:Fe,cellN:ct,KINDS:je,setM:Ve,walls:Me,roofs:P,rubble:b,wins:ye,houseM:Se,hState:N.houses.map(()=>"ok"),planMesh:pe,orderLines:ke,lineGeo:de,dragLine:Be,dragGeo:Ue,ribbon:yt,ribbonGeo:it,markers:ht,gy:q,surf:te,units:new Map,planes:new Map,smoulder:new Float32Array(S),seenFire:new Uint8Array(S),brkDrawn:new Uint8Array(S),groundDirty:0,night:E,boxSel:Ne,st:be,hm:De},f}function x(){f&&(i.remove(f.group),f.group.traverse(N=>{if(N.isMesh||N.isLine||N.isSprite){N.geometry&&!Object.values(e).includes(N.geometry)&&!Object.values(n).includes(N.geometry)&&N.geometry!==s&&N.geometry!==r&&N.geometry!==a&&N.geometry!==o&&N.geometry!==l&&N.geometry!==c&&N.geometry.dispose();let E=Array.isArray(N.material)?N.material:[N.material];for(let I of E)I&&I!==t&&I.dispose()}}),f.groundTex.dispose(),f.stateTex.dispose(),f=null)}let T=new Ut,g=new Wn,y=new qn,_=new ut;function R(N,E,I,U){if(!f)return;let B=f.sim,S=B.map,{W:H,N:G,type:F}=S;d.value=E;let Z=B.takeDirty(),q=new Set;for(let ge of Z){let He=B.fire[ge];He===1&&!f.seenFire[ge]&&(f.seenFire[ge]=1),He===2&&f.seenFire[ge]!==2&&(f.seenFire[ge]=2,f.smoulder[ge]=1),B.brk[ge]&&!f.brkDrawn[ge]&&(f.brkDrawn[ge]=1,A(ge),f.groundDirty=1);for(let Qe=0;Qe<f.cellN[ge];Qe++){let le=f.cellInst[ge*3+Qe],xe=le>>24,ve=le&16777215,Le=f.inst[xe],Fe=Le.base;if(B.brk[ge]&&xe!==3){f.setM(Le,ve,0,0),q.add(xe);continue}He===1?Le.m.instanceColor.setXYZ(ve,Fe[ve*3]*1.1,Fe[ve*3+1]*.5,Fe[ve*3+2]*.28):He===2?(Le.m.instanceColor.setXYZ(ve,.13,.12,.11),f.setM(Le,ve,xe===0?.45:.6,xe===2?.45:.92,xe===0?0:.18)):He===3&&Le.m.instanceColor.setXYZ(ve,Fe[ve*3]*.55,Fe[ve*3+1]*.45,Fe[ve*3+2]*.35),q.add(xe)}}for(let ge of q)f.inst[ge].m.instanceColor.needsUpdate=!0,f.inst[ge].m.instanceMatrix.needsUpdate=!0;f.groundDirty&&(f.groundDirty+=N)>.35&&(f.groundTex.needsUpdate=!0,f.groundDirty=0),B.houses.forEach((ge,He)=>{f.hState[He]!==ge.state&&(f.hState[He]=ge.state,f.houseM(He,ge.state))});let te=f.stData,ee=B.fire,Te=B.heat,Oe=B.wet,re=B.ret,we=B.burnT,Ae=f.smoulder;for(let ge=0;ge<G;ge++){let He=ee[ge],Qe=ge*4,le=0,xe=0;if(He===1){let ve=Xt[F[ge]].burn||1;le=.35+(1-we[ge]/ve)*.6,xe=Math.min(1,Te[ge]*.95)}else He===2?(le=1,Ae[ge]>0&&(Ae[ge]=Math.max(0,Ae[ge]-N/50),xe=Ae[ge]*.3)):He===3&&(le=.55);te[Qe]=le*255,te[Qe+1]=xe*255,te[Qe+2]=Oe[ge]*255,te[Qe+3]=re[ge]*255}f.stateTex.needsUpdate=!0,v(N,E,I,U),M(N),B.houses.forEach((ge,He)=>{let Qe=f.markers[He],le=ge.residents>0&&ge.state!=="lost";if(Qe.visible=le||ge.kind==="lodge"&&ge.state!=="lost"&&U.protectLodge,!Qe.visible)return;let xe=ge.threat>.35;Qe.material.map=ge.residents>0?(xe?u.hot:u.res)[Math.min(4,ge.residents)]:u.star;let ve=(U.small?.075:.05)*(xe?1+.12*Math.sin(E*8):1);Qe.scale.set(ve,ve,1)});let ze=0;for(let ge of B.units){let He=ge.job;if(!(!He||He.kind!=="line"))for(let Qe=He.k;Qe<He.cells.length&&ze<900;Qe++){let le=He.cells[Qe];if(B.brk[le])continue;let xe=le%H+.5,ve=(le/H|0)+.5;T.makeTranslation(xe,f.surf(xe,ve)+.06,ve),f.planMesh.setMatrixAt(ze++,T)}}f.planMesh.count=ze,f.planMesh.instanceMatrix.needsUpdate=!0;let Re=f.lineGeo.attributes.position.array,et=f.lineGeo.attributes.color.array,Ke=0;for(let ge of B.units){if(!ge.sel||!ge.job||Ke>=64)continue;let He=ge.job,Qe,le,xe=8191050;if(He.kind==="line"){let Le=He.cells[Math.min(He.k,He.cells.length-1)];Qe=Le%H+.5,le=(Le/H|0)+.5,xe=16765503}else if(He.kind==="evac"){let Le=B.houses[He.house];if(!Le)continue;Qe=ge.mode==="safe"?S.base.pad.x:Le.x,le=ge.mode==="safe"?S.base.pad.y:Le.y,xe=8368895}else if(He.kind==="refill"||He.kind==="return"){let Le=ge.path&&ge.path[ge.path.length-1];if(!Le)continue;[Qe,le]=Le,xe=7328767}else if(He.x!==void 0)Qe=He.x,le=He.y,xe=He.kind==="move"?8191050:16747084;else continue;let ve=f.surf(ge.x,ge.y)+.25+(ge.type==="heli"?ge.z:0);Re.set([ge.x,ve,ge.y,Qe,f.surf(Qe,le)+.2,le],Ke*6),_.set(xe),et.set([_.r,_.g,_.b,_.r,_.g,_.b],Ke*6),Ke++}f.lineGeo.setDrawRange(0,Ke*2),f.lineGeo.attributes.position.needsUpdate=!0,f.lineGeo.attributes.color.needsUpdate=!0}function v(N,E,I,U){let B=f.sim,S=new Set,H=U.unitScale||1;for(let G of B.units){S.add(G.id);let F=f.units.get(G.id);if(!F){let Te=new Ot(n[G.type],t);Te.castShadow=!0;let Oe=new Ot(o,new An({color:8191050,transparent:!0,opacity:.95,depthWrite:!1}));Oe.renderOrder=5;let re=new Ot(l,new An({color:0,transparent:!0,opacity:.22,depthWrite:!1}));re.renderOrder=1;let we=new _i,Ae=new Ot(c,new An({color:1316383,transparent:!0,opacity:.8,depthTest:!1})),ze=new Ot(c,new An({color:5227519,depthTest:!1})),Re=new Ot(c,new An({color:8191050,depthTest:!1}));Ae.scale.set(.9,.14,1),Ae.position.x=-.45,ze.scale.set(.84,.08,1),ze.position.set(-.42,0,.001),Re.scale.set(.84,.05,1),Re.position.set(-.42,-.1,.001);for(let et of[Ae,ze,Re])et.renderOrder=9;we.add(Ae,ze,Re),F={mesh:Te,ring:Oe,shadow:re,gauge:we,fill:ze,hp:Re,rotor:null,bucket:null,bob:Math.random()*6},G.type==="heli"&&(F.rotor=new Ot(s,t),F.rotor.position.y=.36,Te.add(F.rotor),F.bucket=new Ot(r,t),F.bucket.castShadow=!0),f.group.add(Te,Oe,re,we),F.bucket&&f.group.add(F.bucket),f.units.set(G.id,F)}let Z=f.surf(G.x,G.y),q=G.type==="heli",te=q?Z+G.z+.4*Math.sin(E*2+F.bob)*.15:Z+(G.type==="crew"&&G.moving?Math.abs(Math.sin(E*9+F.bob))*.04:0);F.mesh.position.set(G.x,te,G.y),F.mesh.rotation.set((q&&G.moving,0),-G.hd,q&&G.moving?-.15:0,"YXZ"),F.mesh.scale.setScalar(H*(q?1.15:1)),F.rotor&&(F.rotor.rotation.y=E*28),F.bucket&&(F.bucket.position.set(G.x,te-.95*H,G.y),F.bucket.scale.setScalar(H),F.bucket.visible=!0,F.bucket.material=t),F.ring.visible=!!G.sel,F.ring.position.set(G.x,Z+.05,G.y),F.ring.scale.setScalar(H*(G.type==="bus"?1.3:1)),F.shadow.visible=q,F.shadow.position.set(G.x,Z+.03,G.y),F.shadow.scale.setScalar(H*.9);let ee={engine:100,heli:1}[G.type];if(F.gauge.visible=!!G.sel||ee&&G.water<ee*.3&&U.showGauges||G.hp<99,F.gauge.visible){F.gauge.position.set(G.x,te+(q?.7:.85)*H,G.y),F.gauge.quaternion.copy(I.quaternion),F.gauge.scale.setScalar(H*.9),F.fill.visible=!!ee,ee&&(F.fill.scale.x=.84*Math.max(.02,G.water/ee));let Te={engine:100,crew:100,dozer:150,heli:100,bus:100,police:100}[G.type];F.hp.scale.x=.84*Math.max(.02,G.hp/Te),F.hp.material.color.setHex(G.hp/Te>.5?8191050:16734780)}}for(let[G,F]of f.units)if(!S.has(G)){f.group.remove(F.mesh,F.ring,F.shadow,F.gauge),F.bucket&&f.group.remove(F.bucket);for(let Z of[F.ring,F.shadow,F.fill,F.hp])Z.material.dispose();F.gauge.children[0].material.dispose(),f.units.delete(G)}}function M(){let N=f.sim,E=new Set;for(let I of N.planes){E.add(I.id);let U=f.planes.get(I.id);U||(U=new Ot(a,t),U.castShadow=!0,U.scale.setScalar(1.4),f.group.add(U),f.planes.set(I.id,U));let B=I.x0+I.dx*I.s,S=I.y0+I.dy*I.s,H=3.2+Math.max(0,-I.s)*.12+Math.max(0,I.s-I.len)*.16;U.position.set(B,f.surf(vt(B,0,f.sim.W-.01),vt(S,0,f.sim.H-.01))+H,S),U.rotation.set(0,-Math.atan2(I.dy,I.dx),0)}for(let[I,U]of f.planes)E.has(I)||(f.group.remove(U),f.planes.delete(I))}function A(N){let{W:E}=f.sim.map,I=N%E*_t,U=(N/E|0)*_t,B=f.ctx;B.fillStyle="#8a6a45",B.fillRect(I-.5,U-.5,_t+1,_t+1),B.fillStyle="rgba(60,40,22,0.45)";for(let S=0;S<6;S++)B.fillRect(I+_n(N,S,1)*(_t-2),U+_n(N,S,2)*(_t-2),2,1.5);B.fillStyle="rgba(190,160,110,0.35)",B.fillRect(I+1,U+_t*.45,_t-2,1)}function m(N){if(!f)return;if(!N||N.length<2){f.dragLine.visible=!1;return}let E=f.dragGeo.attributes.position.array,I=0;for(let[U,B]of N){if(I>=400)break;E[I*3]=U,E[I*3+1]=f.surf(U,B)+.15,E[I*3+2]=B,I++}f.dragGeo.setDrawRange(0,I),f.dragGeo.attributes.position.needsUpdate=!0,f.dragLine.visible=!0}function w(N,E,I,U,B){if(!f)return;if(N===null){f.ribbon.visible=!1;return}let S=I-N,H=U-E,G=Math.hypot(S,H)||1;S/=G,H/=G;let F=Math.min(B,Math.max(6,G)),Z=f.ribbonGeo.attributes.position.array,q=-H*1.25,te=S*1.25;for(let ee=0;ee<=20;ee++){let Te=ee/20*F,Oe=N+S*Te,re=E+H*Te;Z.set([Oe+q,f.surf(Oe+q,re+te)+.12,re+te,Oe-q,f.surf(Oe-q,re-te)+.12,re-te],ee*6)}f.ribbonGeo.attributes.position.needsUpdate=!0,f.ribbon.visible=!0}return{build:p,update:R,dispose:x,showDrag:m,showRibbon:w,get V(){return f},groundAt(N){if(!f)return null;let{W:E,H:I}=f.sim.map,U=N.origin,B=N.direction,S=0,H=null;U.y>12&&B.y<0&&(S=Math.max(0,(U.y-12)/-B.y));for(let G=0;G<2400;G++){let F=U.x+B.x*S,Z=U.y+B.y*S,q=U.z+B.z*S,te=f.surf(F,q);if(Z<=te){let ee=H??S-.25,Te=S;for(let we=0;we<8;we++){let Ae=(ee+Te)/2;U.y+B.y*Ae<=f.surf(U.x+B.x*Ae,U.z+B.z*Ae)?Te=Ae:ee=Ae}let Oe=U.x+B.x*Te,re=U.z+B.z*Te;return Oe>=0&&re>=0&&Oe<=E&&re<=I?{x:Oe,y:re}:{x:vt(Oe,0,E-.01),y:vt(re,0,I-.01),outside:!0}}if(H=S,S+=.25,Z<-4)break}return null}}}function vv(i,e,t){let n=e.map,{W:s,H:r,N:a,type:o,h:l}=n,c=e.def.seed,d=document.createElement("canvas");d.width=s,d.height=r;let f=d.getContext("2d"),u=f.createImageData(s,r),p={[ce.NONE]:[150,140,120],[ce.GRASS]:[150,176,86],[ce.CROP]:[214,190,102],[ce.BRUSH]:[118,132,70],[ce.FOREST]:[70,98,52],[ce.TOWN]:[138,172,92],[ce.HOUSE]:[128,160,86],[ce.ROAD]:[128,152,84],[ce.WATER]:[52,96,104],[ce.ROCK]:[142,136,124],[ce.PAD]:[170,165,150],[ce.SAND]:[214,200,150]};for(let _=0;_<a;_++){let R=p[o[_]],v=_n(_,1,c)-.5,M=l[_]/Math.max(1,n.relief);n.bridge[_]&&(R=p[ce.WATER]);let A=1+v*.09+(M-.5)*.08,m=o[_]===ce.GRASS?(_n(_>>3,2,c)-.5)*18:0;u.data[_*4]=vt(R[0]*A+m,0,255),u.data[_*4+1]=vt(R[1]*A+m*.5,0,255),u.data[_*4+2]=vt(R[2]*A-m*.3,0,255),u.data[_*4+3]=255}f.putImageData(u,0,0),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",i.drawImage(d,0,0,s*_t,r*_t);let x=(_,R)=>_n(_,R,c+9);for(let _=0;_<a;_++){let R=o[_],v=_%s*_t,M=(_/s|0)*_t;if(R===ce.GRASS||R===ce.TOWN||R===ce.BRUSH)for(let A=0;A<5;A++)i.fillStyle=x(_,A)<.5?"rgba(255,255,210,0.13)":"rgba(40,60,20,0.14)",i.fillRect(v+x(_,A+9)*_t,M+x(_,A+19)*_t,1.6,1.6);else if(R===ce.FOREST)for(let A=0;A<6;A++)i.fillStyle=x(_,A)<.6?"rgba(30,45,20,0.3)":"rgba(120,90,50,0.2)",i.fillRect(v+x(_,A+9)*_t,M+x(_,A+19)*_t,2,2);else if(R===ce.CROP){i.fillStyle="rgba(150,120,50,0.42)";for(let A=1;A<_t;A+=3)i.fillRect(v,M+A,_t,1);i.fillStyle="rgba(255,240,170,0.25)";for(let A=2;A<_t;A+=3)i.fillRect(v,M+A,_t,1)}else if(R===ce.ROCK)i.fillStyle="rgba(90,86,80,0.35)",i.fillRect(v+x(_,3)*4,M+x(_,4)*4,4,3);else if(R===ce.SAND)for(let A=0;A<4;A++)i.fillStyle="rgba(170,150,100,0.3)",i.fillRect(v+x(_,A+9)*_t,M+x(_,A+19)*_t,1.4,1.4);else R===ce.WATER&&!n.bridge[_]&&(i.fillStyle="rgba(20,50,70,0.25)",i.fillRect(v,M,_t,_t))}for(let _ of n.houses){let R=(_.x-.5)*_t,v=(_.y-.5)*_t;i.fillStyle=_.kind==="barn"||_.kind==="farm"?"rgba(170,140,95,0.6)":"rgba(205,195,170,0.55)",i.fillRect(R+1,v+1,_t-2,_t-2)}let T=n.base.pad;i.fillStyle="#bdb6a6",i.fillRect((T.x-1.5)*_t,(T.y-1.5)*_t,_t*3,_t*3),i.strokeStyle="rgba(255,255,255,0.7)",i.lineWidth=1.2,i.strokeRect((T.x-1.4)*_t,(T.y-1.4)*_t,_t*2.8,_t*2.8);let g=n.roads.slice().sort((_,R)=>(_.kind==="track")-(R.kind==="track")),y=_=>{let v=_.map(M=>[(M%s+.5)*_t,((M/s|0)+.5)*_t]);for(let M=0;M<2;M++){let A=[v[0]];for(let m=0;m<v.length-1;m++){let w=v[m],N=v[m+1];A.push([w[0]*.75+N[0]*.25,w[1]*.75+N[1]*.25],[w[0]*.25+N[0]*.75,w[1]*.25+N[1]*.75])}A.push(v[v.length-1]),v=A}i.beginPath(),i.moveTo(v[0][0],v[0][1]);for(let[M,A]of v)i.lineTo(M,A)};i.lineCap="round",i.lineJoin="round";for(let _ of[0,1,2])for(let R of g){let v=R.kind==="track";if(!(v&&_===2)){if(y(R.cells),_===0)i.strokeStyle=v?"rgba(120,96,60,0.55)":"#6e6a5e",i.lineWidth=_t*(v?.75:1.02);else if(_===1)i.strokeStyle=v?"#b49a6c":"#55565b",i.lineWidth=_t*(v?.5:.8);else{if(R.kind!=="road")continue;i.strokeStyle="rgba(246,214,90,0.8)",i.lineWidth=1,i.setLineDash([3,4])}i.stroke(),i.setLineDash([])}}i.fillStyle="rgba(255,255,255,0.8)",i.font=`bold ${_t*1.1}px sans-serif`,i.textAlign="center",i.textBaseline="middle",i.beginPath(),i.arc((T.x+.9)*_t,(T.y+.9)*_t,_t*.55,0,Math.PI*2),i.strokeStyle="rgba(255,255,255,0.8)",i.stroke(),t&&(i.fillStyle="rgba(0,10,30,0.08)",i.fillRect(0,0,s*_t,r*_t))}function Mv(){let i=(n,s,r)=>{let a=document.createElement("canvas");a.width=64,a.height=76;let o=a.getContext("2d");if(o.fillStyle=s,o.strokeStyle="#14161f",o.lineWidth=4,o.beginPath(),o.moveTo(32,74),o.lineTo(22,58),o.lineTo(42,58),o.closePath(),o.fill(),o.beginPath(),o.roundRect(4,4,56,56,14),o.fill(),o.stroke(),o.fillStyle="#14161f",r){o.beginPath();for(let c=0;c<10;c++){let d=-Math.PI/2+c*Math.PI/5,f=c%2?9:20;o.lineTo(32+Math.cos(d)*f,32+Math.sin(d)*f)}o.fill()}else o.beginPath(),o.arc(22,20,7,0,Math.PI*2),o.fill(),o.beginPath(),o.roundRect(14,29,16,22,6),o.fill(),o.font="bold 30px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(n),44,37);let l=new wr(a);return l.colorSpace=mn,l},e=[null],t=[null];for(let n=1;n<=4;n++)e.push(i(n,"#ffffff")),t.push(i(n,"#ff6a4a"));return{res:e,hot:t,star:i(0,"#ffd23f",!0)}}function Dp(i){let e=null,t=null,n=null,s=!!i.get("muted",!1),r=()=>!1,a={};function o(){if(e){e.state==="suspended"&&!r()&&e.resume().catch(()=>{});return}let g=window.AudioContext||window.webkitAudioContext;if(g)try{e=new g,t=e.createGain(),t.gain.value=s?0:.85,t.connect(e.destination),d()}catch{e=null}}addEventListener("pointerdown",o,!0),addEventListener("keydown",g=>{g.key!=="Escape"&&o()},!0);let l=null,c=()=>{if(!l){let g=e.sampleRate*2;l=e.createBuffer(1,g,e.sampleRate);let y=l.getChannelData(0),_=0;for(let R=0;R<g;R++){let v=Math.random()*2-1;_=.97*_+.03*v,y[R]=v*.6+_*3}}return l};function d(){try{let g=(y,_,R)=>{let v=e.createBufferSource();v.buffer=c(),v.loop=!0;let M=e.createBiquadFilter();M.type=y,M.frequency.value=_,M.Q.value=R;let A=e.createGain();return A.gain.value=0,v.connect(M),M.connect(A),A.connect(t),v.start(),{g:A,fl:M}};n={roar:g("lowpass",380,.7),wind:g("bandpass",600,.6),hiss:g("highpass",2600,.5),rotor:g("lowpass",160,1.2)}}catch{n=null}}let f=(g,y)=>{if(!e||s||e.state!=="running")return!1;let _=e.currentTime;return y&&a[g]&&_-a[g]<y?!1:(a[g]=_,!0)};function u(g,y,_="sine",R=.1,v=0,M=0){try{let A=e.currentTime+v,m=e.createOscillator(),w=e.createGain();m.type=_,m.frequency.setValueAtTime(g,A),M&&m.frequency.exponentialRampToValueAtTime(M,A+y),w.gain.setValueAtTime(1e-4,A),w.gain.exponentialRampToValueAtTime(R,A+.012),w.gain.exponentialRampToValueAtTime(1e-4,A+y),m.connect(w),w.connect(t),m.start(A),m.stop(A+y+.03)}catch{}}function p(g,y,_,R,v="bandpass",M=0,A=1){try{let m=e.createBufferSource(),w=e.createBiquadFilter(),N=e.createGain(),E=e.currentTime+M;m.buffer=c(),w.type=v,w.Q.value=A,w.frequency.setValueAtTime(_,E),w.frequency.exponentialRampToValueAtTime(R,E+g),N.gain.setValueAtTime(y,E),N.gain.exponentialRampToValueAtTime(1e-4,E+g),m.connect(w),w.connect(N),N.connect(t),m.start(E,Math.random()*1.5),m.stop(E+g+.02)}catch{}}let x={click(){f("click",.03)&&u(880,.05,"triangle",.05)},select(g){if(!f("select",.06))return;let y={engine:520,crew:600,dozer:440,heli:700,bus:480,police:760}[g]||560;u(y,.07,"square",.035),u(y*1.5,.07,"square",.025,.06)},order(){f("order",.08)&&(u(660,.06,"triangle",.05),u(990,.08,"triangle",.04,.05),p(.08,.04,3e3,1500,"bandpass",0,3))},radio(g){if(!f("radio",.25))return;p(.07,.05,2400,1800,"bandpass",0,4);let y=g==="alert"?440:g==="warn"?620:g==="good"?880:760;u(y,.09,"square",.03,.06),g==="alert"&&u(y*.8,.12,"square",.03,.17)},siren(){if(f("siren",1.2))for(let g=0;g<3;g++)u(720,.22,"triangle",.035,g*.44,960),u(960,.22,"triangle",.035,g*.44+.22,720)},drop(){f("drop",.2)&&(p(1.1,.3,1600,200,"lowpass",0,.7),p(.6,.12,4e3,900,"bandpass",.15,1))},tanker(){f("tanker",.5)&&(p(2.6,.22,200,900,"bandpass",0,1.5),u(110,2.4,"sawtooth",.025,0,160))},ignite(){f("ignite",.4)&&p(.5,.15,900,300,"bandpass",0,1)},thunder(){f("thunder",1)&&p(1.8,.35,500,40,"lowpass",0,.6)},house(){f("house",.6)&&(p(1.2,.25,600,80,"lowpass",0,.8),u(90,.8,"sine",.15,0,45))},win(){f("win")&&[523,659,784,1047].forEach((g,y)=>u(g,.3,"triangle",.08,y*.13))},lose(){f("lose")&&[392,330,262].forEach((g,y)=>u(g,.38,"triangle",.08,y*.2))},chop(){f("chop",.3)&&p(.06,.06,1800,900,"bandpass",0,3)}};function T(g,y,_,R){if(!n||!e||s)return;let v=e.currentTime,M=(A,m)=>A.setTargetAtTime(m,v,.4);M(n.roar.g.gain,Math.min(.32,g*.32)),M(n.roar.fl.frequency,260+g*500),M(n.wind.g.gain,Math.min(.12,.015+y*.008)),M(n.wind.fl.frequency,420+y*40),M(n.hiss.g.gain,Math.min(.09,_*.05)),M(n.rotor.g.gain,Math.min(.12,R*.06)),g>.05&&Math.random()<g*.5&&p(.03+Math.random()*.04,.05+g*.12,2500+Math.random()*3e3,800,"bandpass",Math.random()*.05,2)}return{sfx:x,ambience:T,unlock:o,get muted(){return s},setMuted(g){s=g,i.set("muted",g),t&&(t.gain.value=g?0:.85)},setBlocked(g){r=g},suspend(){e&&e.state==="running"&&e.suspend().catch(()=>{})},resume(){e&&e.state==="suspended"&&!r()&&e.resume().catch(()=>{})},quiet(){if(!n||!e)return;let g=e.currentTime;for(let y of Object.values(n))y.g.gain.setTargetAtTime(0,g,.2)}}}function Np(i){let e=window.SL,t=(v,M)=>(M||document).querySelector(v),n={get(v,M){try{let A=localStorage.getItem(i+":"+v);return A==null?M:JSON.parse(A)}catch{return M}},set(v,M){try{localStorage.setItem(i+":"+v,JSON.stringify(M))}catch{}},del(v){try{localStorage.removeItem(i+":"+v)}catch{}}},s=matchMedia("(prefers-reduced-motion: reduce)"),r=t("#live"),a=0;function o(v){r&&(clearTimeout(a),r.textContent="",a=setTimeout(()=>{r.textContent=v},60))}let l=new Set,c=[],d=[],f=()=>l.size>0;function u(v){let M=f();l.add(v),M||c.forEach(A=>A(v))}function p(v){!l.delete(v)||f()||d.forEach(M=>M())}if(e)try{e.onPause(()=>u("portal")),e.onResume(()=>p("portal"))}catch{}addEventListener("sl:pause",()=>u("portal")),addEventListener("sl:resume",()=>p("portal")),document.addEventListener("visibilitychange",()=>{document.hidden?u("hidden"):p("hidden")});let x=t("#help"),T=null;function g(){if(!x||x.open)return;T=document.activeElement,typeof x.showModal=="function"?x.showModal():x.setAttribute("open",""),x.scrollTop=0;let v=t("#helpTitle");v&&v.focus(),u("help")}x&&(t("#helpClose")?.addEventListener("click",()=>{x.close?x.close():(x.removeAttribute("open"),p("help"))}),x.addEventListener("close",()=>{p("help"),T&&T.focus&&T.focus({preventScroll:!0})}));function y(v,{mods:M=!1}={}){addEventListener("keydown",A=>{if(x&&x.open||!M&&(A.ctrlKey||A.metaKey||A.altKey))return;let m=A.target;m&&m.closest&&m.closest("button,select,input,a,textarea")&&(A.key===" "||A.key==="Enter")||v(A)})}let _=!1;function R(){if(!_){_=!0;try{e&&e.ready&&e.ready()}catch{}}}return{$:t,store:n,say:o,onKey:y,ready:R,openHelp:g,pause:u,resume:p,paused:f,onPause:v=>c.push(v),onResume:v=>d.push(v),get reduced(){return s.matches},reasons:l}}var Ti=(i,e="0 0 32 32")=>`<svg viewBox="${e}" aria-hidden="true" focusable="false">${i}</svg>`,ls={engine:Ti('<rect x="3" y="12" width="16" height="10" rx="1.5" fill="#e0402f"/><path d="M19 15h5l4 4v3h-9z" fill="#e0402f"/><rect x="20.5" y="16" width="3.5" height="3" fill="#bfe3f5"/><rect x="4" y="9" width="14" height="2" rx="1" fill="#e8e8e8"/><rect x="3" y="17" width="16" height="1.6" fill="#fff"/><circle cx="8" cy="23.5" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23.5" r="2.6" fill="#1b1d26"/>'),crew:Ti('<circle cx="10" cy="9" r="3" fill="#f2c230"/><rect x="7" y="13" width="6" height="9" rx="2" fill="#f2c230"/><rect x="7.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="10.5" y="21" width="2" height="6" fill="#4a4636"/><circle cx="21" cy="10" r="3" fill="#e8b820"/><rect x="18" y="14" width="6" height="8" rx="2" fill="#e8b820"/><rect x="18.5" y="21" width="2" height="6" fill="#4a4636"/><rect x="21.5" y="21" width="2" height="6" fill="#4a4636"/><path d="M24 14l5-6" stroke="#b08a52" stroke-width="2" stroke-linecap="round"/><path d="M27 7l3 2" stroke="#9aa" stroke-width="2.4" stroke-linecap="round"/>'),dozer:Ti('<rect x="5" y="20" width="18" height="6" rx="3" fill="#2a2a30"/><rect x="7" y="12" width="14" height="8" fill="#f2b705"/><rect x="9" y="7" width="7" height="6" fill="#f2b705"/><rect x="10" y="8" width="5" height="3" fill="#3a4a5c"/><path d="M23 13h3v13h-3z" fill="#6a6a70"/><circle cx="9" cy="23" r="1.6" fill="#555"/><circle cx="19" cy="23" r="1.6" fill="#555"/>'),heli:Ti('<ellipse cx="14" cy="16" rx="8" ry="5" fill="#e0402f"/><path d="M18 13a5 4 0 0 1 5 4h-5z" fill="#bfe3f5"/><rect x="2" y="14.5" width="8" height="2.4" fill="#e0402f"/><rect x="1" y="11" width="2.4" height="6" fill="#eee"/><rect x="4" y="7" width="24" height="1.6" rx=".8" fill="#2a2a30"/><rect x="13" y="8" width="2" height="4" fill="#2a2a30"/><path d="M9 22h12M11 21v-1M19 21v-1" stroke="#2a2a30" stroke-width="1.6"/><path d="M15 23v3" stroke="#222" stroke-width="1"/><path d="M12.5 26h5l-1 3h-3z" fill="#e86a2a"/>'),bus:Ti('<rect x="3" y="9" width="26" height="13" rx="2.5" fill="#f2c51b"/><rect x="5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="10.5" y="11.5" width="4" height="4" fill="#33465a"/><rect x="16" y="11.5" width="4" height="4" fill="#33465a"/><rect x="21.5" y="11.5" width="5.5" height="6" fill="#bfe3f5"/><circle cx="9" cy="23" r="2.6" fill="#1b1d26"/><circle cx="23" cy="23" r="2.6" fill="#1b1d26"/>'),police:Ti('<path d="M4 18l3-6h14l5 6v4H4z" fill="#2747a8"/><path d="M8 13h12l3.5 5H6z" fill="#f2f2f2"/><path d="M9 14h4v3H7.5zM14.5 14h4.5l2 3h-6.5z" fill="#33465a"/><rect x="11" y="9.5" width="3" height="2.2" fill="#ff3b30"/><rect x="14" y="9.5" width="3" height="2.2" fill="#2f7bff"/><circle cx="9" cy="22.5" r="2.4" fill="#1b1d26"/><circle cx="21" cy="22.5" r="2.4" fill="#1b1d26"/>'),tanker:Ti('<path d="M3 16.5c0-1.4 2-2.5 5-2.5h15l5 2.5-5 2.5H8c-3 0-5-1.1-5-2.5z" fill="#f2f2f2"/><path d="M23 14l5 2.5-5 2.5z" fill="#e0402f"/><path d="M12 15l4-10h3l-2 10zM12 18l4 9h3l-2-9z" fill="#e0402f"/><path d="M3 13l2 3.5h2.5L6 11z" fill="#e0402f"/><path d="M6 24c4-1 9-1 14 0" stroke="#e0443a" stroke-width="2.2" stroke-dasharray="2 2"/>'),person:Ti('<circle cx="16" cy="9" r="4.5" fill="currentColor"/><rect x="10" y="15" width="12" height="13" rx="5" fill="currentColor"/>'),house:Ti('<path d="M5 15L16 6l11 9v12H5z" fill="currentColor"/><rect x="13.5" y="19" width="5" height="8" fill="#14161f"/>'),flame:Ti('<path d="M16 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-4 2-7 4-9 0 3 1 5 3 6-1-6 1-10 2-14z" fill="#ff7a2a"/><path d="M16 15c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 1 2 1 2 0-3 0-4 1-6z" fill="#ffd36a"/>')},Sv={[ce.NONE]:"#968c78",[ce.GRASS]:"#97b057",[ce.CROP]:"#d6be66",[ce.BRUSH]:"#788446",[ce.FOREST]:"#46623a",[ce.TOWN]:"#8aac5c",[ce.HOUSE]:"#d8d0c0",[ce.ROAD]:"#4e4e54",[ce.WATER]:"#2f7fa8",[ce.ROCK]:"#8e887c",[ce.PAD]:"#c9c2b2",[ce.SAND]:"#d6c896"};function Up(i){let e=i.getContext("2d"),t=null,n=null,s=1,r=1;function a(l){s=l.W,r=l.H,i.width=s,i.height=r,t=new Uint8ClampedArray(s*r*4);let c=document.createElement("canvas").getContext("2d");for(let d=0;d<s*r;d++){let f=l.map.bridge[d]?ce.ROAD:l.map.type[d];c.fillStyle=Sv[f]||"#888",c.fillRect(0,0,1,1);let u=c.getImageData(0,0,1,1).data,p=.9+l.map.h[d]/Math.max(1,l.map.relief)*.2;t[d*4]=u[0]*p,t[d*4+1]=u[1]*p,t[d*4+2]=u[2]*p,t[d*4+3]=255}n=e.createImageData(s,r)}function o(l,c,d,f){if(!n)return;let u=n.data;u.set(t);let{fire:p,brk:x,ret:T,heat:g}=l,y=s*r;for(let _=0;_<y;_++){let R=p[_],v=_*4;if(R===1){let M=.7+.3*Math.sin(f*9+_);u[v]=255,u[v+1]=90+g[_]*120*M,u[v+2]=20}else R===2?(u[v]=34,u[v+1]=30,u[v+2]=28):R===3?(u[v]=74,u[v+1]=62,u[v+2]=52):x[_]&&(u[v]=150,u[v+1]=112,u[v+2]=70);T[_]>.05&&R!==1&&(u[v]=u[v]*.5+110,u[v+1]*=.6,u[v+2]*=.6)}for(let _ of l.houses){let R=Math.floor(_.y)*s+Math.floor(_.x),v=R*4,M=_.state==="lost"?[20,18,16]:_.state==="burning"?[255,60,30]:_.residents>0?[255,255,255]:[235,225,205];u[v]=M[0],u[v+1]=M[1],u[v+2]=M[2]}e.putImageData(n,0,0);for(let _ of l.units)e.fillStyle=_.sel?"#7cfc4a":_.type==="heli"?"#7fdcff":"#ffffff",e.fillRect(_.x-1,_.y-1,2.2,2.2);for(let _ of l.planes)e.fillStyle="#ff5a4a",e.fillRect(_.x0+_.dx*_.s-1,_.y0+_.dy*_.s-1,2.5,2.5);c&&(e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=Math.max(.6,s/110),e.beginPath(),c.forEach(([_,R],v)=>v?e.lineTo(_,R):e.moveTo(_,R)),e.closePath(),e.stroke())}return{build:a,draw:o}}function zc(i,e={}){let t=i.W,n=i.H,s=i.map.type,r=0,a=new Map,o=i.def.bot||{},l=(u,p,x,T)=>Math.hypot(u-x,p-T);function c(){let u=i.houses.filter(T=>T.state!=="lost"),p=[],x=new Set;for(let T of u){if(x.has(T))continue;let g=[T];x.add(T);for(let R=0;R<g.length;R++)for(let v of u)!x.has(v)&&l(v.x,v.y,g[R].x,g[R].y)<5.5&&(x.add(v),g.push(v));let y=g.map(R=>R.x),_=g.map(R=>R.y);p.push({hs:g,x0:Math.min(...y),x1:Math.max(...y),y0:Math.min(..._),y1:Math.max(..._),cx:y.reduce((R,v)=>R+v)/g.length,cy:_.reduce((R,v)=>R+v)/g.length,res:g.reduce((R,v)=>R+v.residents,0),id:g.map(R=>R.id).sort((R,v)=>R-v)[0]})}return p}function d(){i.result||i.t<r||(r=i.t+(e.every||1),f())}function f(){let u=i.burningList().filter(E=>i.fire[E]===1),p=i.units,x=E=>!E.job,T=c();for(let E of T){E.d=1e9,E.fx=0,E.fy=0;let I=0;for(let U of u){let B=i.cx(U),S=i.cy(U),H=l(B,S,E.cx,E.cy);H<E.d&&(E.d=H),H<30&&(E.fx+=B,E.fy+=S,I++)}I?(E.fx/=I,E.fy/=I):(E.fx=E.cx-Math.cos(i.weather.dir)*20,E.fy=E.cy-Math.sin(i.weather.dir)*20),E.prio=E.d-E.res*2-E.hs.length*.4}T.sort((E,I)=>E.prio-I.prio);let g=i.roster.tanker-i.tankerUses,y=g>0&&!o.noTanker?on.cost:0,_=o.dispatch||["police","bus","engine","dozer","crew","heli","engine","crew","heli"],R=i.houses.reduce((E,I)=>E+I.residents,0);for(let E of _)(E==="bus"||E==="police")&&!R||o.skip&&o.skip.includes(E)||i.canDispatch(E)==="ok"&&i.money-It[E].cost>=(E==="bus"||E==="police"?0:y)&&i.dispatch(E);let v=new Set(p.filter(E=>E.job&&E.job.kind==="evac").map(E=>E.job.house)),M=i.houses.filter(E=>E.residents>0&&E.state!=="lost"&&!v.has(E.id));for(let E of M){E._d=1e9;for(let I of u){let U=l(i.cx(I),i.cy(I),E.x,E.y);U<E._d&&(E._d=U)}}M.sort((E,I)=>E._d-I._d);for(let E of p){if(!It[E.type].cap||!x(E)||!M.length)continue;let I=0,U=1e9;M.forEach((S,H)=>{let G=S._d*1.5+l(E.x,E.y,S.x,S.y);G<U&&(U=G,I=H)});let B=M.splice(I,1)[0];i.order([E.id],"evac",B.x,B.y,{house:B.id})}let m=p.filter(E=>(E.type==="dozer"||E.type==="crew")&&E.hp>40).filter(E=>x(E));if(m.length)for(let E of T){if(E.d>(o.lineRange||40)||!m.length)continue;let I=(o.margin||2)+(E.hs.length>4?.5:0),U=Math.max(.5,E.x0-I-.5),B=Math.min(t-.5,E.x1+I+.5),S=Math.max(.5,E.y0-I-.5),H=Math.min(n-.5,E.y1+I+.5),G=E.fx-E.cx,F=E.fy-E.cy,Z=Math.hypot(G,F)||1,q=Math.cos(i.weather.dir),te=Math.sin(i.weather.dir),ee=[["n",[U,S,B,S],0,-1],["s",[U,H,B,H],0,1],["w",[U,S,U,H],-1,0],["e",[B,S,B,H],1,0]];for(let[Te,Oe,re,we]of ee){if(!((re*G+we*F)/Z>-.15||-(re*q+we*te)>.3)||!m.length)continue;let ze=E.id+Te;if(a.has(ze)&&i.t-a.get(ze)<25)continue;let Re=i.lineCells(Oe[0],Oe[1],Oe[2],Oe[3]).filter(Ke=>i.fire[Ke]===0&&!i.brk[Ke]&&Xt[s[Ke]].k>0&&s[Ke]!==ce.HOUSE);if(Re.length<2){a.set(ze,i.t);continue}if(Re.some(Ke=>i.heat[Ke]>.5))continue;let et=m.splice(0,T.length>1&&m.length>2||m.length>1&&Re.length>12?2:1);i.line(et.map(Ke=>Ke.id),[[Oe[0],Oe[1]],[Oe[2],Oe[3]]]),a.set(ze,i.t)}}let w=p.filter(E=>E.job&&(E.job.kind==="spray"||E.job.kind==="drop")).map(E=>[E.job.x,E.job.y]),N=(E,I,U)=>{let B=1e9;for(let S of T)for(let H of S.hs){let G=l(i.cx(E),i.cy(E),H.x,H.y);G<B&&(B=G)}return B+l(i.cx(E),i.cy(E),I.x,I.y)*U};for(let E of p){if(E.type!=="engine"&&E.type!=="heli")continue;let I=E.job;if(I&&(I.kind==="refill"||I.kind==="return")||I&&(I.kind==="spray"||I.kind==="drop")&&i.nearestBurning(I.x,I.y,6)>=0&&i.t-(I.at||0)<12)continue;if(!u.length){I&&I.kind!=="move"&&i.order([E.id],"stop");continue}let U=-1,B=1e9,S=Math.max(1,u.length/400|0);for(let F=0;F<u.length;F+=S){let Z=u[F];if(E.type==="engine"&&s[Z]===ce.FOREST&&u.length>60&&!o.engineForest)continue;let q=N(Z,E,E.type==="heli"?.12:.35);for(let[te,ee]of w)l(i.cx(Z),i.cy(Z),te,ee)<3.5&&(q+=6);q<B&&(B=q,U=Z)}U<0&&(U=u[0]);let H=i.cx(U),G=i.cy(U);i.order([E.id],E.type==="engine"?"spray":"drop",H,G),E.job&&(E.job.at=i.t),w.push([H,G])}for(let E of p){if(E.type!=="crew"||!x(E)||!u.length)continue;let I=-1,U=1e9;for(let B of u){if(Fp[s[B]]!==1)continue;let S=N(B,E,.5);S<U&&(U=S,I=B)}I>=0&&U<30&&i.order([E.id],"fight",i.cx(I),i.cy(I))}if(g>0&&i.tankerCd<=0&&i.money>=on.cost&&!o.noTanker){let E=T.find(I=>I.d<(o.tankerRange||26)&&I.d>5);if(E){let I=-1,U=1e9;for(let B of u){let S=l(i.cx(B),i.cy(B),E.cx,E.cy);S<U&&(U=S,I=B)}if(I>=0){let B=i.cx(I),S=i.cy(I),H=(E.cx-B)/U,G=(E.cy-S)/U,F=Math.min(4,U*.4),Z=B+H*F,q=S+G*F,te=-G,ee=H;i.tanker(Z-te*on.len/2,q-ee*on.len/2,Z+te*on.len/2,q+ee*on.len/2)}}}}return{tick:d,think:f}}var Fp=[];for(let i of[ce.GRASS,ce.CROP,ce.TOWN,ce.BRUSH])Fp[i]=1;var bv="wildfire-command",qt=Np(bv),Ge=qt.$,$c=new URLSearchParams(location.search),wv=$c.has("debug"),ih=matchMedia("(pointer: coarse)").matches,ai=Ge("#cv"),zn;try{zn=new Rc({canvas:ai,antialias:!ih,powerPreference:"high-performance"})}catch{throw Ge("#nogl").hidden=!1,Ge("#title").hidden=!0,qt.ready(),new Error("WebGL is not available")}zn.outputColorSpace=mn;zn.shadowMap.enabled=!0;zn.shadowMap.type=Ls;zn.info.autoReset=!1;var Nn=new xa,Bn=new Tn(36,1,.5,700),Hs=new ka(14084351,6969916,1.25),dn=new Wa(16773336,2.3);dn.castShadow=!0;dn.shadow.bias=-6e-4;dn.shadow.normalBias=.035;Nn.add(Hs,dn,dn.target);var Ev=new V(-.55,1,.45).normalize(),Zc=[0,1,2].map(()=>{let i=new Ga(16747066,0,26,1.5);return i.userData={x:0,y:0,i:0},Nn.add(i),i});Nn.fog=new ga(12375008,80,240);var Zt=Lp(Nn),si=Ap(Nn,2600),ri=Bc(Nn,800,{soft:!0,order:4}),hs=Bc(Nn,600,{additive:!0,order:5}),Kn=Bc(Nn,1e3,{order:3}),Hr=Rp(Nn),kn=new Ot(new Cs(.35,.55,24).rotateX(-Math.PI/2),new An({color:8191050,transparent:!0,depthTest:!1}));kn.renderOrder=9;kn.visible=!1;kn.userData.t=9;Nn.add(kn);var Xi=Dp(qt.store),zt=Xi.sfx,Yp=Up(Ge("#mini")),$p=[{pr:2,shadow:2048,flames:2600,smoke:800,glow:600,drops:1e3,rain:1400,lights:3},{pr:1.5,shadow:1024,flames:1600,smoke:480,glow:360,drops:600,rain:900,lights:2},{pr:1,shadow:0,flames:900,smoke:260,glow:200,drops:360,rain:500,lights:1}],us=$c.has("q")?vt(Number($c.get("q"))|0,0,2):ih?1:0,Op=$c.has("q"),Bp=1;function Vu(){let i=$p[us];Bp=Math.min(devicePixelRatio||1,i.pr),zn.setPixelRatio(Bp),dn.castShadow=i.shadow>0,i.shadow&&dn.shadow.mapSize.x!==i.shadow&&(dn.shadow.mapSize.set(i.shadow,i.shadow),dn.shadow.map&&(dn.shadow.map.dispose(),dn.shadow.map=null)),si.limit=i.flames,ri.limit=i.smoke,hs.limit=i.glow,Kn.limit=i.drops,Hr.count=i.rain,Zc.forEach((e,t)=>{e.visible=t<i.lights}),Zp()}function Zp(){zn.setSize(innerWidth,innerHeight,!1),Bn.aspect=innerWidth/innerHeight,Bn.updateProjectionMatrix()}addEventListener("resize",()=>{Zp(),vo||qr()});var ln={stars:qt.store.get("stars",{}),season:Object.assign({seed:0,day:1,best:0},qt.store.get("season",{}))};ln.season.seed||(ln.season.seed=1+Math.floor(Math.random()*99999));function Jp(){qt.store.set("stars",ln.stars),qt.store.set("season",ln.season)}var Qu=()=>{let i=1;for(let e=0;e<nn.length;e++)(ln.stars[nn[e].id]||0)>0&&(i=Math.max(i,e+2));return Math.min(nn.length,i)},wt="title",Q=null,$t=null,ps=-1,jn=1,Jc=1,mo=0,ds=0,sn="select",Wu=0,ed=!1,Ws=!1,Tt=new Set,Xu={},lt={x:30,y:30,dist:50,tx:30,ty:30,tdist:50,yaw:0,gy:0,orbit:0},Kc=null,Wc=!1,Kp=()=>({...Uc(4242,7),start:[],roster:{},goals:[{kind:"houses",pct:0}],bonus:[],limit:99999});function td(i,e){$t=i,ps=e,Q=Nc(i),Zt.build(Q,!!i.night),Yp.build(Q),Tt.clear(),Xu={},sn="select",mo=0,Wu=0,ed=!1,ri.clear(),hs.clear(),Kn.clear(),Cv(!!i.night),Tv(!0),Kc=zc(Q),wt!=="title"&&(im(),sm(),go.replaceChildren(),Wr.length=0)}function Tv(i){let e=Q.map.base.pad,t=Q.burningList(),n=e.x,s=e.y;if(t.length){n=0,s=0;for(let u of t)n+=Q.cx(u),s+=Q.cy(u);n/=t.length,s/=t.length}let r=Q.map.town,a=[[n,s],[e.x,e.y]];if(r)a.push([r.x,r.y]);else for(let u of Q.houses.slice(0,3))a.push([u.x,u.y]);let o=Math.min(...a.map(u=>u[0])),l=Math.max(...a.map(u=>u[0])),c=Math.min(...a.map(u=>u[1])),d=Math.max(...a.map(u=>u[1])),f=Math.max(l-o,(d-c)*1.3,16);lt.tx=(o+l)/2,lt.ty=(c+d)/2+1,lt.tdist=vt(f*1.05+10,26,Q.W*1.15),i&&(lt.x=lt.tx,lt.y=lt.ty,lt.dist=lt.tdist,lt.gy=Zt.V.surf(lt.x,lt.y))}var qu=new ut,Av=new ut(9076850),Rv=new ut(2759702),Hc=new ut,Gr=!1;function Cv(i){Gr=i,i?(qu.set(791074),Hs.color.set(4872842),Hs.groundColor.set(1577484),Hs.intensity=.78,dn.color.set(10466559),dn.intensity=.55,si.uniforms.uBright.value=1.3):(qu.set(12178403),Hs.color.set(14084351),Hs.groundColor.set(6969916),Hs.intensity=1.25,dn.color.set(16773336),dn.intensity=2.3,si.uniforms.uBright.value=1)}function ms(i,e){wt="brief",td(i,e),Zr(),Ge("#briefEye").textContent=i.season?`Fire Season \xB7 Day ${i.day}`:`Mission ${e+1} of ${nn.length} \xB7 ${i.region}`,Ge("#briefTitle").textContent=i.name,Ge("#briefText").textContent=i.brief;let t=Ge("#briefGoals");t.replaceChildren();for(let c of Q.goals){let d=document.createElement("li");d.textContent=c.text+(c.primary?"":" (bonus star)"),c.primary||(d.className="b"),t.append(d)}let n=Q.weather,s=(i.events||[]).map(c=>c.kind==="wind"?"a wind shift":c.kind==="rain"?"rain later":c.kind==="humid"?"drying air":null).filter(Boolean),r=(i.fires||[]).filter(c=>c.t).length;Ge("#briefWx").textContent=`Wind ${Math.round(n.speed)} m/s blowing to the ${Or(n.dir)}, humidity ${Math.round(n.hum)}%${s.length?`. Expect ${[...new Set(s)].join(" and ")}`:""}${r?`. Lightning: ${r} more ${r===1?"start":"starts"} likely`:""}${i.night?". Night operation":""}.`;let a=Ge("#briefUnits");a.replaceChildren();let o={};for(let c of i.start||[])o[c]=(o[c]||0)+1;for(let c of ho){let d=o[c]||0,f=Q.roster[c]||0;if(!d&&!f)continue;let u=document.createElement("span");u.innerHTML=ls[c],u.append(`${d?d+" on scene":""}${d&&f?", ":""}${f?`${f} on call ($${It[c].cost})`:""}`),u.title=It[c].name,a.append(u)}if(Q.roster.tanker){let c=document.createElement("span");c.innerHTML=ls.tanker,c.append(`${Q.roster.tanker} tanker ${Q.roster.tanker===1?"drop":"drops"} ($${on.cost})`),a.append(c)}let l=document.createElement("span");if(l.className="res",l.textContent=`Budget $${Q.money.toLocaleString("en")}`,a.append(l),Q.residents0){let c=document.createElement("span");c.className="res",c.innerHTML=ls.person,c.append(`${Q.residents0} residents at home`),a.append(c)}Ge("#briefTip").textContent=i.tip||"Tip: pause the fire with Space whenever you need to think. Orders still work while it is paused.",Ge("#briefTip").hidden=!1,Ge("#briefGo").focus({preventScroll:!0}),qt.say(`${i.name}. ${i.brief}`)}function Yu(){wt==="brief"&&(wt="play",jn=1,Jc=1,Zr(),nm(),im(),sm(),go.replaceChildren(),Wr.length=0,Q.say(`${$t.region}: ${$t.name}. ${Q.residents0?`${Q.residents0} residents still at home. `:""}Good luck, commander.`,"info"),$t.tip&&Xs({text:$t.tip,kind:"good"},14),zt.siren(),ai.focus({preventScroll:!0}),qt.say(`Mission started: ${$t.name}.`))}function jp(){ed=!0,wt="over";let i=Q.result==="win",e=Q.stats||Q.summary();Ge("#overEye").textContent=$t.season?`Fire Season \xB7 Day ${$t.day} \xB7 After-action report`:`Mission ${ps+1} \xB7 After-action report`,Ge("#overTitle").textContent=i?Q.stars===3?"Outstanding work":"Fire out":"Mission failed",Ge("#overReason").textContent=Q.reason;let t=Ge("#overStars");t.replaceChildren();for(let a=0;a<3;a++){let o=a<Q.stars;t.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${o?"#ffd23f":"rgba(255,255,255,.12)"}" stroke="${o?"#8a5a00":"rgba(255,255,255,.3)"}" stroke-width="1.2"/></svg>`)}t.setAttribute("aria-label",`${Q.stars} of 3 stars`),t.setAttribute("role","img");let n=[["Time",Br(e.time)],["Land burnt",`${e.burntPct}%`],["Homes saved",`${e.saved} / ${e.houses}`],["Residents safe",e.residents?`${e.evacuated} / ${e.residents}`:"none at home"],["Spent",`$${e.spent.toLocaleString("en")}`],["Units lost",String(e.unitsLost)]];Ge("#overStats").innerHTML=n.map(([a,o])=>`<div><span>${a}</span><b>${o}</b></div>`).join("");let s=Ge("#overGoals");s.replaceChildren();for(let a of Q.goals){let o=document.createElement("li"),l=document.createElement("span");l.className="sr-only",l.textContent=a.state==="ok"?"Met: ":"Missed: ",o.append(l,`${a.text}${a.primary?"":" (bonus)"}`),o.className=(a.primary?"":"b ")+(a.state==="ok"?"ok":"fail"),s.append(o)}$t.season?i&&(ln.season.best=Math.max(ln.season.best,$t.day),ln.season.day=$t.day+1):i&&(ln.stars[$t.id]=Math.max(ln.stars[$t.id]||0,Q.stars)),Jp();let r=Ge("#overNext");$t.season?(r.hidden=!i,r.textContent="Next day"):(r.hidden=!i||ps>=nn.length-1,r.textContent="Next mission"),Zr(),(r.hidden?Ge("#overRetry"):r).focus({preventScroll:!0}),i?zt.win():zt.lose(),qt.say(`${i?"Mission complete":"Mission failed"}. ${Q.reason} ${Q.stars} of 3 stars.`)}function qs(){wt="title",td(Kp(),-1),Zr(),Qp();for(let i=0;i<600;i++)Q.stepOnce()}function Qp(){let i=Qu(),e=nn.filter(n=>ln.stars[n.id]>0).length,t=nn.reduce((n,s)=>n+(ln.stars[s.id]||0),0);Ge("#titleSub").textContent=e?`Campaign: ${e} of ${nn.length} missions, ${t} stars \xB7 Fire Season best: day ${ln.season.best||"\u2013"}`:`${nn.length} missions and an endless fire season`,Ge("#play").textContent=e&&e<nn.length?"Continue":"Play"}function Iv(){for(let i=0;i<nn.length;i++)if(!(ln.stars[nn[i].id]>0))return i;return 0}function sh(){let i=Ge("#mgrid");i.replaceChildren();let e=Qu();nn.forEach((n,s)=>{let r=document.createElement("button");r.type="button",r.className="mcard",r.disabled=s>=e;let a=ln.stars[n.id]||0;r.innerHTML=`<small>${s+1} \xB7 ${n.night?"NIGHT \xB7 ":""}${n.region.toUpperCase()}</small><b></b><span class="st" aria-label="${a} of 3 stars">${"\u2605".repeat(a)}${"\u2606".repeat(3-a)}</span>`,r.querySelector("b").textContent=s>=e?"Locked":n.name,r.addEventListener("click",()=>{Ge("#missions").hidden=!0,ms(n,s),zt.click()}),i.append(r)});let t=document.createElement("button");t.type="button",t.className="mcard season",t.innerHTML=`<small>ENDLESS \xB7 SEEDED</small><b>Fire Season: day ${ln.season.day}</b><span class="muted" style="font-size:.8rem">A new landscape every day, harder as the season goes on. Best: day ${ln.season.best||"\u2013"}</span>`,t.addEventListener("click",()=>{Ge("#missions").hidden=!0,nd(),zt.click()}),i.append(t),Ge("#missions").hidden=!1,Ge("#title").hidden=!0,(i.querySelector(".mcard:not(:disabled)")||Ge("#missionsClose")).focus({preventScroll:!0})}function nd(){ms(Uc(ln.season.seed,ln.season.day),-1)}var Pv=Ge("#hud"),go=Ge("#log"),kp=Ge("#tray"),Gs=Ge("#orders"),zp=Ge("#tip"),Yr=ih;function Zr(){Ge("#title").hidden=wt!=="title",Ge("#brief").hidden=wt!=="brief",Ge("#over").hidden=wt!=="over",Pv.hidden=!(wt==="play"||wt==="over"),Ge("#menu").hidden=!Ws,wt==="title"&&Qp()}Ge("#play").addEventListener("click",()=>{let i=Iv();ms(nn[i],i),zt.click()});Ge("#missionsBtn").addEventListener("click",()=>{sh(),zt.click()});Ge("#seasonBtn").addEventListener("click",()=>{nd(),zt.click()});Ge("#missionsClose").addEventListener("click",()=>{Ge("#missions").hidden=!0,wt==="title"?Ge("#title").hidden=!1:wt==="over"&&qs(),Ge("#missionsBtn").focus({preventScroll:!0})});Ge("#briefGo").addEventListener("click",()=>{Yu(),zt.click()});Ge("#briefBack").addEventListener("click",()=>{qs(),zt.click(),Ge("#play").focus({preventScroll:!0})});Ge("#overRetry").addEventListener("click",()=>{ms($t,ps)});Ge("#overNext").addEventListener("click",()=>{$t.season?nd():ms(nn[ps+1],ps+1)});Ge("#overMenu").addEventListener("click",()=>{qs(),sh()});Ge("#menuBtn").addEventListener("click",()=>$u());Ge("#resume").addEventListener("click",()=>rh());Ge("#restart").addEventListener("click",()=>{rh(),ms($t,ps)});Ge("#quit").addEventListener("click",()=>{rh(),qs(),sh()});for(let i of["#helpBtn","#helpBtn2"])Ge(i).addEventListener("click",()=>qt.openHelp());Ge("#goalsToggle").addEventListener("click",()=>{let i=Ge("#goals").classList.toggle("closed");Ge("#goalsToggle").setAttribute("aria-expanded",String(!i))});(innerHeight<460||innerWidth<620)&&(Ge("#goals").classList.add("closed"),Ge("#goalsToggle").setAttribute("aria-expanded","false"));var em=document.querySelectorAll("[data-mute]");function tm(){for(let i of em)i.setAttribute("aria-pressed",String(Xi.muted)),i.setAttribute("aria-label","Mute sound")}for(let i of em)i.addEventListener("click",()=>{Xi.setMuted(!Xi.muted),tm()});tm();for(let i of document.querySelectorAll("[data-speed]"))i.addEventListener("click",()=>{xo(Number(i.dataset.speed))});function xo(i){i>0&&(Jc=i),jn=i,nm(),zt.click(),qt.say(i?`Speed ${i} times`:"Fire paused. You can still give orders.")}function nm(){for(let i of document.querySelectorAll("[data-speed]"))i.setAttribute("aria-pressed",String(Number(i.dataset.speed)===jn));Ge("#paused").hidden=!(jn===0&&wt==="play")}function $u(){wt!=="play"||Ws||(Ws=!0,Zr(),Ge("#resume").focus({preventScroll:!0}),yo(),qr(),Xi.quiet())}function rh(){Ws&&(Ws=!1,Zr(),ai.focus({preventScroll:!0}),qt.paused()||ah())}for(let i of Gs.querySelectorAll("[data-cmd]"))i.addEventListener("click",()=>cs(i.dataset.cmd));Ge("#mini").addEventListener("pointerdown",i=>{if(!Q)return;let e=i.currentTarget.getBoundingClientRect();lt.tx=vt((i.clientX-e.left)/e.width*Q.W,0,Q.W),lt.ty=vt((i.clientY-e.top)/e.height*Q.H,0,Q.H),i.preventDefault()});var Vr={};function im(){kp.replaceChildren();for(let e in Vr)delete Vr[e];let i=new Set($t.start||[]);for(let e of[...ho,"tanker"]){if(e==="tanker"?!Q.roster.tanker:!Q.roster[e]&&!i.has(e))continue;let t=document.createElement("div");t.className="card",t.dataset.type=e;let n={engine:"Engines",crew:"Crews",dozer:"Dozers",heli:"Helis",bus:"Buses",police:"Police",tanker:"Tanker"}[e];t.innerHTML=`<button type="button" class="pick">${ls[e]}<span><b>0</b><small></small></span><i class="cd" style="width:0"></i></button><button type="button" class="add"></button>`,t.querySelector("small").textContent=n;let s=t.querySelector(".pick"),r=t.querySelector(".add");s.addEventListener("click",()=>{if(e==="tanker"){oi(sn==="tanker"?"select":"tanker");return}Lv(e)}),r.addEventListener("click",()=>{if(e==="tanker"){oi("tanker");return}Q.dispatch(e)&&(zt.siren(),qt.say(`${It[e].name} dispatched.`)),$r()}),kp.append(t),Vr[e]={el:t,pick:s,add:r,n:t.querySelector("b"),cd:t.querySelector(".cd")}}$r()}var zu={t:"",at:0};function Lv(i){let e=Q.units.filter(s=>s.type===i);if(!e.length){Q.canDispatch(i)==="ok"&&Xs({text:`No ${It[i].plural.toLowerCase()} on scene yet. Press + to dispatch one.`,kind:"info"},5);return}let t=performance.now();e.every(s=>Tt.has(s.id))&&Tt.size===e.length&&zu.t===i&&t-zu.at<600&&Zu(e),Tt.clear();for(let s of e)Tt.add(s.id);zu={t:i,at:t},zt.select(i),Wi()}function $r(){if(Q){for(let[i,e]of Object.entries(Vr)){if(i==="tanker"){let o=Q.roster.tanker-Q.tankerUses,l=Q.canDispatch("tanker");e.n.textContent=o,e.add.textContent=Q.tankerCd>0?`${Math.ceil(Q.tankerCd)} s`:o>0?`$${on.cost}`:"none",e.add.disabled=l!=="ok",e.pick.disabled=l!=="ok"&&sn!=="tanker",e.cd.style.width=Q.tankerCd>0?`${(1-Q.tankerCd/on.cooldown)*100}%`:"0",e.el.classList.toggle("armed",sn==="tanker"),e.pick.setAttribute("aria-label",`Air tanker: ${o} drops left. ${l==="ok"?"Press to set a drop line":l==="cooldown"?"Reloading":l==="money"?"Not enough budget":"None left"}`);continue}let t=Q.units.filter(o=>o.type===i).length,n=Q.pending.filter(o=>o.type===i).length;e.n.textContent=t+(n?`+${n}`:"");let s=Q.canDispatch(i),r=Q.roster[i]-(Q.dispatched[i]||0);e.add.disabled=s!=="ok",e.add.textContent=r<=0?"none left":`+ $${It[i].cost}`,e.add.setAttribute("aria-label",r<=0?`No more ${It[i].plural.toLowerCase()} to call`:`Dispatch a ${It[i].name.toLowerCase()} for $${It[i].cost}, ${r} on call`),e.pick.setAttribute("aria-label",`${It[i].plural}: ${t} on scene. Select them`);let a=Q.units.some(o=>o.type===i&&Tt.has(o.id));e.el.classList.toggle("sel",a)}Ge("#mMoney").textContent=`$${Q.money.toLocaleString("en")}`}}function sm(){let i=Ge("#goalList");i.replaceChildren();for(let e of Q.goals){let t=document.createElement("li");t.innerHTML="<i></i><span></span>",t.querySelector("span").textContent=e.text,e.primary||t.classList.add("bonus"),i.append(t),e.el=t}Ge("#mRegion").textContent=$t.season?`Fire Season \xB7 Day ${$t.day}`:`Mission ${ps+1} \xB7 ${$t.region}`,Ge("#mName").textContent=$t.name}function Dv(){let i=0;for(let n of Q.goals)n.el&&(n.el.className=(n.primary?"":"bonus ")+(n.state==="ok"?"ok":n.state==="fail"?"fail":""),n.el.querySelector("i").textContent=n.state==="ok"?"\u2713":n.state==="fail"?"\u2717":"",n.primary&&n.state!=="fail"&&i++);let e=Q.houses.filter(n=>n.kind!=="barn"&&n.state==="lost").length,t=Q.houses.reduce((n,s)=>n+s.residents,0);Ge("#tHomes").innerHTML=`${ls.house}${Q.housesTotal-e}/${Q.housesTotal}`,Ge("#tRes").innerHTML=Q.residents0?`${ls.person}${t} home`:"",Ge("#tFire").innerHTML=`${ls.flame}${Q.burningList().length}`,Ge("#goalsCount").textContent=`${i}/${Q.goals.filter(n=>n.primary).length}`,Ge("#mClock").textContent=`${Br(Q.t)} / ${Br(Q.limit)}`}var Wr=[];function Xs(i,e=7){let t=document.createElement("div");for(t.className=i.kind||"info",t.textContent=i.text,i.x!==void 0&&(t.title="Show on the map",t.addEventListener("click",()=>{lt.tx=i.x,lt.ty=i.y})),go.prepend(t),Wr.push({d:t,t:e});go.children.length>3;)go.lastChild.remove()}function fs(){return Q?Q.units.filter(i=>Tt.has(i.id)):[]}function Wi(){for(let n of Q.units)n.sel=Tt.has(n.id);let i=fs();if(Gs.hidden=!i.length||wt!=="play",!i.length){sn!=="tanker"&&oi("select"),$r();return}let e=n=>i.some(s=>s.type===n),t=e("engine")&&!e("heli")&&!e("crew")?"Spray":e("heli")&&!e("engine")&&!e("crew")?"Drop water":e("crew")&&!e("engine")&&!e("heli")?"Beat out":e("engine")||e("heli")||e("crew")?"Attack":"Evacuate";Ge("#actLabel").textContent=t,Gs.querySelector("[data-cmd=line]").hidden=!(e("crew")||e("dozer")),Gs.querySelector("[data-cmd=refill]").hidden=!(e("engine")||e("heli")),Gs.querySelector("[data-cmd=act]").hidden=!(e("engine")||e("heli")||e("crew")||e("bus")||e("police")),sn==="line"&&!(e("crew")||e("dozer"))&&oi("select"),rm(),$r()}function rm(){let i=fs();if(i.length)if(i.length===1){let e=i[0];Ge("#selName").textContent=e.name,Ge("#selState").textContent=Nv(e)}else{let e={};for(let t of i)e[t.type]=(e[t.type]||0)+1;Ge("#selName").textContent=`${i.length} units`,Ge("#selState").textContent=Object.entries(e).map(([t,n])=>`${n} ${n===1?It[t].name.toLowerCase():It[t].plural.toLowerCase()}`).join(", ")}}function Nv(i){let e=i.job,t=It[i.type].water?` \xB7 water ${i.type==="heli"?i.water>=1?"full":"empty":Math.round(i.water)+"%"}`:"",n=i.hp<It[i.type].hp?` \xB7 ${Math.round(i.hp/It[i.type].hp*100)}% fit`:"";return e?({move:"Moving",return:"Returning to station",refill:i.mode==="fill"?"Refilling":"Going for water",spray:i.spraying>=0?"Spraying":"Moving to spray",fight:i.spraying>=0?"Beating out flames":"Moving to the flames",drop:"Bucket run",line:`Cutting line ${e.k}/${e.cells.length}`,evac:i.mode==="safe"?`Driving ${i.cargo} to safety`:i.mode==="load"?`Loading residents (${i.cargo})`:"Going to collect residents"}[e.kind]||e.kind)+t+n:"Standing by"+t+n}var Hu={move:"Tap or click where to go",act:"Tap or click a spot to attack or soak it",line:"Drag along the ground to draw the firebreak",tanker:"Drag across the map to set the retardant line, or tap for a line across the wind"};function oi(i){if(document.body.classList.toggle("touch",Yr),i==="line"&&!fs().some(e=>e.type==="crew"||e.type==="dozer")&&(Xs({text:"Select a hand crew or dozer first, then cut a line.",kind:"info"},4),i="select"),i==="tanker"&&Q&&Q.canDispatch("tanker")!=="ok"){let e=Q.canDispatch("tanker");Xs({text:e==="cooldown"?`The tanker is reloading: ${Math.ceil(Q.tankerCd)} s.`:e==="money"?"Not enough budget for a tanker drop.":"No tanker drops left.",kind:"warn"},4),i="select"}sn=i;for(let e of Gs.querySelectorAll("[data-cmd]"))e.hasAttribute("aria-pressed")&&e.setAttribute("aria-pressed",String(e.dataset.cmd===i));zp.hidden=!Hu[i],zp.textContent=(Hu[i]||"")+(Hu[i]&&!Yr?" \xB7 Esc cancels":""),Vr.tanker&&Vr.tanker.el.classList.toggle("armed",i==="tanker"),Zt.showDrag(null),Zt.showRibbon(null)}function cs(i){if(!Q||wt!=="play")return;let e=[...Tt];if(i==="move"||i==="act"||i==="line"){oi(sn===i?"select":i),zt.click();return}if(!e.length)return;Q.order(e,i==="return"?"return":i,0,0)&&(zt.order(),qt.say(i==="stop"?"Units stopped.":i==="refill"?"Going to refill.":"Recalled to the station."))}function Xc(i,e){let t=[...Tt];if(!t.length)return;let n;if(sn==="move")n=Q.order(t,"move",i,e)?["move"]:[];else if(sn==="act"){n=[];for(let s of fs()){let r=s.type==="engine"?"spray":s.type==="heli"?"drop":s.type==="crew"?"fight":null;r?(Q.order([s.id],r,i,e),n.push(r)):n.push(...Q.act([s.id],i,e))}}else n=Q.act(t,i,e);if(oi("select"),n.length){zt.order(),kn.position.set(i,Zt.V.surf(i,e)+.08,e),kn.visible=!0,kn.userData.t=0,kn.material.color.setHex(n.includes("spray")||n.includes("drop")||n.includes("fight")?16747084:n.includes("evac")?8368895:n.includes("refill")?7328767:8191050);let s={move:"moving",spray:"spraying",drop:"dropping water",fight:"attacking the flames",evac:"evacuating",refill:"refilling"};qt.say(`Order: ${[...new Set(n)].map(r=>s[r]||r).join(", ")}.`)}}function Zu(i){i.length&&(lt.tx=i.reduce((e,t)=>e+t.x,0)/i.length,lt.ty=i.reduce((e,t)=>e+t.y,0)/i.length)}var jc=new qa,Qc=new Pe,Vs=new V,Hp=new Vn(new V(0,1,0),0);function eh(i,e){return Zt.V?(Qc.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),jc.setFromCamera(Qc,Bn),Zt.groundAt(jc.ray)):null}function Ju(i,e){return Qc.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),jc.setFromCamera(Qc,Bn),Hp.constant=-lt.gy,jc.ray.intersectPlane(Hp,Vs)?{x:Vs.x,y:Vs.z}:null}function am(i,e,t){return Vs.set(i,t,e).project(Bn),{x:(Vs.x*.5+.5)*innerWidth,y:(1-(Vs.y*.5+.5))*innerHeight,front:Vs.z<1}}function om(i,e,t){let n=null,s=t;for(let r of Q.units){let a=am(r.x,r.y,Zt.V.surf(r.x,r.y)+(r.type==="heli"?r.z:.3));if(!a.front)continue;let o=Math.hypot(a.x-i,a.y-e);o<s&&(s=o,n=r)}return n}var Ai=new Map,Et=null,_o=Ge("#boxsel");ai.addEventListener("pointerdown",i=>{if(wt!=="play")return;ai.focus({preventScroll:!0});try{ai.setPointerCapture(i.pointerId)}catch{}if(Ai.set(i.pointerId,{x:i.clientX,y:i.clientY}),i.pointerType!=="mouse"&&!Yr&&(Yr=!0,oi(sn)),Ai.size===2){let[n,s]=[...Ai.values()];Et={kind:"pinch",d0:Math.hypot(n.x-s.x,n.y-s.y)||1,dist0:lt.tdist,mx:(n.x+s.x)/2,my:(n.y+s.y)/2},Zt.showDrag(null),Zt.showRibbon(null),_o.hidden=!0;return}if(Ai.size>2)return;let e=eh(i.clientX,i.clientY),t={sx:i.clientX,sy:i.clientY,lx:i.clientX,ly:i.clientY,moved:!1,t:performance.now(),shift:i.shiftKey};i.pointerType==="mouse"&&i.button===1?Et={kind:"pan",...t,moved:!0}:i.pointerType==="mouse"&&i.button===2?Et={kind:"rclick",...t}:sn==="line"?Et={kind:"line",...t,pts:e?[[e.x,e.y]]:[]}:sn==="tanker"?Et={kind:"tanker",...t,a:e,b:e}:Et={kind:i.pointerType==="mouse"?"lclick":"tap",...t},i.preventDefault()});ai.addEventListener("pointermove",i=>{let e=Ai.get(i.pointerId);if(!e){i.pointerType==="mouse"&&wt==="play"&&Q&&(ai.style.cursor=om(i.clientX,i.clientY,22)?"pointer":sn!=="select"?"crosshair":"default");return}if(e.x=i.clientX,e.y=i.clientY,!Et)return;if(Et.kind==="pinch"){if(Ai.size<2)return;let[s,r]=[...Ai.values()],a=Math.hypot(s.x-r.x,s.y-r.y)||1,o=(s.x+r.x)/2,l=(s.y+r.y)/2;lt.tdist=lt.dist=vt(Et.dist0*(Et.d0/a),12,Q.W*1.25),Gp(Et.mx,Et.my,o,l),Et.mx=o,Et.my=l;return}let t=i.clientX-Et.sx,n=i.clientY-Et.sy;if(!Et.moved&&Math.hypot(t,n)>(i.pointerType==="mouse"?6:12)&&(Et.moved=!0),Et.kind==="line"){let s=eh(i.clientX,i.clientY);if(!s)return;let r=Et.pts[Et.pts.length-1];(!r||Math.hypot(s.x-r[0],s.y-r[1])>.6)&&(Et.pts.push([s.x,s.y]),Zt.showDrag(Et.pts))}else if(Et.kind==="tanker"){let s=eh(i.clientX,i.clientY);if(!s||!Et.a)return;Et.b=s,Zt.showRibbon(Et.a.x,Et.a.y,s.x,s.y,on.len)}else if(Et.kind==="lclick"&&Et.moved){_o.hidden=!1;let s=Math.min(Et.sx,i.clientX),r=Math.min(Et.sy,i.clientY);Object.assign(_o.style,{left:s+"px",top:r+"px",width:Math.abs(t)+"px",height:Math.abs(n)+"px"})}else(Et.kind==="tap"||Et.kind==="rclick"||Et.kind==="pan")&&Et.moved&&Gp(Et.lx,Et.ly,i.clientX,i.clientY);Et.lx=i.clientX,Et.ly=i.clientY});function Gp(i,e,t,n){let s=Ju(i,e),r=Ju(t,n);!s||!r||(lt.tx=lt.x=vt(lt.x+s.x-r.x,0,Q.W),lt.ty=lt.y=vt(lt.y+s.y-r.y,0,Q.H))}function lm(i){if(!Ai.has(i.pointerId))return;Ai.delete(i.pointerId);let e=Et;if(e&&e.kind==="pinch"){Ai.size||(Et=null);return}if(Et=null,!e||wt!=="play"||i.type==="pointercancel"){_o.hidden=!0,Zt.showDrag(null),Zt.showRibbon(null);return}if(e.kind==="line"){if(Zt.showDrag(null),e.pts.length>=2){let s=Q.line([...Tt],e.pts);s&&(zt.order(),qt.say(`Firebreak ordered: ${s} cells.`))}else if(e.pts.length===1&&!e.moved)return;oi("select");return}if(e.kind==="tanker"){if(Zt.showRibbon(null),e.a){let s=e.moved&&e.b?e.b:e.a;Q.tanker(e.a.x,e.a.y,s.x,s.y)&&(zt.tanker(),qt.say("Air tanker inbound."))}oi("select"),$r();return}if(e.kind==="lclick"&&e.moved){_o.hidden=!0;let s=Math.min(e.sx,i.clientX),r=Math.max(e.sx,i.clientX),a=Math.min(e.sy,i.clientY),o=Math.max(e.sy,i.clientY);e.shift||Tt.clear();for(let l of Q.units){let c=am(l.x,l.y,Zt.V.surf(l.x,l.y)+.3);c.front&&c.x>=s&&c.x<=r&&c.y>=a&&c.y<=o&&Tt.add(l.id)}Tt.size&&zt.select(fs()[0].type),Wi();return}if(e.moved)return;let t=om(i.clientX,i.clientY,e.kind==="tap"?34:24),n=eh(i.clientX,i.clientY);if(e.kind==="rclick"){n&&Xc(n.x,n.y);return}if(e.kind==="lclick"){if(t&&sn==="select"){e.shift?Tt.has(t.id)?Tt.delete(t.id):Tt.add(t.id):(Tt.clear(),Tt.add(t.id)),zt.select(t.type),Wi();return}if((sn==="move"||sn==="act")&&n){Xc(n.x,n.y);return}e.shift||(Tt.clear(),Wi());return}if(t&&sn==="select"){Tt.clear(),Tt.add(t.id),zt.select(t.type),Wi();return}if(n&&Tt.size){Xc(n.x,n.y);return}if(n&&!Tt.size){let s=Q.houses.find(r=>r.residents>0&&Math.hypot(r.x-n.x,r.y-n.y)<1.5);Xs({text:s?"People live here. Select a bus or police car, then tap the house.":"Tap a unit or a card below to select it, then tap where it should go.",kind:"info"},4)}}ai.addEventListener("pointerup",lm);ai.addEventListener("pointercancel",lm);ai.addEventListener("contextmenu",i=>i.preventDefault());ai.addEventListener("wheel",i=>{if(wt!=="play"||!Q)return;i.preventDefault();let e=Math.exp(vt(i.deltaY,-120,120)*.0022);lt.tdist=vt(lt.tdist*e,12,Q.W*1.25)},{passive:!1});var Ri={},th={ArrowUp:"u",w:"u",W:"u",ArrowDown:"d",s:"s2",S:"s2",ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r"};qt.onKey(i=>{if(!Ge("#missions").hidden&&i.key==="Escape"){Ge("#missions").hidden=!0,wt==="title"&&(Ge("#title").hidden=!1);return}if(Ws){(i.key==="Escape"||i.key==="p"||i.key==="P")&&(i.preventDefault(),rh());return}if(wt==="brief"&&i.key==="Escape"){qs();return}if(wt!=="play")return;let e=i.key,t=i.ctrlKey||i.metaKey;if(t&&!/^Digit[1-9]$/.test(i.code))return;if(th[e]&&!t){Ri[th[e]]=1,i.preventDefault();return}if(/^Digit[1-9]$/.test(i.code)){let s=i.code.slice(5);if(t||i.shiftKey){Tt.size&&(Xu[s]=[...Tt],Xs({text:`Group ${s} saved (${Tt.size} units).`,kind:"info"},3)),i.preventDefault();return}let r=(Xu[s]||[]).filter(a=>Q.units.some(o=>o.id===a));if(r.length){let a=r.length===Tt.size&&r.every(o=>Tt.has(o));Tt.clear(),r.forEach(o=>Tt.add(o)),a&&Zu(fs()),zt.select(fs()[0].type),Wi()}return}if(i.repeat)return;if(e===" "){i.preventDefault(),xo(jn?0:Jc||1);return}if(e==="+"||e==="="){xo(jn>=4?4:jn===0?Jc:jn*2);return}if(e==="-"||e==="_"){xo(jn<=1?jn===0?0:1:jn/2);return}if(e==="Escape"){sn!=="select"?oi("select"):Tt.size?(Tt.clear(),Wi()):$u();return}if(e==="p"||e==="P"){$u();return}let n=e.toLowerCase();n==="m"?cs("move"):n==="f"?cs("act"):n==="l"?cs("line"):n==="r"?cs("refill"):n==="b"?cs("return"):n==="h"?cs("stop"):n==="t"?oi(sn==="tanker"?"select":"tanker"):n==="c"&&Zu(fs())},{mods:!0});addEventListener("keyup",i=>{th[i.key]&&(Ri[th[i.key]]=0)});addEventListener("blur",()=>{for(let i in Ri)Ri[i]=0});var Vp=0,Wp=0,Xp=0,qp=0,qc=new V,cm=new V;function nh(i){if(!Q)return;for(let p of Q.takeEvents())if(wt!=="title")if(p.type==="msg")wt==="play"&&(Xs(p,p.kind==="alert"?9:7),zt.radio(p.kind),p.kind==="alert"&&qt.say(p.text));else if(p.type==="drop")zt.drop(),Ov(p.x,p.y);else if(p.type==="tanker")zt.tanker();else if(p.type==="house"&&Q.houses[p.id].state==="burning")zt.house();else if(p.type==="lightning")zt.thunder(),qt.reduced||(fo=1);else if(p.type==="spot")zt.ignite();else if(p.type==="scoop")for(let x=0;x<30;x++)Kn.emit(p.x+(tt()-.5),Zt.V.surf(p.x,p.y)+.1,p.y+(tt()-.5),(tt()-.5)*2,2+tt()*2,(tt()-.5)*2,.14,.2,.7,.85,.93,1,.8,-8);else p.type==="arrive"&&zt.siren();if(wt==="title"&&(Q.result||Q.t>330)){td(Kp(),-1);for(let p=0;p<600;p++)Q.stepOnce()}wt==="play"&&Q.result&&!ed&&(Wu+=i,Wu>2.4&&jp());let e=lt.dist*.9*i;wt==="play"&&(lt.tx=vt(lt.tx+((Ri.r||0)-(Ri.l||0))*e,0,Q.W),lt.ty=vt(lt.ty+((Ri.s2||0)-(Ri.u||0))*e,0,Q.H)),(wt==="title"||wt==="brief")&&!qt.reduced&&(lt.orbit+=i*.05),lt.x=Fr(lt.x,lt.tx,8,i),lt.y=Fr(lt.y,lt.ty,8,i),lt.dist=Fr(lt.dist,lt.tdist,8,i),lt.gy=Fr(lt.gy,Zt.V.surf(lt.x,lt.y),3,i);let t=Bn.aspect<.85,n=lt.dist*(t?1.35:1),s=.98-(lt.dist<25?(25-lt.dist)*.008:0),r=0,a=lt.x,o=lt.y;wt==="title"?(s=.62,r=Math.sin(lt.orbit)*.5+.25,n=Q.W*(t?.95:.62),a=Q.W*.5,o=Q.H*.55):wt==="brief"&&(s=.8,r=Math.sin(lt.orbit*1.6)*.35,n=Q.W*(t?1.05:.78),a=Q.W*.5,o=Q.H*.52),Bn.position.set(a+Math.sin(r)*Math.cos(s)*n,lt.gy+Math.sin(s)*n,o+Math.cos(r)*Math.cos(s)*n),Bn.lookAt(a,lt.gy,o),Bn.updateMatrixWorld(),qc.setFromMatrixColumn(Bn.matrixWorld,0),cm.setFromMatrixColumn(Bn.matrixWorld,1);let l=vt(n*.55,14,Q.W*.8);dn.target.position.set(a,0,o),dn.position.copy(dn.target.position).addScaledVector(Ev,80);let c=dn.shadow.camera;Math.abs(c.right-l)>l*.06&&(c.left=-l,c.right=l,c.top=l,c.bottom=-l,c.near=1,c.far=200,c.updateProjectionMatrix());let d=Q.burningList().length,f=vt(d/500,0,.55);Hc.copy(qu).lerp(Gr?Rv:Av,f),fo>0&&(Hc.lerp(new ut(14542591),fo*.6),fo=Math.max(0,fo-i*3)),zn.setClearColor(Hc),Nn.fog.color.copy(Hc),Nn.fog.near=n*1.3,Nn.fog.far=n*3.4+40;let u={unitScale:vt(lt.dist/42,1,2.3),small:Yr&&innerHeight<520,showGauges:!0,protectLodge:($t.goals||[]).some(p=>p.kind==="protect")};Zt.update(i,ds,Bn,u),Fv(i,u),(Xp-=i)<=0&&(Xp=.3,Bv());for(let p of Zc)p.intensity=Fr(p.intensity,p.userData.i,3,i)*(.9+.1*Math.sin(ds*13+p.userData.x)),p.position.set(p.userData.x,Zt.V.surf(p.userData.x,p.userData.y)+2.6,p.userData.y);if(kn.userData.t<.6){kn.userData.t+=i;let p=kn.userData.t/.6;kn.scale.setScalar(1+p*1.6),kn.material.opacity=1-p}else kn.visible=!1;for(let p=Wr.length-1;p>=0;p--){let x=Wr[p];x.t-=i,x.t<.8&&x.d.classList.add("fade"),x.t<=0&&(x.d.remove(),Wr.splice(p,1))}if(wt==="play"&&(Vp-=i)<=0&&(Vp=.15,Uv()),wt==="play"&&(Wp-=i)<=0&&(Wp=.25,Yp.draw(Q,hm(),Tt,ds)),(qp-=i)<=0){qp=.2;let p=Q.units.filter(T=>T.spraying>=0&&T.type==="engine").length,x=Q.units.filter(T=>T.type==="heli").length;Xi.ambience(wt==="play"||wt==="title"?vt(d/260,0,1)*(wt==="title"?.5:1):0,Q.weather.speed,p,x)}}var fo=0;function hm(){let i=[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]].map(([e,t])=>Ju(e,t));return i.every(Boolean)?i.map(e=>[e.x,e.y]):null}function Uv(){Dv(),$r(),Tt.size&&rm();for(let t of[...Tt])Q.units.some(n=>n.id===t)||Tt.delete(t);!Tt.size&&!Gs.hidden&&Wi();for(let t of Q.units)t.sel=Tt.has(t.id);let i=Q.weather,e=(i.dir*180/Math.PI+90+360)%360;Ge("#dialArrow").style.transform=`rotate(${e.toFixed(1)}deg)`,Ge("#wSpd").textContent=Math.round(i.speed*(1+i.gust)),Ge("#wDir").textContent=`to the ${Or(i.dir)}`,Ge("#wHum").textContent=i.rain>.05?"Raining":`Humidity ${Math.round(i.hum)}%`,Ge("#wHum").className=i.rain>.05?"rain":"",Ge("#wx").setAttribute("aria-label",`Wind ${Math.round(i.speed)} metres per second blowing to the ${Or(i.dir)}, humidity ${Math.round(i.hum)} percent${i.rain>.05?", raining":""}`)}function Fv(i,e){let t=Zt.V,n=Q.W,s=Q.map.type,r=Q.weather,a=r.speed*(1+r.gust),o=Math.cos(r.dir),l=Math.sin(r.dir);si.uniforms.uTime.value=ds,si.uniforms.uRight.value.set(qc.x,0,qc.z).normalize(),si.uniforms.uWind.value.set(o*a*.05,l*a*.05);for(let M of[ri,hs,Kn])M.uniforms.uRight.value.copy(qc),M.uniforms.uUp.value.copy(cm),M.uniforms.uTime.value=ds;let c=hm(),d=0,f=n,u=0,p=Q.H;c&&(d=Math.min(...c.map(M=>M[0]))-3,f=Math.max(...c.map(M=>M[0]))+3,u=Math.min(...c.map(M=>M[1]))-4,p=Math.max(...c.map(M=>M[1]))+3);let x=Q.burningList();si.begin();let T=0;for(let M of x){let A=M%n,m=M/n|0;A>=d&&A<=f&&m>=u&&m<=p&&T++}let g=Math.min(1,si.max/Math.max(1,T*2.4));for(let M of x){if(Q.fire[M]!==1)continue;let A=M%n,m=M/n|0;if(A<d||A>f||m<u||m>p)continue;let w=s[M],N=Q.heat[M],E=Q.crown[M],I=2,U=.85,B=.95,S=0;w===ce.BRUSH?(U=1.05,B=1.35):w===ce.FOREST?(U=1.15,B=1.8,S=.15,E&&(B=2.9,U=1.4,S=.45)):w===ce.HOUSE?(I=3,U=1.35,B=2.3,S=.15):w===ce.TOWN&&(U=.7,B=.8);for(let H=0;H<I;H++){if(g<1&&_n(M,H,7)>g)continue;let G=A+.15+_n(M,H,1)*.7,F=m+.15+_n(M,H,2)*.7,Z=.7+_n(M,H,3)*.6;if(!si.add(G,t.surf(G,F)+S*Z-.05,F,U*Z*(.65+N*.4),B*Z*(.3+N*.8),_n(M,H,4)))break}}si.end();let y=.11*a,_=o*y,R=l*y;if(x.length){let M=Math.min(x.length*.4,90)*i*(ri.max/800);for(;M>0&&!(M<1&&tt()>M);M--){let A=x[tt()*x.length|0];if(Q.fire[A]!==1)continue;let m=A%n+.2+tt()*.6,w=(A/n|0)+.2+tt()*.6,N=Q.heat[A],E=s[A]===ce.FOREST||s[A]===ce.HOUSE,I=Gr?.2+tt()*.1:.46+tt()*.2,U=Gr?.06:.02;ri.emit(m,t.surf(m,w)+(E?1.4:.7),w,_*.5,.8+tt()*.7+N*.5,R*.5,1+N*.6,.75+tt()*.45,6+tt()*4,I+U,I,I-U,Gr?.5:.44,.08,.3),(N>.8||Q.crown[A])&&tt()<.5&&hs.emit(m,t.surf(m,w)+.6,w,_*.6+(tt()-.5),1.4+tt()*2.2,R*.6+(tt()-.5),.09+tt()*.07,-.02,1+tt()*1.6,1,.55,.16,1,-.4,.6)}}for(let M of Q.embers){let A=M.t/M.T,m=M.x0+(M.x1-M.x0)*A,w=M.y0+(M.y1-M.y0)*A,N=t.surf(m,w)+.6+Math.sin(Math.PI*A)*(1.5+M.T*1.2);hs.emit(m,N,w,0,0,0,.26,-.2,.35,1,.62,.2,1)}for(let M of Q.units){let A=t.surf(M.x,M.y),m=s[Q.cellOf(M.x,M.y)]===ce.ROAD;if(M.spraying>=0&&M.type==="engine"){let w=M.x+Math.cos(M.hd)*.25,N=M.y+Math.sin(M.hd)*.25,E=A+.62*e.unitScale;for(let I=0;I<Math.ceil(i*160);I++){let U=M.sprayX+(tt()-.5)*1.2,B=M.sprayY+(tt()-.5)*1.2,S=.5+tt()*.12,H=t.surf(U,B)+.1;Kn.emit(w,E,N,(U-w)/S,(H-E+4.5*S*S)/S,(B-N)/S,.09+tt()*.07,.25,S,.82,.92,1,.85,-9)}Q.fire[M.spraying]===1&&tt()<i*14&&ri.emit(M.sprayX,t.surf(M.sprayX,M.sprayY)+.4,M.sprayY,_*.4,1+tt(),R*.4,.6,.9,2.2,.9,.92,.95,.45,.1,.5)}else M.spraying>=0&&M.type==="crew"&&tt()<i*10&&(ri.emit(M.sprayX+(tt()-.5)*.6,t.surf(M.sprayX,M.sprayY)+.2,M.sprayY+(tt()-.5)*.6,0,.8,0,.35,.6,1.4,.5,.46,.42,.5,.2,1),tt()<.2&&zt.chop());if(M.cutting&&tt()<i*(M.type==="dozer"?22:8)&&Kn.emit(M.x+(tt()-.5)*.5,A+.15,M.y+(tt()-.5)*.5,(tt()-.5)*1.5,.8+tt(),(tt()-.5)*1.5,.22,.7,.7,.62,.5,.34,.6,-1,1.5),M.moving&&M.type!=="heli"&&!m&&M.type!=="crew"&&tt()<i*12&&Kn.emit(M.x-Math.cos(M.hd)*.4,A+.12,M.y-Math.sin(M.hd)*.4,tt()-.5,.5+tt()*.4,tt()-.5,.2,.8,.8,.72,.62,.46,.45,-.5,1.5),M.type==="heli"&&M.z<2.6&&tt()<i*16){let w=tt()*6.28,N=s[Q.cellOf(M.x,M.y)]===ce.WATER;Kn.emit(M.x+Math.cos(w)*.6,A+.08,M.y+Math.sin(w)*.6,Math.cos(w)*2.4,.3,Math.sin(w)*2.4,.18,.6,.6,N?.85:.72,N?.93:.62,N?1:.46,.5,-.5,2)}}for(let M of Q.planes)if(M.dropping)for(let A=0;A<Math.ceil(i*260);A++){let m=M.x0+M.dx*(M.s-tt()*.8)+(tt()-.5)*.8,w=M.y0+M.dy*(M.s-tt()*.8)+(tt()-.5)*.8,N=t.surf(m,w);Kn.emit(m,N+2.9,w,M.dx*3,-2-tt()*2,M.dy*3,.2+tt()*.15,.7,.85,.86,.26,.22,.78,-4,1.2)}if(tt()<i*6){let M=tt()*Q.N|0;if(t.smoulder[M]>.3){let A=M%n+.5,m=(M/n|0)+.5;ri.emit(A,t.surf(A,m)+.1,m,_*.3,.4,R*.3,.3,.4,3,.55,.53,.5,.25,.05,.4)}}let v=(M,A)=>t.surf(M,A);ri.update(i,_,R),hs.update(i,_*1.5,R*1.5),Kn.update(i,_*.3,R*.3,v),Hr.mesh.visible=r.rain>.02,Hr.uniforms.uAmount.value=r.rain,Hr.uniforms.uTime.value=ds,Hr.uniforms.uCenter.value.set(lt.x,lt.gy,lt.y),Hr.uniforms.uWind.value.set(_,R)}function Ov(i,e){let t=Zt.V,n=t.surf(i,e);for(let s=0;s<140;s++){let r=tt()*6.28,a=tt()*.6;Kn.emit(i+Math.cos(r)*a,n+2.2+tt()*.8,e+Math.sin(r)*a,Math.cos(r)*(1+tt()*2.5),-1-tt()*3,Math.sin(r)*(1+tt()*2.5),.16+tt()*.12,.5,.6+tt()*.4,.82,.92,1,.85,-7)}for(let s=0;s<14;s++){let r=tt()*6.28,a=tt()*2;ri.emit(i+Math.cos(r)*a,n+.3,e+Math.sin(r)*a,Math.cos(r)*.8,.6+tt()*.6,Math.sin(r)*.8,.8,1.1,2.4,.92,.94,.96,.5,.1,.6)}}function Bv(){let i=Q.burningList(),e=new Uint8Array(i.length),t=$p[us];for(let n=0;n<Zc.length;n++){let s=Zc[n];if(n>=t.lights||!i.length){s.userData.i=0;continue}let r=-1,a=0;for(let u=0;u<i.length;u+=Math.max(1,i.length/200|0))!e[u]&&Q.heat[i[u]]>a&&(a=Q.heat[i[u]],r=u);if(r<0){s.userData.i=0;continue}let o=Q.cx(i[r]),l=Q.cy(i[r]),c=0,d=0,f=0;for(let u=0;u<i.length;u++){let p=Q.cx(i[u]),x=Q.cy(i[u]);Math.abs(p-o)<9&&Math.abs(x-l)<9&&(c+=p,d+=x,f++,e[u]=1)}s.userData.x=c/f,s.userData.y=d/f,s.userData.i=Math.min(70,8+f*1.6)*(Gr?1.7:1)}}var vo=!1,Ku=0,Xr=0,Gu=0,Gc=0,po=0,Vc=0,ju=0,Yc=0;function um(i){if(!Q||Q.result)return;let e=wt==="play"?jn:wt==="title"?2:0;if(!e)return;mo+=i*e;let t=0;for(;mo>=Ct&&t<20;)Q.stepOnce(),Wc&&Kc.tick(),mo-=Ct,t++;t>=20&&(mo=0)}function qr(){zn.info.reset(),zn.render(Nn,Bn)}function dm(i){if(Xr=0,!vo)return;let e=i-(Ku||i);Ku=i;let t=Math.min(.05,e/1e3);ds+=t,um(t),nh(t),qr(),++Gu===2&&qt.ready(),!Op&&us<2&&Gu>3&&(Vc=e>100?Vc+1:0,Vc>=3&&(us++,Vu(),Vc=0,Gc=0,po=0)),!Op&&us<2&&Gu>60&&(Gc+=e/1e3,po++,po>=120&&(Gc/po>1/45&&(us++,Vu()),Gc=0,po=0)),ju+=e/1e3,Yc++,Xr=requestAnimationFrame(dm)}function ah(){vo||(vo=!0,Ku=0,Xr=requestAnimationFrame(dm))}function yo(){vo=!1,Xr&&cancelAnimationFrame(Xr),Xr=0}qt.onPause(()=>{yo(),Xi.suspend();for(let i in Ri)Ri[i]=0});qt.onResume(()=>{Xi.resume(),Ws||ah()});Xi.setBlocked(()=>qt.paused());document.body.classList.toggle("touch",Yr);ih&&(Ge("#keys").textContent="Tap a unit, then tap where it should go \xB7 pinch to zoom \xB7 drag to look around");Vu();qs();nh(.016);zn.compile(Nn,Bn);ah();if(wv){let i=()=>{if(!Q)return{state:wt};let e=Q.counts2();return{state:wt,mission:$t&&$t.id,t:Q.t,result:Q.result,reason:Q.reason,stars:Q.stars,money:Q.money,spent:Q.spent,...e,houses:Q.housesTotal,lost:Q.houses.filter(t=>t.kind!=="barn"&&t.state==="lost").length,residentsHome:Q.houses.reduce((t,n)=>t+n.residents,0),evacuated:Q.evacuated,caught:Q.caught,units:Q.units.map(t=>({id:t.id,type:t.type,x:+t.x.toFixed(2),y:+t.y.toFixed(2),water:+t.water.toFixed(1),hp:Math.round(t.hp),job:t.job?t.job.kind:null,mode:t.mode})),weather:{...Q.weather},goals:Q.goals.map(t=>({kind:t.kind,state:t.state,primary:t.primary})),nan:Q.check(),fx:{flames:si.count,flamesMax:si.max,smoke:ri.count,smokeMax:ri.max,glow:hs.count,glowMax:hs.max,drops:Kn.count,dropsMax:Kn.max,units3d:Zt.V?Zt.V.units.size:0},quality:us,speed:jn,mode:sn}};window.__wc={CAMPAIGN:nn,seasonMission:Uc,snap:i,get sim(){return Q},get state(){return wt},get quality(){return us},get commander(){return Kc},start(e){let t=typeof e=="number"?e:nn.findIndex(s=>s.id===e),n=typeof e=="object"?e:nn[t];return ms(n,typeof e=="object"?-1:t),Yu(),i()},brief(e){typeof e!="number"&&(e=nn.findIndex(t=>t.id===e)),ms(nn[e],e)},startMission:Yu,toTitle:qs,openMissions:sh,showOver:()=>{Q.result&&jp()},step(e){yo();let t=Math.round(e/Ct);for(let n=0;n<t&&!Q.result;n++)Q.stepOnce(),Wc&&Kc.tick();return nh(.016),qr(),i()},frames(e=10,t=1/30){yo();for(let n=0;n<e;n++)ds+=t,um(t),nh(t),qr();return i()},set commanderOn(e){Wc=e},get commanderOn(){return Wc},select(e){Tt.clear(),e.forEach(t=>Tt.add(t)),Wi()},orderAt:Xc,setMode:oi,command:cs,setSpeed:xo,cam:lt,render:qr,resume(){ah()},halt:yo,fps(){let e=Yc?Yc/ju:0;return ju=0,Yc=0,e},info(){let e=zn.info.render;return{calls:e.calls,triangles:e.triangles,geometries:zn.info.memory.geometries,textures:zn.info.memory.textures}},save:ln,persist:Jp,unlockedCount:Qu,headless(e,t={}){let n=Nc(e),s=t.commander?zc(n):null,r=t.sec??1e9;for(;!n.result&&n.t<r;)n.stepOnce(),s&&s.tick();let a=n.counts2();return{result:n.result,reason:n.reason,stars:n.stars,t:n.t,hash:n.hash(),nan:n.check(),stats:n.summary(),...a,residents0:n.residents0,units:n.units.length,peak:n.peakBurning,embersMax:40}},createSim:Nc,createCommander:zc}}})();
