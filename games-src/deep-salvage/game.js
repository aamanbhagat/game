"use strict";(()=>{var Qd=0,Ih=1,jd=2;var Es=1,ef=2,_r=3,Ji=0,Tn=1,Bt=2,ws=0,yr=1,Yn=2,Ph=3,Lh=4,tf=5;var Ts=100,nf=101,sf=102,rf=103,af=104,of=200,lf=201,cf=202,hf=203,Dh=204,Nh=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,_f=213,yf=214,Ho=0,Go=1,Vo=2,ir=3,Wo=4,Xo=5,qo=6,Yo=7,wl=0,vf=1,Mf=2,$n=0,Uh=1,Fh=2,Oh=3,Bh=4,zh=5,kh=6,Hh=7;var Gh=300,As=301,vr=302,Tl=303,Al=304,sr=1e3,di=1001,$o=1002,nn=1003,Sf=1004;var Ua=1005;var ln=1006,Rl=1007;var ai=1008;var cn=1009,Vh=1010,Wh=1011,Mr=1012,Cl=1013,oi=1014,Zn=1015,li=1016,Il=1017,Pl=1018,Rs=1020,Xh=35902,qh=35899,Yh=1021,$h=1022,ci=1023,Ri=1026,Di=1027,Sr=1028,Ll=1029,Ki=1030,Dl=1031;var Nl=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,zl=36196,kl=37492,Hl=37496,Gl=37488,Vl=37489,ka=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,$l=37811,Zl=37812,Jl=37813,Kl=37814,Ql=37815,jl=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,Ha=36285,hc=36286;var ta=2300,Zo=2301,zo=2302,gh=2303,xh=2400,_h=2401,yh=2402;var bf=3200;var uc=0,Ef=1,Ni="",tn="srgb",na="srgb-linear",ia="linear",wt="srgb";var ko=7680;var wf=519,Tf=512,Af=513,Rf=514,Zh=515,Cf=516,If=517,Jh=518,Kh=519,Qh=35044,Ga=35048;var jh="300 es",Xn=2e3,rr=2001;function Wm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){let n=sa("canvas");return n.style.display="block",n}var dd={},ar=null;function ra(...n){let e="THREE."+n.shift();ar?ar("log",e,...n):console.log(e,...n)}function Lf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Lf(n);let e="THREE."+n.shift();if(ar)ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Lf(n);let e="THREE."+n.shift();if(ar)ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qr(...n){let e=n.join(" ");e in dd||(dd[e]=!0,Ze(...n))}function Df(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nf={[Ho]:Ho,[Vo]:qo,[Wo]:Wo,[ir]:Xo,[Go]:Go,[qo]:Vo,[Yo]:Yo,[Xo]:ir},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,aa=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function qm(n,e){return(n%e+e)%e}function Wc(n,e,t){return(1-t)*n+t*e}function Uf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(n,e){if(e.constructor===Float32Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Of(n,e){if(e.constructor===Float32Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var Me=ru,Ot=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},au=class au{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};au.prototype.isVector3=!0;var N=au,Xc=new N,fd=new Ot,ou=class ou{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],M=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*m+o*y+l*T,r[6]=a*p+o*M+l*x,r[1]=c*_+h*v+d*A,r[4]=c*m+h*y+d*T,r[7]=c*p+h*M+d*x,r[2]=u*_+f*v+g*A,r[5]=u*m+f*y+g*T,r[8]=u*p+f*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ou.prototype.isMatrix3=!0;var it=ou,qc=new it,pd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var xt=Ym();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,Jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=sa("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ai(t[i]/255)*255):t[i]=Ai(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yc(s[a].image)):r.push(Yc(s[a]))}else r=Yc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Zm=0,$c=new N,En=class n extends fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,s=di,r=ln,a=ai,o=ci,l=cn,c=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Qi(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Gh;En.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(f+1)/2,A=(p+1)/2,T=(h+u)/4,x=(d+_)/4,E=(g+m)/4;return y>M&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=E/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var Nt=lu,Ko=class extends fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Ko{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var El=class El{constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new El().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Km)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Hi.crossVectors(i,Nn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Hi.crossVectors(i,Nn)),Hi.normalize(),lo.crossVectors(Nn,Hi),s[0]=Hi.x,s[4]=lo.x,s[8]=Nn.x,s[1]=Hi.y,s[5]=lo.y,s[9]=Nn.y,s[2]=Hi.z,s[6]=lo.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],y=i[7],M=i[11],A=i[15],T=s[0],x=s[4],E=s[8],U=s[12],P=s[1],H=s[5],q=s[9],te=s[13],L=s[2],J=s[6],ne=s[10],j=s[14],de=s[3],O=s[7],C=s[11],D=s[15];return r[0]=a*T+o*P+l*L+c*de,r[4]=a*x+o*H+l*J+c*O,r[8]=a*E+o*q+l*ne+c*C,r[12]=a*U+o*te+l*j+c*D,r[1]=h*T+d*P+u*L+f*de,r[5]=h*x+d*H+u*J+f*O,r[9]=h*E+d*q+u*ne+f*C,r[13]=h*U+d*te+u*j+f*D,r[2]=g*T+_*P+m*L+p*de,r[6]=g*x+_*H+m*J+p*O,r[10]=g*E+_*q+m*ne+p*C,r[14]=g*U+_*te+m*j+p*D,r[3]=v*T+y*P+M*L+A*de,r[7]=v*x+y*H+M*J+A*O,r[11]=v*E+y*q+M*ne+A*C,r[15]=v*U+y*te+M*j+A*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=l*f-c*u,y=o*f-c*d,M=o*u-l*d,A=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return t*(_*v-m*y+p*M)-i*(g*v-m*A+p*T)+s*(g*y-_*A+p*x)-r*(g*M-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-i*a,y=t*l-s*a,M=t*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=h*_-d*g,U=h*m-u*g,P=h*p-f*g,H=d*m-u*_,q=d*p-f*_,te=u*p-f*m,L=v*te-y*q+M*H+A*P-T*U+x*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/L;return e[0]=(o*te-l*q+c*H)*J,e[1]=(s*q-i*te-r*H)*J,e[2]=(_*x-m*T+p*A)*J,e[3]=(u*T-d*x-f*A)*J,e[4]=(l*P-a*te-c*U)*J,e[5]=(t*te-s*P+r*U)*J,e[6]=(m*M-g*x-p*y)*J,e[7]=(h*x-u*M+f*y)*J,e[8]=(a*q-o*P+c*E)*J,e[9]=(i*P-t*q-r*E)*J,e[10]=(g*T-_*M+p*v)*J,e[11]=(d*M-h*T-f*v)*J,e[12]=(o*U-a*H-l*E)*J,e[13]=(t*H-i*U+s*E)*J,e[14]=(_*y-g*A-m*v)*J,e[15]=(h*A-d*y+u*v)*J,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,v=l*c,y=l*h,M=l*d,A=i.x,T=i.y,x=i.z;return s[0]=(1-(_+p))*A,s[1]=(f+M)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+y)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,d=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===rr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Xn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===rr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};El.prototype.isMatrix4=!0;var lt=El,zs=new N,ti=new lt,Jm=new N(0,0,0),Km=new N(1,1,1),Hi=new N,lo=new N,Nn=new N,gd=new lt,xd=new Ot,xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xd.setFromEuler(this),this.setFromQuaternion(xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,_d=new N,ks=new Ot,Mi=new lt,co=new N,Hr=new N,jm=new N,e0=new Ot,yd=new N(1,0,0),vd=new N(0,1,0),Md=new N(0,0,1),Sd={type:"added"},t0={type:"removed"},Hs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Gt=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new xn,i=new Ot,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new it}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return _d.copy(e).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?co.copy(e):co.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Hr,co,this.up):Mi.lookAt(co,Hr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t0),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new N(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=qm(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Jc(a,r,e+1/3),this.g=Jc(a,r,e),this.b=Jc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=Bf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return xt.workingToColorSpace(gn.copy(this),e),Math.round(ut(gn.r*255,0,255))*65536+Math.round(ut(gn.g*255,0,255))*256+Math.round(ut(gn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=tn){xt.workingToColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ho);let i=Wc(Gi.h,ho.h,t),s=Wc(Gi.s,ho.s,t),r=Wc(Gi.l,ho.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new We;We.NAMES=Bf;var ca=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new N,Si=new N,Kc=new N,bi=new N,Gs=new N,Vs=new N,bd=new N,Qc=new N,jc=new N,eh=new N,th=new Nt,nh=new Nt,ih=new Nt,Ti=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Si.subVectors(i,t),Kc.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(Si),l=ni.dot(Kc),c=Si.dot(Si),h=Si.dot(Kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Si.subVectors(e,t),ni.cross(Si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Vs.subVectors(r,i),Qc.subVectors(e,i);let l=Gs.dot(Qc),c=Vs.dot(Qc);if(l<=0&&c<=0)return t.copy(i);jc.subVectors(e,s);let h=Gs.dot(jc),d=Vs.dot(jc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Gs,a);eh.subVectors(e,r);let f=Gs.dot(eh),g=Vs.dot(eh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Vs,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return bd.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(bd,o);let p=1/(m+_+u);return a=_*p,o=u*p,t.copy(i).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),fo.subVectors(this.max,Gr),Ws.subVectors(e.a,Gr),Xs.subVectors(e.b,Gr),qs.subVectors(e.c,Gr),Vi.subVectors(Xs,Ws),Wi.subVectors(qs,Xs),ls.subVectors(Ws,qs);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-ls.y,ls.x,0];return!sh(t,Ws,Xs,qs,fo)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Ws,Xs,qs,fo))?!1:(po.crossVectors(Vi,Wi),t=[po.x,po.y,po.z],sh(t,Ws,Xs,qs,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new N,new N,new N,new N,new N,new N,new N,new N],ii=new N,uo=new pi,Ws=new N,Xs=new N,qs=new N,Vi=new N,Wi=new N,ls=new N,Gr=new N,fo=new N,po=new N,cs=new N;function sh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){cs.fromArray(n,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new N,mo=new Me,i0=0,Et=class extends fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ff(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Of(e,this.array)}};var ha=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ua=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var je=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},s0=new pi,Vr=new N,rh=new N,mi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);let t=Vr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(rh)),this.expandByPoint(Vr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r0=0,Wn=new lt,ah=new Gt,Ys=new N,Un=new pi,Wr=new pi,en=new N,dt=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wm(e)?ua:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Un.min,Wr.min),Un.expandByPoint(en),en.addVectors(Un.max,Wr.max),Un.expandByPoint(en)):(Un.expandByPoint(Wr.min),Un.expandByPoint(Wr.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)en.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(en));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),en.add(Ys)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Et(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new N,l[U]=new N;let h=new N,d=new N,u=new N,f=new Me,g=new Me,_=new Me,m=new N,p=new N;function v(U,P,H){c[U]=c[P]=c[H]=1,h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,H),f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,H),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let q=1/(g.x*_.y-_.x*g.y);isFinite(q)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(q),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(q),o[U].add(m),o[P].add(m),o[H].add(m),l[U].add(p),l[P].add(p),l[H].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,P=y.length;U<P;++U){let H=y[U],q=H.start,te=H.count;for(let L=q,J=q+te;L<J;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new N,A=new N,T=new N,x=new N;function E(U){T.fromBufferAttribute(s,U),x.copy(T);let P=o[U];M.copy(P),M.sub(T.multiplyScalar(T.dot(P))).normalize(),A.crossVectors(x,P);let q=A.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,q)}for(let U=0,P=i.count;U<P;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Et(u,h,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ed(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new N,cr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ff(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Of(e,this.data.array)}},oh=new N,a0=new N,o0=new it,si=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=oh.subVectors(i,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o0.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},l0=0,ri=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=yr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Nh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new si().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hr=class extends ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$s,Xr=new N,Zs=new N,Js=new N,Ks=new Me,qr=new Me,zf=new lt,go=new N,Yr=new N,xo=new N,wd=new Me,lh=new Me,Td=new Me,fa=class extends Gt{constructor(e=new hr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new da(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new cr(i,3,0,!1)),$s.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),zf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;_o(go.set(-.5,-.5,0),Js,a,Zs,s,r),_o(Yr.set(.5,-.5,0),Js,a,Zs,s,r),_o(xo.set(.5,.5,0),Js,a,Zs,s,r),wd.set(0,0),lh.set(1,0),Td.set(1,1);let o=e.ray.intersectTriangle(go,Yr,xo,!1,Xr);if(o===null&&(_o(Yr.set(-.5,.5,0),Js,a,Zs,s,r),lh.set(0,1),o=e.ray.intersectTriangle(go,xo,Yr,!1,Xr),o===null))return;let l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Ti.getInterpolation(Xr,go,Yr,xo,wd,lh,Td,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function _o(n,e,t,i,s,r){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(qr.x=r*Ks.x-s*Ks.y,qr.y=s*Ks.x+r*Ks.y):qr.copy(Ks),n.copy(e),n.x+=qr.x,n.y+=qr.y,n.applyMatrix4(zf)}var wi=new N,ch=new N,yo=new N,vo=new N,ur=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ch.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=vo.dot(this.direction),l=-vo.dot(yo),c=vo.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ch).addScaledVector(yo,u),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,y=i.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,E,U,P,H,q,te,L,J,ne,j,de;if(M>=A&&M>=T?(U=l,q=d,J=g,de=p,l>=0?(x=c,E=h,P=u,H=f,te=_,L=m,ne=v,j=y):(x=h,E=c,P=f,H=u,te=m,L=_,ne=y,j=v)):A>=T?(U=c,q=u,J=_,de=v,c>=0?(x=h,E=l,P=f,H=d,te=m,L=g,ne=y,j=p):(x=l,E=h,P=d,H=f,te=g,L=m,ne=p,j=y)):(U=h,q=f,J=m,de=y,h>=0?(x=l,E=c,P=d,H=u,te=g,L=_,ne=p,j=v):(x=c,E=l,P=u,H=d,te=_,L=g,ne=v,j=p)),U===0)return null;let O=x/U,C=E/U,D=1/U,B=P-O*q,le=H-C*q,X=te-O*J,oe=L-C*J,_e=ne-O*de,ye=j-C*de,ce=_e*oe-ye*X,Ae=B*ye-le*_e,Ye=X*le-oe*B;if(s){if(ce<0||Ae<0||Ye<0)return null}else if((ce<0||Ae<0||Ye<0)&&(ce>0||Ae>0||Ye>0))return null;let Ne=ce+Ae+Ye;if(Ne===0)return null;let we=D*(ce*q+Ae*J+Ye*de);return(Ne>0?we<0:we>0)?null:this.at(we/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new lt,hs=new ur,Mo=new mi,Rd=new N,So=new N,bo=new N,Eo=new N,hh=new N,wo=new N,Cd=new N,To=new N,ct=class extends Gt{constructor(e=new dt,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(hh.fromBufferAttribute(d,e),a?wo.addScaledVector(hh,h):wo.addScaledVector(hh.sub(t),h))}t.add(wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Mo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Mo,Rd)===null||hs.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=y;M<A;M+=3){let T=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Ao(this,p,e,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Ao(this,a,e,i,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,A=y;M<A;M+=3){let T=M,x=M+1,E=M+2;s=Ao(this,p,e,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,y=m+1,M=m+2;s=Ao(this,a,e,i,c,h,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function c0(n,e,t,i,s,r,a,o){let l;if(e.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;To.copy(o),To.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:n}}function Ao(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,So),n.getVertexPosition(l,bo),n.getVertexPosition(c,Eo);let h=c0(n,e,t,i,So,bo,Eo,Cd);if(h){let d=new N;Ti.getBarycoord(Cd,So,bo,Eo,d),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,l,c,d,new Me)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,d,new Me)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ti.getNormal(So,bo,Eo,u.normal),h.face=u,h.barycoord=d}return h}var ps=class extends En{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,h=nn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new lt,Id=new lt,Ro=[],Pd=new pi,h0=new lt,$r=new ct,Zr=new mi,ms=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),Pd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qs),Zr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Id.multiplyMatrices(i,Qs),$r.matrixWorld=Id,$r.raycast(e,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,t.push(l)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Sr,Zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},us=new mi,u0=new Me(.5,.5),Co=new N,qi=class{constructor(e=new si,t=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-v).normalize(),s[1].setComponents(c+a,f+h,p+g,A+v).normalize(),s[2].setComponents(c+o,f+d,p+_,A+y).normalize(),s[3].setComponents(c-o,f-d,p-_,A-y).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,p-m,A-M).normalize();else if(s[4].setComponents(c-l,f-u,p-m,A-M).normalize(),t===Xn)s[5].setComponents(c+l,f+u,p+m,A+M).normalize();else if(t===rr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=u0.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new lt,jo=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new qi),i[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var dr=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new N,tl=new N,Dd=new lt,Jr=new ur,Io=new mi,uh=new N,Nd=new N,nl=class extends Gt{constructor(e=new dt,t=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new je(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Dd.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(Dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),v=h.getX(_+1),y=Po(this,e,Jr,l,p,v,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Po(this,e,Jr,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){let p=Po(this,e,Jr,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Po(this,e,Jr,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Po(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(el.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),t.distanceSqToSegment(el,tl,uh,Nd)>i)return;uh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:Nd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ud=new N,Fd=new N,pa=class extends nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ud.fromBufferAttribute(t,s),Fd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ud.distanceTo(Fd);e.setAttribute("lineDistance",new je(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var il=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Od=new lt,vh=new ur,Lo=new mi,Do=new N,gs=class extends Gt{constructor(e=new dt,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;Od.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);Do.fromBufferAttribute(d,m),Bd(Do,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Do.fromBufferAttribute(d,g),Bd(Do,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bd(n,e,t,i,s,r,a){let o=vh.distanceSqToPoint(n);if(o<t){let l=new N;vh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends En{constructor(e=[],t=As,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends En{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends En{constructor(e,t,i=oi,s,r,a,o=nn,l=nn,c,h=Ri,d=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends Ii{constructor(e,t=oi,i=As,s,r,a=nn,o=nn,l,c=Ri){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_a=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},It=class n extends dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function g(_,m,p,v,y,M,A,T,x,E,U){let P=M/x,H=A/E,q=M/2,te=A/2,L=T/2,J=x+1,ne=E+1,j=0,de=0,O=new N;for(let C=0;C<ne;C++){let D=C*H-te;for(let B=0;B<J;B++){let le=B*P-q;O[_]=le*v,O[m]=D*y,O[p]=L,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[p]=T>0?1:-1,h.push(O.x,O.y,O.z),d.push(B/x),d.push(1-C/E),j+=1}}for(let C=0;C<E;C++)for(let D=0;D<x;D++){let B=u+D+J*C,le=u+D+J*(C+1),X=u+(D+1)+J*(C+1),oe=u+(D+1)+J*C;l.push(B,le,oe),l.push(le,X,oe),de+=6}o.addGroup(f,de,U),f+=de,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xs=class n extends dt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=i*2+r,_=s+1,m=new N,p=new N;for(let v=0;v<=g;v++){let y=0,M=0,A=0,T=0;if(v<=i){let U=v/i,P=U*Math.PI/2;M=-h-e*Math.cos(P),A=e*Math.sin(P),T=-e*Math.cos(P),y=U*d}else if(v<=i+r){let U=(v-i)/r;M=-h+U*t,A=e,T=0,y=d+U*u}else{let U=(v-i-r)/i,P=U*Math.PI/2;M=h+e*Math.sin(P),A=e*Math.cos(P),T=e*Math.sin(P),y=d+u+U*d}let x=Math.max(0,Math.min(1,y/f)),E=0;v===0?E=.5/s:v===g&&(E=-.5/s);for(let U=0;U<=s;U++){let P=U/s,H=P*Math.PI*2,q=Math.sin(H),te=Math.cos(H);p.x=-A*te,p.y=M,p.z=A*q,o.push(p.x,p.y,p.z),m.set(-A*te,T,A*q),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+E,x)}if(v>0){let U=(v-1)*_;for(let P=0;P<s;P++){let H=U+P,q=U+P+1,te=v*_+P,L=v*_+P+1;a.push(H,q,te),a.push(q,L,te)}}}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Pi=class n extends dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new N,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pt=class n extends dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=i/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function v(){let M=new N,A=new N,T=0,x=(t-e)/i;for(let E=0;E<=r;E++){let U=[],P=E/r,H=P*(t-e)+e;for(let q=0;q<=s;q++){let te=q/s,L=te*l+o,J=Math.sin(L),ne=Math.cos(L);A.x=H*J,A.y=-P*i+m,A.z=H*ne,d.push(A.x,A.y,A.z),M.set(J,x,ne).normalize(),u.push(M.x,M.y,M.z),f.push(te,1-P),U.push(g++)}_.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let P=_[U][E],H=_[U+1][E],q=_[U+1][E+1],te=_[U][E+1];(e>0||U!==0)&&(h.push(P,H,te),T+=3),(t>0||U!==r-1)&&(h.push(H,q,te),T+=3)}c.addGroup(p,T,0),p+=T}function y(M){let A=g,T=new Me,x=new N,E=0,U=M===!0?e:t,P=M===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),g++;let H=g;for(let q=0;q<=s;q++){let L=q/s*l+o,J=Math.cos(L),ne=Math.sin(L);x.x=U*ne,x.y=m*P,x.z=U*J,d.push(x.x,x.y,x.z),u.push(0,P,0),T.x=J*.5+.5,T.y=ne*.5*P+.5,f.push(T.x,T.y),g++}for(let q=0;q<s;q++){let te=A+q,L=H+q;M===!0?h.push(L,L+1,te):h.push(L+1,L,te),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fn=class n extends Pt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ya=class n extends dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new N,M=new N,A=new N;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],M),f(t[T+2],A),l(y,M,A,v)}function l(v,y,M,A){let T=A+1,x=[];for(let E=0;E<=T;E++){x[E]=[];let U=v.clone().lerp(M,E/T),P=y.clone().lerp(M,E/T),H=T-E;for(let q=0;q<=H;q++)q===0&&E===T?x[E][q]=U:x[E][q]=U.clone().lerp(P,q/H)}for(let E=0;E<T;E++)for(let U=0;U<2*(T-E)-1;U++){let P=Math.floor(U/2);U%2===0?(u(x[E][P+1]),u(x[E+1][P]),u(x[E][P])):(u(x[E][P+1]),u(x[E+1][P+1]),u(x[E+1][P]))}}function c(v){let y=new N;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(v),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let M=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],M=a[v+2],A=a[v+4],T=Math.max(y,M,A),x=Math.min(y,M,A);T>.9&&x<.1&&(y<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,y){let M=v*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let v=new N,y=new N,M=new N,A=new N,T=new Me,x=new Me,E=new Me;for(let U=0,P=0;U<r.length;U+=9,P+=6){v.set(r[U+0],r[U+1],r[U+2]),y.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),T.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),A.copy(v).add(y).add(M).divideScalar(3);let H=m(A);_(T,P+0,v,H),_(x,P+2,y,H),_(E,P+4,M,H)}}function _(v,y,M,A){A<0&&v.x===1&&(a[y]=v.x-1),M.x===0&&M.z===0&&(a[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sl=class extends fr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var zd=new N,kd=new N,dh=new eu,fh=new eu,ph=new eu,rl=class extends On{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),dh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),fh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),ph.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),fh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ph.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(dh.calc(l),fh.calc(l),ph.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function d0(n,e){let t=1-n;return t*t*e}function f0(n,e){return 2*(1-n)*n*e}function p0(n,e){return n*n*e}function jr(n,e,t,i){return d0(n,e)+f0(n,t)+p0(n,i)}function m0(n,e){let t=1-n;return t*t*t*e}function g0(n,e){let t=1-n;return 3*t*t*n*e}function x0(n,e){return 3*(1-n)*n*n*e}function _0(n,e){return n*n*n*e}function ea(n,e,t,i,s){return m0(n,e)+g0(n,t)+x0(n,i)+_0(n,s)}var va=class extends On{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends On{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends On{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends On{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends On{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends On{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y),jr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Hd(o,l.x,c.x,h.x,d.x),Hd(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Mh=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:va,CubicBezierCurve3:al,EllipseCurve:fr,LineCurve:Ma,LineCurve3:ol,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ll,SplineCurve:ba}),cl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ea=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ma(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Sa(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new va(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new fr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pr=class extends Ea{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ea().fromJSON(s))}return this}};function y0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=kf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=E0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return wa(r,a,t,o,l,c,0),a}function kf(n,e,t,i,s){let r;if(s===U0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Gd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Gd(a/i|0,n[a],n[a+1],r);return r&&mr(r,r.next)&&(Aa(r),r=r.next),r}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(mr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&C0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?M0(n,i,s,r):v0(n)){e.push(l.i,n.i,c.i),Aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=S0(_s(n),e),wa(n,e,t,i,s,r,2)):a===2&&b0(n,e,t,i,s,r):wa(_s(n),e,t,i,s,r,1);break}}}function v0(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Kr(s,o,r,l,a,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),p=Sh(f,g,e,t,i),v=Sh(_,m,e,t,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=p&&M&&M.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Kr(o,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,d,c,u,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Kr(o,h,l,d,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,d,c,u,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function S0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!mr(i,s)&&Gf(i,t,t.next,s)&&Ta(i,s)&&Ta(s,i)&&(e.push(i.i,t.i,s.i),Aa(t),Aa(t.next),t=n=s),t=t.next}while(t!==n);return _s(t)}function b0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L0(a,o)){let l=Vf(a,o);a=_s(a,a.next),l=_s(l,l.next),wa(a,e,t,i,s,r,0),wa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function E0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=kf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(P0(c))}s.sort(w0);for(let r=0;r<s.length;r++)t=T0(s[r],t);return t}function w0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function T0(n,e){let t=A0(n,e);if(!t)return e;let i=Vf(t,n);return _s(i,i.next),_s(t,t.next)}function A0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(mr(n,t))return t;do{if(mr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Hf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Ta(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&R0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function R0(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function C0(n,e,t,i){let s=n;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,I0(s)}function I0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Sh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function P0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Kr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Hf(n,e,t,i,s,r,a,o)}function L0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!D0(n,e)&&(Ta(n,e)&&Ta(e,n)&&N0(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||mr(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function mr(n,e){return n.x===e.x&&n.y===e.y}function Gf(n,e,t,i){let s=Uo(Ft(n,e,t)),r=Uo(Ft(n,e,i)),a=Uo(Ft(t,i,n)),o=Uo(Ft(t,i,e));return!!(s!==r&&a!==o||s===0&&No(n,t,e)||r===0&&No(n,i,e)||a===0&&No(t,n,i)||o===0&&No(t,e,i))}function No(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Uo(n){return n>0?1:n<0?-1:0}function D0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ta(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function N0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Vf(n,e){let t=bh(n.i,n.x,n.y),i=bh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Gd(n,e,t,i){let s=bh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Eh=class{static triangulate(e,t,i=2){return y0(e,t,i)}},ds=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Vd(e),Wd(i,e);let a=e.length;t.forEach(Vd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Wd(i,t[l]);let o=Eh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Vd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ra=class n extends dt{constructor(e=new pr([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:F0,y,M=!1,A,T,x,E;if(p){y=p.getSpacedPoints(h),M=!0,u=!1;let re=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,re),T=new N,x=new N,E=new N}u||(m=0,f=0,g=0,_=0);let U=o.extractPoints(c),P=U.shape,H=U.holes;if(!ds.isClockWise(P)){P=P.reverse();for(let re=0,fe=H.length;re<fe;re++){let se=H[re];ds.isClockWise(se)&&(H[re]=se.reverse())}}function te(re){let se=10000000000000001e-36,be=re[0];for(let pe=1;pe<=re.length;pe++){let Fe=pe%re.length,Pe=re[Fe],Ke=Pe.x-be.x,tt=Pe.y-be.y,ot=Ke*Ke+tt*tt,V=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(be.x),Math.abs(be.y)),At=se*V*V;if(ot<=At){re.splice(Fe,1),pe--;continue}be=Pe}}te(P),H.forEach(te);let L=H.length,J=P;for(let re=0;re<L;re++){let fe=H[re];P=P.concat(fe)}function ne(re,fe,se){return fe||Qe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(fe,se)}let j=P.length;function de(re,fe,se){let be,pe,Fe,Pe=re.x-fe.x,Ke=re.y-fe.y,tt=se.x-re.x,ot=se.y-re.y,V=Pe*Pe+Ke*Ke,At=Pe*ot-Ke*tt;if(Math.abs(At)>Number.EPSILON){let st=Math.sqrt(V),_t=Math.sqrt(tt*tt+ot*ot),Ee=fe.x-Ke/st,yt=fe.y+Pe/st,ze=se.x-ot/_t,qe=se.y+tt/_t,I=((ze-Ee)*ot-(qe-yt)*tt)/(Pe*ot-Ke*tt);be=Ee+Pe*I-re.x,pe=yt+Ke*I-re.y;let b=be*be+pe*pe;if(b<=2)return new Me(be,pe);Fe=Math.sqrt(b/2)}else{let st=!1;Pe>Number.EPSILON?tt>Number.EPSILON&&(st=!0):Pe<-Number.EPSILON?tt<-Number.EPSILON&&(st=!0):Math.sign(Ke)===Math.sign(ot)&&(st=!0),st?(be=-Ke,pe=Pe,Fe=Math.sqrt(V)):(be=Pe,pe=Ke,Fe=Math.sqrt(V/2))}return new Me(be/Fe,pe/Fe)}let O=[];for(let re=0,fe=J.length,se=fe-1,be=re+1;re<fe;re++,se++,be++)se===fe&&(se=0),be===fe&&(be=0),O[re]=de(J[re],J[se],J[be]);let C=[],D,B=O.concat();for(let re=0,fe=L;re<fe;re++){let se=H[re];D=[];for(let be=0,pe=se.length,Fe=pe-1,Pe=be+1;be<pe;be++,Fe++,Pe++)Fe===pe&&(Fe=0),Pe===pe&&(Pe=0),D[be]=de(se[be],se[Fe],se[Pe]);C.push(D),B=B.concat(D)}let le;if(m===0)le=ds.triangulateShape(J,H);else{let re=[],fe=[];for(let se=0;se<m;se++){let be=se/m,pe=f*Math.cos(be*Math.PI/2),Fe=g*Math.sin(be*Math.PI/2)+_;for(let Pe=0,Ke=J.length;Pe<Ke;Pe++){let tt=ne(J[Pe],O[Pe],Fe);Ae(tt.x,tt.y,-pe),be===0&&re.push(tt)}for(let Pe=0,Ke=L;Pe<Ke;Pe++){let tt=H[Pe];D=C[Pe];let ot=[];for(let V=0,At=tt.length;V<At;V++){let st=ne(tt[V],D[V],Fe);Ae(st.x,st.y,-pe),be===0&&ot.push(st)}be===0&&fe.push(ot)}}le=ds.triangulateShape(re,fe)}let X=le.length,oe=g+_;for(let re=0;re<j;re++){let fe=u?ne(P[re],B[re],oe):P[re];M?(x.copy(A.normals[0]).multiplyScalar(fe.x),T.copy(A.binormals[0]).multiplyScalar(fe.y),E.copy(y[0]).add(x).add(T),Ae(E.x,E.y,E.z)):Ae(fe.x,fe.y,0)}for(let re=1;re<=h;re++)for(let fe=0;fe<j;fe++){let se=u?ne(P[fe],B[fe],oe):P[fe];M?(x.copy(A.normals[re]).multiplyScalar(se.x),T.copy(A.binormals[re]).multiplyScalar(se.y),E.copy(y[re]).add(x).add(T),Ae(E.x,E.y,E.z)):Ae(se.x,se.y,d/h*re)}for(let re=m-1;re>=0;re--){let fe=re/m,se=f*Math.cos(fe*Math.PI/2),be=g*Math.sin(fe*Math.PI/2)+_;for(let pe=0,Fe=J.length;pe<Fe;pe++){let Pe=ne(J[pe],O[pe],be);Ae(Pe.x,Pe.y,d+se)}for(let pe=0,Fe=H.length;pe<Fe;pe++){let Pe=H[pe];D=C[pe];for(let Ke=0,tt=Pe.length;Ke<tt;Ke++){let ot=ne(Pe[Ke],D[Ke],be);M?Ae(ot.x,ot.y+y[h-1].y,y[h-1].x+se):Ae(ot.x,ot.y,d+se)}}}_e(),ye();function _e(){let re=s.length/3;if(u){let fe=0,se=j*fe;for(let be=0;be<X;be++){let pe=le[be];Ye(pe[2]+se,pe[1]+se,pe[0]+se)}fe=h+m*2,se=j*fe;for(let be=0;be<X;be++){let pe=le[be];Ye(pe[0]+se,pe[1]+se,pe[2]+se)}}else{for(let fe=0;fe<X;fe++){let se=le[fe];Ye(se[2],se[1],se[0])}for(let fe=0;fe<X;fe++){let se=le[fe];Ye(se[0]+j*h,se[1]+j*h,se[2]+j*h)}}i.addGroup(re,s.length/3-re,0)}function ye(){let re=s.length/3,fe=0;ce(J,fe),fe+=J.length;for(let se=0,be=H.length;se<be;se++){let pe=H[se];ce(pe,fe),fe+=pe.length}i.addGroup(re,s.length/3-re,1)}function ce(re,fe){let se=re.length;for(;--se>=0;){let be=se,pe=se-1;pe<0&&(pe=re.length-1);for(let Fe=0,Pe=h+m*2;Fe<Pe;Fe++){let Ke=j*Fe,tt=j*(Fe+1),ot=fe+be+Ke,V=fe+pe+Ke,At=fe+pe+tt,st=fe+be+tt;Ne(ot,V,At,st)}}}function Ae(re,fe,se){l.push(re),l.push(fe),l.push(se)}function Ye(re,fe,se){we(re),we(fe),we(se);let be=s.length/3,pe=v.generateTopUV(i,s,be-3,be-2,be-1);Se(pe[0]),Se(pe[1]),Se(pe[2])}function Ne(re,fe,se,be){we(re),we(fe),we(be),we(fe),we(se),we(be);let pe=s.length/3,Fe=v.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);Se(Fe[0]),Se(Fe[1]),Se(Fe[3]),Se(Fe[1]),Se(Fe[2]),Se(Fe[3])}function we(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Se(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return O0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mh[s.type]().fromJSON(s)),new n(i,e.options)}},F0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(u,1-g),new Me(_,1-p)]:[new Me(o,1-l),new Me(h,1-d),new Me(f,1-g),new Me(m,1-p)]}};function O0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pn=class n extends ya{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ys=class n extends dt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new N,u=new Me,f=new N,g=new N,_=new N,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){let y=i+v*h*s,M=Math.sin(y),A=Math.cos(y);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*M,d.y=e[T].y,d.z=e[T].x*A,a.push(d.x,d.y,d.z),u.x=v/t,u.y=T/(e.length-1),o.push(u.x,u.y);let x=l[3*T+0]*M,E=l[3*T+1],U=l[3*T+0]*A;c.push(x,E,U)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let M=y+v*e.length,A=M,T=M+e.length,x=M+e.length+1,E=M+1;r.push(A,T,E),r.push(x,E,T)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Li=class n extends ya{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gi=class n extends dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*u-a;for(let y=0;y<c;y++){let M=y*d-r;g.push(M,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,M=v+c*(p+1),A=v+1+c*(p+1),T=v+1+c*p;f.push(y,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class n extends dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,M=a+y*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let U=E/t,P=s+U*r;d.x=-T*Math.cos(P),d.y=A,d.z=T*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(U+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let y=h[p][v+1],M=h[p][v],A=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(y,M,T),(p!==i-1||l<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class n extends dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new N,f=new N,g=new N;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(p,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Xd(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let s in i)e[s]=i[s]}return e}function Xd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function B0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Wf={clone:Cs,merge:_n},z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bn=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ul=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Yi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=e,o=2*t-i;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*i-t;break;case yh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+y*a[l+A]+M*a[d+A];return r}},pl=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ml=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends Yi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*u+g*2,v=d[p],y=d[p+1],M=e*u+g*2,A=h[M],T=h[M+1],x=G0(i,t,v,A,s);r[g]=Xf(x,_,y,T,m)}return r}};function Xf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function H0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function G0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=H0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fo(e.settings)&&(i.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Zo:t=this.InterpolantFactoryMethodLinear;break;case zo:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fo(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fo(this.settings)&&(Yd(this.settings.inTangents,e),Yd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Zo;var $i=class extends zn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ta;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="color";var _l=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};_l.prototype.ValueTypeName="number";var yl=class extends Yi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends zn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ta;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ia=class extends Ms{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new lt,$d=new N,Zd=new N,gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new N,Bo=new Ot,ui=new N,Pa=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oo,Bo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new N,Jd=new Me,Kd=new Me,on=class extends Pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Kd),t.subVectors(Kd,Jd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wh=class extends gr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=aa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},La=class extends Ms{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Th=class extends gr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends Ms{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bs=class extends Pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends gr{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Na=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var er=-90,tr=1,xr=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new on(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new on(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new on(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new on(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new on(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",V0=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",W0="[^"+nu.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",iu),q0=/(WCOD+)?/.source.replace("WCOD",W0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Z0=new RegExp("^"+X0+q0+Y0+$0+"$"),J0=["material","materials","bones","map"],Rh=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Rh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var cu=class cu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};cu.prototype.isMatrix2=!0;var Ch=cu;function su(n,e,t,i){let s=K0(i);switch(t){case Yh:return n*e;case Sr:return n*e/s.components*s.byteLength;case Ll:return n*e/s.components*s.byteLength;case Ki:return n*e*2/s.components*s.byteLength;case Dl:return n*e*2/s.components*s.byteLength;case $h:return n*e*3/s.components*s.byteLength;case ci:return n*e*4/s.components*s.byteLength;case Nl:return n*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Bl:return Math.max(n,16)*Math.max(e,8)/4;case Ul:case Ol:return Math.max(n,8)*Math.max(e,8)/2;case zl:case kl:case Gl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:case ka:case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ha:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(n){switch(n){case cn:case Vh:return{byteLength:1,components:1};case Mr:case Wh:case li:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case oi:case Cl:case Zn:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ig(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,tx=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,y_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,I_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,F_=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:yg,clipping_planes_pars_fragment:vg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:bg,color_pars_fragment:Eg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:Bg,envmap_physical_pars_fragment:Zg,envmap_vertex:zg,fog_vertex:kg,fog_pars_vertex:Hg,fog_fragment:Gg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:$g,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:Qg,lights_phong_pars_fragment:jg,lights_physical_fragment:ex,lights_physical_pars_fragment:tx,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,lightprobes_pars_fragment:rx,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:ox,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:yx,morphtarget_vertex:vx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:bx,normal_pars_vertex:Ex,normal_vertex:wx,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Ix,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Dx,project_vertex:Nx,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:Ox,roughnessmap_pars_fragment:Bx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:kx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Gx,skinbase_vertex:Vx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:$x,tonemapping_fragment:Zx,tonemapping_pars_fragment:Jx,transmission_fragment:Kx,transmission_pars_fragment:Qx,uv_pars_fragment:jx,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:a_,cube_vert:o_,cube_frag:l_,depth_vert:c_,depth_frag:h_,distance_vert:u_,distance_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:y_,meshlambert_frag:v_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:E_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:I_,points_vert:P_,points_frag:L_,shadow_vert:D_,shadow_frag:N_,sprite_vert:U_,sprite_frag:F_},Le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:_n([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:_n([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new We(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:_n([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:_n([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:_n([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:_n([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:_n([Le.common,Le.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:_n([Le.lights,Le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var fc={r:0,b:0,g:0},O_=new lt,mp=new it;mp.set(-1,0,0,0,1,0,0,0,1);function B_(n,e,t,i,s,r){let a=new We(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(v){let y=!1,M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,y){let M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new ct(new It(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Cs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=xt.getTransfer(M.colorSpace)!==wt,(h!==M||d!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ct(new gi(2,2),new Vt({name:"BackgroundMaterial",uniforms:Cs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(fc,tu(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function z_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(H,q,te,L,J){let ne=!1,j=d(H,L,te,q);r!==j&&(r=j,c(r.object)),ne=f(H,L,te,J),ne&&g(H,L,te,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,M(H,q,te,L),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function d(H,q,te,L){let J=L.wireframe===!0,ne=i[q.id];ne===void 0&&(ne={},i[q.id]=ne);let j=H.isInstancedMesh===!0?H.id:0,de=ne[j];de===void 0&&(de={},ne[j]=de);let O=de[te.id];O===void 0&&(O={},de[te.id]=O);let C=O[J];return C===void 0&&(C=u(l()),O[J]=C),C}function u(H){let q=[],te=[],L=[];for(let J=0;J<t;J++)q[J]=0,te[J]=0,L[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:te,attributeDivisors:L,object:H,attributes:{},index:null}}function f(H,q,te,L){let J=r.attributes,ne=q.attributes,j=0,de=te.getAttributes();for(let O in de)if(de[O].location>=0){let D=J[O],B=ne[O];if(B===void 0&&(O==="instanceMatrix"&&H.instanceMatrix&&(B=H.instanceMatrix),O==="instanceColor"&&H.instanceColor&&(B=H.instanceColor)),D===void 0||D.attribute!==B||B&&D.data!==B.data)return!0;j++}return r.attributesNum!==j||r.index!==L}function g(H,q,te,L){let J={},ne=q.attributes,j=0,de=te.getAttributes();for(let O in de)if(de[O].location>=0){let D=ne[O];D===void 0&&(O==="instanceMatrix"&&H.instanceMatrix&&(D=H.instanceMatrix),O==="instanceColor"&&H.instanceColor&&(D=H.instanceColor));let B={};B.attribute=D,D&&D.data&&(B.data=D.data),J[O]=B,j++}r.attributes=J,r.attributesNum=j,r.index=L}function _(){let H=r.newAttributes;for(let q=0,te=H.length;q<te;q++)H[q]=0}function m(H){p(H,0)}function p(H,q){let te=r.newAttributes,L=r.enabledAttributes,J=r.attributeDivisors;te[H]=1,L[H]===0&&(n.enableVertexAttribArray(H),L[H]=1),J[H]!==q&&(n.vertexAttribDivisor(H,q),J[H]=q)}function v(){let H=r.newAttributes,q=r.enabledAttributes;for(let te=0,L=q.length;te<L;te++)q[te]!==H[te]&&(n.disableVertexAttribArray(te),q[te]=0)}function y(H,q,te,L,J,ne,j){j===!0?n.vertexAttribIPointer(H,q,te,J,ne):n.vertexAttribPointer(H,q,te,L,J,ne)}function M(H,q,te,L){_();let J=L.attributes,ne=te.getAttributes(),j=q.defaultAttributeValues;for(let de in ne){let O=ne[de];if(O.location>=0){let C=J[de];if(C===void 0&&(de==="instanceMatrix"&&H.instanceMatrix&&(C=H.instanceMatrix),de==="instanceColor"&&H.instanceColor&&(C=H.instanceColor)),C!==void 0){let D=C.normalized,B=C.itemSize,le=e.get(C);if(le===void 0)continue;let X=le.buffer,oe=le.type,_e=le.bytesPerElement,ye=oe===n.INT||oe===n.UNSIGNED_INT||C.gpuType===Cl;if(C.isInterleavedBufferAttribute){let ce=C.data,Ae=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ye=C.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ne=0;Ne<O.locationSize;Ne++)p(O.location+Ne,ce.meshPerAttribute);H.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<O.locationSize;Ne++)m(O.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Ne=0;Ne<O.locationSize;Ne++)y(O.location+Ne,B/O.locationSize,oe,D,Ae*_e,(Ye+B/O.locationSize*Ne)*_e,ye)}else{if(C.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce,C.meshPerAttribute);H.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ce=0;ce<O.locationSize;ce++)y(O.location+ce,B/O.locationSize,oe,D,B*_e,B/O.locationSize*ce*_e,ye)}}else if(j!==void 0){let D=j[de];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(O.location,D);break;case 3:n.vertexAttrib3fv(O.location,D);break;case 4:n.vertexAttrib4fv(O.location,D);break;default:n.vertexAttrib1fv(O.location,D)}}}}v()}function A(){U();for(let H in i){let q=i[H];for(let te in q){let L=q[te];for(let J in L){let ne=L[J];for(let j in ne)h(ne[j].object),delete ne[j];delete L[J]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;let q=i[H.id];for(let te in q){let L=q[te];for(let J in L){let ne=L[J];for(let j in ne)h(ne[j].object),delete ne[j];delete L[J]}}delete i[H.id]}function x(H){for(let q in i){let te=i[q];for(let L in te){let J=te[L];if(J[H.id]===void 0)continue;let ne=J[H.id];for(let j in ne)h(ne[j].object),delete ne[j];delete J[H.id]}}}function E(H){for(let q in i){let te=i[q],L=H.isInstancedMesh===!0?H.id:0,J=te[L];if(J!==void 0){for(let ne in J){let j=J[ne];for(let de in j)h(j[de].object),delete j[de];delete J[ne]}delete te[L],Object.keys(te).length===0&&delete i[q]}}}function U(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function k_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==cn&&x!==Zn&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:T}}function G_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new si,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,M=p.clippingState||null;l.value=M,M=h(g,u,y,f);for(let A=0;A!==y;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Xa=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ws});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=ln),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yf=256,V_=3,W_=20,gp=256,xp=16,X_=3,q_=new N,Y_=new We,mc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new ct(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=q_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Y_));let m=new xr(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,Uf(e))}_fromTexture(e,t){e.mapping===As||e.mapping===vr?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),i=Math.log2(e)-V_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=Z_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-X_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function $f(n,e,t){return new Xa(n,{minFilter:ai,generateMipmaps:e,type:li,colorSpace:na,depthBuffer:t})}function qa(n,e,t){return new Vt({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Tn,blending:ws,depthTest:!1,depthWrite:!1})}function $_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function Z_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function J_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function Zf(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function K_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Tl||f===Al)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Xa(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Tl||f===Al,_=f===As||f===vr;if(g||_){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new mc(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new mc(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Tl?u.mapping=As:f===Al&&(u.mapping=vr),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Q_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qr("WebGLRenderer: "+i+" extension not supported."),s}}}function j_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?ua:ha,M=new y(Math.ceil(v/3)*6,1),A=M.array;if(_!==null){let x=_.array;p=_.version;for(let E=0,U=0;E<v;E+=3){let P=x[E+0],H=x[E+1],q=x[E+2];A[U++]=P,A[U++]=H,A[U++]=H,A[U++]=q,A[U++]=q,A[U++]=P}}else{p=m.version;for(let x=0,E=0;x<v;x+=3){let U=x+0,P=x+1,H=x+2;A[E++]=U,A[E++]=P,A[E++]=P,A[E++]=H,A[E++]=H,A[E++]=U}}M.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,M)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ey(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ty(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ny(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let U=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=o.attributes.position.count*y,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*d),x=new oa(T,M,A,d);x.type=Zn,x.needsUpdate=!0;let E=y*4;for(let P=0;P<d;P++){let H=m[P],q=p[P],te=v[P],L=M*A*4*P;for(let J=0;J<H.count;J++){let ne=J*E;f===!0&&(s.fromBufferAttribute(H,J),T[L+ne+0]=s.x,T[L+ne+1]=s.y,T[L+ne+2]=s.z,T[L+ne+3]=0),g===!0&&(s.fromBufferAttribute(q,J),T[L+ne+4]=s.x,T[L+ne+5]=s.y,T[L+ne+6]=s.z,T[L+ne+7]=0),_===!0&&(s.fromBufferAttribute(te,J),T[L+ne+8]=s.x,T[L+ne+9]=s.y,T[L+ne+10]=s.z,T[L+ne+11]=te.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Me(M,A)},i.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function iy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var sy={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function ry(n,e,t,i,s,r){let a=new wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let d=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,d),f=new bs(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,y=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let x=0;x<y.length;x++){let E=y[x];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){y=A,M=y.length>0&&y[0].isRenderPass===!0;let T=a.width,x=a.height;y.length>0&&o===null&&(o=new wn(T,x,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new wn(T,x,{type:li,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(U=>U.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ii(T,x),r===!0&&(c.format=Di,c.type=Rs)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let U=0;U<y.length;U++){let P=y[U];P.setSize&&P.setSize(T,x),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===$n&&y.length===0)return!1;if(v=T,T!==null){let x=T.width,E=T.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=p,m=!0;let x=a,E=o;for(let U=0;U<y.length;U++){let P=y[U];P.enabled!==!1&&(P.render(A,E,x,T),P.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,d.defines={},xt.getTransfer(g)===wt&&(d.defines.SRGB_TRANSFER="");let U=sy[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(v),A.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var _p=new En,yp=new Ii(1,1),vp=new xa(1),Mp=new oa,Sp=new Qo,bp=new ma,Kf=[],Qf=[],jf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xc(n,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),Qt(t,i)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),Qt(t,i)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Qt(t,i)}}function fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function _c(n){return n.version===0&&(n.compareFunction=Kh,n.needsUpdate=!0),n}function My(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_c(yp):r=_p,t.setTexture2D(e||r,s)}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sp,s)}function by(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_c(vp):r=bp,t.setTextureCube(e||r,s)}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mp,s)}function wy(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ty(n,e){n.uniform1fv(this.addr,e)}function Ay(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function Ry(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function Cy(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function Iy(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Py(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ly(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dy(n,e){n.uniform1iv(this.addr,e)}function Ny(n,e){n.uniform2iv(this.addr,e)}function Uy(n,e){n.uniform3iv(this.addr,e)}function Fy(n,e){n.uniform4iv(this.addr,e)}function Oy(n,e){n.uniform1uiv(this.addr,e)}function By(n,e){n.uniform2uiv(this.addr,e)}function zy(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function Hy(n,e,t){let i=this.cache,s=e.length,r=xc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=_c(yp):a=_p;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gy(n,e,t){let i=this.cache,s=e.length,r=xc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sp,r[a])}function Vy(n,e,t){let i=this.cache,s=e.length,r=xc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_c(vp):a=bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wy(n,e,t){let i=this.cache,s=e.length,r=xc(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mp,r[a])}function Xy(n){switch(n){case 5126:return Ty;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Iy;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Wy}}var du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xy(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function qy(n,e,t){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new du(o,n,e):new fu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new pu(o),np(t,d)),t=d}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);qy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yy=37297,$y=0;function Zy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sp=new it;function Jy(n){xt._getMatrix(sp,xt.workingColorSpace,n);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(n.getShaderSource(e),o)}else return r}function Ky(n,e){let t=Jy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[kh]:"AgX",[Hh]:"Neutral",[zh]:"Custom"};function jy(n,e){let t=Qy[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new N;function ev(){xt.getLuminanceCoefficients(pc);let n=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function nv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wa(n){return n!==""}function ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(sv,rv)}function rv(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(av,ov)}function ov(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var lv={[Es]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function cv(n){return lv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[vr]:"ENVMAP_MODE_REFRACTION"};function uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[wl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function fv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dv[n.combine]||"ENVMAP_BLENDING_NONE"}function pv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uv(t),d=fv(t),u=tv(t),f=nv(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ht.tonemapping_pars_fragment:"",t.toneMapping!==$n?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Ky("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=mu(a),a=ap(a,t),a=op(a,t),o=mu(o),o=ap(o,t),o=op(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,y=p+m+o,M=ip(s,s.VERTEX_SHADER,v),A=ip(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(P){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(g)||"",q=s.getShaderInfoLog(M)||"",te=s.getShaderInfoLog(A)||"",L=H.trim(),J=q.trim(),ne=te.trim(),j=!0,de=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let O=rp(s,M,"vertex"),C=rp(s,A,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+O+`
`+C)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(J===""||ne==="")&&(de=!1);de&&(P.diagnostics={runnable:j,programLog:L,vertexShader:{log:J,prefix:_},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new br(s,g),E=iv(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,Yy)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var mv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(n){return n===Ki||n===ka||n===Ha}function xv(n,e,t,i,s,r){let a=new la,o=new gu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,U,P,H,q){let te=P.fog,L=H.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||J,ne),de=u[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,D=C!==void 0?C.length:0,B=0;L.morphAttributes.position!==void 0&&(B=1),L.morphAttributes.normal!==void 0&&(B=2),L.morphAttributes.color!==void 0&&(B=3);let le,X,oe,_e;if(de){let Ie=_i[de];le=Ie.vertexShader,X=Ie.fragmentShader}else{le=x.vertexShader,X=x.fragmentShader;let Ie=o.getVertexShaderStage(x),St=o.getFragmentShaderStage(x);o.update(x,Ie,St),oe=Ie.id,_e=St.id}let ye=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Ae=H.isInstancedMesh===!0,Ye=H.isBatchedMesh===!0,Ne=!!x.map,we=!!x.matcap,Se=!!j,re=Se&&j.isPMREMTexture===!0,fe=!!x.aoMap,se=!!x.lightMap,be=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,Fe=!!x.displacementMap,Pe=!!x.emissiveMap,Ke=!!x.metalnessMap,tt=!!x.roughnessMap,ot=x.anisotropy>0,V=x.clearcoat>0,At=x.diffuseRoughness>0,st=x.dispersion>0,_t=x.retroreflectivity>0,Ee=x.iridescence>0,yt=x.sheen>0,ze=x.transmission>0,qe=ot&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,b=V&&!!x.clearcoatNormalMap,K=V&&!!x.clearcoatRoughnessMap,xe=At&&!!x.diffuseRoughnessMap,he=Ee&&!!x.iridescenceMap,S=Ee&&!!x.iridescenceThicknessMap,z=yt&&!!x.sheenColorMap,k=yt&&!!x.sheenRoughnessMap,F=!!x.specularMap,G=!!x.specularColorMap,R=!!x.specularIntensityMap,Y=ze&&!!x.transmissionMap,$=ze&&!!x.thicknessMap,ue=!!x.gradientMap,ae=!!x.alphaMap,ve=x.alphaTest>0,Ue=!!x.alphaHash,$e=!!x.extensions,me=$n;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(me=n.toneMapping);let Ge=re?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,nt={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:X,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:Ye,batchingColor:Ye&&H._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&H.instanceColor!==null,instancingMorph:Ae&&H.morphTexture!==null,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:we,envMap:Se,envMapMode:Se&&j.mapping,envMapPMREM:re,envMapMaxLod:re?Ge.length-1:null,envMapSize:re?Ge[0].width:null,aoMap:fe,lightMap:se,bumpMap:be,normalMap:pe,displacementMap:Fe,emissiveMap:Pe,normalMapObjectSpace:pe&&x.normalMapType===Ef,normalMapTangentSpace:pe&&x.normalMapType===uc,packedNormalMap:pe&&x.normalMapType===uc&&gv(x.normalMap.format),metalnessMap:Ke,roughnessMap:tt,anisotropy:ot,anisotropyMap:qe,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:At,diffuseRoughnessMap:xe,dispersion:st,retroreflection:_t,iridescence:Ee,iridescenceMap:he,iridescenceThicknessMap:S,sheen:yt,sheenColorMap:z,sheenRoughnessMap:k,specularMap:F,specularColorMap:G,specularIntensityMap:R,transmission:ze,transmissionMap:Y,thicknessMap:$,gradientMap:ue,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ve,alphaHash:Ue,combine:x.combine,mapUv:Ne&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:se&&f(x.lightMap.channel),bumpMapUv:be&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:Fe&&f(x.displacementMap.channel),emissiveMapUv:Pe&&f(x.emissiveMap.channel),metalnessMapUv:Ke&&f(x.metalnessMap.channel),roughnessMapUv:tt&&f(x.roughnessMap.channel),anisotropyMapUv:qe&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:S&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:z&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:k&&f(x.sheenRoughnessMap.channel),specularMapUv:F&&f(x.specularMap.channel),specularColorMapUv:G&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:Y&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pe||ot),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!L.attributes.uv&&(Ne||ae),fog:!!te,useFog:x.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:B,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:q.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bt,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)E.push(U),E.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(E,x),p(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function p(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=u[x.type],U;if(E){let P=_i[E];U=Wf.clone(P.uniforms)}else U=x.uniforms;return U}function y(x,E){let U=h.get(E);return U!==void 0?++U.usedTimes:(U=new pv(n,E,x,s),c.push(U),h.set(E,U)),U}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function _v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=p),e++,v}function l(u,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let y=o(u,f,g,_,m,p);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):t.push(y)}function c(u,f,g,_,m,p){let v=o(u,f,g,_,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||yv),i.length>1&&i.sort(f||hp),s.length>1&&s.sort(f||hp)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new up,n.set(i,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new We};break;case"SpotLight":t={position:new N,direction:new N,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Sv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bv=0;function Ev(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wv(n){let e=new Mv,t=Sv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,M=0,A=0,T=0,x=0,E=0,U=0,P=0;c.sort(Ev);for(let q=0,te=c.length;q<te;q++){let L=c[q],J=L.color,ne=L.intensity,j=L.distance,de=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ki?de=L.shadow.map.texture:de=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=J.r*ne,d+=J.g*ne,u+=J.b*ne;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],ne);P++}else if(L.isSunLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let C=L.shadow,D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[g]=D,i.sunShadowMap[g]=de;let B=C.getViewportCount();for(let le=0;le<B;le++)i.sunShadowMatrix[_+le]=C.getMatrix(le),i.sunShadowCascade[_+le]=C._cascadeData[le];_+=B,g++}i.sun[f]=O,f++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let C=L.shadow,D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=de,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=O,m++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(J).multiplyScalar(ne),O.distance=j,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[v]=O;let C=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,C.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[v]=C.matrix,L.castShadow){let D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=de,x++}v++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(J).multiplyScalar(ne),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=O,y++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let C=L.shadow,D=t.get(L);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,D.shadowCameraNear=C.camera.near,D.shadowCameraFar=C.camera.far,i.pointShadow[p]=D,i.pointShadowMap[p]=de,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=O,p++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(ne),O.groundColor.copy(L.groundColor).multiplyScalar(ne),i.hemi[M]=O,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let H=i.hash;(H.sunLength!==f||H.directionalLength!==m||H.pointLength!==p||H.spotLength!==v||H.rectAreaLength!==y||H.hemiLength!==M||H.numSunShadows!==g||H.numDirectionalShadows!==A||H.numPointShadows!==T||H.numSpotShadows!==x||H.numSpotMaps!==E||H.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-U,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=P,H.sunLength=f,H.directionalLength=m,H.pointLength=p,H.spotLength=v,H.rectAreaLength=y,H.hemiLength=M,H.numSunShadows=g,H.numDirectionalShadows=A,H.numPointShadows=T,H.numSpotShadows=x,H.numSpotMaps=E,H.numLightProbes=P,i.version=bv++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let M=c[v];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function dp(n){let e=new wv(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dp(n),e.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Iv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],fp=new lt,Va=new N,uu=new N;function Pv(n,e,t){let i=new qi,s=new Me,r=new Me,a=new Nt,o=new ul,l=new dl,c={},h=t.maxTextureSize,d={[Ji]:Tn,[Tn]:Ji,[Bt]:Bt},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let p=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ef&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let U=n.getRenderTarget(),P=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ws),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let te=p!==this.type;te&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(J=>J.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,J=T.length;L<J;L++){let ne=T[L],j=ne.shadow;if(j===void 0){Ze("WebGLShadowMap:",ne,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let de=j.getFrameExtents();s.multiply(de),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,j.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=O,j.map===null||te===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===_r){if(ne.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new wn(s.x,s.y,{format:Ki,type:li,minFilter:ln,magFilter:ln,generateMipmaps:!1}),j.map.texture.name=ne.name+".shadowMap",j.map.depthTexture=new Ii(s.x,s.y,Zn),j.map.depthTexture.name=ne.name+".shadowMapDepth",j.map.depthTexture.format=Ri,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn}else ne.isPointLight?(j.map=new Xa(s.x),j.map.depthTexture=new xa(s.x,oi)):(j.map=new wn(s.x,s.y),j.map.depthTexture=new Ii(s.x,s.y,oi)),j.map.depthTexture.name=ne.name+".shadowMap",j.map.depthTexture.format=Ri,this.type===Es?(j.map.depthTexture.compareFunction=O?Jh:Zh,j.map.depthTexture.minFilter=ln,j.map.depthTexture.magFilter=ln):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let C=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ne.isPointLight!==!0&&j.updateMatrices(ne,E);let D=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:E.layers;for(let B=0;B<C;B++){let le=j.getCamera(B);if(ne.isPointLight){let X=j.camera,oe=j.matrix,_e=ne.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),Va.setFromMatrixPosition(ne.matrixWorld),X.position.copy(Va),uu.copy(X.position),uu.add(Cv[B]),X.up.copy(Iv[B]),X.lookAt(uu),X.updateMatrixWorld(),oe.makeTranslation(-Va.x,-Va.y,-Va.z),fp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),j._frustum.setFromProjectionMatrix(fp,X.coordinateSystem,X.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,B),n.clear();else{B===0&&(n.setRenderTarget(j.map),n.clear());let X=j.getViewport(B);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),q.viewport(a)}i=j.getFrustum(B),M(x,E,le,ne,D,this.type)}j.isPointLightShadow!==!0&&this.type===_r&&v(j,E),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(U,P,H)};function v(T,x){let E=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new wn(s.x,s.y,{format:Ki,type:li}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,f,_,null)}function y(T,x,E,U){let P=null,H=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)P=H;else if(P=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=P.uuid,te=x.uuid,L=c[q];L===void 0&&(L={},c[q]=L);let J=L[te];J===void 0&&(J=P.clone(),L[te]=J,x.addEventListener("dispose",A)),P=J}if(P.visible=x.visible,P.wireframe=x.wireframe,U===_r?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let q=n.properties.get(P);q.light=E}return P}function M(T,x,E,U,P,H){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===_r)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let L=e.update(T),J=T.material;if(Array.isArray(J)){let ne=L.groups;for(let j=0,de=ne.length;j<de;j++){let O=ne[j],C=J[O.materialIndex];if(C&&C.visible){let D=y(T,C,U,H);T.onBeforeShadow(n,T,x,E,L,D,O),n.renderBufferDirect(E,null,L,D,T,O),T.onAfterShadow(n,T,x,E,L,D,O)}}}else if(J.visible){let ne=y(T,J,U,H);T.onBeforeShadow(n,T,x,E,L,ne,null),n.renderBufferDirect(E,null,L,ne,T,null),T.onAfterShadow(n,T,x,E,L,ne,null)}}let te=T.children;for(let L=0,J=te.length;L<J;L++)M(te[L],x,E,U,P,H)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let U=c[E],P=T.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function Lv(n,e){function t(){let R=!1,Y=new Nt,$=null,ue=new Nt(0,0,0,0);return{setMask:function(ae){$!==ae&&!R&&(n.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){R=ae},setClear:function(ae,ve,Ue,$e,me){me===!0&&(ae*=$e,ve*=$e,Ue*=$e),Y.set(ae,ve,Ue,$e),ue.equals(Y)===!1&&(n.clearColor(ae,ve,Ue,$e),ue.copy(Y))},reset:function(){R=!1,$=null,ue.set(-1,0,0,0)}}}function i(){let R=!1,Y=!1,$=null,ue=null,ae=null;return{setReversed:function(ve){if(Y!==ve){let Ue=e.get("EXT_clip_control");ve?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Y=ve;let $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return Y},setTest:function(ve){ve?ce(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ve){$!==ve&&!R&&(n.depthMask(ve),$=ve)},setFunc:function(ve){if(Y&&(ve=Nf[ve]),ue!==ve){switch(ve){case Ho:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case ir:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case Xo:n.depthFunc(n.GEQUAL);break;case qo:n.depthFunc(n.GREATER);break;case Yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ve}},setLocked:function(ve){R=ve},setClear:function(ve){ae!==ve&&(ae=ve,Y&&(ve=1-ve),n.clearDepth(ve))},reset:function(){R=!1,$=null,ue=null,ae=null,Y=!1}}}function s(){let R=!1,Y=null,$=null,ue=null,ae=null,ve=null,Ue=null,$e=null,me=null;return{setTest:function(Ge){R||(Ge?ce(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Ge){Y!==Ge&&!R&&(n.stencilMask(Ge),Y=Ge)},setFunc:function(Ge,nt,Ie){($!==Ge||ue!==nt||ae!==Ie)&&(n.stencilFunc(Ge,nt,Ie),$=Ge,ue=nt,ae=Ie)},setOp:function(Ge,nt,Ie){(ve!==Ge||Ue!==nt||$e!==Ie)&&(n.stencilOp(Ge,nt,Ie),ve=Ge,Ue=nt,$e=Ie)},setLocked:function(Ge){R=Ge},setClear:function(Ge){me!==Ge&&(n.clearStencil(Ge),me=Ge)},reset:function(){R=!1,Y=null,$=null,ue=null,ae=null,ve=null,Ue=null,$e=null,me=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,y=null,M=null,A=null,T=null,x=null,E=new We(0,0,0),U=0,P=!1,H=null,q=null,te=null,L=null,J=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,de=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(O)[1]),j=de>=1):O.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),j=de>=2);let C=null,D={},B=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),X=new Nt().fromArray(B),oe=new Nt().fromArray(le);function _e(R,Y,$,ue){let ae=new Uint8Array(4),ve=n.createTexture();n.bindTexture(R,ve),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<$;Ue++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Y+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ve}let ye={};ye[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(ir),be(!1),pe(Ih),ce(n.CULL_FACE),fe(ws);function ce(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Ae(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Ye(R,Y){return u[R]!==Y?(n.bindFramebuffer(R,Y),u[R]=Y,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Y),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Y),!0):!1}function Ne(R,Y){let $=g,ue=!1;if(R){$=f.get(Y),$===void 0&&($=[],f.set(Y,$));let ae=R.textures;if($.length!==ae.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Ue=ae.length;ve<Ue;ve++)$[ve]=n.COLOR_ATTACHMENT0+ve;$.length=ae.length,ue=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ue=!0);ue&&n.drawBuffers($)}function we(R){return _!==R?(n.useProgram(R),_=R,!0):!1}let Se={[Ts]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};Se[rf]=n.MIN,Se[af]=n.MAX;let re={[of]:n.ZERO,[lf]:n.ONE,[cf]:n.SRC_COLOR,[Dh]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[ff]:n.DST_COLOR,[uf]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.ONE_MINUS_SRC_ALPHA,[pf]:n.ONE_MINUS_DST_COLOR,[df]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[_f]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(R,Y,$,ue,ae,ve,Ue,$e,me,Ge){if(R===ws){m===!0&&(Ae(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),R!==tf){if(R!==p||Ge!==P){if((v!==Ts||A!==Ts)&&(n.blendEquation(n.FUNC_ADD),v=Ts,A=Ts),Ge)switch(R){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yn:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",R);break}else switch(R){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ph:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",R);break}y=null,M=null,T=null,x=null,E.set(0,0,0),U=0,p=R,P=Ge}return}ae=ae||Y,ve=ve||$,Ue=Ue||ue,(Y!==v||ae!==A)&&(n.blendEquationSeparate(Se[Y],Se[ae]),v=Y,A=ae),($!==y||ue!==M||ve!==T||Ue!==x)&&(n.blendFuncSeparate(re[$],re[ue],re[ve],re[Ue]),y=$,M=ue,T=ve,x=Ue),($e.equals(E)===!1||me!==U)&&(n.blendColor($e.r,$e.g,$e.b,me),E.copy($e),U=me),p=R,P=!1}function se(R,Y){R.side===Bt?Ae(n.CULL_FACE):ce(n.CULL_FACE);let $=R.side===Tn;Y&&($=!$),be($),R.blending===yr&&R.transparent===!1?fe(ws):fe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ue=R.stencilWrite;o.setTest(ue),ue&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Pe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(R){H!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),H=R)}function pe(R){R!==Qd?(ce(n.CULL_FACE),R!==q&&(R===Ih?n.cullFace(n.BACK):R===jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),q=R}function Fe(R){R!==te&&(j&&n.lineWidth(R),te=R)}function Pe(R,Y,$){R?(ce(n.POLYGON_OFFSET_FILL),(L!==Y||J!==$)&&(L=Y,J=$,a.getReversed()&&(Y=-Y,$=-$),n.polygonOffset(Y,$))):Ae(n.POLYGON_OFFSET_FILL)}function Ke(R){R?ce(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function tt(R){R===void 0&&(R=n.TEXTURE0+ne-1),C!==R&&(n.activeTexture(R),C=R)}function ot(R,Y,$){$===void 0&&(C===null?$=n.TEXTURE0+ne-1:$=C);let ue=D[$];ue===void 0&&(ue={type:void 0,texture:void 0},D[$]=ue),(ue.type!==R||ue.texture!==Y)&&(C!==$&&(n.activeTexture($),C=$),n.bindTexture(R,Y||ye[R]),ue.type=R,ue.texture=Y)}function V(){let R=D[C];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function At(){try{n.compressedTexImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function st(){try{n.compressedTexImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function _t(){try{n.texSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function Ee(){try{n.texSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function qe(){try{n.texStorage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function I(){try{n.texStorage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function b(){try{n.texImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function K(){try{n.texImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function xe(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function he(R,Y){d[R]!==Y&&(n.pixelStorei(R,Y),d[R]=Y)}function S(R){X.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),X.copy(R))}function z(R){oe.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),oe.copy(R))}function k(R,Y){let $=c.get(Y);$===void 0&&($=new WeakMap,c.set(Y,$));let ue=$.get(R);ue===void 0&&(ue=n.getUniformBlockIndex(Y,R.name),n.uniformBlockBinding(Y,ue,ue),$.set(R,ue))}function F(R,Y,$){let ae=c.get(Y).get(R);l[ae]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,$),l[ae]=$)}function G(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},C=null,D={},u={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,y=null,M=null,A=null,T=null,x=null,E=new We(0,0,0),U=0,P=!1,H=null,q=null,te=null,L=null,J=null,X.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ae,bindFramebuffer:Ye,drawBuffers:Ne,useProgram:we,setBlending:fe,setMaterial:se,setFlipSided:be,setCullFace:pe,setLineWidth:Fe,setPolygonOffset:Pe,setScissorTest:Ke,activeTexture:tt,bindTexture:ot,unbindTexture:V,compressedTexImage2D:At,compressedTexImage3D:st,texImage2D:b,texImage3D:K,pixelStorei:he,getParameter:xe,updateUBOMapping:k,uniformBlockBinding:F,texStorage2D:qe,texStorage3D:I,texSubImage2D:_t,texSubImage3D:Ee,compressedTexSubImage2D:yt,compressedTexSubImage3D:ze,scissor:S,viewport:z,reset:G}}function Dv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,b){return m?new OffscreenCanvas(I,b):sa("canvas")}function v(I,b,K){let xe=1,he=qe(I);if((he.width>K||he.height>K)&&(xe=K/Math.max(he.width,he.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let S=Math.floor(xe*he.width),z=Math.floor(xe*he.height);u===void 0&&(u=p(S,z));let k=b?p(S,z):u;return k.width=S,k.height=z,k.getContext("2d").drawImage(I,0,0,S,z),Ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+S+"x"+z+")."),k}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function y(I){return I.generateMipmaps}function M(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(I,b,K,xe,he,S=!1){if(I!==null){if(n[I]!==void 0)return n[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let z;xe&&(z=e.get("EXT_texture_norm16"),z||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=b;if(b===n.RED&&(K===n.FLOAT&&(k=n.R32F),K===n.HALF_FLOAT&&(k=n.R16F),K===n.UNSIGNED_BYTE&&(k=n.R8),K===n.UNSIGNED_SHORT&&z&&(k=z.R16_EXT),K===n.SHORT&&z&&(k=z.R16_SNORM_EXT)),b===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(k=n.R8UI),K===n.UNSIGNED_SHORT&&(k=n.R16UI),K===n.UNSIGNED_INT&&(k=n.R32UI),K===n.BYTE&&(k=n.R8I),K===n.SHORT&&(k=n.R16I),K===n.INT&&(k=n.R32I)),b===n.RG&&(K===n.FLOAT&&(k=n.RG32F),K===n.HALF_FLOAT&&(k=n.RG16F),K===n.UNSIGNED_BYTE&&(k=n.RG8),K===n.UNSIGNED_SHORT&&z&&(k=z.RG16_EXT),K===n.SHORT&&z&&(k=z.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(k=n.RG8UI),K===n.UNSIGNED_SHORT&&(k=n.RG16UI),K===n.UNSIGNED_INT&&(k=n.RG32UI),K===n.BYTE&&(k=n.RG8I),K===n.SHORT&&(k=n.RG16I),K===n.INT&&(k=n.RG32I)),b===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(k=n.RGB8UI),K===n.UNSIGNED_SHORT&&(k=n.RGB16UI),K===n.UNSIGNED_INT&&(k=n.RGB32UI),K===n.BYTE&&(k=n.RGB8I),K===n.SHORT&&(k=n.RGB16I),K===n.INT&&(k=n.RGB32I)),b===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),K===n.UNSIGNED_INT&&(k=n.RGBA32UI),K===n.BYTE&&(k=n.RGBA8I),K===n.SHORT&&(k=n.RGBA16I),K===n.INT&&(k=n.RGBA32I)),b===n.RGB&&(K===n.UNSIGNED_SHORT&&z&&(k=z.RGB16_EXT),K===n.SHORT&&z&&(k=z.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),b===n.RGBA){let F=S?ia:xt.getTransfer(he);K===n.FLOAT&&(k=n.RGBA32F),K===n.HALF_FLOAT&&(k=n.RGBA16F),K===n.UNSIGNED_BYTE&&(k=F===wt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&z&&(k=z.RGBA16_EXT),K===n.SHORT&&z&&(k=z.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function x(I,b){let K;return I?b===null||b===oi||b===Rs?K=n.DEPTH24_STENCIL8:b===Zn?K=n.DEPTH32F_STENCIL8:b===Mr&&(K=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oi||b===Rs?K=n.DEPTH_COMPONENT24:b===Zn?K=n.DEPTH_COMPONENT32F:b===Mr&&(K=n.DEPTH_COMPONENT16),K}function E(I,b){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function U(I){let b=new WeakRef(I);i.get(I).__ref=b,g.add(b),_.register(I,b,b)}function P(I){let b=i.get(I).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function H(I){te(I.target)}function q(I){L(I.target)}function te(I){I.removeEventListener("dispose",H),P(I),ne(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",q),P(I),de(I)}function J(){for(let I of g){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):te(b))}g.clear(),d.clear()}function ne(I){let b=i.get(I);if(b.__webglInit===void 0)return;let K=I.source,xe=f.get(K);if(xe){let he=xe[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&j(I),Object.keys(xe).length===0&&f.delete(K)}i.remove(I)}function j(I){let b=i.get(I);n.deleteTexture(b.__webglTexture);let K=I.source,xe=f.get(K);delete xe[b.__cacheKey],a.memory.textures--}function de(I){let b=i.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&te(K),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(b.__webglFramebuffer[he]))for(let S=0;S<b.__webglFramebuffer[he].length;S++)n.deleteFramebuffer(b.__webglFramebuffer[he][S]);else n.deleteFramebuffer(b.__webglFramebuffer[he]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[he])}else{if(Array.isArray(b.__webglFramebuffer))for(let he=0;he<b.__webglFramebuffer.length;he++)n.deleteFramebuffer(b.__webglFramebuffer[he]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let he=0;he<b.__webglColorRenderbuffer.length;he++)b.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[he]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xe=I.textures;for(let he=0,S=xe.length;he<S;he++){let z=i.get(xe[he]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),a.memory.textures--),i.remove(xe[he])}i.remove(I)}let O=0;function C(){O=0}function D(){return O}function B(I){O=I}function le(){let I=O;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function X(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function oe(I,b){let K=i.get(I);if(I.isVideoTexture&&yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let xe=I.image;if(xe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,I,b);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+b)}function _e(I,b){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){se(K,I,b);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+b)}function ye(I,b){let K=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){se(K,I,b);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+b)}function ce(I,b){let K=i.get(I);if(I.version>0&&K.__version!==I.version){be(K,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+b)}let Ae={[sr]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},Ye={[nn]:n.NEAREST,[Sf]:n.NEAREST_MIPMAP_NEAREST,[Ua]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Rl]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},Ne={[Tf]:n.NEVER,[Kh]:n.ALWAYS,[Af]:n.LESS,[Zh]:n.LEQUAL,[Rf]:n.EQUAL,[Jh]:n.GEQUAL,[Cf]:n.GREATER,[If]:n.NOTEQUAL};function we(I,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Rl||b.magFilter===Ua||b.magFilter===ai||b.minFilter===ln||b.minFilter===Rl||b.minFilter===Ua||b.minFilter===ai)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Ae[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ae[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ae[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ye[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ye[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==Ua&&b.minFilter!==ai||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Se(I,b){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",H),U(b));let xe=b.source,he=f.get(xe);he===void 0&&(he={},f.set(xe,he));let S=X(b);if(S!==I.__cacheKey){he[S]===void 0&&(he[S]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),he[S].usedTimes++;let z=he[I.__cacheKey];z!==void 0&&(he[I.__cacheKey].usedTimes--,z.usedTimes===0&&j(b)),I.__cacheKey=S,I.__webglTexture=he[S].texture}return K}function re(I,b,K){return Math.floor(Math.floor(I/K)/b)}function fe(I,b,K,xe){let S=I.updateRanges;if(S.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,K,xe,b.data);else{S.sort((R,Y)=>R.start-Y.start);let z=0;for(let R=1;R<S.length;R++){let Y=S[z],$=S[R],ue=Y.start+Y.count,ae=re($.start,b.width,4),ve=re(Y.start,b.width,4);$.start<=ue+1&&ae===ve&&re($.start+$.count-1,b.width,4)===ae?Y.count=Math.max(Y.count,$.start+$.count-Y.start):(++z,S[z]=$)}S.length=z+1;let k=t.getParameter(n.UNPACK_ROW_LENGTH),F=t.getParameter(n.UNPACK_SKIP_PIXELS),G=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let R=0,Y=S.length;R<Y;R++){let $=S[R],ue=Math.floor($.start/4),ae=Math.ceil($.count/4),ve=ue%b.width,Ue=Math.floor(ue/b.width),$e=ae,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,Ue,$e,me,K,xe,b.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,k),t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,G)}}function se(I,b,K){let xe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=n.TEXTURE_3D);let he=Se(I,b),S=b.source;t.bindTexture(xe,I.__webglTexture,n.TEXTURE0+K);let z=i.get(S);if(S.version!==z.__version||he===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let me=xt.getPrimaries(xt.workingColorSpace),Ge=b.colorSpace===Ni?null:xt.getPrimaries(b.colorSpace),nt=b.colorSpace===Ni||me===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let F=v(b.image,!1,s.maxTextureSize);F=ze(b,F);let G=r.convert(b.format,b.colorSpace),R=r.convert(b.type),Y=T(b.internalFormat,G,R,b.normalized,b.colorSpace,b.isVideoTexture);we(xe,b);let $,ue=b.mipmaps,ae=b.isVideoTexture!==!0,ve=z.__version===void 0||he===!0,Ue=S.dataReady,$e=E(b,F);if(b.isDepthTexture)Y=x(b.format===Di,b.type),ve&&(ae?t.texStorage2D(n.TEXTURE_2D,1,Y,F.width,F.height):t.texImage2D(n.TEXTURE_2D,0,Y,F.width,F.height,0,G,R,null));else if(b.isDataTexture)if(ue.length>0){ae&&ve&&t.texStorage2D(n.TEXTURE_2D,$e,Y,ue[0].width,ue[0].height);for(let me=0,Ge=ue.length;me<Ge;me++)$=ue[me],ae?Ue&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,G,R,$.data):t.texImage2D(n.TEXTURE_2D,me,Y,$.width,$.height,0,G,R,$.data);b.generateMipmaps=!1}else ae?(ve&&t.texStorage2D(n.TEXTURE_2D,$e,Y,F.width,F.height),Ue&&fe(b,F,G,R)):t.texImage2D(n.TEXTURE_2D,0,Y,F.width,F.height,0,G,R,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Y,ue[0].width,ue[0].height,F.depth);for(let me=0,Ge=ue.length;me<Ge;me++)if($=ue[me],b.format!==ci)if(G!==null)if(ae){if(Ue)if(b.layerUpdates.size>0){let nt=su($.width,$.height,b.format,b.type);for(let Ie of b.layerUpdates){let St=$.data.subarray(Ie*nt/$.data.BYTES_PER_ELEMENT,(Ie+1)*nt/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ie,$.width,$.height,1,G,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,$.width,$.height,F.depth,G,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,Y,$.width,$.height,F.depth,0,$.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,$.width,$.height,F.depth,G,R,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,Y,$.width,$.height,F.depth,0,G,R,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&ve&&t.texStorage2D(n.TEXTURE_2D,$e,Y,ue[0].width,ue[0].height);for(let me=0,Ge=ue.length;me<Ge;me++)$=ue[me],b.format!==ci?G!==null?ae?Ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,G,$.data):t.compressedTexImage2D(n.TEXTURE_2D,me,Y,$.width,$.height,0,$.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ue&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,G,R,$.data):t.texImage2D(n.TEXTURE_2D,me,Y,$.width,$.height,0,G,R,$.data)}else if(b.isDataArrayTexture)if(ae){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,Y,F.width,F.height,F.depth),Ue)if(b.layerUpdates.size>0){let me=su(F.width,F.height,b.format,b.type);for(let Ge of b.layerUpdates){let nt=F.data.subarray(Ge*me/F.data.BYTES_PER_ELEMENT,(Ge+1)*me/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,F.width,F.height,1,G,R,nt)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,G,R,F.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,F.width,F.height,F.depth,0,G,R,F.data);else if(b.isData3DTexture)ae?(ve&&t.texStorage3D(n.TEXTURE_3D,$e,Y,F.width,F.height,F.depth),Ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,G,R,F.data)):t.texImage3D(n.TEXTURE_3D,0,Y,F.width,F.height,F.depth,0,G,R,F.data);else if(b.isFramebufferTexture){if(ve)if(ae)t.texStorage2D(n.TEXTURE_2D,$e,Y,F.width,F.height);else{let me=F.width,Ge=F.height;for(let nt=0;nt<$e;nt++)t.texImage2D(n.TEXTURE_2D,nt,Y,me,Ge,0,G,R,null),me>>=1,Ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),F.parentNode!==me){me.appendChild(F),d.add(b),me.onpaint=Ge=>{let nt=Ge.changedElements;for(let Ie of d)nt.includes(Ie.image)&&(Ie.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,F);else{let nt=n.RGBA,Ie=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,Ie,St,F)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ve){let me=qe(ue[0]);t.texStorage2D(n.TEXTURE_2D,$e,Y,me.width,me.height)}for(let me=0,Ge=ue.length;me<Ge;me++)$=ue[me],ae?Ue&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,G,R,$):t.texImage2D(n.TEXTURE_2D,me,Y,G,R,$);b.generateMipmaps=!1}else if(ae){if(ve){let me=qe(F);t.texStorage2D(n.TEXTURE_2D,$e,Y,me.width,me.height)}Ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G,R,F)}else t.texImage2D(n.TEXTURE_2D,0,Y,G,R,F);y(b)&&b.mipmapsAutoUpdate===!0&&M(xe),z.__version=S.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function be(I,b,K){if(b.image.length!==6)return;let xe=Se(I,b),he=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let S=i.get(he);if(he.version!==S.__version||xe===!0){t.activeTexture(n.TEXTURE0+K);let z=xt.getPrimaries(xt.workingColorSpace),k=b.colorSpace===Ni?null:xt.getPrimaries(b.colorSpace),F=b.colorSpace===Ni||z===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let G=b.isCompressedTexture||b.image[0].isCompressedTexture,R=b.image[0]&&b.image[0].isDataTexture,Y=[];for(let Ie=0;Ie<6;Ie++)!G&&!R?Y[Ie]=v(b.image[Ie],!0,s.maxCubemapSize):Y[Ie]=R?b.image[Ie].image:b.image[Ie],Y[Ie]=ze(b,Y[Ie]);let $=Y[0],ue=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),ve=T(b.internalFormat,ue,ae,b.normalized,b.colorSpace),Ue=b.isVideoTexture!==!0,$e=S.__version===void 0||xe===!0,me=he.dataReady,Ge=E(b,$);we(n.TEXTURE_CUBE_MAP,b);let nt;if(b.isDepthTexture){if(ve=x(b.format===Di,b.type),$e)if(Ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,$.width,$.height,0,ue,ae,null)}else if(G){Ue&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ve,$.width,$.height);for(let Ie=0;Ie<6;Ie++){nt=Y[Ie].mipmaps;for(let St=0;St<nt.length;St++){let Xt=nt[St];b.format!==ci?ue!==null?Ue?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St,0,0,Xt.width,Xt.height,ue,Xt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St,ve,Xt.width,Xt.height,0,Xt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St,0,0,Xt.width,Xt.height,ue,ae,Xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St,ve,Xt.width,Xt.height,0,ue,ae,Xt.data)}}}else{if(nt=b.mipmaps,Ue&&$e){nt.length>0&&Ge++;let Ie=qe(Y[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ve,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(R){Ue?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Y[Ie].width,Y[Ie].height,ue,ae,Y[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,Y[Ie].width,Y[Ie].height,0,ue,ae,Y[Ie].data);for(let St=0;St<nt.length;St++){let zi=nt[St].image[Ie].image;Ue?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St+1,0,0,zi.width,zi.height,ue,ae,zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St+1,ve,zi.width,zi.height,0,ue,ae,zi.data)}}else{Ue?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ue,ae,Y[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ve,ue,ae,Y[Ie]);for(let St=0;St<nt.length;St++){let Xt=nt[St];Ue?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St+1,0,0,ue,ae,Xt.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,St+1,ve,ue,ae,Xt.image[Ie])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),S.__version=he.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function pe(I,b,K,xe,he,S){let z=r.convert(K.format,K.colorSpace),k=r.convert(K.type),F=T(K.internalFormat,z,k,K.normalized,K.colorSpace),G=i.get(b),R=i.get(K);if(R.__renderTarget=b,!G.__hasExternalTextures){let Y=Math.max(1,b.width>>S),$=Math.max(1,b.height>>S);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,S,F,Y,$,b.depth,0,z,k,null):t.texImage2D(he,S,F,Y,$,0,z,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,he,R.__webglTexture,0,_t(b)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,he,R.__webglTexture,S),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(I,b,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){let xe=b.depthTexture,he=xe&&xe.isDepthTexture?xe.type:null,S=x(b.stencilBuffer,he),z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(b),S,b.width,b.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(b),S,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,S,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,I)}else{let xe=b.textures;for(let he=0;he<xe.length;he++){let S=xe[he],z=r.convert(S.format,S.colorSpace),k=r.convert(S.type),F=T(S.internalFormat,z,k,S.normalized,S.colorSpace);Ee(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t(b),F,b.width,b.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t(b),F,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,F,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(I,b,K){let xe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(b.depthTexture);he.__renderTarget=b;let S=xe?b.depthTexture.image[0]:b.depthTexture.image;(!he.__webglTexture||S.width!==b.width||S.height!==b.height)&&(S.width=b.width,S.height=b.height,b.depthTexture.needsUpdate=!0),xe?ce(b.depthTexture,0):oe(b.depthTexture,0);let z=he.__webglTexture,k=_t(b),F=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,G=b.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ri)Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,F,z,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,G,F,z,0);else if(b.depthTexture.format===Di)Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,F,z,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,G,F,z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(I){let b=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let xe=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){let he=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",he)};xe.addEventListener("dispose",he),b.__depthDisposeCallback=he}b.__boundDepthTexture=xe}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let xe=0;xe<6;xe++)Pe(b.__webglFramebuffer[xe],I,xe);else I.texture.mipmaps.length>0?Pe(b.__webglFramebuffer[0],I,0):Pe(b.__webglFramebuffer,I,0);else if(K){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=n.createRenderbuffer(),Fe(b.__webglDepthbuffer[xe],I,!1);else{let he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=b.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,S)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Fe(b.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,S)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(I,b,K){let xe=i.get(I);b!==void 0&&pe(xe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ke(I)}function ot(I){let b=I.texture,K=i.get(I),xe=i.get(b);I.addEventListener("dispose",q),U(I);let he=I.textures,S=I.isWebGLCubeRenderTarget===!0,z=he.length>1;if(z||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=b.version,a.memory.textures++),S){K.__webglFramebuffer=[];for(let k=0;k<6;k++)if(b.mipmaps.length>0){K.__webglFramebuffer[k]=[];for(let F=0;F<b.mipmaps.length;F++)K.__webglFramebuffer[k][F]=n.createFramebuffer()}else K.__webglFramebuffer[k]=n.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let k=0;k<b.mipmaps.length;k++)K.__webglFramebuffer[k]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(z)for(let k=0,F=he.length;k<F;k++){let G=i.get(he[k]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let k=0;k<he.length;k++){let F=he[k];K.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[k]);let G=r.convert(F.format,F.colorSpace),R=r.convert(F.type),Y=T(F.internalFormat,G,R,F.normalized,F.colorSpace,I.isXRRenderTarget===!0),$=_t(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,Y,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,K.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(S){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),we(n.TEXTURE_CUBE_MAP,b);for(let k=0;k<6;k++)if(b.mipmaps.length>0)for(let F=0;F<b.mipmaps.length;F++)pe(K.__webglFramebuffer[k][F],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,F);else pe(K.__webglFramebuffer[k],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);y(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(z){for(let k=0,F=he.length;k<F;k++){let G=he[k],R=i.get(G),Y=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,R.__webglTexture),we(Y,G),pe(K.__webglFramebuffer,I,G,n.COLOR_ATTACHMENT0+k,Y,0),y(G)&&M(Y)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,xe.__webglTexture),we(k,b),b.mipmaps.length>0)for(let F=0;F<b.mipmaps.length;F++)pe(K.__webglFramebuffer[F],I,b,n.COLOR_ATTACHMENT0,k,F);else pe(K.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,k,0);y(b)?M(k):b.mipmaps.length>0&&n.texParameteri(k,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ke(I)}function V(I){let b=I.textures;for(let K=0,xe=b.length;K<xe;K++){let he=b[K];if(y(he)&&he.mipmapsAutoUpdate===!0){let S=A(I),z=i.get(he).__webglTexture;t.bindTexture(S,z),M(S),t.unbindTexture()}}}let At=[];function st(I){if(I.samples>0){if(Ee(I)===!1){let b=I.textures,K=I.width,xe=I.height,he=n.COLOR_BUFFER_BIT,S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=i.get(I),k=b.length>1;if(k)for(let G=0;G<b.length;G++)t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let G=0;G<b.length;G++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,z.__webglColorRenderbuffer[G]);let R=i.get(b[G]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,K,xe,0,0,K,xe,he,n.NEAREST),l===!0&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+G),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&At.push(S),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let G=0;G<b.length;G++){t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,z.__webglColorRenderbuffer[G]);let R=i.get(b[G]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,z.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){let b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(I){let b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function ze(I,b){let K=I.colorSpace,xe=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==na&&K!==Ni&&(xt.getTransfer(K)===wt?(xe!==ci||he!==cn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",K)),b}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=C,this.getTextureUnits=D,this.setTextureUnits=B,this.setTexture2D=oe,this.setTexture2DArray=_e,this.setTexture3D=ye,this.setTextureCube=ce,this.rebindTextures=tt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ee,this.dispose=J}function Nv(n,e){function t(i,s=Ni){let r,a=xt.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===$h)return n.RGB;if(i===ci)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===Sr)return n.RED;if(i===Ll)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===Dl)return n.RG_INTEGER;if(i===Nl)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===Ba||i===za)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===kl||i===Hl||i===Gl||i===Vl||i===ka||i===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===kl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return r.COMPRESSED_R11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xl||i===ql||i===Yl||i===$l||i===Zl||i===Jl||i===Kl||i===Ql||i===jl||i===ec||i===tc||i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$l)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===ac||i===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===cc||i===Ha||i===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new _a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new _u,p={},v=t.getContextAttributes(),y=null,M=null,A=[],T=[],x=new Me,E=null,U=null,P=new on;P.viewport=new Nt;let H=new on;H.viewport=new Nt;let q=[P,H],te=new bl,L=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=A[X];return oe===void 0&&(oe=new lr,A[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=A[X];return oe===void 0&&(oe=new lr,A[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=A[X];return oe===void 0&&(oe=new lr,A[X]=oe),oe.getHandSpace()};function ne(X){let oe=T.indexOf(X.inputSource);if(oe===-1)return;let _e=A[oe];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||a),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",de);for(let X=0;X<A.length;X++){let oe=T[X];oe!==null&&(T[X]=null,A[X].disconnect(oe))}L=null,J=null,m.reset();for(let X in p)delete p[X];if(e.setRenderTarget(y),f=null,u=null,d=null,s=null,M=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),U!==null){let X=U.camera;X.fov=U.fov,X.zoom=U.zoom,X.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",j),s.addEventListener("inputsourceschange",de),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ye=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Di:Ri,ye=v.stencil?Rs:oi);let Ae={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new wn(u.textureWidth,u.textureHeight,{format:ci,type:cn,depthTexture:new Ii(u.textureWidth,u.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wn(f.framebufferWidth,f.framebufferHeight,{format:ci,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(X){for(let oe=0;oe<X.removed.length;oe++){let _e=X.removed[oe],ye=T.indexOf(_e);ye>=0&&(T[ye]=null,A[ye].disconnect(_e))}for(let oe=0;oe<X.added.length;oe++){let _e=X.added[oe],ye=T.indexOf(_e);if(ye===-1){for(let Ae=0;Ae<A.length;Ae++)if(Ae>=T.length){T.push(_e),ye=Ae;break}else if(T[Ae]===null){T[Ae]=_e,ye=Ae;break}if(ye===-1)break}let ce=A[ye];ce&&ce.connect(_e)}}function O(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,_e=X.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),te.near=H.near=P.near=oe,te.far=H.far=P.far=_e,(L!==te.near||J!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),L=te.near,J=te.far),te.layers.mask=X.layers.mask|6,P.layers.mask=te.layers.mask&-5,H.layers.mask=te.layers.mask&-3;let ye=X.parent,ce=te.cameras;O(te,ye);for(let Ae=0;Ae<ce.length;Ae++)O(ce[Ae],ye);te.projectionMatrix.copy(P.projectionMatrix),te.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&X.isPerspectiveCamera&&(U={camera:X,fov:X.fov,zoom:X.zoom}),C(X,te,ye)};function C(X,oe,_e){_e===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=aa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(te)},this.getCameraTexture=function(X){return p[X]};let D=null;function B(X,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ye=!1;_e.length!==te.cameras.length&&(te.cameras.length=0,ye=!0);for(let Ne=0;Ne<_e.length;Ne++){let we=_e[Ne],Se=null;if(f!==null)Se=f.getViewport(we);else{let fe=d.getViewSubImage(u,we);Se=fe.viewport,Ne===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let re=q[Ne];re===void 0&&(re=new on,re.layers.enable(Ne),re.viewport=new Nt,q[Ne]=re),re.matrix.fromArray(we.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(we.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Se.x,Se.y,Se.width,Se.height),Ne===0&&(te.matrix.copy(re.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),ye===!0&&te.cameras.push(re)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ne=d.getDepthInformation(_e[0]);Ne&&Ne.isValid&&Ne.texture&&m.init(Ne,s.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<_e.length;Ne++){let we=_e[Ne].camera;if(we){let Se=p[we];Se||(Se=new _a,p[we]=Se);let re=d.getCameraImage(we);Se.sourceTexture=re}}}}for(let _e=0;_e<A.length;_e++){let ye=T[_e],ce=A[_e];ye!==null&&ce!==void 0&&ce.update(ye,oe,c||a)}D&&D(X,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}let le=new pp;le.setAnimationLoop(B),this.setAnimationLoop=function(X){D=X},this.dispose=function(){}}},Ov=new lt,Ep=new it;Ep.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,tu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ep),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zv(n,e,t,i){let s={},r={};function a(v,y){let M=y.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(v,A);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let y=n.createBuffer(),M=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],M=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,x=M.length;T<x;T++){let E=M[T];if(Array.isArray(E))for(let U=0,P=E.length;U<P;U++)h(E[U],T,U,A);else h(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,y,M,A){if(u(v,y,M,A)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let U=0;U<x.length;U++){let P=x[U],H=_(P,!0);d(P,v.__data,E),E+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function d(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function u(v,y,M,A){let T=v.value,x=y+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let E=A[x],U=!1;for(let P=0;P<T.length;P++)f(T[P],E,P)===!0&&(U=!0);return U}return f(T,A,x)}function f(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let A=y[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let y=v.uniforms,M=0,A=16;for(let x=0,E=y.length;x<E;x++){let U=Array.isArray(y[x])?y[x]:[y[x]];for(let P=0,H=U.length;P<H;P++){let q=U[P],te=Array.isArray(q.value)?q.value:[q.value],L=Array.isArray(y[x])||Array.isArray(q.value),J=M;for(let j=0,de=te.length;j<de;j++){let O=te[j],C=_(O,L),D=M%A,B=D%C.boundary,le=D+B;M+=B,le!==0&&A-le<C.storage&&(M+=A-le),j===0&&(J=M),M+=C.storage}let ne=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ne((M-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}let T=M%A;return T>0&&(M+=A-T),v.__size=M,v.__cache={},this}function _(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Hv(){return xi===null&&(xi=new ps(kv,16,16,Ki,li),xi.name="DFG_LUT",xi.minFilter=ln,xi.magFilter=ln,xi.wrapS=di,xi.wrapT=di,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var gc=class{constructor(e={}){let{canvas:t=Pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Nl,Dl,Ll]),p=new Set([cn,oi,Mr,Rs,Il,Pl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,x=[],E=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,q=null,te=null,L=null,J=null;this._outputColorSpace=tn;let ne=0,j=0,de=null,O=-1,C=null,D=new Nt,B=new Nt,le=null,X=new We(0),oe=0,_e=t.width,ye=t.height,ce=1,Ae=null,Ye=null,Ne=new Nt(0,0,_e,ye),we=new Nt(0,0,_e,ye),Se=!1,re=new qi,fe=new jo,se=!1,be=!1,pe=new lt,Fe=new N,Pe=new Nt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ot(){return de===null?ce:1}let V=i;function At(w,W){return t.getContext(w,W)}let st,_t,Ee,yt,ze,qe,I,b,K,xe,he,S,z,k,F,G,R,Y,$,ue,ae,ve,Ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),V===null){let W="webgl2";if(V=At(W,w),V===null)throw At(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Qe("WebGLRenderer: "+w.message),w}function $e(){st=new Q_(V),st.init(),ae=new Nv(V,st),_t=new H_(V,st,e,ae),Ee=new Lv(V,st),_t.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),te=V.createFramebuffer(),L=V.createFramebuffer(),J=V.createFramebuffer(),yt=new ty(V),ze=new _v,qe=new Dv(V,st,Ee,ze,_t,ae,yt),I=new K_(P),b=new ig(V),ve=new z_(V,b),K=new j_(V,b,yt,ve),xe=new iy(V,K,b,ve,yt),Y=new ny(V,_t,qe),F=new G_(ze),he=new xv(P,I,st,_t,ve,F),S=new Bv(P,ze),z=new vv,k=new Tv(st),R=new B_(P,I,Ee,xe,g,l),G=new Pv(P,xe,_t),Ue=new zv(V,yt,_t,Ee),$=new k_(V,st,yt),ue=new ey(V,st,yt),yt.programs=he.programs,P.capabilities=_t,P.extensions=st,P.properties=ze,P.renderLists=z,P.shadowMap=G,P.state=Ee,P.info=yt}_!==cn&&(U=new ry(_,t.width,t.height,o,s,r));let me=new yu(P,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(_e,ye,!1))},this.getSize=function(w){return w.set(_e,ye)},this.setSize=function(w,W,ie=!0){if(me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,ye=W,t.width=Math.floor(w*ce),t.height=Math.floor(W*ce),ie===!0&&(t.style.width=w+"px",t.style.height=W+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(_e*ce,ye*ce).floor()},this.setDrawingBufferSize=function(w,W,ie){_e=w,ye=W,ce=ie,t.width=Math.floor(w*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(_===cn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,W,ie,Q){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,W,ie,Q),Ee.viewport(D.copy(Ne).multiplyScalar(ot()).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,W,ie,Q){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,W,ie,Q),Ee.scissor(B.copy(we).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(w){Ee.setScissorTest(Se=w)},this.setOpaqueSort=function(w){Ae=w},this.setTransparentSort=function(w){Ye=w},this.getClearColor=function(w){return w.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,ie=!0){let Q=0;if(w){let ee=!1;if(de!==null){let Ce=de.texture.format;ee=m.has(Ce)}if(ee){let Ce=de.texture.type,Be=p.has(Ce),Re=R.getClearColor(),De=R.getClearAlpha(),Ve=Re.r,rt=Re.g,mt=Re.b;Be?(v[0]=Ve,v[1]=rt,v[2]=mt,v[3]=De,V.clearBufferuiv(V.COLOR,0,v)):(y[0]=Ve,y[1]=rt,y[2]=mt,y[3]=De,V.clearBufferiv(V.COLOR,0,y))}else Q|=V.COLOR_BUFFER_BIT}W&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),q=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),R.dispose(),z.dispose(),k.dispose(),qe.dispose(),ze.dispose(),I.dispose(),xe.dispose(),K.dispose(),ve.dispose(),Ue.dispose(),he.dispose(),me.dispose(),me.removeEventListener("sessionstart",nd),me.removeEventListener("sessionend",id),rs.stop()};function Ge(w){w.preventDefault(),ra("WebGLRenderer: Context Lost."),H=!0}function nt(){ra("WebGLRenderer: Context Restored."),H=!1;let w=yt.autoReset,W=G.enabled,ie=G.autoUpdate,Q=G.needsUpdate,ee=G.type;$e(),yt.autoReset=w,G.enabled=W,G.autoUpdate=ie,G.needsUpdate=Q,G.type=ee}function Ie(w){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){let W=w.target;W.removeEventListener("dispose",St),Xt(W)}function Xt(w){zi(w),ze.remove(w)}function zi(w){let W=ze.get(w).programs;W!==void 0&&(W.forEach(function(ie){he.releaseProgram(ie)}),w.isShaderMaterial&&he.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,ie,Q,ee,Ce){W===null&&(W=Ke);let Be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=Hm(w,W,ie,Q,ee);Ee.setMaterial(Q,Be);let De=ie.index,Ve=1;if(Q.wireframe===!0){if(De=K.getWireframeAttribute(ie),De===void 0)return;Ve=2}let rt=ie.drawRange,mt=ie.attributes.position,ke=rt.start*Ve,gt=(rt.start+rt.count)*Ve;Ce!==null&&(ke=Math.max(ke,Ce.start*Ve),gt=Math.min(gt,(Ce.start+Ce.count)*Ve)),De!==null?(ke=Math.max(ke,0),gt=Math.min(gt,De.count)):mt!=null&&(ke=Math.max(ke,0),gt=Math.min(gt,mt.count));let qt=gt-ke;if(qt<0||qt===1/0)return;ve.setup(ee,Q,Re,ie,De);let Ct,Rt=$;if(De!==null&&(Ct=b.get(De),Rt=ue,Rt.setIndex(Ct)),ee.isMesh)Q.wireframe===!0?(Ee.setLineWidth(Q.wireframeLinewidth*ot()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(ee.isLine){let fn=Q.linewidth;fn===void 0&&(fn=1),Ee.setLineWidth(fn*ot()),ee.isLineSegments?Rt.setMode(V.LINES):ee.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else ee.isPoints?Rt.setMode(V.POINTS):ee.isSprite&&Rt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let fn=ee._multiDrawStarts,He=ee._multiDrawCounts,Sn=ee._multiDrawCount,bt=De?b.get(De).bytesPerElement:1,as=ze.get(Q).currentProgram.getUniforms();for(let pn=0;pn<Sn;pn++)as.setValue(V,"_gl_DrawID",pn),Rt.render(fn[pn]/bt,He[pn])}else if(ee.isInstancedMesh)Rt.renderInstances(ke,qt,ee.count);else if(ie.isInstancedBufferGeometry){let fn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,He=Math.min(ie.instanceCount,fn);Rt.renderInstances(ke,qt,He)}else Rt.render(ke,qt)};function td(w,W,ie,Q){q!==null&&w.isNodeMaterial&&q.setObject(Q,w),se===!0&&F.setState(w,ie,!1),w.transparent===!0&&w.side===Bt&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,kr(w,W,Q),w.side=Ji,w.needsUpdate=!0,kr(w,W,Q),w.side=Bt):kr(w,W,Q)}this.compile=function(w,W,ie=null){ie===null&&(ie=w),q!==null&&q.renderStart(w,W,ie),T=k.get(ie),T.init(W),E.push(T),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),w!==ie&&w.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),be=this.localClippingEnabled,se=F.init(this.clippingPlanes,be),se===!0&&F.setGlobalState(this.clippingPlanes,W),q!==null&&G.render(T.state.shadowsArray,ie,W);let Q=new Set;return w.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ce=ee.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){let Re=Ce[Be];td(Re,ie,W,ee),Q.add(Re)}else td(Ce,ie,W,ee),Q.add(Ce)}),T=E.pop(),q!==null&&q.renderEnd(),Q},this.compileAsync=function(w,W,ie=null){let Q=this.compile(w,W,ie);return new Promise(ee=>{function Ce(){if(Q.forEach(function(Be){let De=ze.get(Be).currentProgram;(De===void 0||De.isReady())&&Q.delete(Be)}),Q.size===0){ee(w);return}setTimeout(Ce,10)}st.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Hc=null;function zm(w){Hc&&Hc(w)}function nd(){rs.stop()}function id(){rs.start()}let rs=new pp;rs.setAnimationLoop(zm),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(w){Hc=w,me.setAnimationLoop(w),w===null?rs.stop():rs.start()},me.addEventListener("sessionstart",nd),me.addEventListener("sessionend",id),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(w,W);let ie=me.enabled===!0&&me.isPresenting===!0,Q=U!==null&&(de===null||ie)&&U.begin(P,de);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,W,de),T=k.get(w,E.length),T.init(W),T.state.textureUnits=qe.getTextureUnits(),E.push(T),pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?fe.setFromArrayCamera(W):re.setFromProjectionMatrix(pe,Xn,W.reversedDepth),be=this.localClippingEnabled,se=F.init(this.clippingPlanes,be),A=z.get(w,x.length),A.init(),x.push(A),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Be=P.xr.getDepthSensingMesh();Be!==null&&Gc(Be,W,-1/0,P.sortObjects)}Gc(w,W,0,P.sortObjects),A.finish(),q!==null&&q.updateLights(T.state.lightsArray),P.sortObjects===!0&&A.sort(Ae,Ye),tt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,tt&&R.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),se===!0&&F.beginShadows();let ee=T.state.shadowsArray;if(G.render(ee,w,W),se===!0&&F.endShadows(),(Q&&U.hasRenderPass())===!1){let Be=A.opaque,Re=A.transmissive;if(T.setupLights(),W.isArrayCamera){let De=W.cameras;if(Re.length>0)for(let Ve=0,rt=De.length;Ve<rt;Ve++){let mt=De[Ve];rd(Be,Re,w,mt)}tt&&R.render(w);for(let Ve=0,rt=De.length;Ve<rt;Ve++){let mt=De[Ve];sd(A,w,mt,mt.viewport)}}else Re.length>0&&rd(Be,Re,w,W),tt&&R.render(w),sd(A,w,W)}de!==null&&j===0&&(qe.updateMultisampleRenderTarget(de),qe.updateRenderTargetMipmap(de)),Q&&U.end(P),w.isScene===!0&&w.onAfterRender(P,w,W),ve.resetDefaultState(),O=-1,C=null,E.pop(),E.length>0?(T=E[E.length-1],qe.setTextureUnits(T.state.textureUnits),se===!0&&F.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,q!==null&&q.renderEnd()};function Gc(w,W,ie,Q){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Be=W.isArrayCamera?fe:re;if(!w.frustumCulled||w.intersectsFrustum(Be)){Q&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let Re=xe.update(w),De=w.material;De.visible&&A.push(w,Re,De,ie,Pe.z,null,W)}}else if(w.isMesh||w.isLine||w.isPoints){let Be=W.isArrayCamera?fe:re;if(!w.frustumCulled||w.intersectsFrustum(Be)){let Re=xe.update(w),De=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(De)){let Ve=Re.groups;for(let rt=0,mt=Ve.length;rt<mt;rt++){let ke=Ve[rt],gt=De[ke.materialIndex];gt&&gt.visible&&A.push(w,Re,gt,ie,Pe.z,ke,W)}}else De.visible&&A.push(w,Re,De,ie,Pe.z,null,W)}}}let Ce=w.children;for(let Be=0,Re=Ce.length;Be<Re;Be++)Gc(Ce[Be],W,ie,Q)}function sd(w,W,ie,Q){let{opaque:ee,transmissive:Ce,transparent:Be}=w;T.setupLightsView(ie),se===!0&&F.setGlobalState(P.clippingPlanes,ie),Q&&Ee.viewport(D.copy(Q)),ee.length>0&&ao(ee,W,ie),Ce.length>0&&ao(Ce,W,ie),Be.length>0&&ao(Be,W,ie),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function rd(w,W,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let ke=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new wn(1,1,{generateMipmaps:!0,type:ke?li:cn,minFilter:ai,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ce=T.state.transmissionRenderTarget[Q.id],Be=Q.viewport||D;Ce.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);let Re=P.getRenderTarget(),De=P.getActiveCubeFace(),Ve=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(X),oe=P.getClearAlpha(),oe<1&&P.setClearColor(16777215,.5),P.clear(),tt&&R.render(ie);let rt=P.toneMapping;P.toneMapping=$n;let mt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),se===!0&&F.setGlobalState(P.clippingPlanes,Q),ao(w,ie,Q),qe.updateMultisampleRenderTarget(Ce),qe.updateRenderTargetMipmap(Ce),st.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let gt=0,qt=W.length;gt<qt;gt++){let Ct=W[gt],{object:Rt,geometry:fn,material:He,group:Sn}=Ct;if(He.side===Bt&&Rt.layers.test(Q.layers)){let bt=He.side;He.side=Tn,He.needsUpdate=!0,ad(Rt,ie,Q,fn,He,Sn),He.side=bt,He.needsUpdate=!0,ke=!0}}ke===!0&&(qe.updateMultisampleRenderTarget(Ce),qe.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Re,De,Ve),P.setClearColor(X,oe),mt!==void 0&&(Q.viewport=mt),P.toneMapping=rt}function ao(w,W,ie){let Q=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Ce=w.length;ee<Ce;ee++){let Be=w[ee],{object:Re,geometry:De,group:Ve}=Be,rt=Be.material;rt.allowOverride===!0&&Q!==null&&(rt=Q),Re.layers.test(ie.layers)&&ad(Re,W,ie,De,rt,Ve)}}function ad(w,W,ie,Q,ee,Ce){q!==null&&ee.isNodeMaterial&&q.setObject(w,ee),w.onBeforeRender(P,W,ie,Q,ee,Ce),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ee.onBeforeRender(P,W,ie,Q,w,Ce),ee.transparent===!0&&ee.side===Bt&&ee.forceSinglePass===!1?(ee.side=Tn,ee.needsUpdate=!0,P.renderBufferDirect(ie,W,Q,ee,w,Ce),ee.side=Ji,ee.needsUpdate=!0,P.renderBufferDirect(ie,W,Q,ee,w,Ce),ee.side=Bt):P.renderBufferDirect(ie,W,Q,ee,w,Ce),w.onAfterRender(P,W,ie,Q,ee,Ce)}function od(w){let W=0;for(let ie of w)ie.texture!==null&&W++;return W}function kr(w,W,ie){W.isScene!==!0&&(W=Ke);let Q=ze.get(w),ee=T.state.lights,Ce=T.state.shadowsArray,Be=ee.state.version,Re=he.getParameters(w,ee.state,Ce,W,ie,T.state.lightProbeGridArray),De=he.getProgramCacheKey(Re),Ve=Q.programs;Q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Q.envMap=I.get(w.envMap||Q.environment,rt),Q.envMapRotation=Q.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",St),Ve=new Map,Q.programs=Ve,Q.programVariants=new Map);let mt=Ve.get(De);if(mt!==void 0){if(Q.currentProgram===mt&&Q.lightsStateVersion===Be)return cd(w,Re),mt}else Re.uniforms=he.getUniforms(w),q!==null&&w.isNodeMaterial&&q.build(w,ie,Re),w.onBeforeCompile(Re,P),mt=he.acquireProgram(Re,De),Ve.set(De,mt),Q.uniforms=Re.uniforms;let ke=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=F.uniform),cd(w,Re),Q.needsLights=Vm(w),Q.lightsStateVersion=Be,Q.needsLights&&(ke.ambientLightColor.value=ee.state.ambient,ke.lightProbe.value=ee.state.probe,ke.sunLights.value=ee.state.sun,ke.sunLightShadows.value=ee.state.sunShadow,ke.directionalLights.value=ee.state.directional,ke.directionalLightShadows.value=ee.state.directionalShadow,ke.spotLights.value=ee.state.spot,ke.spotLightShadows.value=ee.state.spotShadow,ke.rectAreaLights.value=ee.state.rectArea,ke.ltc_1.value=ee.state.rectAreaLTC1,ke.ltc_2.value=ee.state.rectAreaLTC2,ke.pointLights.value=ee.state.point,ke.pointLightShadows.value=ee.state.pointShadow,ke.hemisphereLights.value=ee.state.hemi,ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,ke.sunShadowCascade.value=ee.state.sunShadowCascade,ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ke.spotLightMatrix.value=ee.state.spotLightMatrix,ke.spotLightMap.value=ee.state.spotLightMap,ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=od(T.state.lightProbeGridArray),Q.currentProgram=mt,Q.uniformsList=null,mt}function km(w,W,ie,Q,ee){let Ce=ze.get(w),Be=Ce.currentProgram.id+","+Q+","+ee,Re=Ce.programVariants.get(Be);return Re===void 0?(Re=kr(w,W,ie),Ce.programVariants.set(Be,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Q,Ce.toneMapping=ee),Re}function ld(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=br.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function cd(w,W){let ie=ze.get(w);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function Hm(w,W,ie,Q,ee){W.isScene!==!0&&(W=Ke),qe.resetTextureUnits();let Ce=W.fog,Be=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Re=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:xt.workingColorSpace,De=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ve=I.get(Q.envMap||Be,De),rt=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,mt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!ie.morphAttributes.position,gt=!!ie.morphAttributes.normal,qt=!!ie.morphAttributes.color,Ct=$n;Q.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let Rt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,fn=Rt!==void 0?Rt.length:0,He=ze.get(Q),Sn=T.state.lights;if(se===!0&&(be===!0||w!==C)){let Ut=w===C&&Q.id===O;F.setState(Q,w,Ut)}let bt=!1,as=!1;Q.version===He.__version?He.needsLights&&He.lightsStateVersion!==Sn.state.version||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Ve||Q.fog===!0&&He.fog!==Ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==F.numPlanes||He.numIntersection!==F.numIntersection)||He.vertexAlphas!==rt||He.vertexTangents!==mt||He.morphTargets!==ke||He.morphNormals!==gt||He.morphColors!==qt||He.morphTargetsCount!==fn||He.numLightProbeGrids!==od(T.state.lightProbeGridArray)?bt=!0:(He.outputColorSpace!==Re||He.toneMapping!==Ct)&&(as=!0):(bt=!0,He.__version=Q.version);let pn=He.currentProgram;(bt===!0||as===!0)&&(pn=as===!0?km(Q,W,ee,Re,Ct):kr(Q,W,ee),q&&Q.isNodeMaterial&&q.onUpdateProgram(Q,pn,He));let oo=!1,ki=!1,os=!1,vt=pn.getUniforms(),an=He.uniforms;if(Ee.useProgram(pn.program)&&(oo=!0,ki=!0,os=!0),Q.id!==O&&(O=Q.id,ki=!0),oo||C!==w){Ee.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),vt.setValue(V,"projectionMatrix",w.projectionMatrix),vt.setValue(V,"viewMatrix",w.matrixWorldInverse);let jt=vt.map.cameraPosition;jt!==void 0&&jt.setValue(V,Fe.setFromMatrixPosition(w.matrixWorld)),_t.logarithmicDepthBuffer&&vt.setValue(V,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(V,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,ki=!0,os=!0)}if(He.needsLights&&(Sn.state.sunShadowMap.length>0&&vt.setValue(V,"sunShadowMap",Sn.state.sunShadowMap,qe),Sn.state.directionalShadowMap.length>0&&vt.setValue(V,"directionalShadowMap",Sn.state.directionalShadowMap,qe),Sn.state.spotShadowMap.length>0&&vt.setValue(V,"spotShadowMap",Sn.state.spotShadowMap,qe),Sn.state.pointShadowMap.length>0&&vt.setValue(V,"pointShadowMap",Sn.state.pointShadowMap,qe)),ee.isSkinnedMesh){vt.setOptional(V,ee,"bindMatrix"),vt.setOptional(V,ee,"bindMatrixInverse");let Ut=ee.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(V,"boneTexture",Ut.boneTexture,qe))}ee.isBatchedMesh&&(vt.setOptional(V,ee,"batchingTexture"),vt.setValue(V,"batchingTexture",ee._matricesTexture,qe),vt.setOptional(V,ee,"batchingIdTexture"),vt.setValue(V,"batchingIdTexture",ee._indirectTexture,qe),vt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&vt.setValue(V,"batchingColorTexture",ee._colorsTexture,qe));let ei=ie.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Y.update(ee,ie,pn),(ki||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,vt.setValue(V,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Hv()),ki){if(vt.setValue(V,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&Gm(an,os),Ce&&Q.fog===!0&&S.refreshFogUniforms(an,Ce),S.refreshMaterialUniforms(an,Q,ce,ye,T.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let Ut=M,jt=0;for(let vi of T.state.lightProbeGridArray)vi.texture!==null&&(Ut.textures[jt]=vi.texture,Ut.min[jt]=vi.boundingBox.min,Ut.max[jt]=vi.boundingBox.max,Ut.resolution[jt]=vi.resolution,jt++);for(let vi in Ut)Ut[vi].length=jt;an.probesSH.value=Ut.textures,an.probesMin.value=Ut.min,an.probesMax.value=Ut.max,an.probesResolution.value=Ut.resolution}br.upload(V,ld(He),an,qe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(br.upload(V,ld(He),an,qe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(V,"center",ee.center),vt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),vt.setValue(V,"normalMatrix",ee.normalMatrix),vt.setValue(V,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Ut=Q.uniformsGroups;for(let jt=0,vi=Ut.length;jt<vi;jt++){let ud=Ut[jt];Ue.update(ud,pn),Ue.bind(ud,pn)}}return pn}function Gm(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Vm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(w,W,ie){let Q=ze.get(w);Q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=W,ze.get(w.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){let ie=ze.get(w);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,ie=0){de=w,ne=W,j=ie;let Q=null,ee=!1,Ce=!1;if(w){let Re=ze.get(w);if(Re.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(V.FRAMEBUFFER,Re.__webglFramebuffer),D.copy(w.viewport),B.copy(w.scissor),le=w.scissorTest,Ee.viewport(D),Ee.scissor(B),Ee.setScissorTest(le),O=-1;return}else if(Re.__webglFramebuffer===void 0)qe.setupRenderTarget(w);else if(Re.__hasExternalTextures)qe.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&ze.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);let Ve=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[W])?Q=Ve[W][ie]:Q=Ve[W],ee=!0):w.samples>0&&qe.useMultisampledRTT(w)===!1?Q=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?Q=Ve[ie]:Q=Ve,D.copy(w.viewport),B.copy(w.scissor),le=w.scissorTest}else D.copy(Ne).multiplyScalar(ce).floor(),B.copy(we).multiplyScalar(ce).floor(),le=Se;if(ie!==0&&(Q=te),Ee.bindFramebuffer(V.FRAMEBUFFER,Q)&&Ee.drawBuffers(w,Q),Ee.viewport(D),Ee.scissor(B),Ee.setScissorTest(le),ee){let Re=ze.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,ie)}else if(Ce){let Re=W;for(let De=0;De<w.textures.length;De++){let Ve=ze.get(w.textures[De]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+De,Ve.__webglTexture,ie,Re)}}else if(w!==null&&ie!==0){let Re=ze.get(w.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,ie)}O=-1};function hd(w){let W=ze.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=_t.textureFormatReadable(w.format),W.__typeReadable=_t.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,ie,Q,ee,Ce,Be,Re=0){if(!(w&&w.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De){Ee.bindFramebuffer(V.FRAMEBUFFER,De);try{let Ve=w.textures[Re],rt=Ve.format,mt=Ve.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let ke=hd(Ve);if(ke.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-Q&&ie>=0&&ie<=w.height-ee&&V.readPixels(W,ie,Q,ee,ae.convert(rt),ae.convert(mt),Ce)}finally{let Ve=de!==null?ze.get(de).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,W,ie,Q,ee,Ce,Be,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De)if(W>=0&&W<=w.width-Q&&ie>=0&&ie<=w.height-ee){Ee.bindFramebuffer(V.FRAMEBUFFER,De);let Ve=w.textures[Re],rt=Ve.format,mt=Ve.type;w.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let ke=hd(Ve);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,Ce.byteLength,V.STREAM_READ),V.readPixels(W,ie,Q,ee,ae.convert(rt),ae.convert(mt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let qt=de!==null?ze.get(de).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,qt);let Ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Df(V,Ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ce),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(gt),V.deleteSync(Ct),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,ie=0){let Q=Math.pow(2,-ie),ee=Math.floor(w.image.width*Q),Ce=Math.floor(w.image.height*Q),Be=W!==null?W.x:0,Re=W!==null?W.y:0;qe.setTexture2D(w,0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,Be,Re,ee,Ce),Ee.unbindTexture()},this.copyTextureToTexture=function(w,W,ie=null,Q=null,ee=0,Ce=0){let Be,Re,De,Ve,rt,mt,ke,gt,qt,Ct=w.isCompressedTexture?w.mipmaps[Ce]:w.image;if(ie!==null)Be=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,Ve=ie.min.x,rt=ie.min.y,mt=ie.isBox3?ie.min.z:0;else{let vt=Math.pow(2,-ee);Be=Math.floor(Ct.width*vt),Re=Math.floor(Ct.height*vt),w.isDataArrayTexture?De=Ct.depth:w.isData3DTexture?De=Math.floor(Ct.depth*vt):De=1,Ve=0,rt=0,mt=0}Q!==null?(ke=Q.x,gt=Q.y,qt=Q.z):(ke=0,gt=0,qt=0);let Rt=ae.convert(W.format),fn=ae.convert(W.type),He;W.isData3DTexture?(qe.setTexture3D(W,0),He=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),He=V.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),He=V.TEXTURE_2D),Ee.activeTexture(V.TEXTURE0),Ee.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Ee.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ee.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let Sn=Ee.getParameter(V.UNPACK_ROW_LENGTH),bt=Ee.getParameter(V.UNPACK_IMAGE_HEIGHT),as=Ee.getParameter(V.UNPACK_SKIP_PIXELS),pn=Ee.getParameter(V.UNPACK_SKIP_ROWS),oo=Ee.getParameter(V.UNPACK_SKIP_IMAGES);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Ct.width),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ct.height),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,rt),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,mt);let ki=w.isDataArrayTexture||w.isData3DTexture,os=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){let vt=ze.get(w),an=ze.get(W),ei=ze.get(vt.__renderTarget),Ut=ze.get(an.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,ei.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let jt=0;jt<De;jt++)ki&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,ee,mt+jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,Ce,qt+jt)),V.blitFramebuffer(Ve,rt,Ve+Be,rt+Re,ke,gt,ke+Be,gt+Re,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||w.isRenderTargetTexture||ze.has(w)){let vt=ze.get(w),an=ze.get(W);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,L),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,J);for(let ei=0;ei<De;ei++)ki?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.__webglTexture,ee,mt+ei):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,vt.__webglTexture,ee),os?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,an.__webglTexture,Ce,qt+ei):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,an.__webglTexture,Ce),ee!==0?V.blitFramebuffer(Ve,rt,Ve+Be,rt+Re,ke,gt,ke+Be,gt+Re,V.COLOR_BUFFER_BIT,V.NEAREST):os?V.copyTexSubImage3D(He,Ce,ke,gt,qt+ei,Ve,rt,Be,Re):V.copyTexSubImage2D(He,Ce,ke,gt,Ve,rt,Be,Re);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else os?w.isDataTexture||w.isData3DTexture?V.texSubImage3D(He,Ce,ke,gt,qt,Be,Re,De,Rt,fn,Ct.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(He,Ce,ke,gt,qt,Be,Re,De,Rt,Ct.data):V.texSubImage3D(He,Ce,ke,gt,qt,Be,Re,De,Rt,fn,Ct):w.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ce,ke,gt,Be,Re,Rt,fn,Ct.data):w.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ce,ke,gt,Ct.width,Ct.height,Rt,Ct.data):V.texSubImage2D(V.TEXTURE_2D,Ce,ke,gt,Be,Re,Rt,fn,Ct);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Sn),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,bt),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,as),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,pn),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,oo),Ce===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(He),Ee.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?qe.setTextureCube(w,0):w.isData3DTexture?qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qe.setTexture2DArray(w,0):qe.setTexture2D(w,0),Ee.unbindTexture()},this.resetState=function(){ne=0,j=0,de=null,Ee.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Tt=(n,e,t)=>n<e?e:n>t?t:n,Jn=(n,e,t)=>n+(e-n)*t,An=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),hn=(n,e,t)=>{let i=Tt((t-n)/(e-n),0,1);return i*i*(3-2*i)},et=Math.PI*2;function yc(n,e=0,t=0,i=0){let s=Math.imul(n|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)^Math.imul(i|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}function $t(n){let e=n>>>0,t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,s)=>i+(s-i)*t(),t.int=(i,s)=>i+Math.floor(t()*(s-i+1)),t.pick=i=>i[Math.floor(t()*i.length)],t.chance=i=>t()<i,t}function vc(n){let e=(i,s)=>yc(i,s,n)/4294967296,t=(i,s)=>{let r=Math.floor(i),a=Math.floor(s),o=i-r,l=s-a,c=o*o*(3-2*o),h=l*l*(3-2*l),d=e(r,a),u=e(r+1,a),f=e(r,a+1),g=e(r+1,a+1);return(d+(u-d)*c+(f-d)*h+(d-u-f+g)*c*h)*2-1};return t.fbm=(i,s,r=4)=>{let a=0,o=.5,l=1;for(let c=0;c<r;c++)a+=t(i*l,s*l)*o,o*=.5,l*=2.03;return a},t.ridge=(i,s,r=3)=>{let a=0,o=.5,l=1;for(let c=0;c<r;c++)a+=(1-Math.abs(t(i*l,s*l)))*o,o*=.5,l*=2.1;return a},t}var p1=$t(1592594996^Date.now()&65535);var Wt={uTime:{value:0},uCaus:{value:null},uCausStr:{value:1},uSway:{value:1},uGlow:{value:1},uLampPos:{value:new N},uLampDir:{value:new N(0,-1,0)},uLampOn:{value:1}};function Tp(n=128,e=6,t=7){let i=$t(t),s=[];for(let o=0;o<e;o++)for(let l=0;l<e;l++)s.push([(l+i())/e,(o+i())/e]);let r=new Uint8Array(n*n);for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=l/n,h=o/n,d=9,u=9,f=Math.floor(c*e),g=Math.floor(h*e);for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){let v=(f+p+e)%e,y=(g+m+e)%e,M=s[y*e+v],A=M[0]+(f+p-v)/e,T=M[1]+(g+m-y)/e,x=c-A,E=h-T,U=Math.sqrt(x*x+E*E);U<d?(u=d,d=U):U<u&&(u=U)}let _=Math.max(0,1-(u-d)*e*2.4);r[o*n+l]=Math.round(Math.pow(_,3.2)*255)}let a=new ps(r,n,n,Sr,cn);return a.wrapS=a.wrapT=sr,a.magFilter=ln,a.minFilter=ai,a.generateMipmaps=!0,a.needsUpdate=!0,a}var wp=`
uniform sampler2D uCaus; uniform float uTime, uCausStr, uSway, uGlow;
varying vec3 vWPos; varying vec3 vWN;
float caus(vec3 wp){
  vec2 p = wp.xz * 0.085 + wp.y * 0.01;
  float a = texture2D(uCaus, p + vec2(uTime * 0.021, uTime * 0.013)).r;
  float b = texture2D(uCaus, p * 1.31 + vec2(-uTime * 0.017, uTime * 0.024) + 0.37).r;
  return min(a, b) * 2.2 + a * b * 1.2;
}`;function kn(n,e={}){let t=e.sway||0,i=e.glow||0,s=e.caustics!==!1,r=e.height||1,a=e.fogMul??1,o=e.wiggle||0;return n.onBeforeCompile=l=>{Object.assign(l.uniforms,Wt);let c=l.vertexShader,h=l.fragmentShader;c=c.replace("#include <common>",`#include <common>
${wp}
`),c=c.replace("#include <begin_vertex>",`vec3 transformed = vec3(position);
      #ifdef USE_INSTANCING
        mat3 im3 = mat3(instanceMatrix); float s2 = max(dot(im3[0], im3[0]), 1e-6);
        vec3 base = instanceMatrix[3].xyz; float iid = float(gl_InstanceID);
      #else
        mat3 im3 = mat3(1.0); float s2 = 1.0; vec3 base = vec3(0.0); float iid = 0.0;
      #endif
      ${t?`{
        #ifdef USE_INSTANCING
          float hh = max(((instanceMatrix * vec4(position, 1.0)).y - base.y) * ${(e.swayDir||1).toFixed(1)}, 0.0) / ${r.toFixed(2)};
        #else
          float hh = max(position.y * ${(e.swayDir||1).toFixed(1)}, 0.0) / ${r.toFixed(2)};
        #endif
        float k = hh * hh * ${t.toFixed(3)} * uSway;
        vec3 w = vec3(sin(uTime * 0.8 + base.x * 0.11 + base.z * 0.07 + hh * 1.7) + 0.35, 0.0, cos(uTime * 0.63 + base.z * 0.13 + hh * 1.3) * 0.7);
        transformed += (transpose(im3) * (w * k)) / s2;
      }`:""}
      ${o?`transformed.x += sin(uTime * 11.0 + iid * 1.71 + position.z * 7.0) * ${o.toFixed(3)} * clamp(0.25 - position.z * 1.8, 0.0, 1.4);`:""}`),c=c.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      {
        vec4 wq = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wq = instanceMatrix * wq;
        #endif
        vWPos = (modelMatrix * wq).xyz;
        vWN = normalize(mat3(modelMatrix) * (im3 * objectNormal));
      }`),h=h.replace("#include <common>",`#include <common>
${wp}
`),h=h.replace("#include <opaque_fragment>",`
      ${s?`{
        float up = clamp(vWN.y * 0.85 + 0.15, 0.0, 1.0);
        float dfade = exp(min(vWPos.y, 0.0) / 24.0);
        outgoingLight += diffuseColor.rgb * caus(vWPos) * up * dfade * uCausStr * vec3(0.75, 1.0, 0.95);
      }`:""}
      ${i?`{
        float pulse = 0.75 + 0.25 * sin(uTime * 1.6 + vWPos.x * 0.7 + vWPos.z * 0.5);
        #ifdef USE_COLOR
          outgoingLight += vColor.rgb * ${i.toFixed(2)} * pulse * uGlow;
        #endif
      }`:""}
      #include <opaque_fragment>`),a!==1&&(h=h.replace("#include <fog_fragment>",`#ifdef USE_FOG
      float fogFactor = 1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth * ${(a*a).toFixed(3)});
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
      #endif`)),l.vertexShader=c,l.fragmentShader=h},n.customProgramCacheKey=()=>`ds${t}|${i}|${s}|${r}|${a}|${o}|${e.swayDir||1}`,n}function Ap(n,e=16){let t=new Na;t.setAttribute("position",new je([-.5,0,0,.5,0,0,.5,-1,0,-.5,-1,0],3)),t.setIndex([0,2,1,0,3,2]);let i=new Ci(new Float32Array(e*3),3),s=new Ci(new Float32Array(e*3),3);t.setAttribute("aPos",i),t.setAttribute("aSize",s),t.instanceCount=e;let r=new Vt({uniforms:{uTime:Wt.uTime,uStr:{value:1},uTint:{value:new We(.5,.86,.92)},uLean:{value:new Me(.18,.1)}},transparent:!0,depthWrite:!1,blending:Yn,vertexShader:`attribute vec3 aPos; attribute vec3 aSize; uniform vec2 uLean; varying vec2 vUv; varying float vFade, vY, vSeed;
      void main(){
        vec3 c = aPos; float w = aSize.x, h = aSize.y;
        vec3 toCam = cameraPosition - c; toCam.y = 0.0; toCam = normalize(toCam + 1e-4);
        vec3 right = vec3(toCam.z, 0.0, -toCam.x);
        float y = position.y * h;
        vec3 p = c + right * position.x * w * (1.0 - position.y * 0.6) + vec3(uLean.x * -y, y, uLean.y * -y);
        vUv = vec2(position.x + 0.5, -position.y); vY = p.y; vSeed = aSize.z;
        float d = distance(p, cameraPosition);
        vFade = smoothstep(2.0, 9.0, d) * (1.0 - smoothstep(45.0, 75.0, d));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`uniform float uTime, uStr; uniform vec3 uTint; varying vec2 vUv; varying float vFade, vY, vSeed;
      void main(){
        float x = vUv.x;
        float edge = smoothstep(0.0, 0.32, x) * smoothstep(1.0, 0.68, x);
        float streak = 0.55 + 0.45 * sin(x * 9.0 + vSeed * 6.0 + uTime * 0.25) * sin(x * 23.0 - uTime * 0.4 + vSeed);
        float flick = 0.7 + 0.3 * sin(uTime * (0.35 + vSeed * 0.2) + vSeed * 9.0);
        float vert = pow(1.0 - vUv.y, 1.6) * exp(vY / 26.0);
        float a = edge * streak * flick * vert * vFade * uStr;
        gl_FragColor = vec4(uTint * a * 0.24, 1.0);
      }`}),a=new ct(t,r);a.frustumCulled=!1,a.renderOrder=5,n.add(a);let o=$t(99),l=[];for(let d=0;d<e;d++)l.push({x:1e5,z:1e5,w:0,h:0,s:o()});function c(d,u,f,g){let _=o()*Math.PI*2,m=g?4+o()*40:34+o()*16;d.x=u+Math.cos(_)*m,d.z=f+Math.sin(_)*m,d.w=1.6+o()*4.5,d.h=40+o()*45}let h=e;return{mat:r,setCount(d){h=Math.min(e,d),t.instanceCount=h},update(d,u,f){r.uniforms.uStr.value=f;let g=!1;for(let _=0;_<h;_++){let m=l[_],p=m.x-d.x,v=m.z-d.z;(p*p+v*v>2704||m.w===0)&&(c(m,d.x,d.z,m.w===0),g=!0),g&&(i.setXYZ(_,m.x,0,m.z),s.setXYZ(_,m.w,m.h,m.s))}g&&(i.needsUpdate=!0,s.needsUpdate=!0),a.visible=f>.01&&u<95},reset(){for(let d of l)d.w=0}}}function Rp(n,e=1800,t=26){let i=$t(5),s=new Float32Array(e*3),r=new Float32Array(e);for(let c=0;c<e;c++)s[c*3]=i()*t,s[c*3+1]=i()*t,s[c*3+2]=i()*t,r[c]=.6+i()*i()*2.2;let a=new dt;a.setAttribute("position",new Et(s,3)),a.setAttribute("aSz",new Et(r,1));let o=new Vt({uniforms:{uTime:Wt.uTime,uBox:{value:t},uPx:{value:1},uLampPos:Wt.uLampPos,uLampDir:Wt.uLampDir,uLampOn:Wt.uLampOn,uAmb:{value:.5},uCol:{value:new We(.7,.85,.85)}},transparent:!0,depthWrite:!1,blending:Yn,vertexShader:`attribute float aSz; uniform float uTime, uBox, uPx, uLampOn, uAmb; uniform vec3 uLampPos, uLampDir; varying float vA;
      void main(){
        vec3 q = position + vec3(sin(uTime * 0.3 + position.y) * 0.3, -uTime * 0.12, cos(uTime * 0.23 + position.x) * 0.3);
        vec3 p = cameraPosition + mod(q - cameraPosition, uBox) - uBox * 0.5;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float d = -mv.z;
        vec3 L = p - uLampPos; float ld = length(L);
        float beam = smoothstep(0.82, 0.97, dot(L / max(ld, 1e-3), uLampDir)) * (1.0 - smoothstep(4.0, 22.0, ld)) * uLampOn;
        float edge = 1.0 - smoothstep(uBox * 0.3, uBox * 0.5, length(p - cameraPosition));
        vA = (uAmb * 0.35 + beam * 1.6) * edge * smoothstep(0.3, 1.2, d);
        gl_PointSize = clamp(aSz * uPx * 26.0 / max(d, 0.5), 1.0, 9.0 * uPx);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`uniform vec3 uCol; varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(c)) * vA; gl_FragColor = vec4(uCol * a, 1.0); }`}),l=new gs(a,o);return l.frustumCulled=!1,l.renderOrder=6,n.add(l),{mat:o,setCount(c){a.setDrawRange(0,Math.min(e,c))},set px(c){o.uniforms.uPx.value=c}}}function Cp(n,e=320){let t=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e),r=new dt,a=new Et(t,3),o=new Et(i,1),l=new Et(s,1);a.setUsage(Ga),o.setUsage(Ga),l.setUsage(Ga),r.setAttribute("position",a),r.setAttribute("aSize",o),r.setAttribute("aA",l);let c=new Vt({uniforms:{uPx:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aSize, aA; uniform float uPx; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vA = aA; gl_PointSize = clamp(aSize * uPx * 300.0 / max(-mv.z, 0.3), 0.0, 40.0 * uPx); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c); if (r > 0.5) discard;
        float rim = smoothstep(0.28, 0.47, r) * (1.0 - smoothstep(0.47, 0.5, r));
        float hi = smoothstep(0.16, 0.0, length(c - vec2(-0.15, -0.15)));
        gl_FragColor = vec4(vec3(0.8, 0.95, 1.0), (rim * 0.75 + hi * 0.9 + 0.06) * vA); }`}),h=new gs(r,c);h.frustumCulled=!1,h.renderOrder=7,n.add(h);let d=[];for(let g=0;g<e;g++)d.push({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:0,t:0,life:0,ph:0});let u=0,f=e;return{mat:c,get count(){return u},setCap(g){f=Math.min(e,g)},emit(g,_,m,p=1,v=.1,y=.05,M=.8){for(let A=0;A<p;A++){let T=null;for(let x=0;x<f;x++)if(!d[x].on){T=d[x];break}if(!T)return;Object.assign(T,{on:!0,x:g+(Math.random()-.5)*v,y:_+(Math.random()-.5)*v,z:m+(Math.random()-.5)*v,vx:(Math.random()-.5)*.3,vy:M*(.6+Math.random()*.6),vz:(Math.random()-.5)*.3,s:y*(.5+Math.random()),t:0,life:2.5+Math.random()*3,ph:Math.random()*6})}},update(g,_=0){u=0;for(let m=0;m<e;m++){let p=d[m];p.on&&(p.t+=g,p.vy=Math.min(p.vy+g*.9,1.6+p.s*6),p.vx*=.98,p.vz*=.98,p.x+=(p.vx+Math.sin(p.t*7+p.ph)*.15)*g,p.y+=p.vy*g,p.z+=(p.vz+Math.cos(p.t*6+p.ph)*.15)*g,(p.t>p.life||p.y>_-.05)&&(p.on=!1)),p.on&&(t[u*3]=p.x,t[u*3+1]=p.y,t[u*3+2]=p.z,i[u]=p.s*(1+p.t*.08),s[u]=Math.min(1,p.t*6)*Math.min(1,(p.life-p.t)*2),u++)}r.setDrawRange(0,u),a.needsUpdate=o.needsUpdate=l.needsUpdate=!0,a.clearUpdateRanges(),a.addUpdateRange(0,u*3),o.clearUpdateRanges(),o.addUpdateRange(0,u),l.clearUpdateRanges(),l.addUpdateRange(0,u)},clear(){for(let g of d)g.on=!1;u=0,r.setDrawRange(0,0)}}}function Ip(n,e=96){let t=new Float32Array(e*3),i=new Float32Array(e),s=new Float32Array(e*3),r=new dt;r.setAttribute("position",new Et(t,3)),r.setAttribute("aOn",new Et(i,1)),r.setAttribute("aCol",new Et(s,3));let a=new Vt({uniforms:{uTime:Wt.uTime,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:Yn,vertexShader:`attribute float aOn; attribute vec3 aCol; uniform float uTime, uPx; varying float vA; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); float d = -mv.z;
        float tw = 0.55 + 0.45 * sin(uTime * 3.1 + position.x * 3.7 + position.z * 2.3);
        vA = aOn * tw * (1.0 - smoothstep(22.0, 40.0, d)); vC = aCol;
        gl_PointSize = aOn * clamp(uPx * 90.0 / max(d, 0.8), 3.0, 46.0) * (0.75 + tw * 0.4); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
      void main(){ vec2 c = gl_PointCoord - 0.5; float s = max(0.0, 1.0 - abs(c.x) * 14.0) * smoothstep(0.5, 0.0, abs(c.y)) + max(0.0, 1.0 - abs(c.y) * 14.0) * smoothstep(0.5, 0.0, abs(c.x));
        float core = smoothstep(0.22, 0.0, length(c)); gl_FragColor = vec4(vC * (s * 0.8 + core) * vA, 1.0); }`}),o=new gs(r,a);return o.frustumCulled=!1,o.renderOrder=8,n.add(o),{mat:a,set(l){let c=Math.min(e,l.length);for(let h=0;h<e;h++){let d=l[h];h<c?(t[h*3]=d.x,t[h*3+1]=d.y+.15,t[h*3+2]=d.z,i[h]=d.taken?0:1,s[h*3]=d.glint[0],s[h*3+1]=d.glint[1],s[h*3+2]=d.glint[2]):i[h]=0}r.attributes.position.needsUpdate=r.attributes.aOn.needsUpdate=r.attributes.aCol.needsUpdate=!0,r.setDrawRange(0,c)},hide(l){i[l]=0,r.attributes.aOn.needsUpdate=!0}}}function Pp(n){let e=new gi(900,900,1,1);e.rotateX(Math.PI/2);let t=new Vt({uniforms:{uTime:Wt.uTime,uCaus:Wt.uCaus,uFog:{value:new We},uBright:{value:1}},side:Bt,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime, uBright; uniform sampler2D uCaus; uniform vec3 uFog; varying vec3 vW;
      void main(){
        vec3 V = vW - cameraPosition; float d = length(V); V /= d;
        float up = clamp(V.y, 0.0, 1.0);
        float rip = texture2D(uCaus, vW.xz * 0.05 + vec2(uTime * 0.02, uTime * 0.012)).r + texture2D(uCaus, vW.xz * 0.031 - vec2(uTime * 0.015, -uTime * 0.02)).r;
        float win = smoothstep(0.6, 0.78, up);
        vec3 sky = vec3(0.78, 0.97, 1.0) * (0.85 + rip * 0.5);
        vec3 refl = vec3(0.05, 0.3, 0.38) * (0.8 + rip * 0.4);
        vec3 c = mix(refl, sky, win) * uBright;
        float f = 1.0 - exp(-d * 0.012);
        gl_FragColor = vec4(mix(c, uFog, f), 1.0);
        #include <colorspace_fragment>
      }`}),i=new ct(e,t);return n.add(i),{mesh:i,mat:t}}function Lp(n){let e=null,t=!0,i=0,s=1,r=1,a={tDiffuse:{value:null},uTime:Wt.uTime,uDeep:{value:0},uWarp:{value:1},uHurt:{value:0}},o=new Vt({uniforms:a,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uDeep, uWarp, uHurt; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv + vec2(sin(vUv.y * 18.0 + uTime * 1.3), cos(vUv.x * 15.0 + uTime * 1.1)) * 0.0012 * uWarp;
        vec3 c = texture2D(tDiffuse, uv).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 1.05 - uDeep * 0.25);
        c = c * mix(vec3(0.96, 1.02, 1.03), vec3(0.85, 1.0, 1.12), uDeep) + mix(vec3(0.0, 0.012, 0.02), vec3(0.0, 0.008, 0.02), uDeep);
        c = c / (1.0 + c * 0.18) * 1.12;
        vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * (0.75 + uDeep * 0.5);
        c += (h(vUv * 517.0 + fract(uTime)) - 0.5) * 0.018;
        c = mix(c, c * vec3(1.25, 0.6, 0.6), uHurt * smoothstep(0.15, 0.55, length(q)));
        gl_FragColor = vec4(max(c, 0.0), 1.0);
        #include <colorspace_fragment>
      }`}),l=new dt;l.setAttribute("position",new je([-1,-1,0,3,-1,0,-1,3,0],3)),l.setAttribute("uv",new je([0,0,2,0,0,2],2));let c=new ct(l,o);c.frustumCulled=!1;let h=new fs;h.add(c);let d=new bs(-1,1,1,-1,0,1);function u(){e&&e.dispose(),e=new wn(s,r,{samples:i,colorSpace:tn,type:cn,depthBuffer:!0}),a.tDiffuse.value=e.texture}return{uniforms:a,setSize(f,g){s=Math.max(1,Math.round(f)),r=Math.max(1,Math.round(g)),t&&(e?e.setSize(s,r):u())},configure(f,g){t=f,f&&(!e||i!==g)&&(i=g,u()),!f&&e&&(e.dispose(),e=null)},get enabled(){return t},render(f,g){if(!t){n.setRenderTarget(null),n.render(f,g);return}n.setRenderTarget(e),n.render(f,g),n.setRenderTarget(null),n.render(h,d)}}}function Np(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let g=Dp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Dp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Et(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let _=h.getComponent(u,g);o.setComponent(u+d,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Up=new lt,S1=new Ot,Gv=new xn,Fp=new N,Vv=new N,ji=new We,Wv=new N;function Op(n){let e=n.index?n.toNonIndexed():n;e!==n&&n.dispose();for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e.attributes.normal||e.computeVertexNormals(),e.clearGroups(),e}function Mu(n,e,t=.08,i=0){let s=n.attributes.position.count,r=new Float32Array(s*3),a=n.attributes.position;ji.set(e);for(let o=0;o<s;o+=3){let l=Math.sin(a.getX(o)*12.9898+a.getY(o)*78.233+a.getZ(o)*37.719)*43758.5453,c=1+(l-Math.floor(l)-.5)*2*t;for(let h=0;h<3&&o+h<s;h++){let d=ji.r*c,u=ji.g*c,f=ji.b*c;if(i){let g=a.getY(o+h),_=a.getZ(o+h),m=Math.floor(g/i+Math.floor(_/3.1)*.5),p=m%2?.8:1.06,v=Math.max(0,1-g/1.8)*.55;d*=p*(1-v*.45),u*=p*(1+v*.2),f*=p*(1-v*.3)}r[(o+h)*3]=d,r[(o+h)*3+1]=u,r[(o+h)*3+2]=f}}return n.setAttribute("color",new Et(r,3)),n}var vu=n=>new Ot().setFromEuler(Gv.set(n[0],n[1],n[2])),Rn=class{constructor(){this.g=[],this.col=[],this.items=[],this.eels=[],this.pockets=[]}mark(){return{g:this.g.length,c:this.col.length,i:this.items.length,e:this.eels.length,p:this.pockets.length}}add(e,t,i=[0,0,0],s=[0,0,0],r=[1,1,1],a=.08,o=0){let l=Op(e);return Up.compose(Vv.set(i[0],i[1],i[2]),vu(s),Fp.set(r[0],r[1],r[2])),l.applyMatrix4(Up),Mu(l,t,a,o),this.g.push(l),this}box(e,t,i,s,r,a=[0,0,0],o=!0,l){return this.add(new It(e,t,i),s,r,a,[1,1,1],l),o&&this.col.push({t:2,c:new N(...r),h:new N(e/2,t/2,i/2),q:vu(a)}),this}cyl(e,t,i,s,r,a,o=[0,0,0],l=!0,c){if(this.add(new Pt(e,t,i,s),r,a,o,[1,1,1],c),l){let h=new N(0,i/2,0).applyQuaternion(vu(o)),d=new N(...a);this.col.push({t:1,a:d.clone().sub(h),b:d.clone().add(h),r:Math.max(e,t)})}return this}ball(e,t,i,s=[1,1,1],r=!0,a=1,o=[0,0,0]){return this.add(new Pn(e,a),t,i,o,s),r&&this.col.push({t:0,c:new N(...i),r:e*Math.min(s[0],s[1],s[2])}),this}item(e,t,i){return this.items.push({kind:e,p:new N(...t),...i}),this}eel(e,t){return this.eels.push({p:new N(...e),d:new N(...t).normalize()}),this}pocket(e,t){return this.pockets.push({p:new N(...e),r:t}),this}transform(e,t){let i=new Ot;t.decompose(Wv,i,Fp);for(let s=e.g;s<this.g.length;s++)this.g[s].applyMatrix4(t);for(let s=e.c;s<this.col.length;s++){let r=this.col[s];r.t===0?r.c.applyMatrix4(t):r.t===1?(r.a.applyMatrix4(t),r.b.applyMatrix4(t)):(r.c.applyMatrix4(t),r.q.premultiply(i))}for(let s=e.i;s<this.items.length;s++)this.items[s].p.applyMatrix4(t);for(let s=e.e;s<this.eels.length;s++)this.eels[s].p.applyMatrix4(t),this.eels[s].d.applyQuaternion(i);for(let s=e.p;s<this.pockets.length;s++)this.pockets[s].p.applyMatrix4(t)}build(){if(!this.g.length)return null;let e=Np(this.g);for(let t of this.g)t.dispose();return this.g=[],e.computeBoundingSphere(),e}};function Bp(n,e,t,i={}){let s=i.st||16,r=i.rg||8,a=[],o=[],l=_=>(_<.62?.8+.2*Math.sin(_/.62*Math.PI/2):Math.pow(Math.cos((_-.62)/.38*Math.PI/2),.75))*e/2,c=_=>t+.5*Math.pow(2*_-1,2)*t*.35,h=_=>_>.8?(_-.8)*t*1.6:_<.06?(.06-_)*t*2:0;for(let _=0;_<=s;_++){let m=_/s,p=-n/2+m*n,v=Math.max(l(m),.04),y=c(m),M=h(m);for(let A=0;A<=r;A++){let T=-Math.PI/2+Math.PI*A/r;a.push(v*Math.sin(T),y-(y-M)*Math.pow(Math.cos(T),.65),p)}}let d=(_,m)=>_*(r+1)+m,u=i.breach;for(let _=0;_<s;_++)for(let m=0;m<r;m++)u&&_>=u[0]&&_<u[1]&&m>=u[2]&&m<u[3]&&(_*7+m*3)%5!==0||o.push(d(_,m),d(_+1,m),d(_+1,m+1),d(_,m),d(_+1,m+1),d(_,m+1));let f=a.length/3;a.push(0,c(0)*.7,-n/2);for(let _=0;_<r;_++)o.push(f,d(0,_+1),d(0,_));let g=new dt;return g.setAttribute("position",new je(a,3)),g.setIndex(o),g.computeVertexNormals(),{geo:g,half:l,sheer:c}}function Xv(n,e,t,i=.25,s=16){let r=[],a=[];for(let l=0;l<=s;l++){let c=l/s,h=-n/2+c*n,d=Math.max(e(c)-.05,.02),u=t(c)-i;r.push(-d,u,h,d,u,h)}for(let l=0;l<s;l++)a.push(l*2,l*2+2,l*2+1,l*2+1,l*2+2,l*2+3);let o=new dt;return o.setAttribute("position",new je(r,3)),o.setIndex(a),o.computeVertexNormals(),o}function zp(n,e,t){let i=$t(t),s=10,r=12,a=[],o=[];for(let h=0;h<=r;h++)for(let d=0;d<=s;d++){let u=d/s,f=h/r,g=h===0||d===0||d===s?(i()-.5)*.25:0;a.push((u-.5)*n*(1-f*.15)+g,-f*e+(h===r?-i()*e*.2:0),Math.sin(u*Math.PI)*.6*(1-f*.5))}let l=[[i(),.3+i()*.5,.18+i()*.12],[i(),i(),.12+i()*.1],[.5+(i()-.5)*.6,.85,.25]];for(let h=0;h<r;h++)for(let d=0;d<s;d++){let u=(d+.5)/s,f=(h+.5)/r;if(l.some(([_,m,p])=>Math.hypot(u-_,(f-m)*1.2)<p+i()*.05)||h===r-1&&i()<.4)continue;let g=h*(s+1)+d;o.push(g,g+s+1,g+1,g+1,g+s+1,g+s+2)}let c=new dt;return c.setAttribute("position",new je(a,3)),c.setIndex(o),c.computeVertexNormals(),c}function kp(n,e){let t=$t(e),i=22,s=6.4,r=4.2,a=Bp(i,s,r,{breach:[5,9,1,4]});n.add(a.geo,6964264,[0,0,0],[0,0,0],[1,1,1],.12,.42),n.add(Xv(i,a.half,a.sheer),8018490,[0,0,0],[0,0,0],[1,1,1],.18);for(let o=-3;o<=3;o++)n.add(new It(.05,.03,i*.86),4073492,[o*.8,a.sheer(.5)-.24,.3],[0,0,0],[1,1,1],.1);n.col.push({t:2,c:new N(0,1.95,0),h:new N(2.9,2.05,10.2),q:new Ot});for(let o=0;o<4;o++){let l=-i/2+(5.5+o)*(i/16);n.add(new vs(2.9,.12,4,10,Math.PI),4861468,[0,2.4,l],[0,0,Math.PI],[.98,.85,1],.1)}n.box(5,1.7,5.2,6965808,[0,a.sheer(.12)+.6,-7.6]);for(let o=-1;o<=1;o++)n.box(.8,.6,.1,1054748,[o*1.5,a.sheer(.12)+.8,-10.25],[0,0,0],!1);n.box(4.4,1.1,3.4,6965808,[0,a.sheer(.85)+.2,7.6]);for(let o of[-1,1])n.box(.15,.5,13,5124640,[o*2.9,a.sheer(.5)+.05,.5],[0,0,0],!1);return n.cyl(.18,.25,9.5,7,4862496,[.4,4+4.7,5.2],[.05,0,-.13]),n.cyl(.08,.1,6.5,5,4862496,[.95,11.4,5.4],[0,0,Math.PI/2-.25],!1),n.cyl(.24,.3,4.2,7,4862496,[0,4+2.1,0]),n.add(new Fn(.26,.9,5),6965802,[.05,8.6,0],[.2,0,.3]),n.cyl(.17,.22,7.2,7,4862496,[-.3,4+3.5,-5.4],[-.06,0,.08]),n.cyl(.07,.09,4.2,5,4862496,[.6,9.8,-5.2],[.3,.2,Math.PI/2+.5],!1),n.cyl(.15,.08,5,5,4862496,[0,a.sheer(1)+.6,i/2+1.6],[Math.PI/2-.35,0,0]),n.box(1.1,.8,.8,6045734,[1.2,a.sheer(.4)-.1,-2],[0,.4,0]),n.cyl(.45,.45,1,8,5913634,[-1.5,a.sheer(.45)+.25,2.5]),n.item("bell",[.6,a.sheer(.85)+1.1,7.2]),n.item("chest",[-.8,a.sheer(.3)+0,-4]),n.item("compass",[.5,a.sheer(.12)+1.75,-8]),n.item("coins",[1.6,a.sheer(.55),1.2]),n.item("coins",[0,.9,-2.6]),n.eel([-2.9,1.6,-.6],[-1,0,0]),{L:i,B:s,D:r,sail:[[.4,11,5.4,5.6,4.8],[-.2,9.4,-5.3,4.2,3.8]],tops:[[.6,14,5.2],[0,8.6,0],[-.1,11.2,-5.6]]}}function Hp(n,e,t){let[i,s,r]=e;n.cyl(.16,.2,6.5,7,4534302,[i,s+.2,r],[Math.PI/2,t()*3,.1]),n.cyl(.18,.26,2.2,8,2764078,[i+3,s+.25,r-2],[Math.PI/2,0,.4]),n.cyl(.18,.26,2.2,8,2764078,[i-2,s+.25,r+3],[Math.PI/2,0,1.6]),n.cyl(.4,.4,1,8,5913634,[i+1.5,s+.4,r+1.5],[.2,0,Math.PI/2])}function Gp(n,e){let t=$t(e),i=new pr;i.moveTo(-4.6,0),i.lineTo(-4.6,-14),i.lineTo(-3,-19),i.lineTo(0,-21.5),i.lineTo(3,-19),i.lineTo(4.6,-14),i.lineTo(4.6,0),i.lineTo(-4.6,0);let s=a=>new Ra(i,{depth:a,bevelEnabled:!1,curveSegments:1});n.add(s(3.2),6957596,[0,0,0],[-Math.PI/2,0,0],[1,1,1],.2),n.add(s(3.8),2898500,[0,3.2,0],[-Math.PI/2,0,0],[1,1,1],.16),n.col.push({t:2,c:new N(0,3.5,7.5),h:new N(4.6,3.5,7.5),q:new Ot}),n.col.push({t:2,c:new N(0,3.5,17),h:new N(2.6,3.5,3.5),q:new Ot});for(let a=0;a<6;a++)n.box(1.4+t()*1.2,.8+t()*2.5,.4,a%2?2898500:6957596,[-4+a*1.6,.5+t()*5.5,-.1-t()*.6],[t()*.4,0,t()*.5],!1);let r=[11027246,3105445,12616746,4031573,9080724];for(let a=0;a<2;a++)for(let o=0;o<2;o++)t()<.25||n.box(2.5,2.5,6,r[(a*2+o+e)%5],[-1.4+o*2.8,7+1.25+a*2.5*0,3.5+a*6.3],[0,(t()-.5)*.15,0]);return n.box(7,.6,3.6,3818056,[0,7.3,15.5]),n.box(5.5,1.6,3,2898500,[0,7.8,18.6]),n.cyl(.25,.3,7,8,9067050,[0,10.5,13],[0,0,0]),n.cyl(.14,.14,8,6,9067050,[2.2,12,10.5],[.9,0,-.3],!1),n.item("chest",[3.2,7.2,11.2]),n.item("gem",[-3.5,7.1,12.8]),n.eel([4.62,2.2,9],[1,0,0]),{}}function Vp(n,e){let t=$t(e+3);n.box(9.2,3.2,20,6957596,[0,1.6,-10],[0,0,0],!1,.2),n.box(9.2,3.8,20,2898500,[0,5.1,-10],[0,0,0],!1,.16),n.col.push({t:2,c:new N(0,3.5,-10),h:new N(4.6,3.5,10),q:new Ot}),n.box(7,.6,.4,2898500,[0,6.6,-.1],[.3,0,0],!1);for(let i=0;i<3;i++){let s=8-i*.8;n.box(s,2.4,6-i*.6,i===2?13223092:12170146,[0,8.2+i*2.4,-15]),n.box(s+.02,.6,.12,791576,[0,8.5+i*2.4,-11.9+i*.3],[0,0,0],!1)}n.box(9.6,.25,2.2,12170146,[0,14,-13.4],[0,0,0],!1),n.cyl(1.1,1.3,4.5,10,2763306,[0,15.4,-17.5],[-.12,0,0]),n.box(2.3,.3,2.4,12077616,[0,17.5,-17.8],[-.12,0,0],!1),n.box(1.6,1,4.5,14053434,[5.3,10.5,-14],[0,0,.3],!1),n.cyl(.5,.6,1.4,8,9071162,[0,1.8,-20.6],[Math.PI/2,0,0],!1);for(let i=0;i<4;i++)n.box(.5,2.2,.15,10123840,[0,1.8,-21.1],[.2,0,i*Math.PI/2+.3],!1);n.box(.3,3,1.8,3811876,[0,2.2,-22.4]);for(let i=0;i<2;i++)n.box(2.5,2.5,6,[3105445,12616746][i],[-1.4+i*2.8,8.25,-5.5],[0,(t()-.5)*.2,0]);return n.item("compass",[0,13.65,-13.6]),n.item("bell",[-2.6,9.6,-12.2]),n.item("coins",[1.5,7.1,-2.2]),{}}function Wp(n,e,t){n.box(2.5,2.5,6,e,[0,1.25,0],[0,0,0],!0,.12);for(let i=-2;i<=2;i++)n.box(2.55,2.3,.08,e,[0,1.25,i*1.2],[0,0,0],!1,.2);t&&(n.box(.08,2.3,1.2,e,[-1,1.25,3.6],[0,-1.1,0],!1),n.box(1.9,1.9,.05,658960,[0,1.25,3.01],[0,0,0],!1))}function Xp(n,e){n.cyl(1.3,1.3,11,12,12894120,[0,1.3,0],[Math.PI/2,0,0],!0,.1),n.cyl(.55,1.3,3,12,12894120,[0,1.3,7],[Math.PI/2,0,0],!1,.1),n.ball(.56,3817280,[0,1.3,8.5],[1,1,.8],!1),n.cyl(1.3,.35,6,12,12894120,[0,1.3+.35,-8.5],[Math.PI/2,0,0],!1,.1),n.col.push({t:1,a:new N(0,1.3,-10.5),b:new N(0,1.3,8),r:1.3}),n.box(2.64,.35,11.2,3108723,[0,1.3,0],[0,0,0],!1);for(let i=0;i<6;i++)for(let s of[-1,1])n.box(.1,.4,.55,857110,[s*1.27,1.3+.45,-4+i*1.4],[0,0,0],!1);n.box(1.8,.5,.9,857110,[0,1.3+.95,6.3],[.5,0,0],!1),n.box(10,.35,3.2,12170396,[5.6,.6,1.2],[0,0,.05],!0),n.box(1.5,.35,2.8,12170396,[-1.9,.6,1.2],[0,0,-.1],!1),n.cyl(.7,.6,3.4,10,9213078,[4.6,.9,2.2],[Math.PI/2,0,0]),n.cyl(.2,.3,.5,8,3815994,[4.6,.9,4.1],[Math.PI/2,0,0],!1);for(let i=0;i<3;i++)n.box(.28,1.5,.08,2763306,[4.6,.9,4.25],[.15,0,i*et/3+.4],!1);return n.box(.3,2.8,2.4,12894120,[0,1.3+2,-10.4],[-.35,0,0]),n.box(6.2,.22,1.7,12170396,[0,1.3+.5,-10.6],[0,0,.04],!1),n.box(.32,.9,1.2,3108723,[0,1.3+3,-11],[-.35,0,0],!1),n.item("compass",[0,1.3+.1,5.2]),n.item("chest",[0,1.3-.55,-3]),n.item("coins",[7.5,.95,1.5]),n.eel([-1.28,1.3*.8,-6],[-1,0,0]),{}}function qp(n,e){let[t,i,s]=e;n.box(8,.35,3,12170396,[t,i+.35,s],[.12,.7,.18],!0),n.cyl(.7,.6,3.2,10,9213078,[t+1.2,i+.8,s+.4],[Math.PI/2,.7,.3])}function Yp(n,e){let t=$t(e),i=9143924,s=7240286;n.box(16,1.2,16,i,[0,.4,0]),n.box(12,1,12,9736060,[0,1.5,0]),n.box(8,.8,8,i,[0,2.4,0]);for(let r=0;r<8;r++){let a=r/8*et,o=Math.cos(a)*7,l=Math.sin(a)*7,c=t()<.35?1.5+t()*2:5.5;if(r===3){n.cyl(.55,.55,5.2,9,i,[o+2.6,1.6,l+1.2],[Math.PI/2,a,0]);continue}n.cyl(.55,.6,c,9,r%3?i:s,[o,1+c/2,l]),n.box(1.6,.5,1.6,10130820,[o,1+c+.25,l],[0,a,0],!1),c>5&&r%2===0&&n.box(4.6,.6,1.2,10130820,[Math.cos(a+.4)*7.2,1+c+.8,Math.sin(a+.4)*7.2],[0,-a-.4+Math.PI/2,0],!1)}n.ball(2.2,9407094,[0,4.9,-1.2],[1,1.25,.95],!0,1),n.box(.7,1.4,.8,9078130,[0,5,.9],[.25,0,0],!1),n.box(2.8,.4,.7,8222822,[0,6,.65],[0,0,0],!1);for(let r of[-1,1])n.box(.7,.3,.2,1185300,[r*.8,5.6,.92],[0,0,0],!1);return n.box(1.6,.25,.4,2761760,[0,4,.9],[0,0,0],!1),n.box(1.2,5,1.2,i,[-2.2,3.5,7.8]),n.box(1.2,5,1.2,i,[2.2,3.5,7.8]),n.box(6,1,1.4,9736060,[0,6.4,7.8]),n.item("idol",[0,2.85,2.2]),n.item("amphora",[5.2,2,-4.5]),n.item("amphora",[-5.6,1,5.4]),n.item("coins",[-2.6,2.85,-2.6]),n.item("chest",[3.4,1,6.3]),{}}function $p(){let n=new Rn,e=Bp(9,3.2,1.6,{st:12,rg:6});n.add(e.geo,15262416,[0,-1.15,0],[0,0,0],[1,1,1],.05),n.add(new It(3.2,.08,8.6),2837082,[0,-.2,0],[0,0,0],[.98,1,1]),n.box(2.2,1.4,2.6,14472900,[0,.9,-.6],[0,0,0],!1),n.box(.5,1.2,.5,2763306,[0,-.6,-4.8],[0,0,0],!1),n.box(.15,.9,.12,6975604,[0,-1.4,-4.9],[0,0,0],!1);for(let s=0;s<5;s++)n.box(.7,.06,.06,12106942,[1.7,-.3-s*.35,-1.5],[0,0,0],!1);let t=n.build();return new ct(t,new Bn({vertexColors:!0}))}function Zp(){let n=new Rn;return n.ball(.7,16742954,[0,0,0],[1,.8,1],!1,1),n.box(.08,1,.08,2236962,[0,-1,0],[0,0,0],!1),n.build()}function Jp(){let n=new Rn;n.box(1.6,.12,1.6,2767424,[0,.06,0],[0,0,0],!1);for(let[e,t]of[[-.75,-.75],[.75,-.75],[.75,.75],[-.75,.75]])n.box(.08,1.1,.08,16756784,[e,.6,t],[0,0,0],!1);for(let e of[.55,1.1])n.box(1.6,.06,.06,16756784,[0,e,-.75],[0,0,0],!1),n.box(1.6,.06,.06,16756784,[0,e,.75],[0,0,0],!1),n.box(.06,.06,1.6,16756784,[-.75,e,0],[0,0,0],!1),n.box(.06,.06,1.6,16756784,[.75,e,0],[0,0,0],!1);return n.ball(.35,16742954,[0,1.6,0],[1,1,1],!1,1),n.build()}var Kn={coins:{name:"Coin purse",value:14,kg:1,glint:[1,.85,.4],desc:"A rotted purse spilling old coins."},gem:{name:"Gemstone",value:32,kg:.5,glint:[1,.5,.7],desc:"Cut stones that still catch the light."},compass:{name:"Brass compass",value:40,kg:1.5,glint:[1,.8,.5],desc:"Its needle still swings north."},bell:{name:"Ship's bell",value:70,kg:5,glint:[1,.75,.4],desc:"Green with age, the name worn away."},figurehead:{name:"Figurehead",value:150,kg:9,glint:[1,.9,.7],desc:"A carved woman with a sea-star crown."},chest:{name:"Sealed chest",value:120,kg:5,glint:[1,.85,.3],desc:"Iron-banded and locked. Bring a crowbar."},pearl:{name:"Pearl",value:55,kg:.3,glint:[.9,.95,1],desc:"From a giant clam in the sunken garden."},amphora:{name:"Amphora",value:38,kg:4,glint:[1,.7,.5],desc:"A clay jar, sealed with pitch."},idol:{name:"Jade idol",value:110,kg:2.5,glint:[.5,1,.7],desc:"A small green figure from the drowned terrace."}};function Kp(n){let e=new Rn;switch(n){case"coins":e.add(new Pt(.3,.34,.16,8),5914662,[0,.08,0]);for(let t=0;t<5;t++)e.add(new Pt(.1,.1,.03,8),15909955,[Math.cos(t*2.1)*.25,.17+t*.02,Math.sin(t*2.1)*.25],[.3*t,0,.4]);break;case"gem":e.add(new Li(.22,0),16777215,[0,.25,0],[0,0,0],[1,1.3,1],.2),e.add(new Li(.13,0),16777215,[.25,.14,.1],[.5,0,.3]);break;case"compass":e.add(new Pt(.28,.28,.12,12),13144110,[0,.06,0]),e.add(new Pt(.22,.22,.02,12),15393480,[0,.13,0]),e.add(new It(.34,.02,.04),11545120,[0,.15,0],[0,.6,0]);break;case"bell":e.add(new ys([[0,.75],[.12,.74],[.2,.6],[.26,.3],[.36,.06],[.4,0]].map(([t,i])=>new Me(t,i)),10),8358474,[0,0,0],[0,0,0],[1,1,1],.18),e.add(new vs(.08,.03,4,8),6975544,[0,.8,0]);break;case"figurehead":e.add(new Pt(.3,.42,1.25,8),4613770,[0,.36,-.05],[Math.PI/2-.15,0,0],[1,1,.8],.15),e.add(new It(.72,.16,.26),4613770,[0,.62,.1],[.1,0,0]),e.add(new Pn(.27,1),14208180,[0,.42,.72],[0,0,0],[.9,1,1]),e.add(new Pn(.29,1),4861984,[0,.47,.6],[0,0,0],[1,.95,1]),e.add(new vs(.22,.05,4,10),14198848,[0,.47,.84],[.3,0,0]);for(let t=0;t<5;t++){let i=-1+t*.5;e.add(new Fn(.05,.16,4),14198848,[Math.sin(i)*.22,.47+Math.cos(i)*.22,.9],[Math.PI/2-.3+i*.2,0,-i])}e.add(new Pt(.42,.42,.3,8),6964264,[0,.4,-.78],[Math.PI/2,0,0],[1,1,1],.12);break;case"chest":e.add(new It(.95,.55,.62),6964262,[0,.28,0]),e.add(new Pt(.31,.31,.95,8,1,!1,0,Math.PI),8015402,[0,.55,0],[0,0,Math.PI/2]);for(let t of[-.32,.32])e.add(new It(.08,.9,.66),3815992,[t,.42,0]);e.add(new It(.14,.16,.06),13672512,[0,.48,.33]);break;case"pearl":e.add(new Pn(.16,2),16052458,[0,.16,0],[0,0,0],[1,1,1],.02);break;case"amphora":e.add(new ys([[0,0],[.12,.02],[.28,.3],[.3,.55],[.16,.85],[.1,.98],[.14,1.05]].map(([t,i])=>new Me(t,i)),9),11034682,[0,0,0],[.9,.3,0],[1,1,1],.14);break;case"idol":e.add(new It(.4,.12,.3),3050074,[0,.06,0]),e.add(new Pt(.14,.18,.5,6),3842154,[0,.37,0]),e.add(new Pn(.17,0),4633722,[0,.75,0]),e.add(new It(.5,.08,.1),3050074,[0,.5,0]);break}return e.build()}function Qp(){let n=new Rn,e=9;for(let t=0;t<e;t++){let i=t/e,s=t%2?1:-1;n.add(new gi(.032,1/e+.005),5925410,[0,i+.5/e,0],[0,0,0],[1,1,1],.05),t>0&&n.add(new gi(.11,.16),8030762,[s*.06,i+.06,0],[0,s*.6,s*.5],[1,1,1],.15)}return n.add(new Pn(.03,0),9079344,[0,1.01,0]),n.build()}function jp(){let n=[],e=$t(3);for(let s=0;s<6;s++){let r=e()*et,a=e()*.12,o=Math.cos(r)*a,l=Math.sin(r)*a,c=.025+e()*.015,h=.6+e()*.4,d=(e()-.5)*.3,u=(e()-.5)*.3,f=Math.cos(r+1.6)*c,g=Math.sin(r+1.6)*c;n.push(o-f,0,l-g,o+f,0,l+g,o+d*.5+f*.5,h*.55,l+u*.5+g*.5),n.push(o-f,0,l-g,o+d*.5+f*.5,h*.55,l+u*.5+g*.5,o+d*.5-f*.5,h*.55,l+u*.5-g*.5),n.push(o+d*.5-f*.5,h*.55,l+u*.5-g*.5,o+d*.5+f*.5,h*.55,l+u*.5+g*.5,o+d,h,l+u)}let t=new dt;t.setAttribute("position",new je(n,3)),t.computeVertexNormals();let i=t.attributes.normal;for(let s=0;s<i.count;s++)i.setXYZ(s,i.getX(s)*.3,1,i.getZ(s)*.3);return Mu(t,7311162,.2),t}function em(n,e){let t=new Rn,i=$t(e);if(n===0){let s=(r,a,o,l,c,h,d,u)=>{if(t.add(new Pt(c*.7,c,l,5),16777215,[r+Math.sin(h)*Math.cos(d)*l/2,a+Math.cos(h)*l/2,o+Math.sin(h)*Math.sin(d)*l/2],[Math.sin(d)*h,0,-Math.cos(d)*h]),u>0)for(let f=0;f<2;f++)s(r+Math.sin(h)*Math.cos(d)*l,a+Math.cos(h)*l,o+Math.sin(h)*Math.sin(d)*l,l*.72,c*.7,h+.45+i()*.3,d+f*Math.PI+i(),u-1)};s(0,0,0,.45,.09,0,0,3)}else if(n===1)t.add(new Pn(.5,2),16777215,[0,.15,0],[0,0,0],[1,.6,1],.25);else if(n===2)t.add(new Pi(.6,9,0,Math.PI),16777215,[0,.05,0],[0,0,0],[1,1.2,1],.2),t.add(new Pi(.6,9,0,Math.PI),16777215,[0,.05,0],[0,Math.PI,0],[1,1.2,1],.2);else for(let s=0;s<6;s++){let r=i()*et,a=i()*.25,o=.3+i()*.5;t.add(new Pt(.07,.06,o,6,1,!0),16777215,[Math.cos(r)*a,o/2,Math.sin(r)*a],[i()*.2,0,i()*.2])}return t.build()}function tm(){let n=new Rn;n.add(new Pt(.025,.05,1,5),1714736,[0,.5,0]),n.add(new Pn(.1,1),16777215,[0,1.04,0],[0,0,0],[1,1.4,1],.05);for(let e=0;e<3;e++){let t=e*2.1;n.add(new Pt(.012,.02,.5,4),1451564,[Math.cos(t)*.12,.3,Math.sin(t)*.12],[Math.sin(t)*.5,0,-Math.cos(t)*.5]),n.add(new Pn(.05,0),13421772,[Math.cos(t)*.24,.53,Math.sin(t)*.24])}return n.build()}function nm(){let n=new Rn;return n.add(new Li(.3,0),16777215,[0,.5,0],[0,0,0],[.5,2.2,.5],.1),n.add(new Li(.2,0),14540253,[.22,.3,.05],[0,0,-.5],[.5,2,.5],.1),n.add(new Li(.16,0),14540253,[-.2,.25,-.1],[.3,0,.6],[.5,2,.5],.1),n.build()}function Su(n){let e=new Pn(1,2),t=e.attributes.position,i=vc(n),s=new Map;for(let r=0;r<t.count;r++){let a=t.getX(r),o=t.getY(r),l=t.getZ(r),c=`${a.toFixed(3)},${o.toFixed(3)},${l.toFixed(3)}`,h=s.get(c);h===void 0&&(h=1+i.fbm(a*1.7+l*.6+3,o*1.7-l*.9,3)*.32,s.set(c,h)),t.setXYZ(r,a*h,o*h*.85,l*h)}return e.computeVertexNormals(),Mu(Op(e),7235420,.22)}function im(){let n=y=>new Bn({color:y}),e=n(2899018),t=n(16747050),i=n(13159632),s=n(1844264),r=n(10479864),a=n(15909424),o=n(1447962),l=new Ht,c=new Ht;l.add(c);let h=(y,M,A,T,x,E=0,U=0,P=0,H=c)=>{let q=new ct(y,M);return q.position.set(A,T,x),q.rotation.set(E,U,P),H.add(q),q};h(new xs(.2,.5,4,8),e,0,0,0,Math.PI/2),h(new It(.44,.1,.5),t,0,-.1,.05),h(new xs(.11,.45,4,8),i,0,.24,-.02,Math.PI/2),h(new Pt(.118,.118,.12,10),t,0,.24,.12,Math.PI/2),h(new It(.46,.2,.34),t,0,.06,.12),h(new zt(.035,6,4),n(3355443),0,.24,.32);let d=h(new zt(.15,10,8),s,0,.06,.5);h(new It(.22,.1,.06),r,0,.02,.13,0,0,0,d),h(new It(.08,.07,.07),n(14540253),0,.14,.11,0,0,0,d);let u=h(new Pi(.03,8),new qn({color:16774344}),0,.14,.15,0,0,0,d),f=(y,M,A,T,x,E)=>{let U=new Ht;return U.position.set(y,M,A),c.add(U),h(new xs(x,T,3,6),E,0,0,-T/2-x,Math.PI/2,0,0,U),U},g=f(-.1,-.02,-.38,.55,.08,e),_=f(.1,-.02,-.38,.55,.08,e);for(let y of[g,_]){let M=new ct(new It(.22,.025,.46),a);M.position.set(0,-.02,-.94),y.add(M);let A=new ct(new It(.15,.09,.16),o);A.position.set(0,-.01,-.72),y.add(A);let T=new ct(new It(.17,.165,.05),t);T.position.set(0,0,-.3),y.add(T)}let m=f(-.24,.02,.22,.38,.06,e),p=f(.24,.02,.22,.38,.06,e);m.rotation.set(.2,.25,0),p.rotation.set(.2,-.25,0);let v=h(new zt(.16,8,6),n(9071162),.22,-.12,-.2);return v.scale.set(.8,.9,1.1),l.traverse(y=>{y.isMesh&&(y.castShadow=!1)}),{root:l,body:c,head:d,legL:g,legR:_,armL:m,armR:p,bag:v,lampGlow:u}}function sm(){let n=new Rn;n.add(new zt(.5,8,5),16777215,[0,0,0],[0,0,0],[.12,.24,.5],.05);let e=new dt;return e.setAttribute("position",new je([0,0,-.2,0,.16,-.42,0,-.16,-.42],3)),e.computeVertexNormals(),n.add(e,14540253,[0,0,0]),n.add(new zt(.03,4,3),1118481,[.05,.04,.17]),n.add(new zt(.03,4,3),1118481,[-.05,.04,.17]),n.build()}function rm(){let n=[];for(let r=0;r<=8;r++){let a=r/8;n.push(new Me(Math.sin(a*Math.PI*.5)*.55*(1-.15*a),Math.cos(a*Math.PI*.5)*.45))}n.push(new Me(.4,-.04));let e=new ys(n,14),t=[],i=$t(8);for(let r=0;r<10;r++){let a=r/10*et,o=.25+i()*.2,l=1.2+i()*1.4,c=Math.cos(a)*o,h=Math.sin(a)*o,d=0;for(let u=0;u<6;u++){let f=d-l/6,g=c*.96,_=h*.96;t.push(c,d,h,g,f,_),c=g,d=f,h=_}}let s=new dt;return s.setAttribute("position",new je(t,3)),{bell:e,ten:s}}function am(n=14,e=7){let t=new dt,i=n*e;t.setAttribute("position",new Et(new Float32Array(i*3),3)),t.setAttribute("normal",new Et(new Float32Array(i*3),3));let s=new Float32Array(i*3);ji.set(4872746);for(let a=0;a<n;a++)for(let o=0;o<e;o++){let l=Math.cos(o/e*et)<-.3,c=l?1.6:1+(a*7+o*3)%5*.06,h=(a*e+o)*3;s[h]=ji.r*c,s[h+1]=ji.g*c,s[h+2]=ji.b*c*(l?1.4:1)}t.setAttribute("color",new Et(s,3));let r=[];for(let a=0;a<n-1;a++)for(let o=0;o<e;o++){let l=a*e+o,c=a*e+(o+1)%e,h=l+e,d=c+e;r.push(l,h,c,c,h,d)}return t.setIndex(r),t}function om(){let n=(g,_=0)=>new Bn({color:g,emissive:_}),e=n(5922918),t=n(9080456),i=n(1316890),s=n(15262928,2105376),r=new Ht,a=new Ht;r.add(a);let o=(g,_,m,p,v,y=0,M=0,A=0,T=1,x=1,E=1,U=a)=>{let P=new ct(g,_);return P.position.set(m,p,v),P.rotation.set(y,M,A),P.scale.set(T,x,E),U.add(P),P};o(new zt(1,14,10),e,0,.2,0,0,0,0,1.5,1.35,2),o(new zt(1,12,8),t,0,-.35,.3,0,0,0,1.3,.9,1.7);let l=new Ht;l.position.set(0,.1,-1.8),a.add(l),o(new Fn(.9,2.6,10),e,0,0,-1.2,-Math.PI/2,0,0,1,1,.7,l);let c=new Ht;c.position.set(0,0,-2.4),l.add(c),o(new It(.08,1.9,1.1),i,0,0,-.4,0,0,0,1,1,1,c);for(let g of[-1,1])o(new It(.06,.6,1),i,g*1.35,-.3,.2,.3,0,g*.7);let h=new Ht;h.position.set(0,-.35,1.2),a.add(h),o(new zt(1,12,6,0,et,Math.PI/2,Math.PI/2),t,0,.05,.2,Math.PI,0,0,1.35,.5,1.1,h);for(let g=0;g<9;g++){let _=-1.2+g/8*2.4;o(new Fn(.07,.42,4),s,Math.sin(_)*1.15,.22,.25+Math.cos(_)*.95,0,0,0,1,1,1,h)}for(let g=0;g<9;g++){let _=-1.2+g/8*2.4;o(new Fn(.07,.5,4),s,Math.sin(_)*1.2,-.25,1.3+Math.cos(_)*.95,Math.PI,0,0)}o(new zt(1,10,6),i,0,-.2,1.6,0,0,0,1.1,.5,.6);let d=[];for(let g of[-1,1])d.push(o(new zt(.09,8,6),new qn({color:11075568}),g*.98,.72,1.62));let u=new Ht;u.position.set(0,1.4,1),a.add(u),o(new Pt(.05,.08,2.2,5),n(3818568),0,.9,.5,.9,0,0,1,1,1,u);let f=o(new zt(.16,10,8),new qn({color:8388592}),0,1.5,1.6,0,0,0,1,1,1,u);return r.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),{root:r,body:a,tail:l,fin:c,jaw:h,lure:f,eyes:d}}var bu=[{name:"Sunlit",to:30},{name:"Twilight",to:60},{name:"Midnight",to:90},{name:"Abyss",to:1e9}],Ya=[30,60,90,150],um=n=>bu.findIndex(e=>n<e.to),lm=[{name:"Marigold Reef",floor:[10,34],R:92,wrecks:["ship"],specials:["garden","arch"],blurb:"A shallow reef and an old sailing ship. Sunlit and gentle."},{name:"Ironside Shelf",floor:[15,56],R:102,wrecks:["freighter","plane"],specials:["cavern","arch"],blurb:"A broken freighter, a lost plane and a glowing cave."},{name:"Gull's Drop",floor:[19,82],R:108,wrecks:["plane","ruins"],specials:["cavern","garden"],blurb:"A long slope past drowned ruins into the dark."},{name:"Lantern Trench",floor:[24,70],trench:128,R:112,wrecks:["ruins","ship"],specials:["cavern","arch"],blurb:"A trench so deep the light gives out. Something lives there."}],qv=["Saltglass","Widow's","Coldwater","Hollow","Brinefall","Mariner's","Driftwood","Silent","Tidewrack","Greywater","Lamplit","Sunken"],Yv=["Deep","Shoal","Basin","Shelf","Reach","Rift","Bank","Hollows","Sound","Narrows"];function Tr(n){if(n<lm.length)return lm[n];let e=$t(yc(n,9071)),t=["ship","freighter","plane","ruins"],i=["cavern","garden","arch"],s=e.pick(t),r=e.pick(t.filter(c=>c!==s)),a=e.pick(i),o=e.pick(i.filter(c=>c!==a)),l=e()<.55?110+Math.round(e()*30):0;return{name:`${e.pick(qv)} ${e.pick(Yv)}`,floor:[18+Math.round(e()*10),l?60+Math.round(e()*15):75+Math.round(e()*30)],trench:l,R:105+Math.round(e()*12),wrecks:[s,r],specials:[a,o],blurb:"Uncharted water. Bring a deep rating and spare flares."}}var $v={ship:["The Marigold","The Stormpetrel","The Hesper","The Blue Wren"],freighter:["Ironside","Northern Duty","Calla Maru","Port Benedict"],plane:["The Grey Gull","Flight Seven","The Albatross","Kestrel Two"],ruins:["Drowned Terrace","Stair of Tides","The Pale Court","Moon Steps"]},Zv={cavern:"Glowing Cavern",garden:"Sunken Garden",arch:"Eel Arch",trench:"The Trench",vent:"Bubble Vent"},T1=new N,Ui=new N;function cm(n,e,t,i,s){if(n.t===0){let m=e-n.x,p=t-n.y,v=i-n.z,y=Math.sqrt(m*m+p*p+v*v)||1e-6;return s&&s.set(m/y,p/y,v/y),y-n.r}if(n.t===1){let m=n.bx-n.ax,p=n.by-n.ay,v=n.bz-n.az,y=e-n.ax,M=t-n.ay,A=i-n.az,T=Tt((y*m+M*p+A*v)/(m*m+p*p+v*v||1),0,1),x=y-m*T,E=M-p*T,U=A-v*T,P=Math.sqrt(x*x+E*E+U*U)||1e-6;return s&&s.set(x/P,E/P,U/P),P-n.r}let r=e-n.x,a=t-n.y,o=i-n.z,l=r*n.m[0]+a*n.m[1]+o*n.m[2],c=r*n.m[3]+a*n.m[4]+o*n.m[5],h=r*n.m[6]+a*n.m[7]+o*n.m[8],d=Math.abs(l)-n.hx,u=Math.abs(c)-n.hy,f=Math.abs(h)-n.hz;if(d>0||u>0||f>0){let m=Math.max(d,0)*Math.sign(l),p=Math.max(u,0)*Math.sign(c),v=Math.max(f,0)*Math.sign(h),y=Math.sqrt(m*m+p*p+v*v)||1e-6;return s&&s.set((m*n.m[0]+p*n.m[3]+v*n.m[6])/y,(m*n.m[1]+p*n.m[4]+v*n.m[7])/y,(m*n.m[2]+p*n.m[5]+v*n.m[8])/y),y}let g=0,_=d;if(u>_&&(g=1,_=u),f>_&&(g=2,_=f),s){let m=Math.sign([l,c,h][g])||1;s.set(n.m[g*3]*m,n.m[g*3+1]*m,n.m[g*3+2]*m)}return _}function hm(n){if(n.t===0)return{t:0,x:n.c.x,y:n.c.y,z:n.c.z,r:n.r,minx:n.c.x-n.r,maxx:n.c.x+n.r,minz:n.c.z-n.r,maxz:n.c.z+n.r};if(n.t===1)return{t:1,ax:n.a.x,ay:n.a.y,az:n.a.z,bx:n.b.x,by:n.b.y,bz:n.b.z,r:n.r,minx:Math.min(n.a.x,n.b.x)-n.r,maxx:Math.max(n.a.x,n.b.x)+n.r,minz:Math.min(n.a.z,n.b.z)-n.r,maxz:Math.max(n.a.z,n.b.z)+n.r};let e=new lt().makeRotationFromQuaternion(n.q).elements,t=[e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10]],i=Math.sqrt(n.h.x*n.h.x+n.h.y*n.h.y+n.h.z*n.h.z);return{t:2,x:n.c.x,y:n.c.y,z:n.c.z,hx:n.h.x,hy:n.h.y,hz:n.h.z,m:t,minx:n.c.x-i,maxx:n.c.x+i,minz:n.c.z-i,maxz:n.c.z+i}}function Eu(n,e){let t=Tr(n),i=yc(e|0,n,31337),s=$t(i),r=vc(i^40503),a=t.R,o=t.floor[0],l=t.floor[1],c=s()*et,h=Math.cos(c),d=Math.sin(c),u=h*a*.55,f=d*a*.55,g=(S,z)=>[h*S-d*z,d*S+h*z],_=(S,z)=>S*h+z*d,m=(S,z)=>-S*d+z*h,p=t.trench?a*1.05:0,v=s()*et,y=(S,z)=>_(S,z)-p-9*Math.sin(m(S,z)*.035+v);function M(S,z){let k=_(S,z),F=m(S,z),G=Tt((k+12)/(a*1.45),0,1),R=Jn(o,l,Math.pow(G,1.1))+Math.sin(k*.07+r(F*.02,3)*3)*1.2;R-=hn(-8,-42,k)*(R-4.5);let Y=-R+r.fbm(S*.028,z*.028,4)*3.4+(r.ridge(S*.011+7,z*.011,3)-.6)*5;if(t.trench){let ue=1-hn(6,19,Math.abs(y(S,z)));ue>0&&(Y=Jn(Y,-t.trench+r.fbm(S*.05,z*.05,2)*3,ue))}let $=Math.hypot(S-u,z-f);return Y=Jn(Y,Math.max(Y,-6+r(S*.04,z*.04)*4),hn(a*.86,a*1.14,$)),Y}let A=[],T=(S,z,k)=>Math.hypot(S,z)>26+k&&Math.hypot(S-u,z-f)<a*.8-k*.5&&!A.some(F=>Math.hypot(F.x-S,F.z-z)<F.r+k+10)&&(!t.trench||Math.abs(y(S,z))>24+k);function x(S,z,k,F){for(let G=0;G<80;G++){let R=G/80,Y=s.range(k[0]-R*20,k[1]+R*30),$=s.range(-F-R*30,F+R*30),[ue,ae]=g(Y,$);if(!T(ue,ae,z))continue;let ve={kind:S,x:ue,z:ae,r:z,yaw:s()*et,bed:M(ue,ae)};return A.push(ve),ve}return null}let E={ship:13,freighter:22,plane:12,ruins:11},U={cavern:11,garden:12,arch:7};t.wrecks.forEach((S,z)=>{let k=x(S,E[S],z===0?[32,46]:[a*.55,a*1.05],z===0?10:45);k&&(k.name=$v[S][n%4])}),t.specials.forEach(S=>{let z=x(S,U[S],[a*.4,a*1.15],55);z&&(z.name=Zv[S])});let P=[];for(let S=0;S<(n>=2?2:1);S++){let z=x("buoy",3,S===0?[a*.55,a*.75]:[a*.95,a*1.2],30);z&&P.push(z)}let H=[];for(let S=0;S<2+(n>0?1:0);S++){let z=x("eelrock",4,[20,a*1.2],60);z&&H.push(z)}let q=[];for(let S=0;S<3;S++){let z=x("vent",2.5,[a*.3,a*1.25],60);z&&q.push(z)}function te(S,z){let k=M(S,z);for(let F of A){let G=Math.hypot(S-F.x,z-F.z);if(G>F.r*1.6)continue;let R=hn(F.r*1.6,F.r*.75,G);F.kind==="garden"?k=Jn(k,F.bed-2.6*Math.max(0,1-(G/F.r)**2)+r(S*.3,z*.3)*.2,R):F.kind==="vent"?k=Jn(k,F.bed+1.4*Math.max(0,1-G/2.5),R):k=Jn(k,F.bed+r(S*.2,z*.2)*.25,R)}return k}let L=2*(a+42),J=Math.round(L/2.2),ne=u-L/2,j=f-L/2,de=L/J,O=new Float32Array((J+1)*(J+1));for(let S=0;S<=J;S++)for(let z=0;z<=J;z++)O[S*(J+1)+z]=te(ne+z*de,j+S*de);function C(S,z){let k=Tt((S-ne)/de,0,J-1e-4),F=Tt((z-j)/de,0,J-1e-4),G=k|0,R=F|0,Y=k-G,$=F-R,ue=R*(J+1)+G,ae=O[ue],ve=O[ue+1],Ue=O[ue+J+1],$e=O[ue+J+2];return $>Y?ae+($e-Ue)*Y+(Ue-ae)*$:ae+(ve-ae)*Y+($e-ve)*$}function D(S,z,k=new N){return k.set(C(S-.8,z)-C(S+.8,z),2*.8,C(S,z-.8)-C(S,z+.8)).normalize()}let B=[],le=[],X=[],oe=[],_e=[],ye=[],ce=[],Ae=[],Ye=[],Ne=(S,z,k,F,G=0,R=0)=>new lt().compose(new N(S,z,k),new Ot().setFromEuler(new xn(G,F,R,"YXZ")),new N(1,1,1)),we=(S,z)=>C(S,z),Se=(S,z,k,F,G=F,R=!0,Y=0)=>{le.push({x:S,y:z,z:k,s:F,sy:G,ry:s()*et,tint:Y})};for(let S of A){let z=new Rn,k=z.mark(),F=$t(i+A.indexOf(S)*101);if(S.kit=z,S.kind==="ship"){let G=kp(z,i),R=Ne(S.x,S.bed-.9,S.z,S.yaw,.04,-.27);z.transform(k,R);for(let[Ge,nt,Ie,St,Xt]of G.sail)ye.push({m:R.clone().multiply(new lt().makeTranslation(Ge,nt,Ie)),w:St,h:Xt,seed:F.int(1,999)});let Y=new N(Math.cos(S.yaw),0,-Math.sin(S.yaw)),$=new N(Math.sin(S.yaw),0,Math.cos(S.yaw)),ue=S.x+Y.x*7+$.x*2,ae=S.z+Y.z*7+$.z*2;Hp(z,[ue,we(ue,ae),ae],F);let ve=S.x+$.x*15-Y.x*3,Ue=S.z+$.z*15-Y.z*3;Ye.push({kind:"figurehead",x:ve,y:we(ve,Ue)+.05,z:Ue,settle:!0});let $e=S.x-Y.x*5.5,me=S.z-Y.z*5.5;Ye.push({kind:"gem",x:$e,y:0,z:me,settle:!0})}else if(S.kind==="freighter"){Gp(z,i),z.transform(k,Ne(S.x,S.bed-.6,S.z,S.yaw,-.05,.08));let G=new N(Math.sin(S.yaw),0,Math.cos(S.yaw)),R=new N(Math.cos(S.yaw),0,-Math.sin(S.yaw)),Y=z.mark();Vp(z,i);let $=S.x-G.x*5+R.x*3,ue=S.z-G.z*5+R.z*3;z.transform(Y,Ne($,S.bed-1.4,ue,S.yaw+.45,.06,.32));for(let ae=0;ae<3;ae++){let ve=z.mark(),Ue=S.yaw+1.2+ae*1.1,$e=13+ae*2.5,me=S.x+G.x*6+Math.cos(Ue)*$e,Ge=S.z+G.z*6+Math.sin(Ue)*$e;Wp(z,[11027246,3105445,4031573][ae],ae===0);let nt=Ne(me,we(me,Ge)-.3,Ge,F()*et,0,(F()-.5)*.3);if(z.transform(ve,nt),ae===0){let Ie=new N(0,.3,3.9).applyMatrix4(nt);Ye.push({kind:"chest",x:Ie.x,y:0,z:Ie.z,settle:!0})}}}else if(S.kind==="plane"){Xp(z,i),z.transform(k,Ne(S.x,S.bed-.35,S.z,S.yaw,.05,.1));let G=S.yaw-1.4,R=S.x+Math.sin(G)*9,Y=S.z+Math.cos(G)*9;qp(z,[R,we(R,Y),Y])}else if(S.kind==="ruins")Yp(z,i),z.transform(k,Ne(S.x,S.bed-.3,S.z,S.yaw,.03,-.02));else if(S.kind==="cavern"){let R=Math.atan2(-S.z,-S.x)+(F()-.5)*.8;S.Rc=9,S.cy=S.bed;for(let $=0;$<5;$++){let ue=$/5*1.32+.1,ae=Math.cos(ue)*9,ve=S.bed+Math.sin(ue)*9*.82,Ue=Math.max(4,Math.round(et*ae/3.6));for(let $e=0;$e<Ue;$e++){let me=$e/Ue*et+$*.4,Ge=Math.atan2(Math.sin(me-R),Math.cos(me-R));Math.abs(Ge)<.42&&$<2||Se(S.x+Math.cos(me)*ae,ve,S.z+Math.sin(me)*ae,2.6+F()*.5,void 0,!0,1)}}let Y=S.bed+9*.82+1;Se(S.x,Y,S.z,3.4,void 0,!0,1),_e.push({x:S.x,y:Y-3.4*.92-.35,z:S.z,r:2.4,air:1,name:"cavern"});for(let $=0;$<22;$++){let ue=F()*et,ae=1.5+F()*5.5;X.push({x:S.x+Math.cos(ue)*ae,z:S.z+Math.sin(ue)*ae,s:.7+F()*1.3,c:F()<.5?4645119:10120191})}for(let $=0;$<24;$++){let ue=F()*et,ae=1+F()*6.5;oe.push({x:S.x+Math.cos(ue)*ae,z:S.z+Math.sin(ue)*ae,s:.4+F()*.7,c:F()<.6?3469512:6332671})}Ye.push({kind:"gem",x:S.x+2,y:0,z:S.z-1.5,settle:!0},{kind:"gem",x:S.x-2.5,y:0,z:S.z+1,settle:!0},{kind:"idol",x:S.x,y:0,z:S.z+3,settle:!0},{kind:"chest",x:S.x-1,y:0,z:S.z-3.5,settle:!0}),S.entrance=R}else if(S.kind==="garden"){let G=F()*et;S.entrance=G;for(let R=0;R<22;R++){let Y=R/22*et,$=Math.atan2(Math.sin(Y-G),Math.cos(Y-G));if(Math.abs($)<.3)continue;let ue=S.r+F()*1.5,ae=2.2+F()*1.6;Se(S.x+Math.cos(Y)*ue,S.bed+ae*.3,S.z+Math.sin(Y)*ue,ae,ae*(.9+F()*.6))}for(let R=0;R<3;R++){let Y=F()*et,$=2+F()*6,ue=S.x+Math.cos(Y)*$,ae=S.z+Math.sin(Y)*$;Ae.push({x:ue,z:ae,yaw:F()*et}),Ye.push({kind:"pearl",x:ue,y:0,z:ae,settle:!0,lift:.18})}for(let R=0;R<26;R++){let Y=F()*et,$=F()*(S.r-1);oe.push({x:S.x+Math.cos(Y)*$,z:S.z+Math.sin(Y)*$,s:.3+F()*.5,c:[16739024,4649152,16765002][R%3]})}Ye.push({kind:"gem",x:S.x+1,y:0,z:S.z+1,settle:!0})}else if(S.kind==="arch"){for(let Y=0;Y<=9;Y++){let $=Y/9,ue=S.yaw,ae=($-.5)*12,ve=Math.sin($*Math.PI)*7,Ue=S.x+Math.cos(ue)*ae,$e=S.z+Math.sin(ue)*ae;Se(Ue,S.bed+ve+.5,$e,2.1+F()*.4,1.8+F()*.4)}let G=S.x+Math.cos(S.yaw)*6.4,R=S.z+Math.sin(S.yaw)*6.4;ce.push({x:G,y:S.bed+1.2,z:R,dx:-Math.sin(S.yaw),dy:0,dz:Math.cos(S.yaw)}),Ye.push({kind:"compass",x:S.x,y:0,z:S.z,settle:!0})}else if(S.kind==="eelrock"){let G=2.4+F();Se(S.x,S.bed+G*.4,S.z,G,G*.8),Se(S.x+G*.9,S.bed+G*.2,S.z+G*.3,G*.7),Se(S.x-G*.6,S.bed+G*.2,S.z-G*.7,G*.6);let R=F()*et;if(S.yaw=R,ce.push({x:S.x+Math.cos(R)*G*.85,y:S.bed+G*.45,z:S.z+Math.sin(R)*G*.85,dx:Math.cos(R),dy:.1,dz:Math.sin(R)}),F()<.7){let Y=S.x+Math.cos(R)*(G+1.6),$=S.z+Math.sin(R)*(G+1.6);Ye.push({kind:F()<.5?"coins":"gem",x:Y,y:0,z:$,settle:!0})}}else if(S.kind==="vent"){S.air=1;for(let G=0;G<4;G++){let R=G/4*et+F();Se(S.x+Math.cos(R)*1.8,S.bed+.6,S.z+Math.sin(R)*1.8,.8+F()*.4,void 0,!1)}}for(let G of z.items)Ye.push({kind:G.kind,x:G.p.x,y:G.p.y,z:G.p.z});for(let G of z.eels)ce.push({x:G.p.x,y:G.p.y,z:G.p.z,dx:G.d.x,dy:G.d.y,dz:G.d.z});z.g.length&&B.push({f:S,kit:z})}for(let S=0;S<110;S++){let z=s()*et,k=Math.sqrt(s())*a*1.05,F=u+Math.cos(z)*k,G=f+Math.sin(z)*k;if(A.some(Y=>Math.hypot(Y.x-F,Y.z-G)<Y.r+2)||Math.hypot(F,G)<8)continue;let R=.4+Math.pow(s(),2.2)*3.4;Se(F,C(F,G)+R*.1,G,R,R*(.5+s()*.5),R>.9)}let re=["coins","coins","gem","compass","amphora","coins","gem","bell"];for(let S=0,z=0;S<200&&z<11+n;S++){let k=s.range(14,a*1.3),F=s.range(-a*.6,a*.6),[G,R]=g(k,F);Math.hypot(G-u,R-f)>a*.82||A.some(Y=>Math.hypot(Y.x-G,Y.z-R)<Y.r)||(Ye.push({kind:re[z%re.length],x:G,y:0,z:R,settle:!0}),z++)}if(t.trench)for(let S=0;S<6;S++)for(let z=0;z<30;z++){let k=s.range(-a*.55,a*.55),F=p+9*Math.sin(k*.035+v)+s.range(-3,3),[G,R]=g(F,k);if(!(Math.hypot(G-u,R-f)>a*.86)){Ye.push({kind:["chest","idol","gem","gem","bell","chest"][S],x:G,y:0,z:R,settle:!0});break}}let fe=[];for(let{kit:S}of B)for(let z of S.col)fe.push(hm(z));for(let S of le)S.s>.9&&fe.push(hm({t:0,c:new N(S.x,S.y,S.z),r:Math.min(S.s,S.sy)*.92}));let se=8,be=ne,pe=j,Fe=Math.ceil(L/se),Pe=Array.from({length:Fe*Fe},()=>[]);fe.forEach((S,z)=>{let k=Tt(Math.floor((S.minx-1.6-be)/se),0,Fe-1),F=Tt(Math.floor((S.maxx+1.6-be)/se),0,Fe-1),G=Tt(Math.floor((S.minz-1.6-pe)/se),0,Fe-1),R=Tt(Math.floor((S.maxz+1.6-pe)/se),0,Fe-1);for(let Y=G;Y<=R;Y++)for(let $=k;$<=F;$++)Pe[Y*Fe+$].push(S)});let Ke=(S,z)=>Pe[Tt(Math.floor((z-pe)/se),0,Fe-1)*Fe+Tt(Math.floor((S-be)/se),0,Fe-1)];function tt(S,z,k){let F=99;for(let G of Ke(S,k)){let R=cm(G,S,z,k);R<F&&(F=R)}return F}function ot(S,z,k){return Math.min(tt(S,z,k),(z-C(S,k))*.8)}function V(S,z,k){let F=!1;for(let G=0;G<2;G++){for(let Y of Ke(S.x,S.z)){let $=cm(Y,S.x,S.y,S.z,Ui);if($<z){if(S.addScaledVector(Ui,z-$),k){let ue=k.dot(Ui);ue<0&&k.addScaledVector(Ui,-ue)}F=!0}}let R=C(S.x,S.z);if(S.y-z<R+.02){D(S.x,S.z,Ui);let Y=(R+z-S.y)*Ui.y;if(S.addScaledVector(Ui,Y),S.y-z<R-.3&&(S.y=R+z-.3),k){let $=k.dot(Ui);$<0&&k.addScaledVector(Ui,-$)}F=!0}}return F}let At=[];Ye.forEach((S,z)=>{let k=new N(S.x,S.y,S.z);S.settle&&(k.y=C(k.x,k.z)+(S.lift||.02));for(let R=0;R<40&&tt(k.x,k.y+.25,k.z)<.3;R++)k.y+=.15;k.y=Math.max(k.y,C(k.x,k.z)+.02);let F=Kn[S.kind],G=-k.y;At.push({id:z,kind:S.kind,x:k.x,y:k.y,z:k.z,ry:s()*et,value:Math.round(F.value*(1+G/32)/5)*5,kg:F.kg,sealed:S.kind==="chest",taken:!1,glint:F.glint,depth:G})});let st=[],_t=A.filter(S=>S.kind!=="vent"&&S.kind!=="buoy");for(let S=0;S<4;S++){let z=_t[S%_t.length]||{x:u,z:f,bed:M(u,f)},k=s()*et,F=z.x+Math.cos(k)*12,G=z.z+Math.sin(k)*12,R=Math.min(-3,Jn(z.bed,0,.35)-2);st.push({x:F,y:R,z:G,n:18+s.int(0,14),kind:S%3,deep:z.bed<-45})}let Ee=[];for(let S=0;S<5+n;S++){let z=s.range(20,a*1.2),k=s.range(-a*.5,a*.5),[F,G]=g(z,k),R=C(F,G);Math.hypot(F,G)<22||Ee.push({x:F,y:Jn(R,-2,.25+s()*.5),z:G})}let yt=null;if(t.trench){let S=[];for(let z=0;z<=6;z++){let k=Jn(-a*.5,a*.5,z/6),F=p+9*Math.sin(k*.035+v),[G,R]=g(F,k);S.push({x:G,y:-t.trench+9,z:R})}yt={path:S,rim:-l-4}}let ze=[],qe=[],I=[],b=[],K=(S,z,k)=>A.some(F=>F.kind!=="vent"&&F.kind!=="buoy"&&F.kind!=="garden"&&Math.hypot(F.x-S,F.z-z)<F.r+k);for(let S=0;S<5e3&&ze.length<340;S++){let z=s()*et,k=Math.sqrt(s())*a*1.1,F=u+Math.cos(z)*k,G=f+Math.sin(z)*k,R=C(F,G);R<-24||R>-3.5||r(F*.035+50,G*.035)<.05||K(F,G,1)||Math.hypot(F,G)<6||ze.push({x:F,y:R-.1,z:G,s:Math.min(-R-1.5,5+s()*9),ry:s()*et,c:s()})}for(let S of A)if(S.kind==="garden")for(let z=0;z<40;z++){let k=s()*et,F=S.r+3+s()*6,G=S.x+Math.cos(k)*F,R=S.z+Math.sin(k)*F,Y=C(G,R);Y<-40||ze.push({x:G,y:Y-.1,z:R,s:Math.min(-Y-1.5,6+s()*8),ry:s()*et,c:s()})}for(let S=0;S<9e3&&qe.length<2800;S++){let z=s()*et,k=Math.sqrt(s())*a*1.12,F=u+Math.cos(z)*k,G=f+Math.sin(z)*k,R=C(F,G);R<-42||r(F*.05-20,G*.05)<-.15||K(F,G,-2)||qe.push({x:F,y:R,z:G,s:.35+s()*.7,ry:s()*et,c:s()})}for(let S=0;S<5e3&&I.length<420;S++){let z=s()*et,k=Math.sqrt(s())*a*1.05,F=u+Math.cos(z)*k,G=f+Math.sin(z)*k,R=C(F,G);R<-45||r(F*.06+9,G*.06-4)<.1||K(F,G,0)||I.push({x:F,y:R,z:G,s:.5+s()*1.3,ry:s()*et,t:s.int(0,3),c:s.int(0,5)})}for(let S of A)if(S.kind==="garden")for(let z=0;z<60;z++){let k=s()*et,F=s()*(S.r-.5),G=S.x+Math.cos(k)*F,R=S.z+Math.sin(k)*F;I.push({x:G,y:C(G,R),z:R,s:.6+s()*1.2,ry:s()*et,t:s.int(0,3),c:s.int(0,5)})}for(let S=0;S<6e3&&b.length<300;S++){let z=s()*et,k=Math.sqrt(s())*a*1.1,F=u+Math.cos(z)*k,G=f+Math.sin(z)*k,R=C(F,G);R>-34||r(F*.07-3,G*.07+11)<-.1||b.push({x:F,y:R,z:G,s:.5+s()*1.4,ry:s()*et,c:[3469512,6332671,11563263,3469512][s.int(0,3)]})}if(t.trench)for(let S=0;S<2400&&b.length<430;S++){let z=s.range(-a*.7,a*.7),k=p+9*Math.sin(z*.035+v)+s.range(-15,15),[F,G]=g(k,z),R=C(F,G);R>-l-4||Math.hypot(F-u,G-f)>a*.9||b.push({x:F,y:R,z:G,s:.6+s()*1.6,ry:s()*et,c:[3469512,6332671,11563263,16740544][s.int(0,3)]})}for(let S of oe)b.push({x:S.x,y:C(S.x,S.z),z:S.z,s:S.s,ry:s()*et,c:S.c});for(let S of X)S.y=C(S.x,S.z)-.1;for(let S of q)S.y=C(S.x,S.z)+1.2;for(let S of P)S.y=C(S.x,S.z);let xe={x:0,z:0,floor:C(0,0)};return{index:n,seed:i,def:t,name:t.name,R:a,cx:u,cz:f,ax:h,az:d,S:L,N:J,x0:ne,z0:j,cs:de,H:O,feats:A,kits:B,rocks:le,crystals:X,pockets:_e,sails:ye,eels:ce,clams:Ae,items:At,schools:st,jellies:Ee,predator:yt,kelp:ze,grass:qe,coral:I,glow:b,vents:q,buoys:P,boat:xe,heightAt:C,normalAt:D,sdf:ot,colSdf:tt,collide:V,cols:fe,maxDepth:-Math.min(...O),trenchDist:t.trench?(S,z)=>Math.abs(y(S,z)):()=>1e9,inCave(S,z,k){for(let F of A)if(F.kind==="cavern"&&Math.hypot(S-F.x,k-F.z)<F.Rc-.8&&z<F.bed+F.Rc*.8)return F;return null}}}function dm(n){let e=2166136261,t=i=>{e^=Math.round(i*100)|0,e=Math.imul(e,16777619)>>>0};for(let i of n.feats)t(i.x),t(i.z),t(i.bed),t(i.kind.length);for(let i of n.items)t(i.x),t(i.y),t(i.z),t(i.value);for(let i=0;i<n.H.length;i+=97)t(n.H[i]);return t(n.cols.length),t(n.rocks.length),t(n.kelp.length),t(n.glow.length),{hash:e.toString(16),items:n.items.length,feats:n.feats.map(i=>i.kind).join(","),cols:n.cols.length,maxDepth:Math.round(n.maxDepth)}}var hi=n=>new Bn(n),un={terrain:kn(hi({vertexColors:!0})),wreck:kn(hi({vertexColors:!0,side:Bt})),rock:kn(hi({vertexColors:!0})),kelp:kn(hi({vertexColors:!0,side:Bt}),{sway:.55,height:8}),grass:kn(hi({vertexColors:!0,side:Bt}),{sway:.22,height:1,caustics:!0}),coral:kn(hi({vertexColors:!0})),glow:kn(hi({vertexColors:!0}),{glow:1.5,fogMul:.45,sway:.12,height:1.2,caustics:!1}),crystal:kn(hi({vertexColors:!0,emissive:530464}),{glow:1.1,fogMul:.4,caustics:!1}),sail:kn(hi({color:12168076,side:Bt}),{sway:.35,height:4,swayDir:-1}),item:kn(hi({vertexColors:!0,emissive:1709064})),rope:hi({color:14205040,emissive:2761744}),pocket:new Vt({uniforms:{uTime:Wt.uTime,uCaus:Wt.uCaus},transparent:!0,depthWrite:!1,side:Bt,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; uniform sampler2D uCaus; varying vec2 vUv; varying vec3 vW;
      void main(){ float r = length(vUv - 0.5) * 2.0;
        float rip = texture2D(uCaus, vW.xz * 0.9 + uTime * 0.06).r * 0.6 + texture2D(uCaus, vW.xz * 1.4 - uTime * 0.05).r * 0.4;
        float a = smoothstep(1.0, 0.55, r) * (0.45 + rip * 0.35); gl_FragColor = vec4(mix(vec3(0.6, 0.85, 0.9), vec3(0.95, 1.0, 1.0), rip), a * 0.75); }`})},Jv=[16743018,16752704,11563232,16767072,5296320,14698608],$a=null;function Kv(){if($a)return $a;$a={kelp:Qp(),grass:jp(),coral:[0,1,2,3].map(n=>em(n,11+n)),glow:tm(),crystal:nm(),rocks:[Su(3),Su(17)],items:{},buoy:Zp(),basket:Jp()};for(let n of Object.keys(Kn))$a.items[n]=Kp(n);return $a}var Ar=new lt,Mc=new Ot,Sc=new N,bc=new N,Is=new xn,ts=new We;function es(n,e,t,i,s=!1){let r=new ms(n,e,Math.max(1,t.length));return t.forEach((a,o)=>{i(a,Sc,Mc,bc,ts),Ar.compose(Sc,Mc,bc),r.setMatrixAt(o,Ar),r.setColorAt(o,ts)}),r.count=t.length,r.userData.full=t.length,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere(),r.castShadow=s,r.receiveShadow=!0,r}function fm(n){let e=Kv(),t=new Ht,i=[],s=n.N,r=s+1,a=new Float32Array(r*r*3),o=new Float32Array(r*r*3),l=[],c=new We(11773313),h=new We(7173232),d=new We(6182474),u=new We(7309898),f=new We(2896952),g=new N;for(let C=0;C<=s;C++)for(let D=0;D<=s;D++){let B=C*r+D,le=n.x0+D*n.cs,X=n.z0+C*n.cs,oe=n.H[B];a[B*3]=le,a[B*3+1]=oe,a[B*3+2]=X,n.normalAt(le,X,g);let _e=-oe,ye=1-g.y,ce=Math.sin(le*.37+X*.21)*.5+Math.sin(le*.11-X*.17)*.5;ts.copy(c).lerp(h,hn(18,55,_e+ce*4)).lerp(f,hn(70,120,_e)),_e<26&&ce>.2&&ts.lerp(u,(ce-.2)*.6),ts.lerp(d,hn(.18,.45,ye+ce*.05));let Ae=.92+Math.sin(le*2.1)*Math.sin(X*1.7)*.08;o[B*3]=ts.r*Ae,o[B*3+1]=ts.g*Ae,o[B*3+2]=ts.b*Ae}for(let C=0;C<s;C++)for(let D=0;D<s;D++){let B=C*r+D,le=B+1,X=B+r,oe=X+1;l.push(B,X,oe,B,oe,le)}let _=new dt;_.setAttribute("position",new Et(a,3)),_.setAttribute("color",new Et(o,3)),_.setIndex(l),_.computeVertexNormals(),_.computeBoundingSphere();let m=new ct(_,un.terrain);m.receiveShadow=!0,t.add(m),i.push(_);let p=new Rn;for(let C of n.clams){let D=p.mark();p.add(new zt(.75,9,5,0,Math.PI*2,0,Math.PI/2),9075360,[0,0,0],[0,0,0],[1,.45,.8],.15),p.add(new zt(.75,9,5,0,Math.PI*2,0,Math.PI/2),10127536,[0,.05,-.3],[-.9,0,0],[1,.45,.8],.15),p.add(new zt(.6,8,4),4243648,[0,.02,.05],[0,0,0],[1,.12,.7],.1),p.transform(D,new lt().compose(new N(C.x,n.heightAt(C.x,C.z),C.z),new Ot().setFromEuler(new xn(0,C.yaw,0)),new N(1,1,1)))}for(let C of n.vents)p.add(new Fn(1.6,1.8,8,1,!0),3814448,[C.x,C.y-.4,C.z],[0,0,0],[1,1,1],.25);let v=-n.boat.floor-1,y=3.8*n.az,M=-3.8*n.ax,A=new ct(new Pt(.035,.035,v,5),un.rope);A.position.set(y,-1-v/2,M),t.add(A),i.push(A.geometry);let T=new ct(new Pt(.3,.4,.5,8),un.rope);T.position.set(y,n.heightAt(y,M)+.25,M),t.add(T),i.push(T.geometry);for(let C of[...n.kits.map(D=>D.kit),p]){let D=C.build();if(!D)continue;let B=new ct(D,un.wreck);B.castShadow=!0,B.receiveShadow=!0,t.add(B),i.push(D)}for(let C of n.sails){let D=zp(C.w,C.h,C.seed),B=new ct(D,un.sail);B.matrixAutoUpdate=!1,B.matrix.copy(C.m),B.castShadow=!0,t.add(B),i.push(D)}let x=n.rocks.filter((C,D)=>D%2===0),E=n.rocks.filter((C,D)=>D%2===1),U=(C,D,B,le,X)=>{D.set(C.x,C.y,C.z),B.setFromEuler(Is.set(.3*Math.sin(C.ry*3),C.ry,.2*Math.cos(C.ry*5))),le.set(C.s,C.sy,C.s),X.setHex(C.tint?8159880:10130568).multiplyScalar(.85+.3*Math.abs(Math.sin(C.ry*7)))},P=[es(e.rocks[0],un.rock,x,U,!0),es(e.rocks[1],un.rock,E,U,!0)],H=es(e.kelp,un.kelp,n.kelp,(C,D,B,le,X)=>{D.set(C.x,C.y,C.z),B.setFromEuler(Is.set(0,C.ry,0)),le.set(C.s*.55,C.s,C.s*.55),X.setRGB(.8+C.c*.4,.85+C.c*.3,.7+C.c*.2)},!0),q=es(e.grass,un.grass,n.grass,(C,D,B,le,X)=>{D.set(C.x,C.y,C.z),B.setFromEuler(Is.set(0,C.ry,0)),le.set(C.s,C.s,C.s),X.setRGB(.75+C.c*.5,.8+C.c*.35,.6+C.c*.3)}),te=[0,1,2,3].map(C=>es(e.coral[C],un.coral,n.coral.filter(D=>D.t===C),(D,B,le,X,oe)=>{B.set(D.x,D.y-.05,D.z),le.setFromEuler(Is.set(0,D.ry,0)),X.set(D.s,D.s,D.s),oe.setHex(Jv[D.c])})),L=es(e.glow,un.glow,n.glow,(C,D,B,le,X)=>{D.set(C.x,C.y,C.z),B.setFromEuler(Is.set(0,C.ry,0)),le.set(C.s,C.s,C.s),X.setHex(C.c)}),J=es(e.crystal,un.crystal,n.crystals,(C,D,B,le,X)=>{D.set(C.x,C.y,C.z),B.setFromEuler(Is.set(Math.sin(C.s*9)*.3,C.s*7,Math.cos(C.s*5)*.3)),le.set(C.s,C.s,C.s),X.setHex(C.c)});for(let C of[...P,H,q,...te,L,J])t.add(C);let ne={},j=[];for(let C of Object.keys(Kn)){let D=n.items.filter(le=>le.kind===C);if(!D.length)continue;let B=es(e.items[C],un.item,D,(le,X,oe,_e,ye)=>{X.set(le.x,le.y,le.z),oe.setFromEuler(Is.set(0,le.ry,0)),_e.set(1,1,1),ye.setHex(C==="gem"?[16728160,4251760,5275903][le.id%3]:16777215)});B.castShadow=!0,ne[C]=B,t.add(B),D.forEach((le,X)=>{j[le.id]={mesh:B,i:X}})}let de=[];for(let C of n.buoys){let D=new ct(e.buoy,un.wreck);D.position.set(C.x,-.15,C.z),t.add(D);let B=new ct(e.basket,un.wreck);B.position.set(C.x,C.y,C.z),B.castShadow=!0,t.add(B);let le=-C.y-1.6,X=new ct(new Pt(.03,.03,le,4),un.rope);X.position.set(C.x,C.y+1.6+le/2,C.z),t.add(X),i.push(X.geometry),de.push({top:D,bask:B})}for(let C of n.pockets){let D=new Pi(C.r+.6,20);D.rotateX(Math.PI/2);let B=new ct(D,un.pocket);B.position.set(C.x,C.y+.5,C.z),B.renderOrder=4,t.add(B),C.mesh=B,i.push(D)}let O=[H,q,...te,L];return{group:t,terrain:m,itemMeshes:ne,buoyMeshes:de,get instances(){let C=0;return t.traverse(D=>{D.isInstancedMesh&&(C+=D.count)}),C},get capacity(){let C=0;return t.traverse(D=>{D.isInstancedMesh&&(C+=D.instanceMatrix.count)}),C},setDensity(C){for(let D of O)D.count=Math.round(D.userData.full*(D===q?C*C:C))},setShadows(C){for(let D of[...P,H])D.castShadow=C},hideItem(C){let D=j[C];D&&(D.mesh.getMatrixAt(D.i,Ar),Ar.decompose(Sc,Mc,bc),Ar.compose(Sc,Mc,bc.set(0,0,0)),D.mesh.setMatrixAt(D.i,Ar),D.mesh.instanceMatrix.needsUpdate=!0)},dispose(){for(let C of i)C.dispose();t.traverse(C=>{C.isInstancedMesh&&C.dispose()}),t.removeFromParent()}}}var Qv=[[14214894,9414324],[16764992,16751136],[4886783,16769136]],wu=[16740544,8438015,12620031],Za=new N,ns=new N,jv=new N,Tu=new We,pm=new N(0,1,0);function mm(n){let t=kn(new Bn({vertexColors:!0,side:Bt}),{wiggle:.06}),i=new ms(sm(),t,150);i.frustumCulled=!1,i.count=0,n.add(i);let s=new Float32Array(450),r=new Float32Array(450),a=new Float32Array(150),o=new Int16Array(150),l=0,c=[],h=rm(),d=[],u=[],f=new Bn({vertexColors:!0}),g=new qn({color:15265984}),_=[],m=[],p=om();p.root.visible=!1,n.add(p.root);let v=new Ss(8388592,0,26,1);n.add(v);let y=null,M=!0,A=0,T=[],x={stings:[],lunges:[],charges:[],bites:0};function E(O){let C=new ct(h.bell,new Bn({color:wu[O],emissive:wu[O],emissiveIntensity:.55,transparent:!0,opacity:.6,side:Bt,depthWrite:!1})),D=new pa(h.ten,new dr({color:wu[O],transparent:!0,opacity:.8,blending:Yn,depthWrite:!1})),B=new Ht;return B.add(C,D),B.userData={bell:C,ten:D},n.add(B),B}function U(){let O=am(),C=new ct(O,f);C.frustumCulled=!1,C.castShadow=!0;let D=new ct(new zt(.035,5,4),g),B=D.clone();return n.add(C,D,B),{m:C,geo:O,e1:D,e2:B}}function P(O,C){H(),M=!!C.hostile;let D=C.fishK??1;for(let B of O.schools){let le=Math.max(6,Math.round(B.n*D));if(l+le>150)break;let X={x:B.x,y:B.y,z:B.z,i0:l,n:le,kind:B.kind},oe=$t(Math.round(B.x*31+B.z*17));for(let _e=0;_e<le;_e++,l++){s[l*3]=B.x+(oe()-.5)*6,s[l*3+1]=B.y+(oe()-.5)*3,s[l*3+2]=B.z+(oe()-.5)*6;let ye=oe()*et;r[l*3]=Math.cos(ye),r[l*3+1]=0,r[l*3+2]=Math.sin(ye),a[l]=[.42,.62,.55][B.kind]*(.8+oe()*.4),o[l]=c.length;let ce=Qv[B.kind];Tu.setHex(ce[0]).lerp(Tu.clone().setHex(ce[1]),oe()),i.setColorAt(l,Tu)}c.push(X)}if(i.count=l,i.instanceColor&&(i.instanceColor.needsUpdate=!0),!!M){O.jellies.forEach((B,le)=>{let X=u.pop()||E(le%3);X.visible=!0,X.position.set(B.x,B.y,B.z),d.push({g:X,x:B.x,y:B.y,z:B.z,hy:B.y,vx:0,vy:0,vz:0,ph:le*.37,seed:le*1.7,cd:0})});for(let B of O.eels){let le=m.pop()||U();le.m.visible=le.e1.visible=le.e2.visible=!0;let X=new N(B.dx,B.dy,B.dz).normalize();_.push({...le,a:new N(B.x,B.y,B.z),d:X,aim:X.clone(),ext:.2,state:"hide",t:0,cd:0,bit:!1,ld:X.clone()})}if(O.predator){let B=O.predator.path[0];y={pos:new N(B.x,B.y,B.z),vel:new N(1,0,0),state:"patrol",wp:1,dir:1,t:0,cd:0,open:0,ang:0,path:O.predator.path,rim:O.predator.rim,lure:0},p.root.visible=!0,p.root.position.copy(y.pos)}}}function H(){l=0,c.length=0,i.count=0;for(let O of d)O.g.visible=!1,u.push(O.g);d.length=0;for(let O of _)O.m.visible=O.e1.visible=O.e2.visible=!1,m.push({m:O.m,geo:O.geo,e1:O.e1,e2:O.e2});_.length=0,y=null,p.root.visible=!1,v.intensity=0,x.stings.length=0,x.lunges.length=0,x.charges.length=0,x.bites=0}function q(O,C,D){for(let B of c){let le=0,X=0,oe=0,_e=0,ye=0,ce=0;for(let we=B.i0;we<B.i0+B.n;we++)le+=s[we*3],X+=s[we*3+1],oe+=s[we*3+2],_e+=r[we*3],ye+=r[we*3+1],ce+=r[we*3+2];le/=B.n,X/=B.n,oe/=B.n,_e/=B.n,ye/=B.n,ce/=B.n;let Ae=B.x+Math.sin(A*.05+B.i0)*8,Ye=B.z+Math.cos(A*.04+B.i0)*8,Ne=B.y+Math.sin(A*.07)*1.5;for(let we=B.i0;we<B.i0+B.n;we++){let Se=we*3,re=s[Se],fe=s[Se+1],se=s[Se+2],be=r[Se],pe=r[Se+1],Fe=r[Se+2],Pe=(le-re)*.35+(_e-be)*.9+(Ae-re)*.06,Ke=(X-fe)*.35+(ye-pe)*.9+(Ne-fe)*.12,tt=(oe-se)*.35+(ce-Fe)*.9+(Ye-se)*.06;for(let I=B.i0;I<B.i0+B.n;I++){if(I===we)continue;let b=I*3,K=re-s[b],xe=fe-s[b+1],he=se-s[b+2],S=K*K+xe*xe+he*he;if(S<.64&&S>1e-6){let z=(.64-S)*9/Math.sqrt(S);Pe+=K*z,Ke+=xe*z,tt+=he*z}}let ot=re-D.x,V=fe-D.y,At=se-D.z,st=Math.sqrt(ot*ot+V*V+At*At),_t=0;if(st<4.5){_t=1-st/4.5;let I=_t*14/(st+.1);Pe+=ot*I,Ke+=V*I*.5,tt+=At*I}let Ee=C.heightAt(re,se)+1.3;fe<Ee&&(Ke+=(Ee-fe)*6),fe>-1.5&&(Ke-=(fe+1.5)*6),((we+A*60|0)&3)===0&&C.colSdf(re,fe,se)<1.2&&(Ke+=30),be+=Pe*O,pe+=Ke*O,Fe+=tt*O;let yt=Math.sqrt(be*be+pe*pe+Fe*Fe)||1,ze=2.2+_t*3,qe=.9;yt>ze?(be*=ze/yt,pe*=ze/yt,Fe*=ze/yt):yt<qe&&(be*=qe/yt,pe*=qe/yt,Fe*=qe/yt),pe*=.97,re+=be*O,fe+=pe*O,se+=Fe*O,s[Se]=re,s[Se+1]=fe,s[Se+2]=se,r[Se]=be,r[Se+1]=pe,r[Se+2]=Fe}}}function te(){let O=i.instanceMatrix.array;for(let C=0;C<l;C++){let D=C*3,B=a[C],le=r[D],X=r[D+1],oe=r[D+2],_e=Math.sqrt(le*le+X*X+oe*oe)||1;le/=_e,X/=_e,oe/=_e;let ye=oe,ce=-le,Ae=Math.sqrt(ye*ye+ce*ce)||1;ye/=Ae,ce/=Ae;let Ye=X*ce,Ne=oe*ye-le*ce,we=-X*ye,Se=C*16;O[Se]=ye*B,O[Se+1]=0,O[Se+2]=ce*B,O[Se+3]=0,O[Se+4]=Ye*B,O[Se+5]=Ne*B,O[Se+6]=we*B,O[Se+7]=0,O[Se+8]=le*B,O[Se+9]=X*B,O[Se+10]=oe*B,O[Se+11]=0,O[Se+12]=s[D],O[Se+13]=s[D+1],O[Se+14]=s[D+2],O[Se+15]=1}i.instanceMatrix.needsUpdate=!0}function L(O,C,D){for(let B of d){B.ph+=O/2.6;let le=B.ph%1,X=le<.22?Math.sin(le/.22*Math.PI):0;B.vy+=X*1.4*O-.18*O,B.vy*=Math.exp(-1.2*O),B.vx+=Math.sin(A*.21+B.seed)*.08*O,B.vz+=Math.cos(A*.17+B.seed*1.3)*.08*O,B.vx*=.995,B.vz*=.995,B.y>B.hy+3&&(B.vy-=.4*O),B.y<B.hy-3&&(B.vy+=.4*O);let oe=C.heightAt(B.x,B.z)+2.5;B.y<oe&&(B.vy+=(oe-B.y)*O),B.x+=B.vx*O,B.y=Math.min(-1.5,B.y+B.vy*O),B.z+=B.vz*O,B.g.userData.bell.scale.set(1+X*.14,1-X*.24,1+X*.14),B.g.userData.ten.rotation.set(Math.sin(A*.9+B.seed)*.12,0,Math.cos(A*.7+B.seed)*.12),B.g.userData.ten.scale.y=1+X*.1,B.g.position.set(B.x,B.y,B.z),B.cd-=O;let ye=D.x-B.x,ce=D.z-B.z,Ae=D.y-B.y,Ye=Math.hypot(ye,ce);B.cd<=0&&Ye<.95&&Ae>-2.6&&Ae<.7&&(B.cd=1.6,T.push({type:"sting",x:B.x,y:B.y,z:B.z}),x.stings.push({hd:Ye,dy:Ae}))}}function J(O){let C=Za.copy(O.a).addScaledVector(O.d,-1.8),D=ns.copy(O.a).addScaledVector(O.aim,O.ext*2.7+.05),B=O.geo.attributes.position.array,le=O.geo.attributes.normal.array,X=14,oe=7,_e=jv.crossVectors(O.aim,pm);_e.lengthSq()<1e-4&&_e.set(1,0,0),_e.normalize();let ye=new N,ce=new N,Ae=new N,Ye=new N;for(let Ne=0;Ne<X;Ne++){let we=Ne/(X-1),Se=1-we;Ye.set(Se*Se*C.x+2*Se*we*O.a.x+we*we*D.x,Se*Se*C.y+2*Se*we*O.a.y+we*we*D.y,Se*Se*C.z+2*Se*we*O.a.z+we*we*D.z);let re=Math.sin(A*5-we*9)*.07*we*(O.state==="lunge"?.3:1);Ye.addScaledVector(_e,re),ye.set(2*Se*(O.a.x-C.x)+2*we*(D.x-O.a.x),2*Se*(O.a.y-C.y)+2*we*(D.y-O.a.y),2*Se*(O.a.z-C.z)+2*we*(D.z-O.a.z)).normalize(),ce.crossVectors(ye,pm),ce.lengthSq()<1e-4&&ce.set(1,0,0),ce.normalize(),Ae.crossVectors(ye,ce);let fe=.17*Math.sqrt(Math.sin(Math.PI*Tt(we*.86+.1,0,1)))*(we>.8?1.15:1);for(let se=0;se<oe;se++){let be=se/oe*et,pe=Math.cos(be),Fe=Math.sin(be),Pe=(Ne*oe+se)*3,Ke=ce.x*Fe+Ae.x*pe,tt=ce.y*Fe+Ae.y*pe,ot=ce.z*Fe+Ae.z*pe;B[Pe]=Ye.x+Ke*fe,B[Pe+1]=Ye.y+tt*fe,B[Pe+2]=Ye.z+ot*fe,le[Pe]=Ke,le[Pe+1]=tt,le[Pe+2]=ot}Ne===X-3&&(O.e1.position.copy(Ye).addScaledVector(ce,.11).addScaledVector(Ae,-.07),O.e2.position.copy(Ye).addScaledVector(ce,-.11).addScaledVector(Ae,-.07))}O.geo.attributes.position.needsUpdate=!0,O.geo.attributes.normal.needsUpdate=!0,O.geo.computeBoundingSphere()}function ne(O,C){for(let D of _){Za.copy(C).sub(D.a);let B=Za.length(),le=Za.divideScalar(B||1),X=le.dot(D.d);D.t+=O,D.cd-=O;let oe=.22,_e=0;if(D.state==="hide")B<7.5&&X>0&&(D.state="watch",D.t=0);else if(D.state==="watch")oe=.42,_e=.5,B>9||X<-.1?(D.state="hide",D.t=0):B<3.3&&X>.35&&D.cd<=0&&(D.state="coil",D.t=0);else if(D.state==="coil")oe=.12,_e=.6,D.t>.7&&(D.state="lunge",D.t=0,D.bit=!1,D.ld.copy(le),x.lunges.push({dist:B,front:X}),T.push({type:"hiss",x:D.a.x,y:D.a.y,z:D.a.z}));else if(D.state==="lunge"){oe=1,D.aim.lerp(D.ld,.5).normalize();let ye=D.a.x+D.aim.x*D.ext*2.7-C.x,ce=D.a.y+D.aim.y*D.ext*2.7-C.y,Ae=D.a.z+D.aim.z*D.ext*2.7-C.z;!D.bit&&ye*ye+ce*ce+Ae*Ae<.85*.85&&(D.bit=!0,T.push({type:"eel",x:D.a.x,y:D.a.y,z:D.a.z,dx:D.ld.x,dy:D.ld.y,dz:D.ld.z}),x.bites++),D.t>.5&&(D.state="retreat",D.t=0,D.cd=3.5)}else D.state==="retreat"&&(oe=.1,D.t>1.3&&(D.state="hide",D.t=0));D.ext=An(D.ext,oe,D.state==="lunge"?14:4,O),_e?(ns.copy(D.d).lerp(le,_e).normalize(),D.aim.lerp(ns,1-Math.exp(-5*O)).normalize()):D.state!=="lunge"&&D.aim.lerp(D.d,1-Math.exp(-3*O)).normalize(),J(D)}}let j={patrol:6356976,return:6356976,lured:6356976,retreat:6356976,stalk:16756800,charge:16724e3};function de(O,C,D){if(!y)return;let B=D.diver,X=((se,be,pe)=>C.trenchDist(se,pe)<24&&be<y.rim+8)(B.x,B.y,B.z),oe=y.pos.distanceTo(B);y.t+=O,y.cd-=O;let _e=null;for(let se of D.flares)if(se.life>0&&y.pos.distanceTo(se.p)<34&&C.trenchDist(se.p.x,se.p.z)<34){_e=se;break}_e&&y.state!=="lured"&&(y.state="lured",y.t=0,y.flare=_e,T.push({type:"lured"}));let ye=Za,ce=3,Ae=()=>{let se=0,be=1e9;return y.path.forEach((pe,Fe)=>{let Pe=Math.hypot(pe.x-y.pos.x,pe.z-y.pos.z);Pe<be&&(be=Pe,se=Fe)}),se};switch(y.state){case"patrol":{let se=y.path[y.wp];ye.set(se.x,se.y+Math.sin(A*.3)*3,se.z),y.pos.distanceTo(ye)<6&&((y.wp+y.dir<0||y.wp+y.dir>=y.path.length)&&(y.dir*=-1),y.wp+=y.dir),M&&X&&y.cd<=0&&oe<(D.lamp?28:13)&&(y.state="stalk",y.t=0,y.ang=Math.atan2(y.pos.z-B.z,y.pos.x-B.x),T.push({type:"growl"}));break}case"stalk":{y.ang+=O*.5,ye.set(B.x+Math.cos(y.ang)*11,Math.min(B.y+1,y.rim+4),B.z+Math.sin(y.ang)*11),ce=5,X?y.t>3.4&&(y.state="charge",y.t=0,x.charges.push({inTerritory:X,dist:oe}),T.push({type:"roar"})):(y.state="return",y.t=0);break}case"charge":{ye.copy(B).addScaledVector(D.dvel,.4),ce=12,y.open=An(y.open,1,8,O),oe<2.5?(T.push({type:"bite",x:y.pos.x,y:y.pos.y,z:y.pos.z,dx:y.vel.x,dy:y.vel.y,dz:y.vel.z}),x.bites++,y.state="retreat",y.t=0,y.cd=8):(y.t>3.2||!X)&&(y.state="retreat",y.t=0,y.cd=5);break}case"retreat":{let se=y.path[y.wp];ye.set(se.x,se.y,se.z),ce=6,y.t>5&&(y.state="patrol",y.t=0);break}case"return":{y.wp=Ae();let se=y.path[y.wp];ye.set(se.x,se.y,se.z),ce=5,y.pos.distanceTo(ye)<8&&(y.state="patrol",y.t=0);break}case"lured":{let se=y.flare;if(!se||se.life<=0){y.state="return",y.t=0,y.cd=3;break}y.ang+=O*1.1,ye.set(se.p.x+Math.cos(y.ang)*4,se.p.y+1.5,se.p.z+Math.sin(y.ang)*4),ce=4.5;break}}if(y.state!=="charge"&&(y.open=An(y.open,y.state==="stalk"?.25:.05,3,O)),C.trenchDist(ye.x,ye.z)>22&&y.state!=="lured"){let se=y.path[Ae()];ye.lerp(ns.set(se.x,ye.y,se.z),.6)}ye.y=Math.min(ye.y,y.rim+6),ns.copy(ye).sub(y.pos);let Ye=ns.length()||1;ns.multiplyScalar(ce/Ye),y.vel.lerp(ns,1-Math.exp(-(y.state==="charge"?2.6:1.2)*O)),y.pos.addScaledVector(y.vel,O);let Ne=C.heightAt(y.pos.x,y.pos.z)+2.6;y.pos.y<Ne&&(y.pos.y=Ne,y.vel.y<0&&(y.vel.y=0));let we=p.root,Se=Math.hypot(y.vel.x,y.vel.z);we.position.copy(y.pos),we.rotation.set(0,0,0,"YXZ"),we.rotation.y=Math.atan2(y.vel.x,y.vel.z),we.rotation.x=-Math.atan2(y.vel.y,Se)*.7;let re=y.vel.length();p.tail.rotation.y=Math.sin(A*(2+re*.7))*(.25+re*.03),p.fin.rotation.y=Math.sin(A*(2+re*.7)-1)*.4,p.jaw.rotation.x=y.open*.75;let fe=j[y.state];p.lure.material.color.setHex(fe),v.color.setHex(fe),y.lure=An(y.lure,y.state==="charge"?1:y.state==="stalk"?.8:.55,4,O),p.lure.getWorldPosition(v.position),v.intensity=y.lure*5*(.85+.15*Math.sin(A*9))}return{fishMesh:i,lureLight:v,log:x,spawn:P,clear:H,get predator(){return y},get jellies(){return d},get eels(){return _},get counts(){return{fish:l,jellies:d.length,eels:_.length,predator:y?1:0,hostile:d.length+_.length+(y?1:0)}},update(O,C){return A+=O,T.length=0,q(O,C.site,C.diver),L(O,C.site,C.diver),ne(O,C.diver),de(O,C.site,C),T},sync(){te()}}}function gm(n){let e=null,t=null,i=null,s=!!n.get("muted",!1),r=()=>!1,a={};function o(){if(e){e.state==="suspended"&&!r()&&e.resume().catch(()=>{});return}let _=window.AudioContext||window.webkitAudioContext;if(_)try{e=new _,t=e.createGain(),t.gain.value=s?0:.85,t.connect(e.destination)}catch{e=null}}addEventListener("pointerdown",o,!0),addEventListener("keydown",_=>{_.key!=="Escape"&&o()},!0);let l=(_,m)=>{if(!e||s||e.state!=="running")return!1;let p=e.currentTime;return m&&a[_]&&p-a[_]<m?!1:(a[_]=p,!0)};function c(_,m,p="sine",v=.1,y=0,M=0,A=.01){try{let T=e.currentTime+y,x=e.createOscillator(),E=e.createGain();x.type=p,x.frequency.setValueAtTime(_,T),M&&x.frequency.exponentialRampToValueAtTime(M,T+m),E.gain.setValueAtTime(1e-4,T),E.gain.exponentialRampToValueAtTime(v,T+A),E.gain.exponentialRampToValueAtTime(1e-4,T+m),x.connect(E),E.connect(t),x.start(T),x.stop(T+m+.03)}catch{}}let h=null,d=()=>{if(!h){let _=e.sampleRate*2;h=e.createBuffer(1,_,e.sampleRate);let m=h.getChannelData(0),p=0;for(let v=0;v<_;v++)p=p*.97+(Math.random()*2-1)*.03,m[v]=(Math.random()*2-1)*.5+p*6}return h};function u(_,m,p,v,y="bandpass",M=0,A=1,T=.01){try{let x=e.createBufferSource(),E=e.createBiquadFilter(),U=e.createGain(),P=e.currentTime+M;x.buffer=d(),E.type=y,E.Q.value=A,E.frequency.setValueAtTime(p,P),E.frequency.exponentialRampToValueAtTime(v,P+_),U.gain.setValueAtTime(1e-4,P),U.gain.exponentialRampToValueAtTime(m,P+T),U.gain.exponentialRampToValueAtTime(1e-4,P+_),x.connect(E),E.connect(U),U.connect(t),x.start(P,Math.random()*1.5),x.stop(P+_+.05)}catch{}}function f(){if(!(!e||i))try{let _=e.createBufferSource();_.buffer=d(),_.loop=!0;let m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=420,m.Q.value=.6;let p=e.createGain();p.gain.value=1e-4;let v=e.createOscillator();v.type="sine",v.frequency.value=55;let y=e.createGain();y.gain.value=1e-4;let M=e.createOscillator();M.type="triangle",M.frequency.value=82.4;let A=e.createGain();A.gain.value=1e-4,_.connect(m),m.connect(p),p.connect(t),v.connect(y),y.connect(t),M.connect(A),A.connect(t),_.start(),v.start(),M.start(),i={src:_,lp:m,g:p,o:v,og:y,o2:M,og2:A}}catch{i=null}}return{sfx:{inhale(){l("inhale",.5)&&u(.7,.05,2400,3600,"bandpass",0,1.4,.25)},exhale(_){if(l("exhale",.5)){for(let m=0;m<7;m++){let p=260+Math.random()*380-Math.min(_,80);c(p,.09,"sine",.05,m*.08+Math.random()*.05,p*1.6)}u(.8,.04,500,260,"lowpass",0,.7,.05)}},grab(){l("grab",.06)&&(c(880,.12,"triangle",.08),c(1320,.2,"sine",.06,.06))},heavy(){l("heavy",.1)&&(c(220,.25,"triangle",.1,0,160),c(660,.18,"sine",.05,.05))},bank(){l("bank",.2)&&[523,659,784,1046].forEach((_,m)=>c(_,.35,"triangle",.07,m*.09))},pry(){l("pry",.18)&&(u(.16,.12,900,400,"bandpass",0,3),c(140+Math.random()*40,.12,"square",.03))},open(){l("open",.2)&&(u(.5,.16,300,120,"lowpass"),[392,523,659,784,1046].forEach((_,m)=>c(_,.3,"sine",.06,.15+m*.07)))},sting(){l("sting",.25)&&(u(.25,.12,5e3,2e3,"highpass"),c(1600,.2,"sawtooth",.04,0,600))},hiss(){l("hiss",.4)&&u(.35,.08,3e3,1500,"bandpass",0,2)},bite(){l("bite",.25)&&(c(110,.3,"sine",.3,0,50),u(.25,.2,800,200,"lowpass"))},growl(){l("growl",2)&&(c(48,1.6,"sawtooth",.09,0,38,.4),c(51,1.6,"sawtooth",.07,.05,40,.4),u(1.4,.08,220,90,"lowpass",0,1,.3))},roar(){l("roar",1.5)&&(c(70,.9,"sawtooth",.14,0,40),u(.9,.15,500,120,"lowpass",0,1,.08))},flare(){l("flare",.3)&&(u(1.4,.1,6e3,2500,"highpass",0,.8,.02),c(300,.15,"square",.04,0,900))},lowAir(){l("lowAir",.9)&&(c(1200,.12,"square",.035),c(1200,.12,"square",.035,.2))},pressure(){l("pressure",1.4)&&(c(70+Math.random()*30,.7,"sawtooth",.04,0,50,.15),u(.5,.05,300,100,"lowpass",.1))},discover(){l("discover",.8)&&[440,554,659,880].forEach((_,m)=>c(_,1.1,"sine",.05,m*.16,0,.05))},refill(){l("refill",.3)&&u(.4,.05,1200,2400,"bandpass",0,1.2,.1)},full(){l("full",.6)&&(c(300,.2,"square",.03),c(240,.25,"square",.03,.12))},blackout(){l("blackout")&&(c(300,2,"sine",.12,0,60,.05),u(2.2,.1,800,100,"lowpass",0,1,.5))},splash(){l("splash",.3)&&u(.8,.2,2500,400,"bandpass",0,.6,.01)},buy(){l("buy")&&(c(988,.08,"triangle",.06),c(1318,.2,"triangle",.06,.08))},click(){l("click",.05)&&c(720,.04,"triangle",.04)},lamp(){l("lamp",.1)&&c(1500,.03,"square",.03)}},unlock:o,get muted(){return s},setMuted(_){s=_,n.set("muted",_),t&&(t.gain.value=_?0:.85)},setBlocked(_){r=_},ambience(_,m=0,p=!1){if(!e||(_&&f(),!i))return;let v=e.currentTime,y=Math.min(1,m/90);i.g.gain.setTargetAtTime(_?.05+y*.03:1e-4,v,.5),i.lp.frequency.setTargetAtTime((p?220:520)-y*300,v,.6),i.og.gain.setTargetAtTime(_?.02+y*.05:1e-4,v,.8),i.o.frequency.setTargetAtTime(58-y*18,v,1),i.og2.gain.setTargetAtTime(_?.008+y*.012:1e-4,v,.8)},suspend(){e&&e.state==="running"&&e.suspend().catch(()=>{})},resume(){e&&e.state==="suspended"&&!r()&&e.resume().catch(()=>{})}}}var xm="deep-salvage",Rr=window.SL,Te=n=>document.querySelector(n),eo=new URLSearchParams(location.search),eM=eo.has("debug"),at=(()=>{let n={get(d,u){try{let f=localStorage.getItem(xm+":"+d);return f==null?u:JSON.parse(f)}catch{return u}},set(d,u){try{localStorage.setItem(xm+":"+d,JSON.stringify(u))}catch{}}},e=Te("#live"),t=0,i=d=>{clearTimeout(t),e.textContent="",t=setTimeout(()=>{e.textContent=d},60)},s=new Set,r=[],a=[],o=d=>{let u=s.size>0;s.add(d),u||r.forEach(f=>f(d))},l=d=>{!s.delete(d)||s.size||a.forEach(u=>u())};if(Rr)try{Rr.onPause(()=>o("portal")),Rr.onResume(()=>l("portal"))}catch{}document.addEventListener("visibilitychange",()=>{document.hidden?o("hidden"):l("hidden")});let c=!1;return{store:n,say:i,pause:o,resume:l,ready:()=>{if(!c){c=!0;try{Rr&&Rr.ready&&Rr.ready()}catch{}}},onPause:d=>r.push(d),onResume:d=>a.push(d),get paused(){return s.size>0},has:d=>s.has(d),reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,coarse:matchMedia("(pointer: coarse)").matches}})(),Mm={tank:{name:"Bigger tank",max:4,cost:[120,300,640,1150],desc:n=>`Holds ${100+n*30}% air`},fins:{name:"Long fins",max:3,cost:[100,260,560],desc:n=>`Swim ${Math.round(n*14)}% faster, kick harder for less air`},bag:{name:"Salvage bag",max:3,cost:[110,290,620],desc:n=>`Carries ${Sm[n]} kg`},lamp:{name:"Brighter lamp",max:3,cost:[90,240,500],desc:n=>`Beam reaches ${bm[n].d} m`},flares:{name:"Flare pouch",max:3,cost:[80,200,420],desc:n=>`${1+n} flare${n?"s":""} each dive`},crowbar:{name:"Crowbar",max:2,cost:[150,420],desc:n=>n===0?"Opens sealed chests":n===1?"Opens chests (steel bar pries twice as fast)":"Steel bar: pries chests fast"},depth:{name:"Depth rating",max:3,cost:[220,620,1350],desc:n=>`Safe to ${Ya[n]} m`}},Sm=[12,18,25,34],bm=[{i:30,d:24,a:.46},{i:40,d:30,a:.52},{i:52,d:36,a:.57},{i:66,d:42,a:.62}],ku=n=>n<5?[0,250,800,1800,3200][n]:3200+(n-4)*1800,Du=[["ship","Sailing ship wreck"],["freighter","Freighter wreck"],["plane","Sunken airplane"],["ruins","Drowned ruins"],["cavern","Glowing cavern"],["garden","Sunken garden"],["arch","Eel arch"],["trench","The trench"],["vent","Bubble vent"],["pocket","Air pocket"]],Qa=[["fish","Silverside shoal","Harmless. Scatters when you swim close."],["jelly","Lantern jelly","Drifts and pulses. Stings if you touch its threads."],["eel","Reef moray","Lives in holes. Coils back, then lunges at divers in front."],["lantern","Old Lantern","Hunts the trench by light. A flare draws it away."]],Qn=Te("#cv"),dn;try{dn=new gc({canvas:Qn,antialias:!1,powerPreference:"high-performance"})}catch{throw Te("#nogl").hidden=!1,Te("#title").hidden=!0,at.ready(),new Error("WebGL is not available")}dn.outputColorSpace=tn;dn.toneMapping=$n;dn.info.autoReset=!1;dn.shadowMap.enabled=!0;dn.shadowMap.type=Es;var Jt=new fs;Jt.fog=new ca(1269882,.024);var rn=new on(62,1,.1,400),Nu=new Ia(10479871,1718848,1.6);Jt.add(Nu);var Nc=new Da(14221304,2);Nc.position.set(.3,1,.2);Jt.add(Nc,Nc.target);var kt=new La(16773846,30,24,.5,.5,1);kt.shadow.bias=-6e-4;kt.shadow.normalBias=.03;kt.shadow.camera.near=.3;Jt.add(kt,kt.target);var Ac=new Ss(16730682,0,30,1);Jt.add(Ac);Wt.uCaus.value=Tp();var Vn=gm(at.store),Mt=Vn.sfx,Hu=Ap(Jt,16),Gu=Rp(Jt,1800),jn=Cp(Jt,320),Vu=Ip(Jt,96),_m=Pp(Jt),Pr=Lp(dn),Gn=mm(Jt),Wu=$p();Wu.position.set(0,0,0);Jt.add(Wu);var yn=im();Jt.add(yn.root);yn.root.visible=!1;var Xu=new Fn(2.6,11,18,1,!0);Xu.translate(0,-5.5,0);Xu.rotateX(-Math.PI/2);var Ds=new ct(Xu,new Vt({uniforms:{uStr:{value:0}},transparent:!0,depthWrite:!1,blending:Yn,side:Bt,vertexShader:"varying float vL; varying vec3 vN, vV; void main(){ vL = clamp(position.z / 11.0, 0.0, 1.0); vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float uStr; varying float vL; varying vec3 vN, vV; void main(){ float f = pow(abs(dot(vN, vV)), 1.6); float a = pow(1.0 - vL, 1.8) * smoothstep(0.0, 0.08, vL) * f * uStr; gl_FragColor = vec4(vec3(1.0, 0.95, 0.82) * a * 0.13, 1.0); }"}));Ds.frustumCulled=!1;Ds.renderOrder=9;Jt.add(Ds);var tM=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,180,.6)"),t.addColorStop(1,"rgba(255,80,60,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=new ga(n);return i.colorSpace=tn,i})(),Ur=[];for(let n=0;n<4;n++){let e=new ct(new Pt(.04,.04,.3,6),new qn({color:16732224})),t=new fa(new hr({map:tM,color:16736336,blending:Yn,depthWrite:!1,transparent:!0}));t.scale.set(1.3,1.3,1),e.add(t),e.visible=!1,Jt.add(e),Ur.push({m:e,s:t,p:e.position,v:new N,life:0,rest:!1})}var nM=[{pr:2,shadow:1024,post:!0,msaa:4,snow:1800,dens:1,rays:16,fish:1,bub:320},{pr:1.5,shadow:512,post:!0,msaa:0,snow:1100,dens:.75,rays:12,fish:.8,bub:240},{pr:1,shadow:0,post:!1,msaa:0,snow:600,dens:.5,rays:8,fish:.65,bub:160},{pr:.75,shadow:0,post:!1,msaa:0,snow:300,dens:.3,rays:5,fish:.5,bub:100}],Ls=eo.has("q")?Tt(Number(eo.get("q"))|0,0,3):at.coarse?2:0,ym=eo.has("q"),Ps=1;function Uc(){let n=nM[Ls];Ps=n.pr<1?n.pr:Math.min(devicePixelRatio||1,n.pr),dn.setPixelRatio(Ps);let e=n.shadow>0;kt.castShadow!==e&&(kt.castShadow=e),e&&kt.shadow.mapSize.x!==n.shadow&&(kt.shadow.mapSize.set(n.shadow,n.shadow),kt.shadow.map&&(kt.shadow.map.dispose(),kt.shadow.map=null)),Pr.configure(n.post,n.msaa),Gu.setCount(n.snow),Hu.setCount(n.rays),jn.setCap(n.bub),Dn&&(Dn.setDensity(n.dens),Dn.setShadows(e)),Gn.fishMesh.count=Math.min(Gn.counts.fish,Math.round(Gn.counts.fish*n.fish)),Em()}function Em(){let n=innerWidth,e=innerHeight;dn.setSize(n,e,!1),Pr.setSize(n*Ps,e*Ps),rn.aspect=n/e,rn.fov=n/e<.8?74:62,rn.updateProjectionMatrix(),Gu.px=Ps,jn.mat.uniforms.uPx.value=Ps,Vu.mat.uniforms.uPx.value=Ps}addEventListener("resize",()=>{Em(),to||ja()});var iM=Number(eo.get("seed"))||20261202,Oe={bank:at.store.get("bank",0)|0,earned:at.store.get("earned",0)|0,up:Object.assign({tank:0,fins:0,bag:0,lamp:0,flares:0,crowbar:0,depth:0},at.store.get("up",{})),site:at.store.get("site",0)|0,mode:at.store.get("mode","expedition")==="calm"?"calm":"expedition",taken:at.store.get("taken",{}),codex:Object.assign({places:{},items:{},creatures:{}},at.store.get("codex",{})),dives:at.store.get("dives",0)|0,best:at.store.get("best",0)|0};function Os(){for(let n of["bank","earned","up","site","mode","taken","codex","dives","best"])at.store.set(n,Oe[n])}var io=()=>{let n=0;for(;Oe.earned>=ku(n+1);)n++;return n};Oe.site=Tt(Oe.site,0,io());var Xe=null,Dn=null,Fr=-1;function Oc(n){Dn&&(Dn.dispose(),Dn=null),Gn.clear(),Xe=Eu(n,iM),Fr=n;let e=new Set(Oe.taken[n]||[]);for(let t of Xe.items)e.has(t.id)&&(t.taken=!0);Dn=fm(Xe),Jt.add(Dn.group),Wu.rotation.y=Math.atan2(-Xe.az,Xe.ax);for(let t of Xe.items)t.taken&&Dn.hideItem(t.id);Vu.set(Xe.items),Gn.spawn(Xe,{hostile:pt==="dive"&&Oe.mode!=="calm",fishK:1}),Uc(),Hu.reset();for(let t of Xe.pockets)t.left=45;for(let t of Xe.vents)t.left=25}var pt="title",Fs=0,ge={pos:new N(1.5,-1.2,-2),vel:new N,yaw:Math.PI,pitch:0,kick:0,r:.42},Je={yaw:Math.PI,pitch:-.22,dist:4.6,pos:new N,init:!1,dragT:9},Z=null;function sM(){let n=100*(1+Oe.up.tank*.3);return{t:0,air:n,cap:n,bag:[],banked:[],bankedValue:0,flares:1+Oe.up.flares,lampOn:!0,maxDepth:0,newCodex:0,hurt:0,stun:0,pry:null,breath:0,lowBeep:0,pressT:0,reason:"",endT:0,currentT:0,discovered:new Set,msgT:0,calm:Oe.mode==="calm",rating:Ya[Oe.up.depth],bagCap:Sm[Oe.up.bag],speed:2.6*(1+Oe.up.fins*.14),unlockedBefore:io()}}var Ns=()=>Z.bag.reduce((n,e)=>n+e.kg,0),Rc=()=>Z.bag.reduce((n,e)=>n+e.value,0);function Bc(){if(!(at.paused&&!at.has("user"))){pt="dive",Z=sM(),Oe.dives++,Os(),Oc(Oe.site),ge.pos.set(Xe.ax*6.5,-4.2,Xe.az*6.5),ge.vel.set(Xe.ax*.8,-.5,Xe.az*.8),ge.yaw=Math.atan2(Xe.ax,Xe.az),ge.pitch=0,Je.yaw=ge.yaw,Je.pitch=-.62,Je.init=!1,yn.root.visible=!0;for(let n of Ur)n.life=0,n.m.visible=!1;jn.clear(),jn.emit(ge.pos.x,ge.pos.y,ge.pos.z,30,1.2,.07,1.2),zc(),Vn.unlock(),Mt.splash(),aM(),Zt(Xe.name,Oe.dives<=1?"Hold Shift or Down to dive \xB7 follow the glints":`Site ${Fr+1} \xB7 ${Z.calm?"Calm Dive":"Expedition"}`),at.say(`Diving at ${Xe.name}. Air full.`),Lm(),so(),Qn.focus({preventScroll:!0})}}function qu(n){pt==="dive"&&(Z.reason=n,pt="ending",Z.endT=0,n==="blackout"?(Mt.blackout(),Zt("Out of air","The crew hauls you up")):n==="aboard"?(Rm("boat"),Zt("All aboard","Haul sold at the dock"),Mt.bank()):n==="quit"&&Zt("Surfacing","The crew pulls you up"))}function rM(){pt="debrief";let n=Z.reason==="blackout"||Z.reason==="quit"?Z.bag.slice():[];n.length&&(Z.bag.length=0),Oe.bank+=Z.bankedValue,Oe.earned+=Z.bankedValue,Oe.best=Math.max(Oe.best,Z.bankedValue);let e=Oe.taken[Fr]||[];Oe.taken[Fr]=[...new Set([...e,...Z.banked.map(a=>a.id)])],Os(),Te("#dbTitle").textContent=Z.reason==="blackout"?"Blacked out":"Dive complete",Te("#dbValue").textContent="+"+Z.bankedValue.toLocaleString("en"),Te("#dbSub").textContent=Z.reason==="quit"?n.length?`You surfaced early and left ${n.length} item${n.length>1?"s":""} behind.`:"You surfaced early.":Z.reason==="blackout"?n.length?`Your bag sank with ${n.length} item${n.length>1?"s":""}. Anything sent up from a buoy is safe.`:"Nothing was lost: your bag was empty.":Z.bankedValue?"The salvage yard paid in full.":"Nothing brought up this time.",Te("#dbSub").classList.toggle("bad",Z.reason==="blackout"),Te("#dbItems").textContent=Z.banked.length,Te("#dbDepth").textContent=Math.round(Z.maxDepth)+" m",Te("#dbTime").textContent=`${Math.floor(Z.t/60)}:${String(Math.floor(Z.t%60)).padStart(2,"0")}`,Te("#dbNew").textContent=Z.newCodex;let t=Te("#dbFinds");t.replaceChildren();let i=(a,o)=>{let l=new Map;for(let c of a)l.set(c.kind,(l.get(c.kind)||0)+1);for(let[c,h]of l){let d=document.createElement("li");d.textContent=`${Kn[c].name}${h>1?" \xD7"+h:""}`,o&&(d.className=o),t.append(d)}};i(Z.banked),i(n,"lost");let s=io(),r=Te("#dbUnlock");r.hidden=!(s>Z.unlockedBefore),s>Z.unlockedBefore&&(r.textContent=`New dive site: ${Tr(s).name}`),yn.root.visible=!1,zc(),Te("#again").focus({preventScroll:!0}),at.say(`${Te("#dbTitle").textContent}. You earned ${Z.bankedValue} marks.`)}var Fi=Te("#toast"),Ir=0,Us=[];function Zt(n,e=""){Us.push([n,e]),Us.length>3&&Us.shift()}function aM(){Us.length=0,Ir=0,Fi.classList.remove("on")}function oM(n){if(Ir-=n,Ir<=0&&Us.length){let[e,t]=Us.shift();if(Fi.innerHTML="",Fi.append(e),t){let i=document.createElement("small");i.textContent=t,Fi.append(i)}Fi.classList.add("on"),Ir=2.6}else(Ir<=.35&&Fi.classList.contains("on")&&!Us.length||Ir<=0&&Fi.classList.contains("on"))&&Fi.classList.remove("on")}function Oi(n,e,t,i){let s=Oe.codex[n];return s[e]?!1:(s[e]=t,Os(),Z&&Z.newCodex++,Zt(t,i||"Added to the codex"),Mt.discover(),at.say(`Discovered: ${t}`),!0)}var In={f:0,b:0,l:0,r:0,up:0,down:0,sprint:0},wm={w:"f",W:"f",ArrowUp:"f",s:"b",S:"b",ArrowDown:"b",a:"l",A:"l",ArrowLeft:"l",d:"r",D:"r",ArrowRight:"r"," ":"up",Shift:"down",c:"down",C:"down",r:"sprint",R:"sprint"},sn={act:0,flare:0,lamp:0},ft={active:!1,id:-1,bx:0,by:0,x:0,y:0,full:0},Ln={id:-1,x:0,y:0,mouse:!1},Or={up:0,down:0},Br=at.coarse,Cn=null,Dt={x:0,y:0,lx:0,ly:0,up:0,down:0,sprint:0,prev:[]};function lM(){Dt.x=Dt.y=Dt.lx=Dt.ly=Dt.up=Dt.down=Dt.sprint=0;let n=navigator.getGamepads?[...navigator.getGamepads()].find(s=>s&&s.connected):null;if(!n)return;let e=s=>Math.abs(s)<.15?0:s,t=s=>!!(n.buttons[s]&&n.buttons[s].pressed);Dt.x=e(n.axes[0]||0),Dt.y=e(n.axes[1]||0),Dt.lx=e(n.axes[2]||0),Dt.ly=e(n.axes[3]||0),Dt.up=t(0)?1:0,Dt.down=t(1)||t(6)?1:0,Dt.sprint=t(5)||t(7)?1:0;let i=s=>!!Dt.prev[s];t(2)&&!i(2)&&(sn.act=1),t(3)&&!i(3)&&(sn.flare=1),t(4)&&!i(4)&&(sn.lamp=1),t(9)&&!i(9)&&pt==="dive"&&Ju(),Dt.prev=n.buttons.map(s=>s.pressed)}var Tm=new N,Bi=new N,vn=new N,vm=new N,ss=new N,is=[[0,2194580],[12,1268336],[28,668489],[52,334122],[85,133652],[130,66569]].map(([n,e])=>[n,new We(e)]),Ja=new We;function cM(n,e){for(let t=1;t<is.length;t++)if(n<is[t][0]||t===is.length-1){let i=Tt((n-is[t-1][0])/(is[t][0]-is[t-1][0]),0,1);return e.copy(is[t-1][1]).lerp(is[t][1],i)}return e}var Hn=0,Cc=0,Mn=null,Uu="";function Yu(n){let e=Math.cos(Je.pitch);return n.set(Math.sin(Je.yaw)*e,Math.sin(Je.pitch),Math.cos(Je.yaw)*e)}function $u(n){if(Fs+=n,Wt.uTime.value=Fs,pt==="dive"||pt==="ending"?uM(n):hM(n),Xe){let e=Ur.filter(i=>i.life>0),t=Gn.update(n,{site:Xe,diver:pt==="dive"?ge.pos:ss.set(0,50,0),dvel:ge.vel,lamp:Z?Z.lampOn:!0,flares:e});if(pt==="dive")for(let i of t)_M(i)}Cm(n),oM(n)}function hM(n){if(!Xe)return;let e=Xe.feats.find(s=>s.kind!=="buoy"&&s.kind!=="vent"&&s.kind!=="eelrock")||{x:0,z:0,bed:-15},t=Fs*.045+.6,i=rn.aspect<1?25:17;rn.position.set(e.x+Math.cos(t)*i,Math.min(-1,e.bed+7+Math.sin(Fs*.1)*1.2),e.z+Math.sin(t)*i),rn.lookAt(e.x,e.bed+2.2,e.z),kt.intensity=0,Ds.material.uniforms.uStr.value=0,Hn=0}function uM(n){Z.t+=n;let e=pt==="ending",t=0,i=0,s=0,r=0,a=null;Cn?(Cn.dir&&(a=Bi.set(Cn.dir[0],Cn.dir[1],Cn.dir[2])),t=Cn.x||0,i=Cn.z||0,s=Cn.u||0,r=Cn.sprint?1:0,Cn.act&&(sn.act=1),Cn.flare&&(sn.flare=1),Cn.lamp&&(sn.lamp=1)):(lM(),t=In.r-In.l+ft.x+Dt.x,i=In.f-In.b-ft.y-Dt.y,s=In.up-In.down+Or.up-Or.down+Dt.up-Dt.down,r=In.sprint||Dt.sprint||ft.full>.25?1:0,(Dt.lx||Dt.ly)&&(Je.yaw-=Dt.lx*2.4*n,Je.pitch=Tt(Je.pitch-Dt.ly*1.8*n,-1.25,1),Je.dragT=0)),e&&(t=i=s=0,r=0,a=null),Yu(vn);let o=Tm.set(Math.sin(Je.yaw)*Math.cos(Je.pitch+.28),Math.sin(Je.pitch+.28),Math.cos(Je.yaw)*Math.cos(Je.pitch+.28));vm.set(-Math.cos(Je.yaw),0,Math.sin(Je.yaw));let l=a?a.clone():new N().addScaledVector(o,Tt(i,-1,1)).addScaledVector(vm,Tt(t,-1,1));l.y+=Tt(s,-1,1);let c=l.length();c>1&&l.divideScalar(c);let h=c>.05,d=Ns(),u=d/Z.bagCap,f=Z.speed*(1-u*.3)*(r&&h?1.65:1)*(Z.stun>0?.45:1);Z.stun-=n,Je.dragT+=n,!Cn&&h&&Je.dragT>1.2&&Math.abs(t)>.1&&i>.1&&(Je.yaw+=-Math.sign(t)*Math.min(Math.abs(t),1)*.9*n);let g=h?2.4:1.5;ge.vel.x=An(ge.vel.x,l.x*f,g,n),ge.vel.y=An(ge.vel.y,l.y*f,g,n),ge.vel.z=An(ge.vel.z,l.z*f,g,n),ge.vel.y-=u*.35*n,e&&(ge.vel.y+=(Z.reason==="blackout"?1.2:2)*n),ge.pos.addScaledVector(ge.vel,n),Xe.collide(ge.pos,ge.r,ge.vel),ge.pos.y>-.55&&(ge.pos.y=-.55,ge.vel.y>0&&(ge.vel.y=0));let _=ge.pos.x-Xe.cx,m=ge.pos.z-Xe.cz,p=Math.hypot(_,m),v=Xe.R*.93;if(p>v){let L=(p-v)*1.5;ge.vel.x-=_/p*L*n*4,ge.vel.z-=m/p*L*n*4,p>v+6&&(ge.pos.x=Xe.cx+_/p*(v+6),ge.pos.z=Xe.cz+m/p*(v+6)),(Z.currentT-=n)<=0&&(Zt("Strong current","Turn back toward the site"),Z.currentT=6)}let y=-ge.pos.y;Z.maxDepth=Math.max(Z.maxDepth,y);let M=y>Z.rating,A=.55*(1+y/30)*(r&&h?1.9-Oe.up.fins*.2:1)*(Z.calm?.6:1)*(M?3.5:1);e||(Z.air-=A*n),M&&!e&&(Z.pressT-=n,Z.pressT<=0&&(Mt.pressure(),Z.pressT=1.6,Z.msgT<=0&&(Zt("Too deep for your suit",`Rated to ${Z.rating} m \xB7 climb up`),Z.msgT=7))),Z.msgT-=n;let T=null;for(let L of Xe.pockets)Math.hypot(ge.pos.x-L.x,ge.pos.z-L.z)<L.r&&ge.pos.y>L.y-1.1&&(T=L);if(T&&!e&&(Oi("places","pocket","Air pocket","Breathe here to top up your tank"),T.left>0&&Z.air<Z.cap)){let L=Math.min(T.left,20*n,Z.cap-Z.air);Z.air+=L,T.left-=L,Mt.refill(),T.left<=0&&Zt("Pocket spent","The trapped air is gone")}for(let L of Xe.vents){L.left=Math.min(25,L.left+n*.8);let J=Math.hypot(ge.pos.x-L.x,ge.pos.z-L.z);if(J<5&&ge.pos.y>L.y-1&&Oi("places","vent","Bubble vent","Swim into the stream for a little air"),!e&&J<1.7&&ge.pos.y>L.y-1&&ge.pos.y<L.y+9&&L.left>1&&Z.air<Z.cap){let ne=Math.min(L.left,7*n,Z.cap-Z.air);Z.air+=ne,L.left-=ne,Math.random()<.05&&Mt.refill()}}if(!e&&Z.air/Z.cap<.25&&(Z.lowBeep-=n,Z.lowBeep<=0&&(Mt.lowAir(),Z.lowBeep=Z.air/Z.cap<.1?.8:1.6)),!e&&Z.air<=0&&(Z.air=0,qu("blackout")),Z.breath+=n*(r&&h?1.5:1)*(1+y/120),!e&&Z.breath>3.4&&(Z.breath=0,Mt.inhale(),setTimeout(()=>{pt==="dive"&&(Mt.exhale(y),jn.emit(ge.pos.x+Math.sin(ge.yaw)*.55,ge.pos.y+.25,ge.pos.z+Math.cos(ge.yaw)*.55,9,.12,.045))},1300)),sn.lamp&&(sn.lamp=0,e||(Z.lampOn=!Z.lampOn,Mt.lamp(),at.say(Z.lampOn?"Lamp on":"Lamp off"))),sn.flare&&(sn.flare=0,e||fM()),Mn=e?null:pM(),sn.act&&(sn.act=0,Mn&&mM(Mn)),Z.pry){let L=Z.pry.item;Z.pry.t+=n,!Mn||Mn.item!==L?Z.pry=null:(Math.random()<n*5&&Mt.pry(),Z.pry.t>=Z.pry.need&&(Z.pry=null,gM(L)))}e||xM();let x=Math.hypot(ge.vel.x,ge.vel.z),E=ge.vel.length();x>.25&&(ge.yaw=Am(ge.yaw,Math.atan2(ge.vel.x,ge.vel.z),1-Math.exp(-6*n)));let U=E>.4?-Math.atan2(ge.vel.y,Math.max(x,.01))*.8:e?-1.2:-.7;ge.pitch=An(ge.pitch,Tt(U,-1.3,1.1),4,n),ge.kick+=n*(2.5+E*3.2);let P=.12+Math.min(E,4)*.12;yn.root.position.copy(ge.pos),yn.root.rotation.set(ge.pitch,ge.yaw,Math.sin(ge.kick*.5)*.04,"YXZ"),yn.legL.rotation.x=Math.sin(ge.kick)*P,yn.legR.rotation.x=-Math.sin(ge.kick)*P;let H=Mn&&Mn.type==="item"?1:0;yn.armL.rotation.x=An(yn.armL.rotation.x,H?-2.6:.2+Math.sin(ge.kick*.5)*.05,6,n),yn.armR.rotation.x=yn.armL.rotation.x,yn.bag.scale.setScalar(.6+Math.min(1,u)*.8),dM(n);let q=bm[Oe.up.lamp];ss.set(0,.2,.5).applyEuler(yn.root.rotation).add(ge.pos),kt.position.copy(ss),kt.target.position.copy(ss).addScaledVector(vn,10),kt.intensity=Z.lampOn&&!(e&&Z.reason==="blackout")?q.i:0,kt.distance=q.d,kt.angle=q.a,kt.shadow.camera.far=q.d,Wt.uLampPos.value.copy(ss),Wt.uLampDir.value.copy(vn),Wt.uLampOn.value=kt.intensity>0?1:0,Ds.position.copy(ss),Ds.lookAt(Bi.copy(ss).add(vn)),Ds.material.uniforms.uStr.value=kt.intensity>0?.25+hn(6,40,y)*.75:0,yn.lampGlow.visible=kt.intensity>0;let te=null;for(let L of Ur)if(!(L.life<=0)){if(L.life-=n,!L.rest){L.v.multiplyScalar(Math.exp(-1.4*n)),L.v.y-=.9*n,L.p.addScaledVector(L.v,n);let J=Xe.heightAt(L.p.x,L.p.z)+.05;(L.p.y<J||Xe.colSdf(L.p.x,L.p.y,L.p.z)<.05)&&(L.p.y=Math.max(L.p.y,J),L.rest=!0)}L.m.rotation.z+=n*(L.rest?0:6),Math.random()<n*14&&jn.emit(L.p.x,L.p.y+.1,L.p.z,1,.05,.03,.6),L.s.material.opacity=.75+Math.random()*.25,L.life<=0?L.m.visible=!1:(!te||L.life>te.life)&&(te=L)}te?(Ac.position.copy(te.p).y+=.4,Ac.intensity=Math.min(1,te.life/2)*(13+Math.sin(Fs*37)*2+Math.random()*2.5)):Ac.intensity=0,e&&(Z.endT+=n,Te("#fade").style.opacity=String(Tt((Z.endT-.6)/1.6,0,1)),Z.endT>2.4&&(Te("#fade").style.opacity="0",rM())),Z.hurt=Math.max(0,Z.hurt-n*1.4)}function Am(n,e,t){let i=((e-n+Math.PI)%et+et)%et-Math.PI;return n+i*t}function dM(n){let e=ss.copy(ge.pos).add(Bi.set(0,.45,0));Yu(vn);let t=Je.dist,i=.25;for(let r=1.1;r<=Je.dist;r+=i){let a=e.x-vn.x*r,o=e.y-vn.y*r+.3*(r/Je.dist),l=e.z-vn.z*r;if(Xe.sdf(a,o,l)<.32||o>-.25){t=Math.max(1.1,r-i);break}}Je.curD=Je.init?Math.min(t,An(Je.curD,t,3,n)):t;let s=Tm.set(e.x-vn.x*Je.curD,e.y-vn.y*Je.curD+.3*(Je.curD/Je.dist),e.z-vn.z*Je.curD);Je.init?Je.pos.lerp(s,1-Math.exp(-14*n)):(Je.pos.copy(s),Je.init=!0),Je.pos.y=Math.min(Je.pos.y,-.3),rn.position.copy(Je.pos),rn.lookAt(e.x+vn.x*2,e.y+vn.y*2,e.z+vn.z*2)}function fM(){if(Z.flares<=0){Zt("No flares left"),Mt.full();return}let n=Ur.find(e=>e.life<=0)||Ur.reduce((e,t)=>e.life<t.life?e:t);Z.flares--,n.life=24,n.rest=!1,n.m.visible=!0,n.p.copy(ge.pos).add(Bi.set(0,.3,0)),Yu(vn),n.v.copy(vn).multiplyScalar(7).add(ge.vel).add(Bi.set(0,1.2,0)),Mt.flare(),at.say(`Flare thrown. ${Z.flares} left.`)}function pM(){let n=null,e=1e9,t=ge.pos.x,i=ge.pos.y,s=ge.pos.z;if(Z.maxDepth>6&&Math.hypot(t,s)<5.5&&i>-4)return{type:"boat",d:0};for(let r of Xe.items){if(r.taken)continue;let a=Math.hypot(r.x-t,r.y+.3-i,r.z-s);a<2.5&&a<e&&(e=a,n={type:"item",item:r,d:a})}for(let r=0;r<Xe.buoys.length;r++){let a=Xe.buoys[r],o=Math.hypot(a.x-t,a.y+.8-i,a.z-s);o<3.2&&o<e&&Z.bag.length&&(e=o,n={type:"basket",b:a,d:o})}return n}function mM(n){if(n.type==="boat"){qu("aboard");return}if(n.type==="basket"){let t=Z.bag.length,i=Rc();Rm("buoy"),Zt(`Haul sent up \xB7 +${i}`,`${t} item${t>1?"s":""} safe on the boat`),Mt.bank(),jn.emit(n.b.x,n.b.y+1.5,n.b.z,40,1,.08,1.6),at.say(`Sent up ${t} items worth ${i} marks.`);return}let e=n.item;if(e.sealed){if(!Oe.up.crowbar){Zt("Sealed chest","You need a crowbar from the dive shop"),Mt.full();return}Z.pry||(Z.pry={item:e,t:0,need:Oe.up.crowbar>=2?.8:1.8},Mt.pry());return}Zu(e)}function Zu(n){return Ns()+n.kg>Z.bagCap+1e-6?(Zt("Bag too heavy",`Bank your haul first (${n.kg} kg needed)`),Mt.full(),!1):(n.taken=!0,Dn.hideItem(n.id),Vu.hide(Xe.items.indexOf(n)),Z.bag.push(n),n.kg>=4?Mt.heavy():Mt.grab(),jn.emit(n.x,n.y+.3,n.z,6,.3,.04,.8),Oi("items",n.kind,Kn[n.kind].name,Kn[n.kind].desc)||at.say(`${Kn[n.kind].name}, ${n.value} marks.`),!0)}function gM(n){n.sealed=!1,Mt.open(),jn.emit(n.x,n.y+.4,n.z,24,.5,.06,1),Zu(n)||Zt("Chest pried open","Bank your haul to make room for it")}function Rm(n){for(let e of Z.bag)Z.banked.push(e),Z.bankedValue+=e.value;Z.bag.length=0}function xM(){let n=ge.pos;for(let t of Xe.feats){if(!t.name||Z.discovered.has(t))continue;let i=Math.hypot(n.x-t.x,n.z-t.z);(t.kind==="cavern"?Xe.inCave(n.x,n.y,n.z)===t:i<t.r+(t.kind==="garden"?-1:5))&&(Z.discovered.add(t),Oi("places",t.kind,t.name,Du.find(r=>r[0]===t.kind)[1])||Zt(t.name,Du.find(r=>r[0]===t.kind)[1]))}Xe.def.trench&&Xe.trenchDist(n.x,n.z)<16&&n.y<Xe.predator.rim+2&&!Z.discovered.has("trench")&&(Z.discovered.add("trench"),Oi("places","trench","The trench","No light reaches the bottom")||Zt("The trench","Keep your lamp low"));let e=Gn;if(!Oe.codex.creatures.fish&&e.counts.fish){let t=e.fishMesh.instanceMatrix.array;for(let i=0;i<e.counts.fish;i+=5)if(Math.hypot(t[i*16+12]-n.x,t[i*16+13]-n.y,t[i*16+14]-n.z)<7){Oi("creatures","fish","Silverside shoal",Qa[0][2]);break}}if(!Oe.codex.creatures.jelly){for(let t of e.jellies)if(Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)<7){Oi("creatures","jelly","Lantern jelly",Qa[1][2]);break}}if(!Oe.codex.creatures.eel){for(let t of e.eels)if(t.state!=="hide"&&t.a.distanceTo(n)<7){Oi("creatures","eel","Reef moray",Qa[2][2]);break}}!Oe.codex.creatures.lantern&&e.predator&&e.predator.pos.distanceTo(n)<30&&Oi("creatures","lantern","Old Lantern",Qa[3][2])}function _M(n){if(pt!=="dive")return;let e=(t,i,s,r)=>{Bi.set(ge.pos.x-t,ge.pos.y-i,ge.pos.z-s).normalize(),ge.vel.addScaledVector(Bi,r)};n.type==="sting"?(Z.air-=9,Z.hurt=1,Z.stun=1.2,e(n.x,n.y,n.z,2.5),Mt.sting(),Zt("Stung!","Jellyfish threads hang below the bell"),at.say("Stung by a jellyfish. Air lost.")):n.type==="eel"?(Z.air-=14,Z.hurt=1,Z.stun=.8,ge.vel.addScaledVector(Bi.set(n.dx,n.dy,n.dz),5),Mt.bite(),Zt("Eel bite!","Stay clear of the front of its hole"),at.say("Bitten by an eel. Air lost.")):n.type==="hiss"?Mt.hiss():n.type==="bite"?(Z.air-=Math.max(25,Z.cap*.3),Z.hurt=1.4,Z.stun=1.6,ge.vel.addScaledVector(Bi.set(n.dx,n.dy,n.dz).normalize(),9),ge.vel.y+=3,Mt.bite(),Mt.roar(),Zt("Old Lantern!","Throw a flare to draw it off"),at.say("Old Lantern bit you. A lot of air lost.")):n.type==="growl"?(Mt.growl(),Zt("Something is circling","Lamp off, or throw a flare")):n.type==="roar"?Mt.roar():n.type==="lured"&&Z.msgT<=0&&(Zt("It goes for the flare"),Z.msgT=3)}function Cm(n){let e=Math.max(0,-rn.position.y),t=Xe&&Xe.inCave(rn.position.x,rn.position.y,rn.position.z);Hn=An(Hn,t?1:0,2,n),cM(e,Ja),Hn>0&&Ja.lerp(Au.setHex(133648),Hn*.7),Jt.fog.color.copy(Ja),dn.setClearColor(Ja),Jt.fog.density=Jn(.021,.03,hn(0,70,e))*(1-hn(80,130,e)*.18)*(1+Hn*.4);let i=Math.exp(-e/21);if(Nu.intensity=(2.1*i+.09+hn(35,110,e)*.16)*(1-Hn*.6)+Hn*.4,Nc.intensity=2.3*Math.exp(-e/19)*(1-Hn*.92),Nu.color.setHex(10479871).lerp(Au.setHex(3828368),hn(10,60,e)).lerp(Au.setHex(2799808),Hn*.8),Wt.uCausStr.value=1-Hn,Wt.uGlow.value=.8+.8*hn(15,70,e),Hu.update(rn.position,e,Math.exp(-e/30)*(1-Hn)*1),Gu.mat.uniforms.uAmb.value=.25+i*.9,_m.mat.uniforms.uFog.value.copy(Ja),_m.mat.uniforms.uBright.value=.4+i*.9,jn.update(n),Xe)for(let s of Xe.vents)Math.random()<n*(s.left>2?16:3)&&jn.emit(s.x+(Math.random()-.5)*.5,s.y,s.z+(Math.random()-.5)*.5,1,.3,.035+Math.random()*.04,1.2);Pr.uniforms.uDeep.value=hn(10,90,e),Pr.uniforms.uWarp.value=at.reduced?0:1,Cc=An(Cc,Z&&pt==="dive"?Z.hurt:0,8,n),Pr.uniforms.uHurt.value=Math.min(1,Cc)}var Au=new We,yM=Te("#hud"),Im=Te("#touch"),Ic=Te("#prompt"),Ru=Te("#vig"),vM=Te("#marks"),yi=[];function Cu(n,e){let t=document.createElement("div");return t.className="mk "+n,t.innerHTML="<i></i><span></span>",t.querySelector("span").textContent=e,vM.append(t),t}var Pc=0,Cr=new N;function Iu(n,e,t,i,s){Cr.set(e,t,i);let r=Cr.distanceTo(ge.pos);Cr.project(rn);let a=Cr.z>1,o=(Cr.x*.5+.5)*innerWidth,l=(-Cr.y*.5+.5)*innerHeight;a&&(o=innerWidth-o,l=innerHeight-40);let c=52;o=Tt(o,c,innerWidth-c),l=Tt(l,64,innerHeight-64),n.style.transform=`translate(${o.toFixed(0)}px,${l.toFixed(0)}px) translate(-50%,-50%)`,n.lastChild.textContent=`${s} ${Math.round(r)} m`,n.hidden=r<5}function Fu(n){if(pt!=="dive"&&pt!=="ending")return;if(Pc+=n,!yi.length){yi.push(Cu("boat","BOAT"));for(let u=0;u<2;u++)yi.push(Cu("buoy","BUOY"));yi.push(Cu("pocket","WRECK?"))}Iu(yi[0],.4,-.8,-.5,"BOAT");for(let u=0;u<2;u++){let f=Xe.buoys[u];yi[u+1].hidden=!f,f&&(Iu(yi[u+1],f.x,f.y+1.5,f.z,"BUOY"),Z.bag.length||(yi[u+1].hidden=!0))}let e=Xe.feats.find(u=>u.name&&!Z.discovered.has(u)&&["ship","freighter","plane","ruins"].includes(u.kind)&&Math.hypot(u.x-ge.pos.x,u.z-ge.pos.z)<75);yi[3].hidden=!e||Oe.dives>3,e&&Oe.dives<=3&&Iu(yi[3],e.x,e.bed+3,e.z,"WRECK?");let t=Z.air/Z.cap,i=-ge.pos.y>Z.rating;if(Ru.style.setProperty("--hurt",Math.min(1,Cc).toFixed(2)),Ru.style.setProperty("--low",(t<.25?(.5+.5*Math.sin(Fs*6))*(1-t*3):0).toFixed(2)),Ru.style.setProperty("--press",(i?.6+.4*Math.sin(Fs*4):0).toFixed(2)),Pc<.1)return;Pc=0;let s=-ge.pos.y,r=um(s);Te("#depthN").textContent=s.toFixed(s<10?1:0);let a=Te("#zone");a.textContent=i?`Too deep \xB7 rated ${Z.rating} m`:`${bu[r].name} \xB7 rated ${Z.rating} m`,a.classList.toggle("warn",i),Te("#airBar").style.transform=`scaleX(${Tt(t,0,1).toFixed(3)})`,Te("#airPct").textContent=Math.max(0,Math.round(t*100));let o=Te("#airBox");o.classList.toggle("mid",t<.5&&t>=.25),o.classList.toggle("low",t<.25);let l=Ns();Te("#bagBar").style.transform=`scaleX(${Tt(l/Z.bagCap,0,1).toFixed(3)})`,Te("#bagKg").textContent=l%1?l.toFixed(1):l,Te("#bagCap").textContent=Z.bagCap,Te("#bagBox").classList.toggle("full",l>=Z.bagCap-.5),Te("#haulV").textContent=Rc(),Te("#bankedV").textContent=Z.bankedValue,Te("#flareChip").textContent=`Flares ${Z.flares}`,Te("#flareChip").classList.toggle("off",!Z.flares),Te("#lampChip").textContent=Z.lampOn?"Lamp on":"Lamp off",Te("#lampChip").classList.toggle("off",!Z.lampOn),Te("#tLamp").classList.toggle("on",Z.lampOn);let c="",h=!1,d=Br?"GRAB":"E";if(Mn)if(Mn.type==="boat")c=Z.bag.length?`${d} \xB7 Climb aboard and sell ${Rc()} marks of salvage`:`${d} \xB7 Climb aboard and end the dive`;else if(Mn.type==="basket")c=`${d} \xB7 Send your bag up the buoy line (+${Rc()})`;else{let u=Mn.item,f=Kn[u.kind].name;u.sealed&&!Oe.up.crowbar?(c=`${f} \xB7 needs a crowbar`,h=!0):Z.pry&&Z.pry.item===u?c=`Prying open\u2026 ${Math.round(Z.pry.t/Z.pry.need*100)}%`:Ns()+u.kg>Z.bagCap?(c=`${f} \xB7 bag too heavy (${u.kg} kg)`,h=!0):c=`${d} \xB7 ${u.sealed?"Pry open":"Grab"} ${f} \xB7 ${u.value} \xB7 ${u.kg} kg`}c!==Uu&&(Uu=c,Ic.textContent=c,Ic.hidden=!c,Ic.classList.toggle("no",h))}function ja(){dn.info.reset(),Gn.sync(),Pr.render(Jt,rn)}var to=!1,Ou=0,Lr=0,Pu=0,Ec=0,Ka=0,wc=0,Bu=0,Lc=0;function Pm(n){if(Lr=0,!to)return;let e=n-(Ou||n),t=Math.min(.05,e/1e3);Ou=n,$u(t),Fu(t),ja(),++Pu===2&&at.ready(),!ym&&Ls<3&&Pu>3&&(wc=e>100?wc+1:0,wc>=3&&(Ls++,Uc(),wc=0,Ec=0,Ka=0)),!ym&&Ls<3&&Pu>60&&(Ec+=e/1e3,Ka++,Ka>=120&&(Ec/Ka>1/45&&(Ls++,Uc()),Ec=0,Ka=0)),Bu+=t,Lc++,Lr=requestAnimationFrame(Pm)}function so(){!to&&!at.paused&&(to=!0,Ou=0,Lr=requestAnimationFrame(Pm))}function zu(){to=!1,Lr&&cancelAnimationFrame(Lr),Lr=0}at.onPause(()=>{zu(),Vn.suspend(),Vn.ambience(!1);for(let n in In)In[n]=0;ft.active=!1,ft.x=ft.y=0,Or.up=Or.down=0,ro()});at.onResume(()=>{Vn.resume(),so()});Vn.setBlocked(()=>at.paused);function Ju(){pt!=="dive"||at.has("user")||(at.pause("user"),Te("#pause").hidden=!1,Te("#resume").focus({preventScroll:!0}))}function Fc(){Te("#pause").hidden=!0,at.resume("user"),Qn.focus({preventScroll:!0})}setInterval(()=>{!at.paused&&pt==="dive"?Vn.ambience(!0,-ge.pos.y,Hn>.5):at.paused||Vn.ambience(pt==="title"||pt==="debrief",12)},400);function zc(){Te("#title").hidden=pt!=="title",Te("#debrief").hidden=pt!=="debrief",yM.hidden=!(pt==="dive"||pt==="ending"),Im.hidden=!(pt==="dive"&&Br),pt!=="dive"&&(Ic.hidden=!0,Uu=""),zr()}function zr(){for(let a of document.querySelectorAll("[data-mode]"))a.setAttribute("aria-pressed",String(a.dataset.mode===Oe.mode));Te("#bankAmt").textContent=Oe.bank.toLocaleString("en");let n=Oe.site,e=Tr(n),t=io();Te("#siteName").textContent=`${n+1}. ${e.name}`;let i=e.trench||e.floor[1],s=Ya.findIndex(a=>a>=e.floor[1]-6),r=(Oe.taken[n]||[]).length;Te("#siteInfo").textContent=`${e.floor[0]}\u2013${i} m \xB7 ${s>Oe.up.depth?`rating ${Ya[s]} m recommended`:e.blurb}${r?` \xB7 ${r} recovered`:""}`,Te("#sitePrev").disabled=n<=0,Te("#siteNext").disabled=!1,Te("#siteNext").setAttribute("aria-label",n+1>t?`Next dive site is locked: bank ${ku(n+1)-Oe.earned} more marks`:"Next dive site")}function Lm(){document.body.classList.toggle("touch",Br),Im.hidden=!(pt==="dive"&&Br)}for(let n of document.querySelectorAll("[data-mode]"))n.addEventListener("click",()=>{Oe.mode=n.dataset.mode,Os(),zr(),Mt.click()});function Ku(n){let e=Oe.site+n,t=io();if(!(e<0)){if(e>t){Mt.full(),Te("#siteInfo").textContent=`Locked \xB7 bank ${ku(e)-Oe.earned} more marks to chart ${Tr(e).name}`;return}Oe.site=e,Os(),Mt.click(),Oc(e),zr()}}Te("#sitePrev").addEventListener("click",()=>Ku(-1));Te("#siteNext").addEventListener("click",()=>Ku(1));Te("#dive").addEventListener("click",()=>Bc());Te("#again").addEventListener("click",()=>Bc());Te("#toTitle").addEventListener("click",Dm);Te("#resume").addEventListener("click",Fc);Te("#quit").addEventListener("click",()=>{Fc(),qu("quit")});Te("#pauseBtn").addEventListener("click",Ju);function Dm(){pt="title",Z=null,yn.root.visible=!1,Fr!==Oe.site?Oc(Oe.site):Gn.spawn(Xe,{hostile:!1}),zc(),so(),Te("#dive").focus({preventScroll:!0})}var Dr=Te("#shop"),no=Te("#codex"),Dc=null;function kc(n,e){Dc=document.activeElement,e(),n.hidden=!1,n.querySelector(".cta").focus({preventScroll:!0})}function Qu(n){n.hidden=!0,zr(),Dc&&Dc.focus&&Dc.focus({preventScroll:!0})}function ju(){Te("#shopBank").textContent=Oe.bank.toLocaleString("en");let n=Te("#shopList");n.replaceChildren();for(let[e,t]of Object.entries(Mm)){let i=Oe.up[e],s=document.createElement("li");s.innerHTML='<div class="un"><b></b><span></span><i class="pips"></i></div><button type="button" class="btn buy"></button>',s.querySelector("b").textContent=t.name,s.querySelector("span").textContent=i>=t.max?t.desc(i):`${t.desc(i)} \u2192 ${t.desc(i+1).replace(/^(Holds|Carries|Beam reaches|Safe to|Swim) /,"")}`,e==="crowbar"&&(s.querySelector("span").textContent=t.desc(i));let r=s.querySelector(".pips");r.innerHTML=Array.from({length:t.max},(o,l)=>`<em class="${l<i?"on":""}"></em>`).join(""),r.setAttribute("aria-label",`Level ${i} of ${t.max}`);let a=s.querySelector(".buy");if(i>=t.max)a.textContent="Maxed",a.disabled=!0;else{let o=t.cost[i];a.textContent=o.toLocaleString("en"),a.setAttribute("aria-label",`Buy ${t.name} level ${i+1} for ${o} marks`),a.disabled=Oe.bank<o,a.addEventListener("click",()=>Nm(e))}n.append(s)}}function Nm(n){let e=Mm[n],t=Oe.up[n];return t>=e.max||Oe.bank<e.cost[t]?!1:(Oe.bank-=e.cost[t],Oe.up[n]=t+1,Os(),Mt.buy(),ju(),zr(),at.say(`${e.name} is now level ${t+1}.`),!0)}function Um(){let n=Te("#codexList");n.replaceChildren();let e=(r,a,o)=>{let l=document.createElement("li");l.className=r;let c=document.createElement("b");c.textContent=a,l.append(c),o&&l.append(o),n.append(l)},t=r=>{let a=document.createElement("li");a.className="h",a.textContent=r,n.append(a)},i=0,s=0;t("Places");for(let[r,a]of Du){s++;let o=Oe.codex.places[r];o&&i++,e(o?"":"unk",o?o===a?a:o:"???",o&&o!==a?a:"Not found yet")}t("Valuables");for(let[r,a]of Object.entries(Kn)){s++;let o=Oe.codex.items[r];o&&i++,e(o?"":"unk",o?a.name:"???",o?a.desc:"Not found yet")}t("Creatures");for(let[r,a,o]of Qa){s++;let l=Oe.codex.creatures[r];l&&i++,e(l?"":"unk",l?a:"???",l?o:"Not seen yet")}Te("#codexSum").textContent=`${i} of ${s} discovered`}Te("#shopBtn").addEventListener("click",()=>kc(Dr,ju));Te("#dbShop").addEventListener("click",()=>kc(Dr,ju));Te("#shopClose").addEventListener("click",()=>Qu(Dr));Te("#codexBtn").addEventListener("click",()=>kc(no,Um));Te("#dbCodex").addEventListener("click",()=>kc(no,Um));Te("#codexClose").addEventListener("click",()=>Qu(no));var Fm=document.querySelectorAll("[data-mute]");function ed(){for(let n of Fm)n.setAttribute("aria-pressed",String(Vn.muted)),n.setAttribute("aria-label","Mute sound")}for(let n of Fm)n.addEventListener("click",()=>{Vn.setMuted(!Vn.muted),ed()});ed();var Nr=Te("#help");Te("#helpBtn").addEventListener("click",()=>{Nr.showModal?Nr.showModal():Nr.setAttribute("open",""),Te("#helpTitle").focus(),at.pause("help")});Te("#helpClose").addEventListener("click",()=>Nr.close());Nr.addEventListener("close",()=>{at.resume("help"),Te("#helpBtn").focus({preventScroll:!0})});addEventListener("keydown",n=>{if(Nr.open||n.ctrlKey||n.metaKey||n.altKey)return;if(!Dr.hidden||!no.hidden){n.key==="Escape"&&Qu(Dr.hidden?no:Dr);return}let e=n.target&&n.target.closest&&n.target.closest("button"),t=wm[n.key];if(pt==="dive"){if(t){n.preventDefault(),In[t]=1;return}if(!n.repeat){if(n.key==="e"||n.key==="E"||n.key==="Enter"&&!e){sn.act=1;return}if(n.key==="f"||n.key==="F"){sn.flare=1;return}if(n.key==="q"||n.key==="Q"){sn.lamp=1;return}if(n.key==="p"||n.key==="P"||n.key==="Escape"){at.has("user")?Fc():Ju();return}}}else if(!n.repeat&&(n.key==="p"||n.key==="P"||n.key==="Escape")&&at.has("user")){Fc();return}if((n.key==="m"||n.key==="M")&&!n.repeat){Vn.setMuted(!Vn.muted),ed();return}n.key==="Enter"&&!e&&(pt==="title"||pt==="debrief")&&Bc()});addEventListener("keyup",n=>{let e=wm[n.key];e&&(In[e]=0),n.key==="Shift"&&(In.down=0)});addEventListener("blur",()=>{for(let n in In)In[n]=0});var Tc=Te("#stickKnob"),Lu=Te("#stickBase");function ro(){Lu.hidden=Tc.hidden=!ft.active,ft.active&&(Lu.style.left=ft.bx+"px",Lu.style.top=ft.by+"px",Tc.style.left=ft.bx+ft.x*46+"px",Tc.style.top=ft.by+ft.y*46+"px",Tc.classList.toggle("sprint",ft.full>.25))}Qn.addEventListener("pointerdown",n=>{if(pt==="dive"){if(n.pointerType==="mouse"){if(n.button!==0&&n.button!==2)return;Ln.id=n.pointerId,Ln.x=n.clientX,Ln.y=n.clientY,Qn.setPointerCapture(n.pointerId);return}Br||(Br=!0,Lm()),!ft.active&&n.clientX<innerWidth*.42?(Object.assign(ft,{active:!0,id:n.pointerId,bx:n.clientX,by:n.clientY,x:0,y:0,full:0}),Qn.setPointerCapture(n.pointerId),ro()):Ln.id<0&&(Ln.id=n.pointerId,Ln.x=n.clientX,Ln.y=n.clientY,Qn.setPointerCapture(n.pointerId))}});Qn.addEventListener("pointermove",n=>{if(n.pointerId===Ln.id){let e=n.pointerType==="mouse"?.0055:.008;Je.yaw-=(n.clientX-Ln.x)*e,Je.pitch=Tt(Je.pitch-(n.clientY-Ln.y)*e,-1.25,1),Je.dragT=0,Ln.x=n.clientX,Ln.y=n.clientY;return}if(ft.active&&n.pointerId===ft.id){let e=n.clientX-ft.bx,t=n.clientY-ft.by,i=Math.hypot(e,t),s=46,r=Math.min(1,i/s);ft.x=i?e/i*(r<.12?0:r):0,ft.y=i?t/i*(r<.12?0:r):0,i>s*1.5&&(ft.bx=n.clientX-e/i*s*1.5,ft.by=n.clientY-t/i*s*1.5),ro()}});var Om=n=>{n.pointerId===Ln.id&&(Ln.id=-1),ft.active&&n.pointerId===ft.id&&(ft.active=!1,ft.x=ft.y=0,ft.full=0,ro())};Qn.addEventListener("pointerup",Om);Qn.addEventListener("pointercancel",Om);Qn.addEventListener("contextmenu",n=>n.preventDefault());Qn.addEventListener("wheel",n=>{pt==="dive"&&(n.preventDefault(),Je.dist=Tt(Je.dist+Math.sign(n.deltaY)*.5,3,8))},{passive:!1});setInterval(()=>{ft.active&&Math.hypot(ft.x,ft.y)>.92?ft.full+=.1:ft.full=0,ft.active&&ro()},100);var Bm=(n,e)=>{n.addEventListener("pointerdown",i=>{i.preventDefault(),Or[e]=1,n.setPointerCapture(i.pointerId)});let t=()=>{Or[e]=0};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("lostpointercapture",t)};Bm(Te("#tUp"),"up");Bm(Te("#tDown"),"down");for(let[n,e]of[["#tGrab","act"],["#tFlare","flare"],["#tLamp","lamp"]]){let t=Te(n);t.addEventListener("pointerdown",i=>{i.preventDefault(),sn[e]=1}),t.addEventListener("click",i=>{i.detail===0&&(sn[e]=1)})}at.coarse&&(Te("#keys").textContent="Left thumb swims \xB7 drag right side to look \xB7 buttons to rise, sink and grab");Uc();Oc(Oe.site);zc();$u(.016);dn.compile(Jt,rn);so();if(eM){let e=function(i){let s={dir:[0,0,0],act:!1,sprint:!1};if(!Z||pt!=="dive")return s;Je.yaw=Am(Je.yaw,ge.yaw,.03),Je.pitch=An(Je.pitch,-.3,2,i);let r=ge.pos,a=Z.speed,o=x=>.55*(1+-x/30)*(Z.calm?.6:1),l=[Xe.ax*2.8,-1.4,Xe.az*2.8],c=Math.hypot(r.x,r.y,r.z),h=c/a*o(r.y)*1.5+10,d=null,u="item",f=Z.bag.length&&Ns()>Z.bagCap-1.5;if(Z.air<h||n.mode==="home")n.mode="home",d=l,u="boat";else if(f){let x=null,E=1e9;for(let U of Xe.buoys){let P=Math.hypot(U.x-r.x,U.y-r.y,U.z-r.z);P<E&&(E=P,x=U)}x&&E<c?(d=[x.x,x.y+.9,x.z],u="basket"):(n.mode="home",d=l,u="boat")}else{let x=null,E=1e9;for(let U of Xe.items){if(U.taken||n.skip.has(U.id)||U.sealed&&!Oe.up.crowbar||-U.y>Z.rating-1||Ns()+U.kg>Z.bagCap)continue;let P=Math.hypot(U.x-r.x,U.y-r.y,U.z-r.z),H=Math.hypot(U.x,U.y,U.z);if((P+H)/a*o(U.y)*1.3+12>Z.air)continue;let q=P-U.value*.02;q<E&&(E=q,x=U)}x?(d=[x.x,x.y+.4,x.z],n.target!==x&&(n.target=x,n.tT=0)):Z.bag.length?(n.mode="home",d=l,u="boat"):(d=l,u="boat",n.mode="home")}n.tT+=i,u==="item"&&n.target&&n.tT>40&&(n.skip.add(n.target.id),n.target=null);let g=d[0]-r.x,_=d[1]-r.y,m=d[2]-r.z,p=Math.hypot(g,_,m)||1,v=g/p,y=_/p,M=m/p;(Xe.sdf(r.x+v*1.6,r.y+y*1.6,r.z+M*1.6)<.7||n.rise>0)&&(y=Math.max(y,.8),n.rise-=i),Math.hypot(g,m)>6&&r.y<Xe.heightAt(r.x,r.z)+2.5&&(y=Math.max(y,.5)),n.stuck+=i,n.stuck>2&&(Math.hypot(r.x-n.px,r.y-n.py,r.z-n.pz)<.8&&(n.rise=1.5),n.px=r.x,n.py=r.y,n.pz=r.z,n.stuck=0);let T=p<3?p/3:1;return s.dir=[v*T,y*T,M*T],Mn&&(u==="boat"&&Mn.type==="boat"||u==="basket"&&Mn.type==="basket"||u==="item"&&Mn.type==="item"&&Mn.item===n.target&&!Z.pry)&&(s.act=!0),s};MM=e;let n={target:null,tT:0,px:0,py:0,pz:0,stuck:0,rise:0,skip:new Set,mode:"collect"},t=()=>({state:pt,site:Fr,siteName:Xe&&Xe.name,mode:Oe.mode,air:Z?+Z.air.toFixed(2):0,cap:Z?Z.cap:0,depth:+(-ge.pos.y).toFixed(2),maxDepth:Z?Math.round(Z.maxDepth):0,bag:Z?Z.bag.length:0,bagKg:Z?Ns():0,banked:Z?Z.banked.length:0,bankedValue:Z?Z.bankedValue:0,reason:Z?Z.reason:"",t:Z?Math.round(Z.t):0,x:+ge.pos.x.toFixed(2),y:+ge.pos.y.toFixed(2),z:+ge.pos.z.toFixed(2),bank:Oe.bank,earned:Oe.earned,up:{...Oe.up},quality:Ls,flares:Z?Z.flares:0,creatures:Gn.counts,bubbles:jn.count,instances:Dn?Dn.instances:0,capacity:Dn?Dn.capacity:0,codex:Object.keys(Oe.codex.places).length+Object.keys(Oe.codex.items).length+Object.keys(Oe.codex.creatures).length,predator:Gn.predator?Gn.predator.state:null,finite:[ge.pos.x,ge.pos.y,ge.pos.z,ge.vel.x,ge.vel.y,ge.vel.z].every(Number.isFinite)});window.__ds={start(i="expedition",s={}){return Oe.mode=i,s.site!==void 0&&(Oe.site=s.site),Bc(),n.mode="collect",n.skip.clear(),n.target=null,t()},step(i,s){zu();let r=Math.round(i*60);for(let a=0;a<r&&!(at.paused||(Cn=s==="bot"?e(1/60):typeof s=="function"?s(ge,Z):s||{},$u(1/60),Fu(1/60),pt==="debrief"&&s==="bot"));a++);return Cn=null,Pc=1,Fu(0),ja(),t()},snap:t,render:ja,get site(){return Xe},get dive(){return Z},diver:ge,cam:Je,creatures:Gn,siteDef:Tr,fingerprint:(i,s)=>dm(Eu(i,s)),buy:Nm,addMoney(i){Oe.bank+=i,Oe.earned+=i,Os(),zr()},setAir(i){Z&&(Z.air=i)},teleport(i,s,r){ge.pos.set(i,s,r),ge.vel.set(0,0,0),Je.init=!1},grabAt(i){let s=Xe.items.find(r=>r.id===i);return s?Zu(s):!1},toTitle:Dm,pickSite:Ku,get state(){return pt},get quality(){return Ls},save:Oe,fps(){let i=Lc?Lc/Bu:0;return Bu=0,Lc=0,i},resume(){so()},keys:In,edge:sn,info(){let i=dn.info.render;return{calls:i.calls,triangles:i.triangles,geometries:dn.info.memory.geometries,textures:dn.info.memory.textures,programs:dn.info.programs?dn.info.programs.length:0}},shot(i,s,r,a,o,l){zu(),rn.position.set(i,s,r),rn.lookAt(a,o,l),Cm(.016),ja()}}}var MM;})();
