"use strict";(()=>{var id=0,zh=1,sd=2;var Bs=1,rd=2,Tr=3,ds=0,cn=1,Wn=2,zs=0,Ar=1,kh=2,Hh=3,Gh=4,ad=5;var ks=100,od=101,ld=102,cd=103,hd=104,ud=200,fd=201,dd=202,pd=203,Vh=204,Wh=205,md=206,gd=207,xd=208,_d=209,yd=210,vd=211,Md=212,Sd=213,bd=214,qo=0,Yo=1,Zo=2,fr=3,$o=4,Jo=5,Ko=6,Qo=7,Ll=0,wd=1,Ed=2,Ai=0,Xh=1,qh=2,Yh=3,Na=4,Zh=5,$h=6,Jh=7;var Kh=300,Hs=301,Rr=302,Dl=303,Nl=304,dr=1e3,Si=1001,jo=1002,en=1003,Td=1004;var Ua=1005;var An=1006,Ul=1007;var Zi=1008;var Dn=1009,Qh=1010,jh=1011,Cr=1012,Fl=1013,fi=1014,ei=1015,di=1016,Ol=1017,Bl=1018,Gs=1020,tu=35902,eu=35899,nu=1021,iu=1022,pi=1023,Xi=1026,$i=1027,zl=1028,kl=1029,ps=1030,Hl=1031;var Gl=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Vl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,$l=37496,Jl=37488,Kl=37489,ka=37490,Ql=37491,jl=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,Ha=36285,_c=36286;var ra=2300,tl=2301,Wo=2302,Eh=2303,Th=2400,Ah=2401,Rh=2402;var Ad=3200;var Ga=0,Rd=1,Ji="",Ye="srgb",aa="srgb-linear",oa="linear",Ee="srgb";var Xo=7680;var Cd=519,Id=512,Pd=513,Ld=514,su=515,Dd=516,Nd=517,ru=518,au=519,Ud=35044,Vs=35048;var ou="300 es",Qn=2e3,pr=2001;function Mm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function la(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fd(){let n=la("canvas");return n.style.display="block",n}var vf={},mr=null;function lu(...n){let t="THREE."+n.shift();mr?mr("log",t,...n):console.log(t,...n)}function Od(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Od(n);let t="THREE."+n.shift();if(mr)mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=Od(n);let t="THREE."+n.shift();if(mr)mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function na(...n){let t=n.join(" ");t in vf||(vf[t]=!0,jt(...n))}function Bd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zd={[qo]:qo,[Zo]:Ko,[$o]:$o,[fr]:Jo,[Yo]:Yo,[Ko]:Zo,[Qo]:Qo,[Jo]:fr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,ca=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function bm(n,t){return(n%t+t)%t}function th(n,t,e){return(1-e)*n+e*t}function kd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wm(n,t){if(t.constructor===Float32Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Em(n,t){if(t.constructor===Float32Array)return n;let e=cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var mu=class mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;var Ot=mu,Rn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);x=Math.sin(x*v)/w,o=Math.sin(o*v)/w,l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+_*o}else{l=l*x+d*o,c=c*x+f*o,h=h*x+p*o,u=u*x+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var q=gu,eh=new q,Mf=new Rn,xu=class xu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=s[0],m=s[3],x=s[6],v=s[1],w=s[4],y=s[7],A=s[2],b=s[5],g=s[8];return r[0]=a*_+o*v+l*A,r[3]=a*m+o*w+l*b,r[6]=a*x+o*y+l*g,r[1]=c*_+h*v+u*A,r[4]=c*m+h*w+u*b,r[7]=c*x+h*y+u*g,r[2]=d*_+f*v+p*A,r[5]=d*m+f*w+p*b,r[8]=d*x+f*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xu.prototype.isMatrix3=!0;var se=xu,nh=new se,Sf=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let n={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[aa]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var xe=Tm();function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=la("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wi(e[i]/255)*255):e[i]=Wi(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Rm=0,sh=new q,Cn=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=An,a=Zi,o=pi,l=Dn,c=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ir(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Kh;Cn.DEFAULT_ANISOTROPY=1;var _u=class _u{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,A=(x+1)/2,b=(h+d)/4,g=(u+_)/4,S=(p+m)/4;return w>y&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=g/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_u.prototype.isVector4=!0;var Pe=_u,nl=class extends bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends nl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ha=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pl=class Pl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Im)}lookAt(t,e,i){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),is.crossVectors(i,On),is.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),is.crossVectors(i,On)),is.normalize(),xo.crossVectors(On,is),s[0]=is.x,s[4]=xo.x,s[8]=On.x,s[1]=is.y,s[5]=xo.y,s[9]=On.y,s[2]=is.z,s[6]=xo.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],m=i[10],x=i[14],v=i[3],w=i[7],y=i[11],A=i[15],b=s[0],g=s[4],S=s[8],P=s[12],E=s[1],C=s[5],D=s[9],O=s[13],L=s[2],G=s[6],Z=s[10],I=s[14],X=s[3],F=s[7],k=s[11],W=s[15];return r[0]=a*b+o*E+l*L+c*X,r[4]=a*g+o*C+l*G+c*F,r[8]=a*S+o*D+l*Z+c*k,r[12]=a*P+o*O+l*I+c*W,r[1]=h*b+u*E+d*L+f*X,r[5]=h*g+u*C+d*G+f*F,r[9]=h*S+u*D+d*Z+f*k,r[13]=h*P+u*O+d*I+f*W,r[2]=p*b+_*E+m*L+x*X,r[6]=p*g+_*C+m*G+x*F,r[10]=p*S+_*D+m*Z+x*k,r[14]=p*P+_*O+m*I+x*W,r[3]=v*b+w*E+y*L+A*X,r[7]=v*g+w*C+y*G+A*F,r[11]=v*S+w*D+y*Z+A*k,r[15]=v*P+w*O+y*I+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],v=l*f-c*d,w=o*f-c*u,y=o*d-l*u,A=a*f-c*h,b=a*d-l*h,g=a*u-o*h;return e*(_*v-m*w+x*y)-i*(p*v-m*A+x*b)+s*(p*w-_*A+x*g)-r*(p*y-_*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],v=e*o-i*a,w=e*l-s*a,y=e*c-r*a,A=i*l-s*o,b=i*c-r*o,g=s*c-r*l,S=h*_-u*p,P=h*m-d*p,E=h*x-f*p,C=u*m-d*_,D=u*x-f*_,O=d*x-f*m,L=v*O-w*D+y*C+A*E-b*P+g*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return t[0]=(o*O-l*D+c*C)*G,t[1]=(s*D-i*O-r*C)*G,t[2]=(_*g-m*b+x*A)*G,t[3]=(d*b-u*g-f*A)*G,t[4]=(l*E-a*O-c*P)*G,t[5]=(e*O-s*E+r*P)*G,t[6]=(m*y-p*g-x*w)*G,t[7]=(h*g-d*y+f*w)*G,t[8]=(a*D-o*E+c*S)*G,t[9]=(i*E-e*D-r*S)*G,t[10]=(p*b-_*y+x*v)*G,t[11]=(u*y-h*b-f*v)*G,t[12]=(o*P-a*C-l*S)*G,t[13]=(e*C-i*P+s*S)*G,t[14]=(_*w-p*A-m*v)*G,t[15]=(h*A-u*w+d*v)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,x=o*u,v=l*c,w=l*h,y=l*u,A=i.x,b=i.y,g=i.z;return s[0]=(1-(_+x))*A,s[1]=(f+y)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+x))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+w)*g,s[9]=(m-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),l=Qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let c=1/a,h=1/o,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===pr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Pl.prototype.isMatrix4=!0;var Se=Pl,Qs=new q,ai=new Se,Cm=new q(0,0,0),Im=new q(1,1,1),is=new q,xo=new q,On=new q,wf=new Se,Ef=new Rn,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pm=0,Tf=new q,js=new Rn,zi=new Se,_o=new q,Zr=new q,Lm=new q,Dm=new Rn,Af=new q(1,0,0),Rf=new q(0,1,0),Cf=new q(0,0,1),If={type:"added"},Nm={type:"removed"},tr={type:"childadded",child:null},rh={type:"childremoved",child:null},Ve=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new jn,i=new Rn,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new se}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_o.copy(t):_o.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Zr,_o,this.up):zi.lookAt(_o,Zr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(zi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(If),tr.child=t,this.dispatchEvent(tr),tr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(If),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new q(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},yo={h:0,s:0,l:0};function ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=bm(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ah(a,r,t+1/3),this.g=ah(a,r,t),this.b=ah(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=Hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return xe.workingToColorSpace(_n.copy(this),t),Math.round(pe(_n.r*255,0,255))*65536+Math.round(pe(_n.g*255,0,255))*256+Math.round(pe(_n.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(_n.copy(this),e);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ye){xe.workingToColorSpace(_n.copy(this),t);let e=_n.r,i=_n.g,s=_n.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(yo);let i=th(ss.h,yo.h,e),s=th(ss.s,yo.s,e),r=th(ss.l,yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Zt;Zt.NAMES=Hd;var fa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new q,ki=new q,oh=new q,Hi=new q,er=new q,nr=new q,Pf=new q,lh=new q,ch=new q,hh=new q,uh=new Pe,fh=new Pe,dh=new Pe,ls=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){oi.subVectors(s,e),ki.subVectors(i,e),oh.subVectors(t,e);let a=oi.dot(oi),o=oi.dot(ki),l=oi.dot(oh),c=ki.dot(ki),h=ki.dot(oh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uh,r.x),a.addScaledVector(fh,r.y),a.addScaledVector(dh,r.z),a}static isFrontFacing(t,e,i,s){return oi.subVectors(i,e),ki.subVectors(t,e),oi.cross(ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),oi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,i),nr.subVectors(r,i),lh.subVectors(t,i);let l=er.dot(lh),c=nr.dot(lh);if(l<=0&&c<=0)return e.copy(i);ch.subVectors(t,s);let h=er.dot(ch),u=nr.dot(ch);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(er,a);hh.subVectors(t,r);let f=er.dot(hh),p=nr.dot(hh);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(nr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Pf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Pf,o);let x=1/(m+_+d);return a=_*x,o=d*x,e.copy(i).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Mo.subVectors(this.max,$r),ir.subVectors(t.a,$r),sr.subVectors(t.b,$r),rr.subVectors(t.c,$r),rs.subVectors(sr,ir),as.subVectors(rr,sr),Ts.subVectors(ir,rr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ts.z,Ts.y,rs.z,0,-rs.x,as.z,0,-as.x,Ts.z,0,-Ts.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ts.y,Ts.x,0];return!ph(e,ir,sr,rr,Mo)||(e=[1,0,0,0,1,0,0,0,1],!ph(e,ir,sr,rr,Mo))?!1:(So.crossVectors(rs,as),e=[So.x,So.y,So.z],ph(e,ir,sr,rr,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new q,new q,new q,new q,new q,new q,new q,new q],li=new q,vo=new wi,ir=new q,sr=new q,rr=new q,rs=new q,as=new q,Ts=new q,$r=new q,Mo=new q,So=new q,As=new q;function ph(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){As.fromArray(n,r);let o=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=i.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new q,bo=new Ot,Fm=0,ve=class extends bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ud,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Em(t,this.array)}};var Ls=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ds=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Om=new wi,Jr=new q,mh=new q,Ei=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(mh)),this.expandByPoint(Jr.copy(t.center).sub(mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bm=0,Kn=new Se,gh=new Ve,ar=new q,Bn=new wi,Kr=new wi,tn=new q,Re=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?Ds:Ls)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Bn.min,Kr.min),Bn.expandByPoint(tn),tn.addVectors(Bn.max,Kr.max),Bn.expandByPoint(tn)):(Bn.expandByPoint(Kr.min),Bn.expandByPoint(Kr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),tn.add(ar)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new q,l[P]=new q;let h=new q,u=new q,d=new q,f=new Ot,p=new Ot,_=new Ot,m=new q,x=new q;function v(P,E,C){c[P]=c[E]=c[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(D),o[P].add(m),o[E].add(m),o[C].add(m),l[P].add(x),l[E].add(x),l[C].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,E=w.length;P<E;++P){let C=w[P],D=C.start,O=C.count;for(let L=D,G=D+O;L<G;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new q,A=new q,b=new q,g=new q;function S(P){b.fromBufferAttribute(s,P),g.copy(b);let E=o[P];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),A.crossVectors(g,E);let D=A.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,E=i.count;P<E;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xh=new q,zm=new q,km=new se,ci=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xh.subVectors(i,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),s=this.coplanarPoint(xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,hi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Ar,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ci().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new q,_h=new q,wo=new q,Eo=new q,_r=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_h.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=Eo.dot(this.direction),l=-Eo.dot(wo),c=Eo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_h).addScaledVector(wo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,x=i.x-a.x,v=i.y-a.y,w=i.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(h),g,S,P,E,C,D,O,L,G,Z,I,X;if(y>=A&&y>=b?(P=l,D=u,G=p,X=x,l>=0?(g=c,S=h,E=d,C=f,O=_,L=m,Z=v,I=w):(g=h,S=c,E=f,C=d,O=m,L=_,Z=w,I=v)):A>=b?(P=c,D=d,G=_,X=v,c>=0?(g=h,S=l,E=f,C=u,O=m,L=p,Z=w,I=x):(g=l,S=h,E=u,C=f,O=p,L=m,Z=x,I=w)):(P=h,D=f,G=m,X=w,h>=0?(g=l,S=c,E=u,C=d,O=p,L=_,Z=x,I=v):(g=c,S=l,E=d,C=u,O=_,L=p,Z=v,I=x)),P===0)return null;let F=g/P,k=S/P,W=1/P,nt=E-F*D,at=C-k*D,z=O-F*G,ut=L-k*G,_t=Z-F*X,Pt=I-k*X,Et=_t*ut-Pt*z,kt=nt*Pt-at*_t,he=z*at-ut*nt;if(s){if(Et<0||kt<0||he<0)return null}else if((Et<0||kt<0||he<0)&&(Et>0||kt>0||he>0))return null;let ft=Et+kt+he;if(ft===0)return null;let yt=W*(Et*D+kt*G+he*X);return(ft>0?yt<0:yt>0)?null:this.at(yt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lf=new Se,Rs=new _r,To=new Ei,Df=new q,Ao=new q,Ro=new q,Co=new q,yh=new q,Io=new q,Nf=new q,Po=new q,ce=class extends Ve{constructor(t=new Re,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(yh.fromBufferAttribute(u,t),a?Io.addScaledVector(yh,h):Io.addScaledVector(yh.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(To.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(To,Df)===null||Rs.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Lf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=w;y<A;y+=3){let b=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=Lo(this,x,t,i,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);s=Lo(this,a,t,i,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,A=w;y<A;y+=3){let b=y,g=y+1,S=y+2;s=Lo(this,x,t,i,c,h,u,b,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=m,w=m+1,y=m+2;s=Lo(this,a,t,i,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gm(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ds,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Lo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ao),n.getVertexPosition(l,Ro),n.getVertexPosition(c,Co);let h=Gm(n,t,e,i,Ao,Ro,Co,Nf);if(h){let u=new q;ls.getBarycoord(Nf,Ao,Ro,Co,u),s&&(h.uv=ls.getInterpolatedAttribute(s,o,l,c,u,new Ot)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,l,c,u,new Ot)),a&&(h.normal=ls.getInterpolatedAttribute(a,o,l,c,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};ls.getNormal(Ao,Ro,Co,d.normal),h.face=d,h.barycoord=u}return h}var da=class extends Cn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=en,h=en,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Se,Uf=new Se,Do=[],Ff=new wi,Vm=new Se,Qr=new ce,jr=new Ei,ui=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),Ff.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),jr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Uf.multiplyMatrices(i,or),Qr.matrixWorld=Uf,Qr.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,zl,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new Ei,Wm=new Ot(.5,.5),No=new q,cs=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],v=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,x-p,A-v).normalize(),s[1].setComponents(c+a,f+h,x+p,A+v).normalize(),s[2].setComponents(c+o,f+u,x+_,A+w).normalize(),s[3].setComponents(c-o,f-u,x-_,A-w).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,x-m,A-y).normalize();else if(s[4].setComponents(c-l,f-d,x-m,A-y).normalize(),e===Qn)s[5].setComponents(c+l,f+d,x+m,A+y).normalize();else if(e===pr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=Wm.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Of=new Se,sl=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(Of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var rl=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},al=new q,ol=new q,Bf=new Se,ta=new _r,Uo=new Ei,vh=new q,zf=new q,ll=class extends Ve{constructor(t=new Re,e=new rl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)al.fromBufferAttribute(e,s-1),ol.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=al.distanceTo(ol);t.setAttribute("lineDistance",new be(i,1))}else jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;Bf.copy(s).invert(),ta.copy(t.ray).applyMatrix4(Bf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let x=h.getX(_),v=h.getX(_+1),w=Fo(this,t,ta,l,x,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),x=Fo(this,t,ta,l,_,m,p-1);x&&e.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){let x=Fo(this,t,ta,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Fo(this,t,ta,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(al.fromBufferAttribute(o,s),ol.fromBufferAttribute(o,r),e.distanceSqToSegment(al,ol,vh,zf)>i)return;vh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vh);if(!(c<t.near||c>t.far))return{distance:c,point:zf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var kf=new q,Hf=new q,pa=class extends ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)kf.fromBufferAttribute(e,s),Hf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kf.distanceTo(Hf);t.setAttribute("lineDistance",new be(i,1))}else jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cl=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gf=new Se,Ch=new _r,Oo=new Ei,Bo=new q,Ns=class extends Ve{constructor(t=new Re,e=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;Gf.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(Gf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let m=c.getX(p);Bo.fromBufferAttribute(u,m),Vf(Bo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Bo.fromBufferAttribute(u,p),Vf(Bo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vf(n,t,e,i,s,r,a){let o=Ch.distanceSqToPoint(n);if(o<e){let l=new q;Ch.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends Cn{constructor(t=[],e=Hs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends Cn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Cn{constructor(t,e,i=fi,s,r,a,o=en,l=en,c,h=Xi,u=1){if(h!==Xi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends Yi{constructor(t,e=fi,i=Hs,s,r,a=en,o=en,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xa=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function p(_,m,x,v,w,y,A,b,g,S,P){let E=y/g,C=A/S,D=y/2,O=A/2,L=b/2,G=g+1,Z=S+1,I=0,X=0,F=new q;for(let k=0;k<Z;k++){let W=k*C-O;for(let nt=0;nt<G;nt++){let at=nt*E-D;F[_]=at*v,F[m]=W*w,F[x]=L,c.push(F.x,F.y,F.z),F[_]=0,F[m]=0,F[x]=b>0?1:-1,h.push(F.x,F.y,F.z),u.push(nt/g),u.push(1-k/S),I+=1}}for(let k=0;k<S;k++)for(let W=0;W<g;W++){let nt=d+W+G*k,at=d+W+G*(k+1),z=d+(W+1)+G*(k+1),ut=d+(W+1)+G*k;l.push(nt,at,ut),l.push(at,z,ut),X+=6}o.addGroup(f,X,P),f+=X,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hn=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],m=i/2,x=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function v(){let y=new q,A=new q,b=0,g=(e-t)/i;for(let S=0;S<=r;S++){let P=[],E=S/r,C=E*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,L=O*l+o,G=Math.sin(L),Z=Math.cos(L);A.x=C*G,A.y=-E*i+m,A.z=C*Z,u.push(A.x,A.y,A.z),y.set(G,g,Z).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-E),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let E=_[P][S],C=_[P+1][S],D=_[P+1][S+1],O=_[P][S+1];(t>0||P!==0)&&(h.push(E,C,O),b+=3),(e>0||P!==r-1)&&(h.push(C,D,O),b+=3)}c.addGroup(x,b,0),x+=b}function w(y){let A=p,b=new Ot,g=new q,S=0,P=y===!0?t:e,E=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let L=D/s*l+o,G=Math.cos(L),Z=Math.sin(L);g.x=P*Z,g.y=m*E,g.z=P*G,u.push(g.x,g.y,g.z),d.push(0,E,0),b.x=G*.5+.5,b.y=Z*.5*E+.5,f.push(b.x,b.y),p++}for(let D=0;D<s;D++){let O=A+D,L=C+D;y===!0?h.push(L,L+1,O):h.push(L+1,L,O),S+=3}c.addGroup(x,S,y===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vr=class n extends Hn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new q,y=new q,A=new q;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],y),f(e[b+2],A),l(w,y,A,v)}function l(v,w,y,A){let b=A+1,g=[];for(let S=0;S<=b;S++){g[S]=[];let P=v.clone().lerp(y,S/b),E=w.clone().lerp(y,S/b),C=b-S;for(let D=0;D<=C;D++)D===0&&S===b?g[S][D]=P:g[S][D]=P.clone().lerp(E,D/C)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let E=Math.floor(P/2);P%2===0?(d(g[S][E+1]),d(g[S+1][E]),d(g[S][E])):(d(g[S][E+1]),d(g[S+1][E+1]),d(g[S+1][E]))}}function c(v){let w=new q;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let v=new q;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=m(v)/2/Math.PI+.5,A=x(v)/Math.PI+.5;a.push(y,1-A)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],A=a[v+4],b=Math.max(w,y,A),g=Math.min(w,y,A);b>.9&&g<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function p(){let v=new q,w=new q,y=new q,A=new q,b=new Ot,g=new Ot,S=new Ot;for(let P=0,E=0;P<r.length;P+=9,E+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),b.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),A.copy(v).add(w).add(y).divideScalar(3);let C=m(A);_(b,E+0,v,C),_(g,E+2,w,C),_(S,E+4,y,C)}}function _(v,w,y,A){A<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new Se;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Mr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Wf=new q,Xf=new q,Mh=new hu,Sh=new hu,bh=new hu,fl=class extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),c=Xf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Mh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,m),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,m),bh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),bh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Mh.calc(l),Sh.calc(l),bh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Xm(n,t){let e=1-n;return e*e*t}function qm(n,t){return 2*(1-n)*n*t}function Ym(n,t){return n*n*t}function ia(n,t,e,i){return Xm(n,t)+qm(n,e)+Ym(n,i)}function Zm(n,t){let e=1-n;return e*e*e*t}function $m(n,t){let e=1-n;return 3*e*e*n*t}function Jm(n,t){return 3*(1-n)*n*n*t}function Km(n,t){return n*n*n*t}function sa(n,t,e,i,s){return Zm(n,t)+$m(n,e)+Jm(n,i)+Km(n,s)}var _a=class extends Gn{constructor(t=new Ot,e=new Ot,i=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Gn{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y),sa(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends Gn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Gn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Gn{constructor(t=new Ot,e=new Ot,i=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ot){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Gn{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y),ia(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(qf(o,l.x,c.x,h.x,u.x),qf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:_a,CubicBezierCurve3:dl,EllipseCurve:Mr,LineCurve:ya,LineCurve3:pl,QuadraticBezierCurve:va,QuadraticBezierCurve3:ml,SplineCurve:Ma}),gl=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sa=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ya(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new va(this.currentPoint.clone(),new Ot(t,e),new Ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new _a(this.currentPoint.clone(),new Ot(t,e),new Ot(i,s),new Ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Mr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Us=class extends Sa{constructor(t){super(t),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Sa().fromJSON(s))}return this}};function Qm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Gd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=i0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ba(r,a,e,o,l,c,0),a}function Gd(n,t,e,i,s){let r;if(s===p0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Yf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Yf(a/i|0,n[a],n[a+1],r);return r&&Sr(r,r.next)&&(Ea(r),r=r.next),r}function Fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ba(n,t,e,i,s,r,a){if(!n)return;!a&&r&&l0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?t0(n,i,s,r):jm(n)){t.push(l.i,n.i,c.i),Ea(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=e0(Fs(n),t),ba(n,t,e,i,s,r,2)):a===2&&n0(n,t,e,i,s,r):ba(Fs(n),t,e,i,s,r,1);break}}}function jm(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ea(s,o,r,l,a,c,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),x=Ph(f,p,t,e,i),v=Ph(_,m,t,e,i),w=n.prevZ,y=n.nextZ;for(;w&&w.z>=x&&y&&y.z<=v;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&ea(o,h,l,u,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ea(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&ea(o,h,l,u,c,d,w.x,w.y)&&Ue(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ea(o,h,l,u,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function e0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Sr(i,s)&&Wd(i,e,e.next,s)&&wa(i,s)&&wa(s,i)&&(t.push(i.i,e.i,s.i),Ea(e),Ea(e.next),e=n=s),e=e.next}while(e!==n);return Fs(e)}function n0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=Xd(a,o);a=Fs(a,a.next),l=Fs(l,l.next),ba(a,t,e,i,s,r,0),ba(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function i0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Gd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(h0(c))}s.sort(s0);for(let r=0;r<s.length;r++)e=r0(s[r],e);return e}function s0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function r0(n,t){let e=a0(n,t);if(!e)return t;let i=Xd(e,n);return Fs(i,i.next),Fs(e,e.next)}function a0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Sr(n,e))return e;do{if(Sr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Vd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);wa(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&o0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function o0(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function l0(n,t,e,i){let s=n;do s.z===0&&(s.z=Ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,c0(s)}function c0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function h0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ea(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Vd(n,t,e,i,s,r,a,o)}function u0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!f0(n,t)&&(wa(n,t)&&wa(t,n)&&d0(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||Sr(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sr(n,t){return n.x===t.x&&n.y===t.y}function Wd(n,t,e,i){let s=ko(Ue(n,t,e)),r=ko(Ue(n,t,i)),a=ko(Ue(e,i,n)),o=ko(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||a===0&&zo(e,n,i)||o===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function f0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wa(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function d0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xd(n,t){let e=Lh(n.i,n.x,n.y),i=Lh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yf(n,t,e,i){let s=Lh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Lh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Dh=class{static triangulate(t,e,i=2){return Qm(t,e,i)}},Is=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zf(t),$f(i,t);let a=t.length;e.forEach(Zf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$f(i,e[l]);let o=Dh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $f(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var br=class n extends Re{constructor(t=new Us([new Ot(.5,.5),new Ot(-.5,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:m0,w,y=!1,A,b,g,S;if(x){w=x.getSpacedPoints(h),y=!0,d=!1;let it=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,it),b=new q,g=new q,S=new q}d||(m=0,f=0,p=0,_=0);let P=o.extractPoints(c),E=P.shape,C=P.holes;if(!Is.isClockWise(E)){E=E.reverse();for(let it=0,ct=C.length;it<ct;it++){let xt=C[it];Is.isClockWise(xt)&&(C[it]=xt.reverse())}}function O(it){let xt=10000000000000001e-36,Rt=it[0];for(let bt=1;bt<=it.length;bt++){let Ht=bt%it.length,Bt=it[Ht],te=Bt.x-Rt.x,Jt=Bt.y-Rt.y,re=te*te+Jt*Jt,B=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Rt.x),Math.abs(Rt.y)),fe=xt*B*B;if(re<=fe){it.splice(Ht,1),bt--;continue}Rt=Bt}}O(E),C.forEach(O);let L=C.length,G=E;for(let it=0;it<L;it++){let ct=C[it];E=E.concat(ct)}function Z(it,ct,xt){return ct||ne("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ct,xt)}let I=E.length;function X(it,ct,xt){let Rt,bt,Ht,Bt=it.x-ct.x,te=it.y-ct.y,Jt=xt.x-it.x,re=xt.y-it.y,B=Bt*Bt+te*te,fe=Bt*re-te*Jt;if(Math.abs(fe)>Number.EPSILON){let ie=Math.sqrt(B),K=Math.sqrt(Jt*Jt+re*re),$=ct.x-te/ie,Tt=ct.y+Bt/ie,et=xt.x-re/K,lt=xt.y+Jt/K,T=((et-$)*re-(lt-Tt)*Jt)/(Bt*re-te*Jt);Rt=$+Bt*T-it.x,bt=Tt+te*T-it.y;let M=Rt*Rt+bt*bt;if(M<=2)return new Ot(Rt,bt);Ht=Math.sqrt(M/2)}else{let ie=!1;Bt>Number.EPSILON?Jt>Number.EPSILON&&(ie=!0):Bt<-Number.EPSILON?Jt<-Number.EPSILON&&(ie=!0):Math.sign(te)===Math.sign(re)&&(ie=!0),ie?(Rt=-te,bt=Bt,Ht=Math.sqrt(B)):(Rt=Bt,bt=te,Ht=Math.sqrt(B/2))}return new Ot(Rt/Ht,bt/Ht)}let F=[];for(let it=0,ct=G.length,xt=ct-1,Rt=it+1;it<ct;it++,xt++,Rt++)xt===ct&&(xt=0),Rt===ct&&(Rt=0),F[it]=X(G[it],G[xt],G[Rt]);let k=[],W,nt=F.concat();for(let it=0,ct=L;it<ct;it++){let xt=C[it];W=[];for(let Rt=0,bt=xt.length,Ht=bt-1,Bt=Rt+1;Rt<bt;Rt++,Ht++,Bt++)Ht===bt&&(Ht=0),Bt===bt&&(Bt=0),W[Rt]=X(xt[Rt],xt[Ht],xt[Bt]);k.push(W),nt=nt.concat(W)}let at;if(m===0)at=Is.triangulateShape(G,C);else{let it=[],ct=[];for(let xt=0;xt<m;xt++){let Rt=xt/m,bt=f*Math.cos(Rt*Math.PI/2),Ht=p*Math.sin(Rt*Math.PI/2)+_;for(let Bt=0,te=G.length;Bt<te;Bt++){let Jt=Z(G[Bt],F[Bt],Ht);kt(Jt.x,Jt.y,-bt),Rt===0&&it.push(Jt)}for(let Bt=0,te=L;Bt<te;Bt++){let Jt=C[Bt];W=k[Bt];let re=[];for(let B=0,fe=Jt.length;B<fe;B++){let ie=Z(Jt[B],W[B],Ht);kt(ie.x,ie.y,-bt),Rt===0&&re.push(ie)}Rt===0&&ct.push(re)}}at=Is.triangulateShape(it,ct)}let z=at.length,ut=p+_;for(let it=0;it<I;it++){let ct=d?Z(E[it],nt[it],ut):E[it];y?(g.copy(A.normals[0]).multiplyScalar(ct.x),b.copy(A.binormals[0]).multiplyScalar(ct.y),S.copy(w[0]).add(g).add(b),kt(S.x,S.y,S.z)):kt(ct.x,ct.y,0)}for(let it=1;it<=h;it++)for(let ct=0;ct<I;ct++){let xt=d?Z(E[ct],nt[ct],ut):E[ct];y?(g.copy(A.normals[it]).multiplyScalar(xt.x),b.copy(A.binormals[it]).multiplyScalar(xt.y),S.copy(w[it]).add(g).add(b),kt(S.x,S.y,S.z)):kt(xt.x,xt.y,u/h*it)}for(let it=m-1;it>=0;it--){let ct=it/m,xt=f*Math.cos(ct*Math.PI/2),Rt=p*Math.sin(ct*Math.PI/2)+_;for(let bt=0,Ht=G.length;bt<Ht;bt++){let Bt=Z(G[bt],F[bt],Rt);kt(Bt.x,Bt.y,u+xt)}for(let bt=0,Ht=C.length;bt<Ht;bt++){let Bt=C[bt];W=k[bt];for(let te=0,Jt=Bt.length;te<Jt;te++){let re=Z(Bt[te],W[te],Rt);y?kt(re.x,re.y+w[h-1].y,w[h-1].x+xt):kt(re.x,re.y,u+xt)}}}_t(),Pt();function _t(){let it=s.length/3;if(d){let ct=0,xt=I*ct;for(let Rt=0;Rt<z;Rt++){let bt=at[Rt];he(bt[2]+xt,bt[1]+xt,bt[0]+xt)}ct=h+m*2,xt=I*ct;for(let Rt=0;Rt<z;Rt++){let bt=at[Rt];he(bt[0]+xt,bt[1]+xt,bt[2]+xt)}}else{for(let ct=0;ct<z;ct++){let xt=at[ct];he(xt[2],xt[1],xt[0])}for(let ct=0;ct<z;ct++){let xt=at[ct];he(xt[0]+I*h,xt[1]+I*h,xt[2]+I*h)}}i.addGroup(it,s.length/3-it,0)}function Pt(){let it=s.length/3,ct=0;Et(G,ct),ct+=G.length;for(let xt=0,Rt=C.length;xt<Rt;xt++){let bt=C[xt];Et(bt,ct),ct+=bt.length}i.addGroup(it,s.length/3-it,1)}function Et(it,ct){let xt=it.length;for(;--xt>=0;){let Rt=xt,bt=xt-1;bt<0&&(bt=it.length-1);for(let Ht=0,Bt=h+m*2;Ht<Bt;Ht++){let te=I*Ht,Jt=I*(Ht+1),re=ct+Rt+te,B=ct+bt+te,fe=ct+bt+Jt,ie=ct+Rt+Jt;ft(re,B,fe,ie)}}}function kt(it,ct,xt){l.push(it),l.push(ct),l.push(xt)}function he(it,ct,xt){yt(it),yt(ct),yt(xt);let Rt=s.length/3,bt=v.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);At(bt[0]),At(bt[1]),At(bt[2])}function ft(it,ct,xt,Rt){yt(it),yt(ct),yt(Rt),yt(ct),yt(xt),yt(Rt);let bt=s.length/3,Ht=v.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);At(Ht[0]),At(Ht[1]),At(Ht[3]),At(Ht[1]),At(Ht[2]),At(Ht[3])}function yt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function At(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return g0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ih[s.type]().fromJSON(s)),new n(i,t.options)}},m0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Ot(r,a),new Ot(o,l),new Ot(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ot(a,1-l),new Ot(c,1-u),new Ot(d,1-p),new Ot(_,1-x)]:[new Ot(o,1-l),new Ot(h,1-u),new Ot(f,1-p),new Ot(m,1-x)]}};function g0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ti=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ti=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let v=x*d-a;for(let w=0;w<c;w++){let y=w*u-r;p.push(y,-v,0),_.push(0,0,1),m.push(w/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let w=v+c*x,y=v+c*(x+1),A=v+1+c*(x+1),b=v+1+c*x;f.push(w,y,b),f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ta=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new q,d=new q,f=[],p=[],_=[],m=[];for(let x=0;x<=i;x++){let v=[],w=x/i,y=a+w*o,A=t*Math.cos(y),b=Math.sqrt(t*t-A*A),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let P=S/e,E=s+P*r;u.x=-b*Math.cos(E),u.y=A,u.z=b*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(P+g,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let w=h[x][v+1],y=h[x][v],A=h[x+1][v],b=h[x+1][v+1];(x!==0||a>0)&&f.push(w,y,b),(x!==i-1||l<Math.PI)&&f.push(y,A,b)}this.setIndex(f),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ws(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jf(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Ws(n[e]);for(let s in i)t[s]=i[s]}return t}function Jf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function x0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var yc={clone:Ws,merge:vn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},We=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var In=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,o=2*e-i;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=t,l=2*i-e;break;case Rh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let A=0;A!==o;++A)r[A]=x*a[h+A]+v*a[c+A]+w*a[l+A]+y*a[u+A];return r}},Ml=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],x=f*d+p*2,v=u[x],w=u[x+1],y=t*d+p*2,A=h[y],b=h[y+1],g=M0(i,e,v,A,s);r[p]=qd(g,_,w,b,m)}return r}};function qd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function v0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function M0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=qd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=v0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ho(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case Eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ho(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ho(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Sm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=tl;var us=class extends Vn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ra;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="color";var El=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Tl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Vn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ra;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends Os{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wh=new Se,jf=new q,td=new q,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new q,Vo=new Rn,Mi=new q,Ca=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Go,Vo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new q,ed=new Ot,nd=new Ot,on=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,ed,nd),e.subVectors(nd,ed)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Nh=class extends wr{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ca*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ia=class extends Os{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Uh=class extends wr{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends Os{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},La=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends wr{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Er=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new on(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new on(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new on(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new on(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new on(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Il=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",S0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",b0="[^"+fu.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",du),E0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),R0=new RegExp("^"+w0+E0+T0+A0+"$"),C0=["material","materials","bones","map"],Oh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=R0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Oh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var yu=class yu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};yu.prototype.isMatrix2=!0;var Bh=yu;function pu(n,t,e,i){let s=I0(i);switch(e){case nu:return n*t;case zl:return n*t/s.components*s.byteLength;case kl:return n*t/s.components*s.byteLength;case ps:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case iu:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(n,16)*Math.max(t,8)/4;case Vl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case Yl:case Zl:case Jl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:case ka:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ha:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(n){switch(n){case Dn:case Qh:return{byteLength:1,components:1};case Cr:case jh:case di:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case fi:case Fl:case ei:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function B0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let _=u[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,h_=`#define TOON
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
}`,u_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:z0,alphahash_pars_fragment:k0,alphamap_fragment:H0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:K0,iridescence_fragment:Q0,bumpmap_pars_fragment:j0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:_g,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:vg,fog_vertex:Mg,fog_pars_vertex:Sg,fog_fragment:bg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:Qg,morphnormal_vertex:jg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:fx,packing:dx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:Mx,shadowmap_vertex:Sx,shadowmask_pars_fragment:bx,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:Ux,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:Bx,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:Zx,equirect_frag:$x,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:Qx,meshbasic_frag:jx,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:h_,meshtoon_frag:u_,points_vert:f_,points_frag:d_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},zt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Ci={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:vn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var vc={r:0,b:0,g:0},__=new Se,gp=new se;gp.set(-1,0,0,0,1,0,0,0,1);function y_(n,t,e,i,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=t.get(w,y)}return w}function p(v){let w=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new ce(new Fe(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ws(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gp),c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ee,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ce(new ti(2,2),new yn({name:"BackgroundMaterial",uniforms:Ws(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xe.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,w){v.getRGB(vc,uu(n)),e.buffers.color.setClear(vc.r,vc.g,vc.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:x}}function v_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,D,O,L,G){let Z=!1,I=u(C,L,O,D);r!==I&&(r=I,c(r.object)),Z=f(C,L,O,G),Z&&p(C,L,O,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(C,D,O,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,D,O,L){let G=L.wireframe===!0,Z=i[D.id];Z===void 0&&(Z={},i[D.id]=Z);let I=C.isInstancedMesh===!0?C.id:0,X=Z[I];X===void 0&&(X={},Z[I]=X);let F=X[O.id];F===void 0&&(F={},X[O.id]=F);let k=F[G];return k===void 0&&(k=d(l()),F[G]=k),k}function d(C){let D=[],O=[],L=[];for(let G=0;G<e;G++)D[G]=0,O[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,D,O,L){let G=r.attributes,Z=D.attributes,I=0,X=O.getAttributes();for(let F in X)if(X[F].location>=0){let W=G[F],nt=Z[F];if(nt===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),W===void 0||W.attribute!==nt||nt&&W.data!==nt.data)return!0;I++}return r.attributesNum!==I||r.index!==L}function p(C,D,O,L){let G={},Z=D.attributes,I=0,X=O.getAttributes();for(let F in X)if(X[F].location>=0){let W=Z[F];W===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let nt={};nt.attribute=W,W&&W.data&&(nt.data=W.data),G[F]=nt,I++}r.attributes=G,r.attributesNum=I,r.index=L}function _(){let C=r.newAttributes;for(let D=0,O=C.length;D<O;D++)C[D]=0}function m(C){x(C,0)}function x(C,D){let O=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;O[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),G[C]!==D&&(n.vertexAttribDivisor(C,D),G[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let O=0,L=D.length;O<L;O++)D[O]!==C[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function w(C,D,O,L,G,Z,I){I===!0?n.vertexAttribIPointer(C,D,O,G,Z):n.vertexAttribPointer(C,D,O,L,G,Z)}function y(C,D,O,L){_();let G=L.attributes,Z=O.getAttributes(),I=D.defaultAttributeValues;for(let X in Z){let F=Z[X];if(F.location>=0){let k=G[X];if(k===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let W=k.normalized,nt=k.itemSize,at=t.get(k);if(at===void 0)continue;let z=at.buffer,ut=at.type,_t=at.bytesPerElement,Pt=ut===n.INT||ut===n.UNSIGNED_INT||k.gpuType===Fl;if(k.isInterleavedBufferAttribute){let Et=k.data,kt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,he=k.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let ft=0;ft<F.locationSize;ft++)x(F.location+ft,Et.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let ft=0;ft<F.locationSize;ft++)m(F.location+ft);n.bindBuffer(n.ARRAY_BUFFER,z);for(let ft=0;ft<F.locationSize;ft++)w(F.location+ft,nt/F.locationSize,ut,W,kt*_t,(he+nt/F.locationSize*ft)*_t,Pt)}else{if(k.isInstancedBufferAttribute){for(let Et=0;Et<F.locationSize;Et++)x(F.location+Et,k.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Et=0;Et<F.locationSize;Et++)m(F.location+Et);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Et=0;Et<F.locationSize;Et++)w(F.location+Et,nt/F.locationSize,ut,W,nt*_t,nt/F.locationSize*Et*_t,Pt)}}else if(I!==void 0){let W=I[X];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(F.location,W);break;case 3:n.vertexAttrib3fv(F.location,W);break;case 4:n.vertexAttrib4fv(F.location,W);break;default:n.vertexAttrib1fv(F.location,W)}}}}v()}function A(){P();for(let C in i){let D=i[C];for(let O in D){let L=D[O];for(let G in L){let Z=L[G];for(let I in Z)h(Z[I].object),delete Z[I];delete L[G]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let O in D){let L=D[O];for(let G in L){let Z=L[G];for(let I in Z)h(Z[I].object),delete Z[I];delete L[G]}}delete i[C.id]}function g(C){for(let D in i){let O=i[D];for(let L in O){let G=O[L];if(G[C.id]===void 0)continue;let Z=G[C.id];for(let I in Z)h(Z[I].object),delete Z[I];delete G[C.id]}}}function S(C){for(let D in i){let O=i[D],L=C.isInstancedMesh===!0?C.id:0,G=O[L];if(G!==void 0){for(let Z in G){let I=G[Z];for(let X in I)h(I[X].object),delete I[X];delete G[Z]}delete O[L],Object.keys(O).length===0&&delete i[D]}}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function M_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==pi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Dn&&g!==ei&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:b}}function b_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ci,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,w=v*4,y=x.clippingState||null;l.value=y,y=h(p,d,w,f);for(let A=0;A!==w;++A)y[A]=e[A];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,y=f;w!==_;++w,y+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Xa=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:zs});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Zi&&(e.minFilter=An),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Zd=256,w_=3,E_=20,xp=256,_p=16,T_=3,A_=new q,R_=new Zt,Lr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Er(1,10,null),this._boxMesh=new ce(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=A_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(R_));let m=new Er(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zd,kd(t))}_fromTexture(t,e){t.mapping===Hs||t.mapping===Rr?this._setSize(t.image.length===0?Zd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=$d(t,!1,!1),i=Math.log2(t)-w_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$d(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hs||t.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=I_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_p);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function $d(n,t,e){return new Xa(n,{minFilter:Zi,generateMipmaps:t,type:di,colorSpace:aa,depthBuffer:e})}function qa(n,t,e){return new yn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:cn,blending:zs,depthTest:!1,depthWrite:!1})}function C_(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function I_(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function P_(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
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
	`)}function Jd(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dl||f===Nl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Xa(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Dl||f===Nl,_=f===Hs||f===Rr;if(p||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Lr(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Lr(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Dl?d.mapping=Hs:f===Nl&&(d.mapping=Rr),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function D_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&na("WebGLRenderer: "+i+" extension not supported."),s}}}function N_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Ds:Ls,y=new w(Math.ceil(v/3)*6,1),A=y.array;if(_!==null){let g=_.array;x=_.version;for(let S=0,P=0;S<v;S+=3){let E=g[S+0],C=g[S+1],D=g[S+2];A[P++]=E,A[P++]=C,A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=E}}else{x=m.version;for(let g=0,S=0;g<v;g+=3){let P=g+0,E=g+1,C=g+2;A[S++]=P,A[S++]=E,A[S++]=E,A[S++]=C,A[S++]=C,A[S++]=P}}y.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function U_(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O_(n,t,e){let i=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let y=o.attributes.position.count*w,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*A*4*u),g=new ha(b,y,A,u);g.type=ei,g.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let C=m[E],D=x[E],O=v[E],L=y*A*4*E;for(let G=0;G<C.count;G++){let Z=G*S;f===!0&&(s.fromBufferAttribute(C,G),b[L+Z+0]=s.x,b[L+Z+1]=s.y,b[L+Z+2]=s.z,b[L+Z+3]=0),p===!0&&(s.fromBufferAttribute(D,G),b[L+Z+4]=s.x,b[L+Z+5]=s.y,b[L+Z+6]=s.z,b[L+Z+7]=0),_===!0&&(s.fromBufferAttribute(O,G),b[L+Z+8]=s.x,b[L+Z+9]=s.y,b[L+Z+10]=s.z,b[L+Z+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Ot(y,A)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function B_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var z_={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function k_(n,t,e,i,s,r){let a=new zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,u),f=new La(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,v=null,w=[],y=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),l!==null&&l.setSize(A,b);for(let g=0;g<w.length;g++){let S=w[g];S.setSize&&S.setSize(A,b)}},this.setEffects=function(A){w=A,y=w.length>0&&w[0].isRenderPass===!0;let b=a.width,g=a.height;w.length>0&&o===null&&(o=new zn(b,g,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new zn(b,g,{type:di,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Yi(b,g),r===!0&&(c.format=$i,c.type=Gs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<w.length;P++){let E=w[P];E.setSize&&E.setSize(b,g),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(A,b){if(m||A.toneMapping===Ai&&w.length===0)return!1;if(v=b,b!==null){let g=b.width,S=b.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return y===!1&&A.setRenderTarget(a),x=A.toneMapping,A.toneMapping=Ai,!0},this.hasRenderPass=function(){return y},this.end=function(A,b){A.toneMapping=x,m=!0;let g=a,S=o;for(let P=0;P<w.length;P++){let E=w[P];E.enabled!==!1&&(E.render(A,S,g,b),E.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,u.defines={},xe.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let P=z_[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(v),A.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var yp=new Cn,vp=new Yi(1,1),Mp=new ga(1),Sp=new ha,bp=new il,wp=new ma,Qd=[],jd=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function Dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bc(n,t){let e=jd[t];e===void 0&&(e=new Int32Array(t),jd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function W_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),$e(e,i)}}function q_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),$e(e,i)}}function Y_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),$e(e,i)}}function Z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function Q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function wc(n){return n.version===0&&(n.compareFunction=au,n.needsUpdate=!0),n}function ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wc(vp):r=yp,e.setTexture2D(t||r,s)}function iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bp,s)}function sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wc(Mp):r=wp,e.setTextureCube(t||r,s)}function ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sp,s)}function ay(n){switch(n){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return Q_;case 36294:return j_;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(n,t){n.uniform1fv(this.addr,t)}function ly(n,t){let e=Dr(t,this.size,2);n.uniform2fv(this.addr,e)}function cy(n,t){let e=Dr(t,this.size,3);n.uniform3fv(this.addr,e)}function hy(n,t){let e=Dr(t,this.size,4);n.uniform4fv(this.addr,e)}function uy(n,t){let e=Dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fy(n,t){let e=Dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dy(n,t){let e=Dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function py(n,t){n.uniform1iv(this.addr,t)}function my(n,t){n.uniform2iv(this.addr,t)}function gy(n,t){n.uniform3iv(this.addr,t)}function xy(n,t){n.uniform4iv(this.addr,t)}function _y(n,t){n.uniform1uiv(this.addr,t)}function yy(n,t){n.uniform2uiv(this.addr,t)}function vy(n,t){n.uniform3uiv(this.addr,t)}function My(n,t){n.uniform4uiv(this.addr,t)}function Sy(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wc(vp):a=yp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function by(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bp,r[a])}function wy(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wc(Mp):a=wp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=bc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sp,r[a])}function Ty(n){switch(n){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return yy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}var Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;function ip(n,t){n.seq.push(t),n.map[t.id]=t}function Ay(n,t,e){let i=n.name,s=i.length;for(vu.lastIndex=0;;){let r=vu.exec(i),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ip(e,c===void 0?new Su(o,n,t):new bu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new wu(o),ip(e,u)),e=u}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ay(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ry=37297,Cy=0;function Iy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rp=new se;function Py(n){xe._getMatrix(rp,xe.workingColorSpace,n);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Iy(n.getShaderSource(t),o)}else return r}function Ly(n,t){let e=Py(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Na]:"ACESFilmic",[$h]:"AgX",[Jh]:"Neutral",[Zh]:"Custom"};function Ny(n,t){let e=Dy[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new q;function Uy(){xe.getLuminanceCoefficients(Mc);let n=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Oy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function By(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wa(n){return n!==""}function op(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(zy,ky)}function ky(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(n){return n.replace(Hy,Gy)}function Gy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vy={[Bs]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function Wy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Rr]:"ENVMAP_MODE_REFRACTION"};function qy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function Zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[n.combine]||"ENVMAP_BLENDING_NONE"}function $y(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qy(e),u=Zy(e),d=Fy(e),f=Oy(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Eu(a),a=op(a,e),a=lp(a,e),o=Eu(o),o=op(o,e),o=lp(o,e),a=cp(a),o=cp(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+_+a,w=x+m+o,y=sp(s,s.VERTEX_SHADER,v),A=sp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(A)||"",L=C.trim(),G=D.trim(),Z=O.trim(),I=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,A);else{let F=ap(s,y,"vertex"),k=ap(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+F+`
`+k)}else L!==""?jt("WebGLProgram: Program Info Log:",L):(G===""||Z==="")&&(X=!1);X&&(E.diagnostics={runnable:I,programLog:L,vertexShader:{log:G,prefix:_},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(y),s.deleteShader(A),g=new Pr(s,p),S=By(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Ry)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=A,this}var Jy=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Au(t),e.set(t,i)),i}},Au=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function Ky(n){return n===ps||n===ka||n===Ha}function Qy(n,t,e,i,s,r){let a=new ua,o=new Tu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,P,E,C,D){let O=E.fog,L=C.geometry,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=t.get(g.envMap||G,Z),X=d[g.type],F=i.precision;g.precision!==null&&(F=i.getMaxPrecision(g.precision),F!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead."));let k=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=k!==void 0?k.length:0,nt=0;L.morphAttributes.position!==void 0&&(nt=1),L.morphAttributes.normal!==void 0&&(nt=2),L.morphAttributes.color!==void 0&&(nt=3);let at,z,ut,_t;if(X){let Ct=Ci[X];at=Ct.vertexShader,z=Ct.fragmentShader}else{at=g.vertexShader,z=g.fragmentShader;let Ct=o.getVertexShaderStage(g),de=o.getFragmentShaderStage(g);o.update(g,Ct,de),ut=Ct.id,_t=de.id}let Pt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),kt=C.isInstancedMesh===!0,he=C.isBatchedMesh===!0,ft=!!g.map,yt=!!g.matcap,At=!!I,it=At&&I.isPMREMTexture===!0,ct=!!g.aoMap,xt=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,Ht=!!g.displacementMap,Bt=!!g.emissiveMap,te=!!g.metalnessMap,Jt=!!g.roughnessMap,re=g.anisotropy>0,B=g.clearcoat>0,fe=g.diffuseRoughness>0,ie=g.dispersion>0,K=g.retroreflectivity>0,$=g.iridescence>0,Tt=g.sheen>0,et=g.transmission>0,lt=re&&!!g.anisotropyMap,T=B&&!!g.clearcoatMap,M=B&&!!g.clearcoatNormalMap,H=B&&!!g.clearcoatRoughnessMap,Y=fe&&!!g.diffuseRoughnessMap,U=$&&!!g.iridescenceMap,rt=$&&!!g.iridescenceThicknessMap,pt=Tt&&!!g.sheenColorMap,Q=Tt&&!!g.sheenRoughnessMap,j=!!g.specularMap,dt=!!g.specularColorMap,N=!!g.specularIntensityMap,V=et&&!!g.transmissionMap,tt=et&&!!g.thicknessMap,mt=!!g.gradientMap,gt=!!g.alphaMap,St=g.alphaTest>0,Ut=!!g.alphaHash,Kt=!!g.extensions,Mt=Ai;g.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Lt=it?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Yt={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:at,fragmentShader:z,defines:g.defines,customVertexShaderID:ut,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:he,batchingColor:he&&C._colorsTexture!==null,instancing:kt,instancingColor:kt&&C.instanceColor!==null,instancingMorph:kt&&C.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ft,matcap:yt,envMap:At,envMapMode:At&&I.mapping,envMapPMREM:it,envMapMaxLod:it?Lt.length-1:null,envMapSize:it?Lt[0].width:null,aoMap:ct,lightMap:xt,bumpMap:Rt,normalMap:bt,displacementMap:Ht,emissiveMap:Bt,normalMapObjectSpace:bt&&g.normalMapType===Rd,normalMapTangentSpace:bt&&g.normalMapType===Ga,packedNormalMap:bt&&g.normalMapType===Ga&&Ky(g.normalMap.format),metalnessMap:te,roughnessMap:Jt,anisotropy:re,anisotropyMap:lt,clearcoat:B,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:fe,diffuseRoughnessMap:Y,dispersion:ie,retroreflection:K,iridescence:$,iridescenceMap:U,iridescenceThicknessMap:rt,sheen:Tt,sheenColorMap:pt,sheenRoughnessMap:Q,specularMap:j,specularColorMap:dt,specularIntensityMap:N,transmission:et,transmissionMap:V,thicknessMap:tt,gradientMap:mt,opaque:g.transparent===!1&&g.blending===Ar&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:Ut,combine:g.combine,mapUv:ft&&f(g.map.channel),aoMapUv:ct&&f(g.aoMap.channel),lightMapUv:xt&&f(g.lightMap.channel),bumpMapUv:Rt&&f(g.bumpMap.channel),normalMapUv:bt&&f(g.normalMap.channel),displacementMapUv:Ht&&f(g.displacementMap.channel),emissiveMapUv:Bt&&f(g.emissiveMap.channel),metalnessMapUv:te&&f(g.metalnessMap.channel),roughnessMapUv:Jt&&f(g.roughnessMap.channel),anisotropyMapUv:lt&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:U&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:dt&&f(g.specularColorMap.channel),specularIntensityMapUv:N&&f(g.specularIntensityMap.channel),transmissionMapUv:V&&f(g.transmissionMap.channel),thicknessMapUv:tt&&f(g.thicknessMap.channel),alphaMapUv:gt&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(bt||re),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(ft||gt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:nt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ft&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:Bt&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Wn,flipSided:g.side===cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)S.push(P),S.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let S=d[g.type],P;if(S){let E=Ci[S];P=yc.clone(E.uniforms)}else P=g.uniforms;return P}function w(g,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new $y(n,S,g,s),c.push(P),h.set(S,P)),P}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function jy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,x){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=x),t++,v}function l(d,f,p,_,m,x,v){v.reversedDepth===!0&&(m=-m);let w=o(d,f,p,_,m,x);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,_,m,x){let v=o(d,f,p,_,m,x);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||tv),i.length>1&&i.sort(f||up),s.length>1&&s.sort(f||up)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new fp,n.set(i,[a])):s>=r.length?(a=new fp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Zt};break;case"SpotLight":e={position:new q,direction:new q,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sv=0;function rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function av(n){let t=new nv,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new Se,a=new Se;function o(c){let h=0,u=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,_=0,m=0,x=0,v=0,w=0,y=0,A=0,b=0,g=0,S=0,P=0,E=0;c.sort(rv);for(let D=0,O=c.length;D<O;D++){let L=c[D],G=L.color,Z=L.intensity,I=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ps?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*Z,u+=G.g*Z,d+=G.b*Z;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],Z);E++}else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,W=e.get(L);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=X;let nt=k.getViewportCount();for(let at=0;at<nt;at++)i.sunShadowMatrix[_+at]=k.getMatrix(at),i.sunShadowCascade[_+at]=k._cascadeData[at];_+=nt,p++}i.sun[f]=F,f++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,W=e.get(L);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=F,m++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(G).multiplyScalar(Z),F.distance=I,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[v]=F;let k=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=k.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=X,g++}v++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(G).multiplyScalar(Z),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=F,w++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let k=L.shadow,W=e.get(L);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,i.pointShadow[x]=W,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=L.shadow.matrix,b++}i.point[x]=F,x++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(Z),F.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[y]=F,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==g||C.numSpotMaps!==S||C.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=E,C.sunLength=f,C.directionalLength=m,C.pointLength=x,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=g,C.numSpotMaps=S,C.numLightProbes=E,i.version=sv++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),u++}else if(y.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(y.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:i}}function dp(n){let t=new av(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ov(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dp(n),t.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],uv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],pp=new Se,Va=new q,Mu=new q;function fv(n,t,e){let i=new cs,s=new Ot,r=new Ot,a=new Pe,o=new _l,l=new yl,c={},h=e.maxTextureSize,u={[ds]:cn,[cn]:ds,[Wn]:Wn},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let x=this.type;this.render=function(b,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===rd&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let P=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(zs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=x!==this.type;O&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=b.length;L<G;L++){let Z=b[L],I=Z.shadow;if(I===void 0){jt("WebGLShadowMap:",Z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let X=I.getFrameExtents();s.multiply(X),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,I.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=F,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Tr){if(Z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new zn(s.x,s.y,{format:ps,type:di,minFilter:An,magFilter:An,generateMipmaps:!1}),I.map.texture.name=Z.name+".shadowMap",I.map.depthTexture=new Yi(s.x,s.y,ei),I.map.depthTexture.name=Z.name+".shadowMapDepth",I.map.depthTexture.format=Xi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=en,I.map.depthTexture.magFilter=en}else Z.isPointLight?(I.map=new Xa(s.x),I.map.depthTexture=new ga(s.x,fi)):(I.map=new zn(s.x,s.y),I.map.depthTexture=new Yi(s.x,s.y,fi)),I.map.depthTexture.name=Z.name+".shadowMap",I.map.depthTexture.format=Xi,this.type===Bs?(I.map.depthTexture.compareFunction=F?ru:su,I.map.depthTexture.minFilter=An,I.map.depthTexture.magFilter=An):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=en,I.map.depthTexture.magFilter=en);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let k=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Z.isPointLight!==!0&&I.updateMatrices(Z,S);let W=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let nt=0;nt<k;nt++){let at=I.getCamera(nt);if(Z.isPointLight){let z=I.camera,ut=I.matrix,_t=Z.distance||z.far;_t!==z.far&&(z.far=_t,z.updateProjectionMatrix()),Va.setFromMatrixPosition(Z.matrixWorld),z.position.copy(Va),Mu.copy(z.position),Mu.add(hv[nt]),z.up.copy(uv[nt]),z.lookAt(Mu),z.updateMatrixWorld(),ut.makeTranslation(-Va.x,-Va.y,-Va.z),pp.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(pp,z.coordinateSystem,z.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(I.map),n.clear());let z=I.getViewport(nt);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(a)}i=I.getFrustum(nt),y(g,S,at,Z,W,this.type)}I.isPointLightShadow!==!0&&this.type===Tr&&v(I,S),I.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(P,E,C)};function v(b,g){let S=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new zn(s.x,s.y,{format:ps,type:di}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,S,f,_,null)}function w(b,g,S,P){let E=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=E.uuid,O=g.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let G=L[O];G===void 0&&(G=E.clone(),L[O]=G,g.addEventListener("dispose",A)),E=G}if(E.visible=g.visible,E.wireframe=g.wireframe,P===Tr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=S}return E}function y(b,g,S,P,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Tr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let L=t.update(b),G=b.material;if(Array.isArray(G)){let Z=L.groups;for(let I=0,X=Z.length;I<X;I++){let F=Z[I],k=G[F.materialIndex];if(k&&k.visible){let W=w(b,k,P,C);b.onBeforeShadow(n,b,g,S,L,W,F),n.renderBufferDirect(S,null,L,W,b,F),b.onAfterShadow(n,b,g,S,L,W,F)}}}else if(G.visible){let Z=w(b,G,P,C);b.onBeforeShadow(n,b,g,S,L,Z,null),n.renderBufferDirect(S,null,L,Z,b,null),b.onAfterShadow(n,b,g,S,L,Z,null)}}let O=b.children;for(let L=0,G=O.length;L<G;L++)y(O[L],g,S,P,E,C)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],E=b.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function dv(n,t){function e(){let N=!1,V=new Pe,tt=null,mt=new Pe(0,0,0,0);return{setMask:function(gt){tt!==gt&&!N&&(n.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){N=gt},setClear:function(gt,St,Ut,Kt,Mt){Mt===!0&&(gt*=Kt,St*=Kt,Ut*=Kt),V.set(gt,St,Ut,Kt),mt.equals(V)===!1&&(n.clearColor(gt,St,Ut,Kt),mt.copy(V))},reset:function(){N=!1,tt=null,mt.set(-1,0,0,0)}}}function i(){let N=!1,V=!1,tt=null,mt=null,gt=null;return{setReversed:function(St){if(V!==St){let Ut=t.get("EXT_clip_control");St?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),V=St;let Kt=gt;gt=null,this.setClear(Kt)}},getReversed:function(){return V},setTest:function(St){St?Et(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(St){tt!==St&&!N&&(n.depthMask(St),tt=St)},setFunc:function(St){if(V&&(St=zd[St]),mt!==St){switch(St){case qo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Ko:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=St}},setLocked:function(St){N=St},setClear:function(St){gt!==St&&(gt=St,V&&(St=1-St),n.clearDepth(St))},reset:function(){N=!1,tt=null,mt=null,gt=null,V=!1}}}function s(){let N=!1,V=null,tt=null,mt=null,gt=null,St=null,Ut=null,Kt=null,Mt=null;return{setTest:function(Lt){N||(Lt?Et(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Lt){V!==Lt&&!N&&(n.stencilMask(Lt),V=Lt)},setFunc:function(Lt,Yt,Ct){(tt!==Lt||mt!==Yt||gt!==Ct)&&(n.stencilFunc(Lt,Yt,Ct),tt=Lt,mt=Yt,gt=Ct)},setOp:function(Lt,Yt,Ct){(St!==Lt||Ut!==Yt||Kt!==Ct)&&(n.stencilOp(Lt,Yt,Ct),St=Lt,Ut=Yt,Kt=Ct)},setLocked:function(Lt){N=Lt},setClear:function(Lt){Mt!==Lt&&(n.clearStencil(Lt),Mt=Lt)},reset:function(){N=!1,V=null,tt=null,mt=null,gt=null,St=null,Ut=null,Kt=null,Mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,w=null,y=null,A=null,b=null,g=null,S=new Zt(0,0,0),P=0,E=!1,C=null,D=null,O=null,L=null,G=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,X=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=X>=1):F.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=X>=2);let k=null,W={},nt=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),z=new Pe().fromArray(nt),ut=new Pe().fromArray(at);function _t(N,V,tt,mt){let gt=new Uint8Array(4),St=n.createTexture();n.bindTexture(N,St),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<tt;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(V+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return St}let Pt={};Pt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(fr),Rt(!1),bt(zh),Et(n.CULL_FACE),ct(zs);function Et(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function kt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function he(N,V){return d[N]!==V?(n.bindFramebuffer(N,V),d[N]=V,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=V),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=V),!0):!1}function ft(N,V){let tt=p,mt=!1;if(N){tt=f.get(V),tt===void 0&&(tt=[],f.set(V,tt));let gt=N.textures;if(tt.length!==gt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Ut=gt.length;St<Ut;St++)tt[St]=n.COLOR_ATTACHMENT0+St;tt.length=gt.length,mt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,mt=!0);mt&&n.drawBuffers(tt)}function yt(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let At={[ks]:n.FUNC_ADD,[od]:n.FUNC_SUBTRACT,[ld]:n.FUNC_REVERSE_SUBTRACT};At[cd]=n.MIN,At[hd]=n.MAX;let it={[ud]:n.ZERO,[fd]:n.ONE,[dd]:n.SRC_COLOR,[Vh]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[xd]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[vd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(N,V,tt,mt,gt,St,Ut,Kt,Mt,Lt){if(N===zs){m===!0&&(kt(n.BLEND),m=!1);return}if(m===!1&&(Et(n.BLEND),m=!0),N!==ad){if(N!==x||Lt!==E){if((v!==ks||A!==ks)&&(n.blendEquation(n.FUNC_ADD),v=ks,A=ks),Lt)switch(N){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}w=null,y=null,b=null,g=null,S.set(0,0,0),P=0,x=N,E=Lt}return}gt=gt||V,St=St||tt,Ut=Ut||mt,(V!==v||gt!==A)&&(n.blendEquationSeparate(At[V],At[gt]),v=V,A=gt),(tt!==w||mt!==y||St!==b||Ut!==g)&&(n.blendFuncSeparate(it[tt],it[mt],it[St],it[Ut]),w=tt,y=mt,b=St,g=Ut),(Kt.equals(S)===!1||Mt!==P)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Mt),S.copy(Kt),P=Mt),x=N,E=!1}function xt(N,V){N.side===Wn?kt(n.CULL_FACE):Et(n.CULL_FACE);let tt=N.side===cn;V&&(tt=!tt),Rt(tt),N.blending===Ar&&N.transparent===!1?ct(zs):ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function bt(N){N!==id?(Et(n.CULL_FACE),N!==D&&(N===zh?n.cullFace(n.BACK):N===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),D=N}function Ht(N){N!==O&&(I&&n.lineWidth(N),O=N)}function Bt(N,V,tt){N?(Et(n.POLYGON_OFFSET_FILL),(L!==V||G!==tt)&&(L=V,G=tt,a.getReversed()&&(V=-V,tt=-tt),n.polygonOffset(V,tt))):kt(n.POLYGON_OFFSET_FILL)}function te(N){N?Et(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Jt(N){N===void 0&&(N=n.TEXTURE0+Z-1),k!==N&&(n.activeTexture(N),k=N)}function re(N,V,tt){tt===void 0&&(k===null?tt=n.TEXTURE0+Z-1:tt=k);let mt=W[tt];mt===void 0&&(mt={type:void 0,texture:void 0},W[tt]=mt),(mt.type!==N||mt.texture!==V)&&(k!==tt&&(n.activeTexture(tt),k=tt),n.bindTexture(N,V||Pt[N]),mt.type=N,mt.texture=V)}function B(){let N=W[k];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function K(){try{n.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function $(){try{n.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function lt(){try{n.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function H(){try{n.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Y(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function U(N,V){u[N]!==V&&(n.pixelStorei(N,V),u[N]=V)}function rt(N){z.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function pt(N){ut.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function Q(N,V){let tt=c.get(V);tt===void 0&&(tt=new WeakMap,c.set(V,tt));let mt=tt.get(N);mt===void 0&&(mt=n.getUniformBlockIndex(V,N.name),n.uniformBlockBinding(V,mt,mt),tt.set(N,mt))}function j(N,V,tt){let gt=c.get(V).get(N);l[gt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,tt),l[gt]=tt)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,W={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,w=null,y=null,A=null,b=null,g=null,S=new Zt(0,0,0),P=0,E=!1,C=null,D=null,O=null,L=null,G=null,z.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:kt,bindFramebuffer:he,drawBuffers:ft,useProgram:yt,setBlending:ct,setMaterial:xt,setFlipSided:Rt,setCullFace:bt,setLineWidth:Ht,setPolygonOffset:Bt,setScissorTest:te,activeTexture:Jt,bindTexture:re,unbindTexture:B,compressedTexImage2D:fe,compressedTexImage3D:ie,texImage2D:M,texImage3D:H,pixelStorei:U,getParameter:Y,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:lt,texStorage3D:T,texSubImage2D:K,texSubImage3D:$,compressedTexSubImage2D:Tt,compressedTexSubImage3D:et,scissor:rt,viewport:pt,reset:dt}}function pv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,M){return m?new OffscreenCanvas(T,M):la("canvas")}function v(T,M,H){let Y=1,U=lt(T);if((U.width>H||U.height>H)&&(Y=H/Math.max(U.width,U.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let rt=Math.floor(Y*U.width),pt=Math.floor(Y*U.height);d===void 0&&(d=x(rt,pt));let Q=M?x(rt,pt):d;return Q.width=rt,Q.height=pt,Q.getContext("2d").drawImage(T,0,0,rt,pt),jt("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+rt+"x"+pt+")."),Q}else return"data"in T&&jt("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),T;return T}function w(T){return T.generateMipmaps}function y(T){n.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,M,H,Y,U,rt=!1){if(T!==null){if(n[T]!==void 0)return n[T];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt;Y&&(pt=t.get("EXT_texture_norm16"),pt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.R16_EXT),H===n.SHORT&&pt&&(Q=pt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RG16_EXT),H===n.SHORT&&pt&&(Q=pt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RGB16_EXT),H===n.SHORT&&pt&&(Q=pt.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let j=rt?oa:xe.getTransfer(U);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=j===Ee?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&pt&&(Q=pt.RGBA16_EXT),H===n.SHORT&&pt&&(Q=pt.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function g(T,M){let H;return T?M===null||M===fi||M===Gs?H=n.DEPTH24_STENCIL8:M===ei?H=n.DEPTH32F_STENCIL8:M===Cr&&(H=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Gs?H=n.DEPTH_COMPONENT24:M===ei?H=n.DEPTH_COMPONENT32F:M===Cr&&(H=n.DEPTH_COMPONENT16),H}function S(T,M){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==en&&T.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){let M=new WeakRef(T);i.get(T).__ref=M,p.add(M),_.register(T,M,M)}function E(T){let M=i.get(T).__ref;M!==void 0&&(p.delete(M),_.unregister(M))}function C(T){O(T.target)}function D(T){L(T.target)}function O(T){T.removeEventListener("dispose",C),E(T),Z(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function L(T){T.removeEventListener("dispose",D),E(T),X(T)}function G(){for(let T of p){let M=T.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):O(M))}p.clear(),u.clear()}function Z(T){let M=i.get(T);if(M.__webglInit===void 0)return;let H=T.source,Y=f.get(H);if(Y){let U=Y[M.__cacheKey];U.usedTimes--,U.usedTimes===0&&I(T),Object.keys(Y).length===0&&f.delete(H)}i.remove(T)}function I(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let H=T.source,Y=f.get(H);delete Y[M.__cacheKey],a.memory.textures--}function X(T){let M=i.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&O(H),T.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(M.__webglFramebuffer[U]))for(let rt=0;rt<M.__webglFramebuffer[U].length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[U][rt]);else n.deleteFramebuffer(M.__webglFramebuffer[U]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[U])}else{if(Array.isArray(M.__webglFramebuffer))for(let U=0;U<M.__webglFramebuffer.length;U++)n.deleteFramebuffer(M.__webglFramebuffer[U]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let U=0;U<M.__webglColorRenderbuffer.length;U++)M.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[U]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=T.textures;for(let U=0,rt=Y.length;U<rt;U++){let pt=i.get(Y[U]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(Y[U])}i.remove(T)}let F=0;function k(){F=0}function W(){return F}function nt(T){F=T}function at(){let T=F;return T>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function z(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function ut(T,M){let H=i.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let Y=T.image;if(Y===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(H,T,M);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function _t(T,M){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){xt(H,T,M);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function Pt(T,M){let H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){xt(H,T,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function Et(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Rt(H,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let kt={[dr]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},he={[en]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[Ua]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ul]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},ft={[Id]:n.NEVER,[au]:n.ALWAYS,[Pd]:n.LESS,[su]:n.LEQUAL,[Ld]:n.EQUAL,[ru]:n.GEQUAL,[Dd]:n.GREATER,[Nd]:n.NOTEQUAL};function yt(T,M){if(M.type===ei&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Ul||M.magFilter===Ua||M.magFilter===Zi||M.minFilter===An||M.minFilter===Ul||M.minFilter===Ua||M.minFilter===Zi)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,kt[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,kt[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,kt[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===en||M.minFilter!==Ua&&M.minFilter!==Zi||M.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function At(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",C),P(M));let Y=M.source,U=f.get(Y);U===void 0&&(U={},f.set(Y,U));let rt=z(M);if(rt!==T.__cacheKey){U[rt]===void 0&&(U[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),U[rt].usedTimes++;let pt=U[T.__cacheKey];pt!==void 0&&(U[T.__cacheKey].usedTimes--,pt.usedTimes===0&&I(M)),T.__cacheKey=rt,T.__webglTexture=U[rt].texture}return H}function it(T,M,H){return Math.floor(Math.floor(T/H)/M)}function ct(T,M,H,Y){let rt=T.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,Y,M.data);else{rt.sort((N,V)=>N.start-V.start);let pt=0;for(let N=1;N<rt.length;N++){let V=rt[pt],tt=rt[N],mt=V.start+V.count,gt=it(tt.start,M.width,4),St=it(V.start,M.width,4);tt.start<=mt+1&&gt===St&&it(tt.start+tt.count-1,M.width,4)===gt?V.count=Math.max(V.count,tt.start+tt.count-V.start):(++pt,rt[pt]=tt)}rt.length=pt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),j=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,V=rt.length;N<V;N++){let tt=rt[N],mt=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),St=mt%M.width,Ut=Math.floor(mt/M.width),Kt=gt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,St,Ut,Kt,Mt,H,Y,M.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,j),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function xt(T,M,H){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);let U=At(T,M),rt=M.source;e.bindTexture(Y,T.__webglTexture,n.TEXTURE0+H);let pt=i.get(rt);if(rt.version!==pt.__version||U===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Mt=xe.getPrimaries(xe.workingColorSpace),Lt=M.colorSpace===Ji?null:xe.getPrimaries(M.colorSpace),Yt=M.colorSpace===Ji||Mt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=v(M.image,!1,s.maxTextureSize);j=et(M,j);let dt=r.convert(M.format,M.colorSpace),N=r.convert(M.type),V=b(M.internalFormat,dt,N,M.normalized,M.colorSpace,M.isVideoTexture);yt(Y,M);let tt,mt=M.mipmaps,gt=M.isVideoTexture!==!0,St=pt.__version===void 0||U===!0,Ut=rt.dataReady,Kt=S(M,j);if(M.isDepthTexture)V=g(M.format===$i,M.type),St&&(gt?e.texStorage2D(n.TEXTURE_2D,1,V,j.width,j.height):e.texImage2D(n.TEXTURE_2D,0,V,j.width,j.height,0,dt,N,null));else if(M.isDataTexture)if(mt.length>0){gt&&St&&e.texStorage2D(n.TEXTURE_2D,Kt,V,mt[0].width,mt[0].height);for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++)tt=mt[Mt],gt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,tt.width,tt.height,dt,N,tt.data):e.texImage2D(n.TEXTURE_2D,Mt,V,tt.width,tt.height,0,dt,N,tt.data);M.generateMipmaps=!1}else gt?(St&&e.texStorage2D(n.TEXTURE_2D,Kt,V,j.width,j.height),Ut&&ct(M,j,dt,N)):e.texImage2D(n.TEXTURE_2D,0,V,j.width,j.height,0,dt,N,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){gt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,V,mt[0].width,mt[0].height,j.depth);for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++)if(tt=mt[Mt],M.format!==pi)if(dt!==null)if(gt){if(Ut)if(M.layerUpdates.size>0){let Yt=pu(tt.width,tt.height,M.format,M.type);for(let Ct of M.layerUpdates){let de=tt.data.subarray(Ct*Yt/tt.data.BYTES_PER_ELEMENT,(Ct+1)*Yt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Ct,tt.width,tt.height,1,dt,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,j.depth,dt,tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,V,tt.width,tt.height,j.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,j.depth,dt,N,tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,V,tt.width,tt.height,j.depth,0,dt,N,tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(n.TEXTURE_2D,Kt,V,mt[0].width,mt[0].height);for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++)tt=mt[Mt],M.format!==pi?dt!==null?gt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,tt.width,tt.height,dt,tt.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,V,tt.width,tt.height,0,tt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,tt.width,tt.height,dt,N,tt.data):e.texImage2D(n.TEXTURE_2D,Mt,V,tt.width,tt.height,0,dt,N,tt.data)}else if(M.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,V,j.width,j.height,j.depth),Ut)if(M.layerUpdates.size>0){let Mt=pu(j.width,j.height,M.format,M.type);for(let Lt of M.layerUpdates){let Yt=j.data.subarray(Lt*Mt/j.data.BYTES_PER_ELEMENT,(Lt+1)*Mt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,j.width,j.height,1,dt,N,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V,j.width,j.height,j.depth,0,dt,N,j.data);else if(M.isData3DTexture)gt?(St&&e.texStorage3D(n.TEXTURE_3D,Kt,V,j.width,j.height,j.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,N,j.data)):e.texImage3D(n.TEXTURE_3D,0,V,j.width,j.height,j.depth,0,dt,N,j.data);else if(M.isFramebufferTexture){if(St)if(gt)e.texStorage2D(n.TEXTURE_2D,Kt,V,j.width,j.height);else{let Mt=j.width,Lt=j.height;for(let Yt=0;Yt<Kt;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,V,Mt,Lt,0,dt,N,null),Mt>>=1,Lt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),j.parentNode!==Mt){Mt.appendChild(j),u.add(M),Mt.onpaint=Lt=>{let Yt=Lt.changedElements;for(let Ct of u)Yt.includes(Ct.image)&&(Ct.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Yt=n.RGBA,Ct=n.RGBA,de=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Yt,Ct,de,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(gt&&St){let Mt=lt(mt[0]);e.texStorage2D(n.TEXTURE_2D,Kt,V,Mt.width,Mt.height)}for(let Mt=0,Lt=mt.length;Mt<Lt;Mt++)tt=mt[Mt],gt?Ut&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,dt,N,tt):e.texImage2D(n.TEXTURE_2D,Mt,V,dt,N,tt);M.generateMipmaps=!1}else if(gt){if(St){let Mt=lt(j);e.texStorage2D(n.TEXTURE_2D,Kt,V,Mt.width,Mt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,N,j)}else e.texImage2D(n.TEXTURE_2D,0,V,dt,N,j);w(M)&&M.mipmapsAutoUpdate===!0&&y(Y),pt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Rt(T,M,H){if(M.image.length!==6)return;let Y=At(T,M),U=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let rt=i.get(U);if(U.version!==rt.__version||Y===!0){e.activeTexture(n.TEXTURE0+H);let pt=xe.getPrimaries(xe.workingColorSpace),Q=M.colorSpace===Ji?null:xe.getPrimaries(M.colorSpace),j=M.colorSpace===Ji||pt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,V=[];for(let Ct=0;Ct<6;Ct++)!dt&&!N?V[Ct]=v(M.image[Ct],!0,s.maxCubemapSize):V[Ct]=N?M.image[Ct].image:M.image[Ct],V[Ct]=et(M,V[Ct]);let tt=V[0],mt=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),St=b(M.internalFormat,mt,gt,M.normalized,M.colorSpace),Ut=M.isVideoTexture!==!0,Kt=rt.__version===void 0||Y===!0,Mt=U.dataReady,Lt=S(M,tt);yt(n.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if(St=g(M.format===$i,M.type),Kt)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,tt.width,tt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,tt.width,tt.height,0,mt,gt,null)}else if(dt){Ut&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,St,tt.width,tt.height);for(let Ct=0;Ct<6;Ct++){Yt=V[Ct].mipmaps;for(let de=0;de<Yt.length;de++){let le=Yt[de];M.format!==pi?mt!==null?Ut?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,0,0,le.width,le.height,mt,le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,St,le.width,le.height,0,le.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,0,0,le.width,le.height,mt,gt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de,St,le.width,le.height,0,mt,gt,le.data)}}}else{if(Yt=M.mipmaps,Ut&&Kt){Yt.length>0&&Lt++;let Ct=lt(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(N){Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,V[Ct].width,V[Ct].height,mt,gt,V[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,V[Ct].width,V[Ct].height,0,mt,gt,V[Ct].data);for(let de=0;de<Yt.length;de++){let Le=Yt[de].image[Ct].image;Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,0,0,Le.width,Le.height,mt,gt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,St,Le.width,Le.height,0,mt,gt,Le.data)}}else{Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,mt,gt,V[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,mt,gt,V[Ct]);for(let de=0;de<Yt.length;de++){let le=Yt[de];Ut?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,0,0,mt,gt,le.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,de+1,St,mt,gt,le.image[Ct])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),rt.__version=U.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function bt(T,M,H,Y,U,rt){let pt=r.convert(H.format,H.colorSpace),Q=r.convert(H.type),j=b(H.internalFormat,pt,Q,H.normalized,H.colorSpace),dt=i.get(M),N=i.get(H);if(N.__renderTarget=M,!dt.__hasExternalTextures){let V=Math.max(1,M.width>>rt),tt=Math.max(1,M.height>>rt);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?e.texImage3D(U,rt,j,V,tt,M.depth,0,pt,Q,null):e.texImage2D(U,rt,j,V,tt,0,pt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),$(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,U,N.__webglTexture,0,K(M)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,U,N.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(T,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let Y=M.depthTexture,U=Y&&Y.isDepthTexture?Y.type:null,rt=g(M.stencilBuffer,U),pt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;$(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(M),rt,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(M),rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,rt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,T)}else{let Y=M.textures;for(let U=0;U<Y.length;U++){let rt=Y[U],pt=r.convert(rt.format,rt.colorSpace),Q=r.convert(rt.type),j=b(rt.internalFormat,pt,Q,rt.normalized,rt.colorSpace);$(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(M),j,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(T,M,H){let Y=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=i.get(M.depthTexture);U.__renderTarget=M;let rt=Y?M.depthTexture.image[0]:M.depthTexture.image;(!U.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),Y?Et(M.depthTexture,0):ut(M.depthTexture,0);let pt=U.__webglTexture,Q=K(M),j=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,dt=M.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xi)$(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,pt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,pt,0);else if(M.depthTexture.format===$i)$(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,j,pt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,dt,j,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(T){let M=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let U=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",U)};Y.addEventListener("dispose",U),M.__depthDisposeCallback=U}M.__boundDepthTexture=Y}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let Y=0;Y<6;Y++)Bt(M.__webglFramebuffer[Y],T,Y);else T.texture.mipmaps.length>0?Bt(M.__webglFramebuffer[0],T,0):Bt(M.__webglFramebuffer,T,0);else if(H){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),Ht(M.__webglDepthbuffer[Y],T,!1);else{let U=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,rt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ht(M.__webglDepthbuffer,T,!1);else{let U=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(T,M,H){let Y=i.get(T);M!==void 0&&bt(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&te(T)}function re(T){let M=T.texture,H=i.get(T),Y=i.get(M);T.addEventListener("dispose",D),P(T);let U=T.textures,rt=T.isWebGLCubeRenderTarget===!0,pt=U.length>1;if(pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,a.memory.textures++),rt){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[Q][j]=n.createFramebuffer()}else H.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[Q]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(pt)for(let Q=0,j=U.length;Q<j;Q++){let dt=i.get(U[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&$(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<U.length;Q++){let j=U[Q];H.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);let dt=r.convert(j.format,j.colorSpace),N=r.convert(j.type),V=b(j.internalFormat,dt,N,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),tt=K(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,V,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),yt(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)bt(H.__webglFramebuffer[Q][j],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else bt(H.__webglFramebuffer[Q],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Q=0,j=U.length;Q<j;Q++){let dt=U[Q],N=i.get(dt),V=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(V=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,N.__webglTexture),yt(V,dt),bt(H.__webglFramebuffer,T,dt,n.COLOR_ATTACHMENT0+Q,V,0),w(dt)&&y(V)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Q=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,Y.__webglTexture),yt(Q,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)bt(H.__webglFramebuffer[j],T,M,n.COLOR_ATTACHMENT0,Q,j);else bt(H.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,Q,0);w(M)?y(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&te(T)}function B(T){let M=T.textures;for(let H=0,Y=M.length;H<Y;H++){let U=M[H];if(w(U)&&U.mipmapsAutoUpdate===!0){let rt=A(T),pt=i.get(U).__webglTexture;e.bindTexture(rt,pt),y(rt),e.unbindTexture()}}}let fe=[];function ie(T){if(T.samples>0){if($(T)===!1){let M=T.textures,H=T.width,Y=T.height,U=n.COLOR_BUFFER_BIT,rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(T),Q=M.length>1;if(Q)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let N=i.get(M[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,U,n.NEAREST),l===!0&&(fe.length=0,fe.push(n.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&fe.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let N=i.get(M[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function K(T){return Math.min(s.maxSamples,T.samples)}function $(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function et(T,M){let H=T.colorSpace,Y=T.format,U=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==aa&&H!==Ji&&(xe.getTransfer(H)===Ee?(Y!==pi||U!==Dn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",H)),M}function lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=k,this.getTextureUnits=W,this.setTextureUnits=nt,this.setTexture2D=ut,this.setTexture2DArray=_t,this.setTexture3D=Pt,this.setTextureCube=Et,this.rebindTextures=Jt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=$,this.dispose=G}function mv(n,t){function e(i,s=Ji){let r,a=xe.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return n.BYTE;if(i===jh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===pi)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===zl)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===Ba||i===za)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===$l||i===Jl||i===Kl||i===ka||i===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===Ha||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ru,x={},v=e.getContextAttributes(),w=null,y=null,A=[],b=[],g=new Ot,S=null,P=null,E=new on;E.viewport=new Pe;let C=new on;C.viewport=new Pe;let D=[E,C],O=new Il,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ut=A[z];return ut===void 0&&(ut=new xr,A[z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(z){let ut=A[z];return ut===void 0&&(ut=new xr,A[z]=ut),ut.getGripSpace()},this.getHand=function(z){let ut=A[z];return ut===void 0&&(ut=new xr,A[z]=ut),ut.getHandSpace()};function Z(z){let ut=b.indexOf(z.inputSource);if(ut===-1)return;let _t=A[ut];_t!==void 0&&(_t.update(z.inputSource,z.frame,c||a),_t.dispatchEvent({type:z.type,data:z.inputSource}))}function I(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",X);for(let z=0;z<A.length;z++){let ut=b[z];ut!==null&&(b[z]=null,A[z].disconnect(ut))}L=null,G=null,m.reset();for(let z in x)delete x[z];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,y=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",I),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?$i:Xi,Pt=v.stencil?Gs:fi);let kt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:pi,type:Dn,depthTexture:new Yi(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(z){for(let ut=0;ut<z.removed.length;ut++){let _t=z.removed[ut],Pt=b.indexOf(_t);Pt>=0&&(b[Pt]=null,A[Pt].disconnect(_t))}for(let ut=0;ut<z.added.length;ut++){let _t=z.added[ut],Pt=b.indexOf(_t);if(Pt===-1){for(let kt=0;kt<A.length;kt++)if(kt>=b.length){b.push(_t),Pt=kt;break}else if(b[kt]===null){b[kt]=_t,Pt=kt;break}if(Pt===-1)break}let Et=A[Pt];Et&&Et.connect(_t)}}function F(z,ut){ut===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ut.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ut=z.near,_t=z.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),O.near=C.near=E.near=ut,O.far=C.far=E.far=_t,(L!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,G=O.far),O.layers.mask=z.layers.mask|6,E.layers.mask=O.layers.mask&-5,C.layers.mask=O.layers.mask&-3;let Pt=z.parent,Et=O.cameras;F(O,Pt);for(let kt=0;kt<Et.length;kt++)F(Et[kt],Pt);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),k(z,O,Pt)};function k(z,ut,_t){_t===null?z.matrix.copy(ut.matrixWorld):(z.matrix.copy(_t.matrixWorld),z.matrix.invert(),z.matrix.multiply(ut.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ut.projectionMatrix),z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ca*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(z){return x[z]};let W=null;function nt(z,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Pt=!1;_t.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let ft=0;ft<_t.length;ft++){let yt=_t[ft],At=null;if(f!==null)At=f.getViewport(yt);else{let ct=u.getViewSubImage(d,yt);At=ct.viewport,ft===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let it=D[ft];it===void 0&&(it=new on,it.layers.enable(ft),it.viewport=new Pe,D[ft]=it),it.matrix.fromArray(yt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(yt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(At.x,At.y,At.width,At.height),ft===0&&(O.matrix.copy(it.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(it)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let ft=u.getDepthInformation(_t[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let ft=0;ft<_t.length;ft++){let yt=_t[ft].camera;if(yt){let At=x[yt];At||(At=new xa,x[yt]=At);let it=u.getCameraImage(yt);At.sourceTexture=it}}}}for(let _t=0;_t<A.length;_t++){let Pt=b[_t],Et=A[_t];Pt!==null&&Et!==void 0&&Et.update(Pt,ut,c||a)}W&&W(z,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let at=new mp;at.setAnimationLoop(nt),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}},_v=new Se,Ep=new se;Ep.set(-1,0,0,0,1,0,0,0,1);function yv(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,uu(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,v,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===cn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===cn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ep),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===cn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vv(n,t,e,i){let s={},r={};function a(v,w){let y=w.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,w){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=n.createBuffer(),y=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,g=y.length;b<g;b++){let S=y[b];if(Array.isArray(S))for(let P=0,E=S.length;P<E;P++)h(S[P],b,P,A);else h(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,y,A){if(d(v,w,y,A)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let P=0;P<g.length;P++){let E=g[P],C=_(E,!0);u(E,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function u(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function d(v,w,y,A){let b=v.value,g=w+"_"+y;if(Array.isArray(b)){A[g]===void 0&&(A[g]=[]);let S=A[g],P=!1;for(let E=0;E<b.length;E++)f(b[E],S,E)===!0&&(P=!0);return P}return f(b,A,g)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let A=w[y];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function p(v){let w=v.uniforms,y=0,A=16;for(let g=0,S=w.length;g<S;g++){let P=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,C=P.length;E<C;E++){let D=P[E],O=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(w[g])||Array.isArray(D.value),G=y;for(let I=0,X=O.length;I<X;I++){let F=O[I],k=_(F,L),W=y%A,nt=W%k.boundary,at=W+nt;y+=nt,at!==0&&A-at<k.storage&&(y+=A-at),I===0&&(G=y),y+=k.storage}let Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((y-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let b=y%A;return b>0&&(y+=A-b),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Sv(){return Ri===null&&(Ri=new da(Mv,16,16,ps,di),Ri.name="DFG_LUT",Ri.minFilter=An,Ri.magFilter=An,Ri.wrapS=Si,Ri.wrapT=Si,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Sc=class{constructor(t={}){let{canvas:e=Fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,m=new Set([Gl,Hl,kl]),x=new Set([Dn,fi,Cr,Gs,Ol,Bl]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},A=null,b=null,g=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,O=null,L=null,G=null;this._outputColorSpace=Ye;let Z=0,I=0,X=null,F=-1,k=null,W=new Pe,nt=new Pe,at=null,z=new Zt(0),ut=0,_t=e.width,Pt=e.height,Et=1,kt=null,he=null,ft=new Pe(0,0,_t,Pt),yt=new Pe(0,0,_t,Pt),At=!1,it=new cs,ct=new sl,xt=!1,Rt=!1,bt=new Se,Ht=new q,Bt=new Pe,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function re(){return X===null?Et:1}let B=i;function fe(R,J){return e.getContext(R,J)}let ie,K,$,Tt,et,lt,T,M,H,Y,U,rt,pt,Q,j,dt,N,V,tt,mt,gt,St,Ut;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),B===null){let J="webgl2";if(B=fe(J,R),B===null)throw fe(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ne("WebGLRenderer: "+R.message),R}function Kt(){ie=new D_(B),ie.init(),gt=new mv(B,ie),K=new S_(B,ie,t,gt),$=new dv(B,ie),K.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),O=B.createFramebuffer(),L=B.createFramebuffer(),G=B.createFramebuffer(),Tt=new F_(B),et=new jy,lt=new pv(B,ie,$,et,K,gt,Tt),T=new L_(E),M=new B0(B),St=new v_(B,M),H=new N_(B,M,Tt,St),Y=new B_(B,H,M,St,Tt),V=new O_(B,K,lt),j=new b_(et),U=new Qy(E,T,ie,K,St,j),rt=new yv(E,et),pt=new ev,Q=new ov(ie),N=new y_(E,T,$,Y,p,l),dt=new fv(E,Y,K),Ut=new vv(B,Tt,K,$),tt=new M_(B,ie,Tt),mt=new U_(B,ie,Tt),Tt.programs=U.programs,E.capabilities=K,E.extensions=ie,E.properties=et,E.renderLists=pt,E.shadowMap=dt,E.state=$,E.info=Tt}_!==Dn&&(P=new k_(_,e.width,e.height,o,s,r));let Mt=new Cu(E,B);this.xr=Mt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(R){R!==void 0&&(Et=R,this.setSize(_t,Pt,!1))},this.getSize=function(R){return R.set(_t,Pt)},this.setSize=function(R,J,ht=!0){if(Mt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=R,Pt=J,e.width=Math.floor(R*Et),e.height=Math.floor(J*Et),ht===!0&&(e.style.width=R+"px",e.style.height=J+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(_t*Et,Pt*Et).floor()},this.setDrawingBufferSize=function(R,J,ht){_t=R,Pt=J,Et=ht,e.width=Math.floor(R*ht),e.height=Math.floor(J*ht),this.setViewport(0,0,R,J)},this.setEffects=function(R){if(_===Dn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let J=0;J<R.length;J++)if(R[J].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(W)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,J,ht,st){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,J,ht,st),$.viewport(W.copy(ft).multiplyScalar(re()).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,J,ht,st){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,J,ht,st),$.scissor(nt.copy(yt).multiplyScalar(re()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(R){$.setScissorTest(At=R)},this.setOpaqueSort=function(R){kt=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,ht=!0){let st=0;if(R){let ot=!1;if(X!==null){let Ft=X.texture.format;ot=m.has(Ft)}if(ot){let Ft=X.texture.type,Wt=x.has(Ft),Nt=N.getClearColor(),Gt=N.getClearAlpha(),$t=Nt.r,ae=Nt.g,me=Nt.b;Wt?(v[0]=$t,v[1]=ae,v[2]=me,v[3]=Gt,B.clearBufferuiv(B.COLOR,0,v)):(w[0]=$t,w[1]=ae,w[2]=me,w[3]=Gt,B.clearBufferiv(B.COLOR,0,w))}else st|=B.COLOR_BUFFER_BIT}J&&(st|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(st|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&B.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N.dispose(),pt.dispose(),Q.dispose(),lt.dispose(),et.dispose(),T.dispose(),Y.dispose(),H.dispose(),St.dispose(),Ut.dispose(),U.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",De),Mt.removeEventListener("sessionend",vi),sn.stop()};function Lt(R){R.preventDefault(),lu("WebGLRenderer: Context Lost."),C=!0}function Yt(){lu("WebGLRenderer: Context Restored."),C=!1;let R=Tt.autoReset,J=dt.enabled,ht=dt.autoUpdate,st=dt.needsUpdate,ot=dt.type;Kt(),Tt.autoReset=R,dt.enabled=J,dt.autoUpdate=ht,dt.needsUpdate=st,dt.type=ot}function Ct(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function de(R){let J=R.target;J.removeEventListener("dispose",de),le(J)}function le(R){Le(R),et.remove(R)}function Le(R){let J=et.get(R).programs;J!==void 0&&(J.forEach(function(ht){U.releaseProgram(ht)}),R.isShaderMaterial&&U.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,ht,st,ot,Ft){J===null&&(J=te);let Wt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Nt=_m(R,J,ht,st,ot);$.setMaterial(st,Wt);let Gt=ht.index,$t=1;if(st.wireframe===!0){if(Gt=H.getWireframeAttribute(ht),Gt===void 0)return;$t=2}let ae=ht.drawRange,me=ht.attributes.position,Xt=ae.start*$t,ge=(ae.start+ae.count)*$t;Ft!==null&&(Xt=Math.max(Xt,Ft.start*$t),ge=Math.min(ge,(Ft.start+Ft.count)*$t)),Gt!==null?(Xt=Math.max(Xt,0),ge=Math.min(ge,Gt.count)):me!=null&&(Xt=Math.max(Xt,0),ge=Math.min(ge,me.count));let He=ge-Xt;if(He<0||He===1/0)return;St.setup(ot,st,Nt,ht,Gt);let Ce,Ae=tt;if(Gt!==null&&(Ce=M.get(Gt),Ae=mt,Ae.setIndex(Ce)),ot.isMesh)st.wireframe===!0?($.setLineWidth(st.wireframeLinewidth*re()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(ot.isLine){let mn=st.linewidth;mn===void 0&&(mn=1),$.setLineWidth(mn*re()),ot.isLineSegments?Ae.setMode(B.LINES):ot.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else ot.isPoints?Ae.setMode(B.POINTS):ot.isSprite&&Ae.setMode(B.TRIANGLES);if(ot.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ae.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let mn=ot._multiDrawStarts,qt=ot._multiDrawCounts,Tn=ot._multiDrawCount,we=Gt?M.get(Gt).bytesPerElement:1,ws=et.get(st).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)ws.setValue(B,"_gl_DrawID",gn),Ae.render(mn[gn]/we,qt[gn])}else if(ot.isInstancedMesh)Ae.renderInstances(Xt,He,ot.count);else if(ht.isInstancedBufferGeometry){let mn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,qt=Math.min(ht.instanceCount,mn);Ae.renderInstances(Xt,He,qt)}else Ae.render(Xt,He)};function pn(R,J,ht,st){D!==null&&R.isNodeMaterial&&D.setObject(st,R),xt===!0&&j.setState(R,ht,!1),R.transparent===!0&&R.side===Wn&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Ln(R,J,st),R.side=ds,R.needsUpdate=!0,Ln(R,J,st),R.side=Wn):Ln(R,J,st)}this.compile=function(R,J,ht=null){ht===null&&(ht=R),D!==null&&D.renderStart(R,J,ht),b=Q.get(ht),b.init(J),S.push(b),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),R!==ht&&R.traverseVisible(function(ot){ot.isLight&&ot.layers.test(J.layers)&&(b.pushLight(ot),ot.castShadow&&b.pushShadow(ot))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,xt=j.init(this.clippingPlanes,Rt),xt===!0&&j.setGlobalState(this.clippingPlanes,J),D!==null&&dt.render(b.state.shadowsArray,ht,J);let st=new Set;return R.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ft=ot.material;if(Ft)if(Array.isArray(Ft))for(let Wt=0;Wt<Ft.length;Wt++){let Nt=Ft[Wt];pn(Nt,ht,J,ot),st.add(Nt)}else pn(Ft,ht,J,ot),st.add(Ft)}),b=S.pop(),D!==null&&D.renderEnd(),st},this.compileAsync=function(R,J,ht=null){let st=this.compile(R,J,ht);return new Promise(ot=>{function Ft(){if(st.forEach(function(Wt){let Gt=et.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&st.delete(Wt)}),st.size===0){ot(R);return}setTimeout(Ft,10)}ie.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ii=null;function si(R){ii&&ii(R)}function De(){sn.stop()}function vi(){sn.start()}let sn=new mp;sn.setAnimationLoop(si),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(R){ii=R,Mt.setAnimationLoop(R),R===null?sn.stop():sn.start()},Mt.addEventListener("sessionstart",De),Mt.addEventListener("sessionend",vi),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,J);let ht=Mt.enabled===!0&&Mt.isPresenting===!0,st=P!==null&&(X===null||ht)&&P.begin(E,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(J),J=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,J,X),b=Q.get(R,S.length),b.init(J),b.state.textureUnits=lt.getTextureUnits(),S.push(b),bt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?ct.setFromArrayCamera(J):it.setFromProjectionMatrix(bt,Qn,J.reversedDepth),Rt=this.localClippingEnabled,xt=j.init(this.clippingPlanes,Rt),A=pt.get(R,g.length),A.init(),g.push(A),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=E.xr.getDepthSensingMesh();Wt!==null&&Fi(Wt,J,-1/0,E.sortObjects)}Fi(R,J,0,E.sortObjects),A.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&A.sort(kt,he),Jt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Jt&&N.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),xt===!0&&j.beginShadows();let ot=b.state.shadowsArray;if(dt.render(ot,R,J),xt===!0&&j.endShadows(),(st&&P.hasRenderPass())===!1){let Wt=A.opaque,Nt=A.transmissive;if(b.setupLights(),J.isArrayCamera){let Gt=J.cameras;if(Nt.length>0)for(let $t=0,ae=Gt.length;$t<ae;$t++){let me=Gt[$t];rn(Wt,Nt,R,me)}Jt&&N.render(R);for(let $t=0,ae=Gt.length;$t<ae;$t++){let me=Gt[$t];Jn(A,R,me,me.viewport)}}else Nt.length>0&&rn(Wt,Nt,R,J),Jt&&N.render(R),Jn(A,R,J)}X!==null&&I===0&&(lt.updateMultisampleRenderTarget(X),lt.updateRenderTargetMipmap(X)),st&&P.end(E),R.isScene===!0&&R.onAfterRender(E,R,J),St.resetDefaultState(),F=-1,k=null,S.pop(),S.length>0?(b=S[S.length-1],lt.setTextureUnits(b.state.textureUnits),xt===!0&&j.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,D!==null&&D.renderEnd()};function Fi(R,J,ht,st){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)ht=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Wt=J.isArrayCamera?ct:it;if(!R.frustumCulled||R.intersectsFrustum(Wt)){st&&Bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(bt);let Nt=Y.update(R),Gt=R.material;Gt.visible&&A.push(R,Nt,Gt,ht,Bt.z,null,J)}}else if(R.isMesh||R.isLine||R.isPoints){let Wt=J.isArrayCamera?ct:it;if(!R.frustumCulled||R.intersectsFrustum(Wt)){let Nt=Y.update(R),Gt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Bt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Bt.copy(Nt.boundingSphere.center)),Bt.applyMatrix4(R.matrixWorld).applyMatrix4(bt)),Array.isArray(Gt)){let $t=Nt.groups;for(let ae=0,me=$t.length;ae<me;ae++){let Xt=$t[ae],ge=Gt[Xt.materialIndex];ge&&ge.visible&&A.push(R,Nt,ge,ht,Bt.z,Xt,J)}}else Gt.visible&&A.push(R,Nt,Gt,ht,Bt.z,null,J)}}}let Ft=R.children;for(let Wt=0,Nt=Ft.length;Wt<Nt;Wt++)Fi(Ft[Wt],J,ht,st)}function Jn(R,J,ht,st){let{opaque:ot,transmissive:Ft,transparent:Wt}=R;b.setupLightsView(ht),xt===!0&&j.setGlobalState(E.clippingPlanes,ht),st&&$.viewport(W.copy(st)),ot.length>0&&bs(ot,J,ht),Ft.length>0&&bs(Ft,J,ht),Wt.length>0&&bs(Wt,J,ht),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function rn(R,J,ht,st){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let Xt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new zn(1,1,{generateMipmaps:!0,type:Xt?di:Dn,minFilter:Zi,samples:Math.max(4,K.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ft=b.state.transmissionRenderTarget[st.id],Wt=st.viewport||W;Ft.setSize(Wt.z*E.transmissionResolutionScale,Wt.w*E.transmissionResolutionScale);let Nt=E.getRenderTarget(),Gt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Ft),E.getClearColor(z),ut=E.getClearAlpha(),ut<1&&E.setClearColor(16777215,.5),E.clear(),Jt&&N.render(ht);let ae=E.toneMapping;E.toneMapping=Ai;let me=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),xt===!0&&j.setGlobalState(E.clippingPlanes,st),bs(R,ht,st),lt.updateMultisampleRenderTarget(Ft),lt.updateRenderTargetMipmap(Ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ge=0,He=J.length;ge<He;ge++){let Ce=J[ge],{object:Ae,geometry:mn,material:qt,group:Tn}=Ce;if(qt.side===Wn&&Ae.layers.test(st.layers)){let we=qt.side;qt.side=cn,qt.needsUpdate=!0,mo(Ae,ht,st,mn,qt,Tn),qt.side=we,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(lt.updateMultisampleRenderTarget(Ft),lt.updateRenderTargetMipmap(Ft))}E.setRenderTarget(Nt,Gt,$t),E.setClearColor(z,ut),me!==void 0&&(st.viewport=me),E.toneMapping=ae}function bs(R,J,ht){let st=J.isScene===!0?J.overrideMaterial:null;for(let ot=0,Ft=R.length;ot<Ft;ot++){let Wt=R[ot],{object:Nt,geometry:Gt,group:$t}=Wt,ae=Wt.material;ae.allowOverride===!0&&st!==null&&(ae=st),Nt.layers.test(ht.layers)&&mo(Nt,J,ht,Gt,ae,$t)}}function mo(R,J,ht,st,ot,Ft){D!==null&&ot.isNodeMaterial&&D.setObject(R,ot),R.onBeforeRender(E,J,ht,st,ot,Ft),R.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ot.onBeforeRender(E,J,ht,st,R,Ft),ot.transparent===!0&&ot.side===Wn&&ot.forceSinglePass===!1?(ot.side=cn,ot.needsUpdate=!0,E.renderBufferDirect(ht,J,st,ot,R,Ft),ot.side=ds,ot.needsUpdate=!0,E.renderBufferDirect(ht,J,st,ot,R,Ft),ot.side=Wn):E.renderBufferDirect(ht,J,st,ot,R,Ft),R.onAfterRender(E,J,ht,st,ot,Ft)}function Yr(R){let J=0;for(let ht of R)ht.texture!==null&&J++;return J}function Ln(R,J,ht){J.isScene!==!0&&(J=te);let st=et.get(R),ot=b.state.lights,Ft=b.state.shadowsArray,Wt=ot.state.version,Nt=U.getParameters(R,ot.state,Ft,J,ht,b.state.lightProbeGridArray),Gt=U.getProgramCacheKey(Nt),$t=st.programs;st.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?J.environment:null,st.fog=J.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;st.envMap=T.get(R.envMap||st.environment,ae),st.envMapRotation=st.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",de),$t=new Map,st.programs=$t,st.programVariants=new Map);let me=$t.get(Gt);if(me!==void 0){if(st.currentProgram===me&&st.lightsStateVersion===Wt)return xf(R,Nt),me}else Nt.uniforms=U.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ht,Nt),R.onBeforeCompile(Nt,E),me=U.acquireProgram(Nt,Gt),$t.set(Gt,me),st.uniforms=Nt.uniforms;let Xt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=j.uniform),xf(R,Nt),st.needsLights=vm(R),st.lightsStateVersion=Wt,st.needsLights&&(Xt.ambientLightColor.value=ot.state.ambient,Xt.lightProbe.value=ot.state.probe,Xt.sunLights.value=ot.state.sun,Xt.sunLightShadows.value=ot.state.sunShadow,Xt.directionalLights.value=ot.state.directional,Xt.directionalLightShadows.value=ot.state.directionalShadow,Xt.spotLights.value=ot.state.spot,Xt.spotLightShadows.value=ot.state.spotShadow,Xt.rectAreaLights.value=ot.state.rectArea,Xt.ltc_1.value=ot.state.rectAreaLTC1,Xt.ltc_2.value=ot.state.rectAreaLTC2,Xt.pointLights.value=ot.state.point,Xt.pointLightShadows.value=ot.state.pointShadow,Xt.hemisphereLights.value=ot.state.hemi,Xt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Xt.sunShadowCascade.value=ot.state.sunShadowCascade,Xt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ot.state.spotLightMatrix,Xt.spotLightMap.value=ot.state.spotLightMap,Xt.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Yr(b.state.lightProbeGridArray),st.currentProgram=me,st.uniformsList=null,me}function Oi(R,J,ht,st,ot){let Ft=et.get(R),Wt=Ft.currentProgram.id+","+st+","+ot,Nt=Ft.programVariants.get(Wt);return Nt===void 0?(Nt=Ln(R,J,ht),Ft.programVariants.set(Wt,Nt)):(Ft.currentProgram=Nt,Ft.uniformsList=null,Ft.outputColorSpace=st,Ft.toneMapping=ot),Nt}function gf(R){if(R.uniformsList===null){let J=R.currentProgram.getUniforms();R.uniformsList=Pr.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function xf(R,J){let ht=et.get(R);ht.outputColorSpace=J.outputColorSpace,ht.batching=J.batching,ht.batchingColor=J.batchingColor,ht.instancing=J.instancing,ht.instancingColor=J.instancingColor,ht.instancingMorph=J.instancingMorph,ht.skinning=J.skinning,ht.morphTargets=J.morphTargets,ht.morphNormals=J.morphNormals,ht.morphColors=J.morphColors,ht.morphTargetsCount=J.morphTargetsCount,ht.numClippingPlanes=J.numClippingPlanes,ht.numIntersection=J.numClipIntersection,ht.vertexAlphas=J.vertexAlphas,ht.vertexTangents=J.vertexTangents,ht.toneMapping=J.toneMapping}function _m(R,J,ht,st,ot){J.isScene!==!0&&(J=te),lt.resetTextureUnits();let Ft=J.fog,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?J.environment:null,Nt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xe.workingColorSpace,Gt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,$t=T.get(st.envMap||Wt,Gt),ae=st.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,me=!!ht.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!ht.morphAttributes.position,ge=!!ht.morphAttributes.normal,He=!!ht.morphAttributes.color,Ce=Ai;st.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ce=E.toneMapping);let Ae=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,mn=Ae!==void 0?Ae.length:0,qt=et.get(st),Tn=b.state.lights;if(xt===!0&&(Rt===!0||R!==k)){let Ne=R===k&&st.id===F;j.setState(st,R,Ne)}let we=!1,ws=!1;st.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Tn.state.version||ot.isBatchedMesh&&qt.batching===!1||!ot.isBatchedMesh&&qt.batching===!0||ot.isBatchedMesh&&qt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&qt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&qt.instancing===!1||!ot.isInstancedMesh&&qt.instancing===!0||ot.isSkinnedMesh&&qt.skinning===!1||!ot.isSkinnedMesh&&qt.skinning===!0||ot.isInstancedMesh&&qt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&qt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&qt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&qt.instancingMorph===!1&&ot.morphTexture!==null||qt.envMap!==$t||st.fog===!0&&qt.fog!==Ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==j.numPlanes||qt.numIntersection!==j.numIntersection)||qt.vertexAlphas!==ae||qt.vertexTangents!==me||qt.morphTargets!==Xt||qt.morphNormals!==ge||qt.morphColors!==He||qt.morphTargetsCount!==mn||qt.numLightProbeGrids!==Yr(b.state.lightProbeGridArray)?we=!0:(qt.outputColorSpace!==Nt||qt.toneMapping!==Ce)&&(ws=!0):(we=!0,qt.__version=st.version);let gn=qt.currentProgram;(we===!0||ws===!0)&&(gn=ws===!0?Oi(st,J,ot,Nt,Ce):Ln(st,J,ot),D&&st.isNodeMaterial&&D.onUpdateProgram(st,gn,qt));let go=!1,ns=!1,Es=!1,ye=gn.getUniforms(),an=qt.uniforms;if($.useProgram(gn.program)&&(go=!0,ns=!0,Es=!0),st.id!==F&&(F=st.id,ns=!0),go||k!==R){$.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ye.setValue(B,"projectionMatrix",R.projectionMatrix),ye.setValue(B,"viewMatrix",R.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(B,Ht.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&ye.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ye.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,ns=!0,Es=!0)}if(qt.needsLights&&(Tn.state.sunShadowMap.length>0&&ye.setValue(B,"sunShadowMap",Tn.state.sunShadowMap,lt),Tn.state.directionalShadowMap.length>0&&ye.setValue(B,"directionalShadowMap",Tn.state.directionalShadowMap,lt),Tn.state.spotShadowMap.length>0&&ye.setValue(B,"spotShadowMap",Tn.state.spotShadowMap,lt),Tn.state.pointShadowMap.length>0&&ye.setValue(B,"pointShadowMap",Tn.state.pointShadowMap,lt)),ot.isSkinnedMesh){ye.setOptional(B,ot,"bindMatrix"),ye.setOptional(B,ot,"bindMatrixInverse");let Ne=ot.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ye.setValue(B,"boneTexture",Ne.boneTexture,lt))}ot.isBatchedMesh&&(ye.setOptional(B,ot,"batchingTexture"),ye.setValue(B,"batchingTexture",ot._matricesTexture,lt),ye.setOptional(B,ot,"batchingIdTexture"),ye.setValue(B,"batchingIdTexture",ot._indirectTexture,lt),ye.setOptional(B,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ye.setValue(B,"batchingColorTexture",ot._colorsTexture,lt));let ri=ht.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&V.update(ot,ht,gn),(ns||qt.receiveShadow!==ot.receiveShadow)&&(qt.receiveShadow=ot.receiveShadow,ye.setValue(B,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&J.environment!==null&&(an.envMapIntensity.value=J.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Sv()),ns){if(ye.setValue(B,"toneMappingExposure",E.toneMappingExposure),qt.needsLights&&ym(an,Es),Ft&&st.fog===!0&&rt.refreshFogUniforms(an,Ft),rt.refreshMaterialUniforms(an,st,Et,Pt,b.state.transmissionRenderTarget[R.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ne=y,je=0;for(let Bi of b.state.lightProbeGridArray)Bi.texture!==null&&(Ne.textures[je]=Bi.texture,Ne.min[je]=Bi.boundingBox.min,Ne.max[je]=Bi.boundingBox.max,Ne.resolution[je]=Bi.resolution,je++);for(let Bi in Ne)Ne[Bi].length=je;an.probesSH.value=Ne.textures,an.probesMin.value=Ne.min,an.probesMax.value=Ne.max,an.probesResolution.value=Ne.resolution}Pr.upload(B,gf(qt),an,lt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Pr.upload(B,gf(qt),an,lt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ye.setValue(B,"center",ot.center),ye.setValue(B,"modelViewMatrix",ot.modelViewMatrix),ye.setValue(B,"normalMatrix",ot.normalMatrix),ye.setValue(B,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let Ne=st.uniformsGroups;for(let je=0,Bi=Ne.length;je<Bi;je++){let yf=Ne[je];Ut.update(yf,gn),Ut.bind(yf,gn)}}return gn}function ym(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.sunLights.needsUpdate=J,R.sunLightShadows.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function vm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,J,ht){let st=et.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),et.get(R.texture).__webglTexture=J,et.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ht,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){let ht=et.get(R);ht.__webglFramebuffer=J,ht.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(R,J=0,ht=0){X=R,Z=J,I=ht;let st=null,ot=!1,Ft=!1;if(R){let Nt=et.get(R);if(Nt.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(B.FRAMEBUFFER,Nt.__webglFramebuffer),W.copy(R.viewport),nt.copy(R.scissor),at=R.scissorTest,$.viewport(W),$.scissor(nt),$.setScissorTest(at),F=-1;return}else if(Nt.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(Nt.__hasExternalTextures)lt.rebindTextures(R,et.get(R.texture).__webglTexture,et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Nt.__boundDepthTexture!==ae){if(ae!==null&&et.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ft=!0);let $t=et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($t[J])?st=$t[J][ht]:st=$t[J],ot=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?st=et.get(R).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ht]:st=$t,W.copy(R.viewport),nt.copy(R.scissor),at=R.scissorTest}else W.copy(ft).multiplyScalar(Et).floor(),nt.copy(yt).multiplyScalar(Et).floor(),at=At;if(ht!==0&&(st=O),$.bindFramebuffer(B.FRAMEBUFFER,st)&&$.drawBuffers(R,st),$.viewport(W),$.scissor(nt),$.setScissorTest(at),ot){let Nt=et.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+J,Nt.__webglTexture,ht)}else if(Ft){let Nt=J;for(let Gt=0;Gt<R.textures.length;Gt++){let $t=et.get(R.textures[Gt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Gt,$t.__webglTexture,ht,Nt)}}else if(R!==null&&ht!==0){let Nt=et.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,ht)}F=-1};function _f(R){let J=et.get(R);return(J.__readFormat!==R.format||J.__readType!==R.type)&&(J.__readFormat=R.format,J.__readType=R.type,J.__formatReadable=K.textureFormatReadable(R.format),J.__typeReadable=K.textureTypeReadable(R.type)),J}this.readRenderTargetPixels=function(R,J,ht,st,ot,Ft,Wt,Nt=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){$.bindFramebuffer(B.FRAMEBUFFER,Gt);try{let $t=R.textures[Nt],ae=$t.format,me=$t.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt);let Xt=_f($t);if(Xt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-st&&ht>=0&&ht<=R.height-ot&&B.readPixels(J,ht,st,ot,gt.convert(ae),gt.convert(me),Ft)}finally{let $t=X!==null?et.get(X).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,J,ht,st,ot,Ft,Wt,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(J>=0&&J<=R.width-st&&ht>=0&&ht<=R.height-ot){$.bindFramebuffer(B.FRAMEBUFFER,Gt);let $t=R.textures[Nt],ae=$t.format,me=$t.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt);let Xt=_f($t);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(J,ht,st,ot,gt.convert(ae),gt.convert(me),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let He=X!==null?et.get(X).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,He);let Ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bd(B,Ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ge),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ge),B.deleteSync(Ce),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,ht=0){let st=Math.pow(2,-ht),ot=Math.floor(R.image.width*st),Ft=Math.floor(R.image.height*st),Wt=J!==null?J.x:0,Nt=J!==null?J.y:0;lt.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,ht,0,0,Wt,Nt,ot,Ft),$.unbindTexture()},this.copyTextureToTexture=function(R,J,ht=null,st=null,ot=0,Ft=0){let Wt,Nt,Gt,$t,ae,me,Xt,ge,He,Ce=R.isCompressedTexture?R.mipmaps[Ft]:R.image;if(ht!==null)Wt=ht.max.x-ht.min.x,Nt=ht.max.y-ht.min.y,Gt=ht.isBox3?ht.max.z-ht.min.z:1,$t=ht.min.x,ae=ht.min.y,me=ht.isBox3?ht.min.z:0;else{let ye=Math.pow(2,-ot);Wt=Math.floor(Ce.width*ye),Nt=Math.floor(Ce.height*ye),R.isDataArrayTexture?Gt=Ce.depth:R.isData3DTexture?Gt=Math.floor(Ce.depth*ye):Gt=1,$t=0,ae=0,me=0}st!==null?(Xt=st.x,ge=st.y,He=st.z):(Xt=0,ge=0,He=0);let Ae=gt.convert(J.format),mn=gt.convert(J.type),qt;J.isData3DTexture?(lt.setTexture3D(J,0),qt=B.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(lt.setTexture2DArray(J,0),qt=B.TEXTURE_2D_ARRAY):(lt.setTexture2D(J,0),qt=B.TEXTURE_2D),$.activeTexture(B.TEXTURE0),$.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,J.flipY),$.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),$.pixelStorei(B.UNPACK_ALIGNMENT,J.unpackAlignment);let Tn=$.getParameter(B.UNPACK_ROW_LENGTH),we=$.getParameter(B.UNPACK_IMAGE_HEIGHT),ws=$.getParameter(B.UNPACK_SKIP_PIXELS),gn=$.getParameter(B.UNPACK_SKIP_ROWS),go=$.getParameter(B.UNPACK_SKIP_IMAGES);$.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),$.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),$.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),$.pixelStorei(B.UNPACK_SKIP_ROWS,ae),$.pixelStorei(B.UNPACK_SKIP_IMAGES,me);let ns=R.isDataArrayTexture||R.isData3DTexture,Es=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){let ye=et.get(R),an=et.get(J),ri=et.get(ye.__renderTarget),Ne=et.get(an.__renderTarget);$.bindFramebuffer(B.READ_FRAMEBUFFER,ri.__webglFramebuffer),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let je=0;je<Gt;je++)ns&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.get(R).__webglTexture,ot,me+je),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.get(J).__webglTexture,Ft,He+je)),B.blitFramebuffer($t,ae,$t+Wt,ae+Nt,Xt,ge,Xt+Wt,ge+Nt,B.DEPTH_BUFFER_BIT,B.NEAREST);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ot!==0||R.isRenderTargetTexture||et.has(R)){let ye=et.get(R),an=et.get(J);$.bindFramebuffer(B.READ_FRAMEBUFFER,L),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let ri=0;ri<Gt;ri++)ns?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ye.__webglTexture,ot,me+ri):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,ot),Es?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Ft,He+ri):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Ft),ot!==0?B.blitFramebuffer($t,ae,$t+Wt,ae+Nt,Xt,ge,Xt+Wt,ge+Nt,B.COLOR_BUFFER_BIT,B.NEAREST):Es?B.copyTexSubImage3D(qt,Ft,Xt,ge,He+ri,$t,ae,Wt,Nt):B.copyTexSubImage2D(qt,Ft,Xt,ge,$t,ae,Wt,Nt);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Es?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(qt,Ft,Xt,ge,He,Wt,Nt,Gt,Ae,mn,Ce.data):J.isCompressedArrayTexture?B.compressedTexSubImage3D(qt,Ft,Xt,ge,He,Wt,Nt,Gt,Ae,Ce.data):B.texSubImage3D(qt,Ft,Xt,ge,He,Wt,Nt,Gt,Ae,mn,Ce):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,Xt,ge,Wt,Nt,Ae,mn,Ce.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,Xt,ge,Ce.width,Ce.height,Ae,Ce.data):B.texSubImage2D(B.TEXTURE_2D,Ft,Xt,ge,Wt,Nt,Ae,mn,Ce);$.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),$.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),$.pixelStorei(B.UNPACK_SKIP_PIXELS,ws),$.pixelStorei(B.UNPACK_SKIP_ROWS,gn),$.pixelStorei(B.UNPACK_SKIP_IMAGES,go),Ft===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&B.generateMipmap(qt),$.unbindTexture()},this.initRenderTarget=function(R){et.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){Z=0,I=0,X=null,$.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Vt=(n,t,e)=>n<t?t:n>e?e:n,Ki=(n,t,e)=>n+(t-n)*e,Pu=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));var Nr=Math.PI*2,Tp=n=>Math.atan2(Math.sin(n),Math.cos(n));function bv(n,t=0,e=0,i=0){let s=Math.imul(n|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761)^Math.imul(i|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}var Iu=(n,t,e,i)=>bv(n,t,e,i)/4294967296;function Ec(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function ni(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.int=(i,s)=>i+Math.floor(e()*(s-i+1)),e.pick=i=>i[Math.floor(e()*i.length)],e.chance=i=>e()<i,e.sign=()=>e()<.5?-1:1,e}function wv(n){let t=(e,i)=>Iu(e,i,n)*2-1;return(e,i)=>{let s=Math.floor(e),r=Math.floor(i),a=e-s,o=i-r,l=a*a*(3-2*a),c=o*o*(3-2*o),h=t(s,r),u=t(s+1,r),d=t(s,r+1),f=t(s+1,r+1);return h+(u-h)*l+(d-h)*c+(h-u-d+f)*l*c}}function Lu(n,t=4){let e=[];for(let i=0;i<t;i++)e.push(wv(n+i*101));return(i,s)=>{let r=0,a=1,o=1,l=0;for(let c=0;c<t;c++)r+=e[c](i*o,s*o)*a,l+=a,a*=.5,o*=2.03;return r/l}}function Du(n){return t=>{let e=Math.floor(t),i=t-e,s=i*i*(3-2*i),r=Iu(e,n)*2-1,a=Iu(e+1,n)*2-1;return r+(a-r)*s}}function hn(n,t=2){if(!isFinite(n))return"--:--";let e=n<0;n=Math.abs(n);let i=Math.floor(n/60),r=(n-i*60).toFixed(t).padStart(t?3+t:2,"0");return(e?"-":"")+i+":"+r}function Nu(n){return(n<0?"\u2212":"+")+Math.abs(n).toFixed(2)}function Uu(n=new Date){return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0")}var Qt=2,un=0,Be=1,nn=2,Xn=3,mi=4,ms=5,gs=6,$a=[{key:"tarmac",name:"Tarmac",mu:1.16,peak:.13,fall:.8,rr:.013,drag:0},{key:"gravel",name:"Gravel",mu:.86,peak:.2,fall:.88,rr:.026,drag:0},{key:"snow",name:"Snow",mu:.64,peak:.24,fall:.9,rr:.035,drag:.1},{key:"mud",name:"Mud",mu:.66,peak:.22,fall:.86,rr:.06,drag:.6},{key:"water",name:"Water",mu:.74,peak:.16,fall:.8,rr:.05,drag:1.4},{key:"grass",name:"Grass",mu:.68,peak:.22,fall:.84,rr:.05,drag:.25},{key:"ice",name:"Ice",mu:.4,peak:.2,fall:.9,rr:.01,drag:0}],Pi={clear:{name:"Clear dusk",grip:[1,1,1,1,1,1,1]},rain:{name:"Rain",grip:[.8,.93,.97,.92,1,.86,.95]},fog:{name:"Fog",grip:[.97,1,1,1,1,.98,1]},snow:{name:"Snowfall",grip:[.85,.94,.96,.95,1,.9,.95]},night:{name:"Night",grip:[1,1,1,1,1,1,1]}},Sb=Object.keys(Pi),Je=[0,1.1,2.7,6,12,22,38,60,90],Oe=Je.length,Ap={flat:[0,-.06,-.38,.1,.5,1.2,2.2,3.2,4.2],bank:[0,-.05,-.25,1.4,3.8,7.5,12,15,17],wall:[0,-.05,-.12,3.8,11,20,30,37,41],drop:[0,-.08,-.55,-3.4,-10,-20,-34,-50,-64],sea:[0,-.08,-.7,-4.5,-11,-19,-26,-30,-32],snowbank:[0,.04,.95,1.3,2,3.4,5.5,7.5,8.5]},bb=Object.keys(Ap),Ev=[0,0,.04,.35,1.1,2.4,4,6,8],Tv={flat:5.2,bank:4.2,wall:2.6,drop:1.75,sea:1.75,snowbank:1.7};var Ja=1,Ur=2,Za=3,Fu=4,Ou=5,Av={flat:Za,bank:Za,wall:Ur,drop:Ja,sea:Ou,snowbank:Fu},xs={mountain:{name:"Mountain",hw:4.1,verge:Be,rough:1.2,sides:{wall:.42,drop:.4,bank:.18},corners:[[.2,150,172,11,15],[.28,60,110,18,34],[.32,30,75,35,90],[.2,10,35,90,240]],straight:[15,95]},forest:{name:"Forest",hw:3.7,verge:ms,rough:.6,sides:{flat:.45,bank:.43,wall:.12},corners:[[.04,140,165,13,17],[.12,82,96,12,18],[.22,55,100,20,38],[.36,25,70,38,100],[.26,10,32,100,260]],straight:[20,150]},coast:{name:"Coast",hw:4.3,verge:ms,rough:.9,sides:{sea:.5,bank:.3,wall:.2},corners:[[.06,145,170,12,16],[.2,55,100,20,38],[.4,25,70,40,110],[.34,10,32,110,280]],straight:[30,160]},snow:{name:"Alpine snow",hw:4,verge:nn,rough:.8,sides:{snowbank:.45,flat:.2,wall:.2,drop:.15},corners:[[.1,145,170,12,16],[.25,55,100,20,38],[.35,25,70,38,100],[.3,10,32,100,260]],straight:[25,140]}},Rp=Object.keys(xs),Cp={mountain:[un,Be],forest:[Be],coast:[un,Be],snow:[nn]},gi=[{id:"c-brume",name:"Brume Pass",biome:"mountain",surface:un,weather:"clear",seed:1101,blurb:"Switchbacks up a misty pass. Brake early for the hairpins.",segs:[[70,0,0],[40,-30,110],[60,55,46],[28,-168,13],[70,22,130],[36,166,14],[50,-42,60],[26,-78,28],[80,18,160],[30,170,12],[60,-24,140],[22,-165,13],[55,48,52],[40,-32,95],[30,88,24],[70,-16,220],[24,-160,14],[46,40,70],[36,-58,40],[50,30,90],[90,0,0]]},{id:"c-larch",name:"Larchwood Dash",biome:"forest",surface:Be,weather:"clear",seed:2202,blurb:"Fast gravel through tall pines, with crests and a water splash.",segs:[[80,0,0],[60,24,170],[90,-38,90],[40,88,15],[70,-30,120],[110,20,220],[50,-62,40],[30,55,45],[90,-90,16],[60,28,150],[120,-18,260],[45,70,32],[35,-45,60],[80,34,110],[60,-88,14],[70,26,180],[50,-40,80],[100,0,0]]},{id:"c-salt",name:"Saltcliff Run",biome:"coast",surface:un,weather:"clear",seed:3303,blurb:"Clifftop tarmac above the sea. Flowing, fast and unforgiving.",segs:[[70,0,0],[80,-26,180],[60,44,85],[90,-20,240],[50,74,34],[40,-58,46],[110,16,300],[60,-36,120],[40,152,15],[70,-30,100],[90,24,200],[50,-70,36],[60,40,90],[80,-18,260],[40,64,40],[100,0,0]]},{id:"c-frost",name:"Frostfall",biome:"snow",surface:nn,weather:"night",seed:4404,blurb:"Snow-packed lanes at night. Lights on, feather the throttle.",segs:[[70,0,0],[50,30,120],[60,-60,42],[40,90,22],[70,-24,160],[40,-150,14],[60,40,80],[80,-20,200],[40,76,30],[30,-48,55],[70,160,13],[60,-30,120],[50,50,60],[90,-16,220],[40,-84,24],[90,0,0]]},{id:"c-quarry",name:"Quarry Ring",biome:"forest",surface:Be,weather:"rain",seed:5505,loop:!0,laps:2,blurb:"A closed gravel loop around an old quarry. Two laps.",ring:[[0,280],[35,300],[62,165],[95,245],[130,300],[165,205],[198,135],[232,255],[268,300],[303,185],[333,245]]}];function Tc(n){let t=Ec("rally-sprint:"+n),e=ni(t),i=e.pick(Rp),s=i==="snow"?e.pick(["clear","snow","night","fog"]):e.pick(["clear","clear","rain","fog","night"]);return{id:"d-"+n,name:"Daily "+n.slice(5).replace("-","/"),daily:n,seed:t%1e6,biome:i,surface:e.pick(Cp[i]),weather:s,length:2600}}function Ka(n,t={}){let e=ni(n*7+3),i=t.biome||e.pick(Rp),s=t.loop??e.chance(.2),r=t.weather||(i==="snow"?e.pick(["clear","snow","night","fog"]):e.pick(["clear","clear","rain","fog","night"]));return{id:"s-"+n+(t.biome?"-"+i:"")+(s?"-l":""),name:xs[i].name+" "+(s?"loop":"stage")+" "+n,seed:n,biome:i,surface:t.surface??e.pick(Cp[i]),weather:r,loop:s,laps:s?2:1,length:s?e.range(1300,1800):e.range(2e3,2900)}}function Qa(n){return n==="snow"?["clear","snow","night","fog"]:["clear","rain","fog","night"]}function Rv(n,t,e=0){let i=xs[n.biome],s=[],r=n.length||2400;if(e>=3){for(let h=0,u=1;h<r;u=-u)s.push([60,u*40,120]),h+=60+.7*120;return s.push([110,0,0]),s}let a=0,o=1,l=!1;s.push([70,0,0]),a+=70;let c=i.corners.reduce((h,u)=>h+u[0],0);for(;a<r-120;){let h=t.range(i.straight[0],i.straight[1]);t.chance(.25)&&(h*=.3);let u=t()*c,d=i.corners[0];for(let x of i.corners)if(u-=x[0],u<=0){d=x;break}e>=1&&d[1]>=140&&(d=i.corners[1]);let f=d[1]>=140,p=t.range(d[1],d[2])*(e>=2?.55:1),_=t.range(d[3],d[4]),m=t.sign();(f&&l||f&&t.chance(.6))&&(m=-o),s.push([h,m*p,_]),a+=h+p*Math.PI/180*_,o=m,l=f}return s.push([110,0,0]),s}function Cv(n){let t=[];for(let[e,i,s]of n){for(let r=0;r<e;r+=Qt)t.push(0);if(i){let r=Math.max(1,Math.round(Math.abs(i)*Math.PI/180*s/Qt)),a=i*Math.PI/180/(r*Qt);for(let o=0;o<r;o++)t.push(a)}}return t}function Ii(n,t,e,i=2){let s=n.length,r=Float64Array.from(n);for(let a=0;a<i;a++){let o=new Float64Array(s);for(let l=0;l<s;l++){let c=0,h=0;for(let u=-t;u<=t;u++){let d=l+u;if(e)d=(d%s+s)%s;else if(d<0||d>=s)continue;c+=r[d],h++}o[l]=c/h}r=o}return r}function Iv(n,t=0,e=0,i=0){let s=n.length,r=new Float64Array(s),a=new Float64Array(s),o=new Float64Array(s),l=t,c=e,h=i;for(let u=0;u<s;u++){r[u]=l,a[u]=c,o[u]=h;let d=h+n[u]*Qt*.5;l+=Math.sin(d)*Qt,c-=Math.cos(d)*Qt,h+=n[u]*Qt}return{x:r,z:a,th:o}}function Pv(n,t){let e=n.map(([u,d])=>{let f=u*Math.PI/180;return[Math.sin(f)*d,-Math.cos(f)*d]}),i=e.length,s=[];for(let u=0;u<i;u++){let d=e[(u-1+i)%i],f=e[u],p=e[(u+1)%i],_=e[(u+2)%i],m=(A,b)=>Math.pow(Math.hypot(b[0]-A[0],b[1]-A[1]),.5)||1e-4,x=0,v=x+m(d,f),w=v+m(f,p),y=w+m(p,_);for(let A=0;A<60;A++){let b=v+(w-v)*(A/60),g=(O,L,G,Z)=>[0,1].map(I=>((Z-b)*O[I]+(b-G)*L[I])/(Z-G)),S=g(d,f,x,v),P=g(f,p,v,w),E=g(p,_,w,y),C=g(S,P,x,w),D=g(P,E,v,y);s.push(g(C,D,v,w))}}let r=[0];for(let u=1;u<=s.length;u++){let d=s[u-1],f=s[u%s.length];r.push(r[u-1]+Math.hypot(f[0]-d[0],f[1]-d[1]))}let a=r[r.length-1],o=Math.round(a/Qt),l=new Float64Array(o),c=new Float64Array(o),h=0;for(let u=0;u<o;u++){let d=u/o*a;for(;r[h+1]<d;)h++;let f=s[h],p=s[(h+1)%s.length],_=(d-r[h])/(r[h+1]-r[h]||1);l[u]=f[0]+(p[0]-f[0])*_,c[u]=f[1]+(p[1]-f[1])*_}return{x:l,z:c}}function Ip(n,t,e){let i=n.length,s=new Map;for(let r=0;r<i;r++){let a=Math.floor(n[r]/e)*65536+Math.floor(t[r]/e),o=s.get(a);o||s.set(a,o=[]),o.push(r)}return{cell:e,map:s,near(r,a,o,l){let c=Math.floor((r-o)/e),h=Math.floor((r+o)/e),u=Math.floor((a-o)/e),d=Math.floor((a+o)/e);for(let f=c;f<=h;f++)for(let p=u;p<=d;p++){let _=s.get(f*65536+p);if(_)for(let m of _)l(m)}}}}function Lv(n,t,e,i){let s=n.length,r=Ip(n,t,40),a=1/0;for(let o=0;o<s;o+=2)r.near(n[o],t[o],90,l=>{let c=Math.abs(o-l);e&&(c=Math.min(c,s-c));let h=c*Qt;if(h<50)return;let u=Vt(.2*(h-40),2*i+14,34),d=Math.hypot(n[o]-n[l],t[o]-t[l]);a=Math.min(a,d-u)});return a}function ja(n){let t=xs[n.biome],e=!!n.loop,i,s,r,a,o=0,l,c=0,h=n.hw||t.hw+(e?.7:0);for(;;){if(l=ni((n.seed>>>0)+o*7919),e){let X=n.ring;if(!X||o>0){let nt=l.int(8,12),at=(n.length||1500)/Nr*1.05;X=[];for(let z=0;z<nt;z++)X.push([z/nt*360+l.range(-9,9),at*l.range(.62,1.22)])}({x:i,z:s}=Pv(X,l));let F=i.length;a=new Float64Array(F);let k=new Float64Array(F);for(let nt=0;nt<F;nt++){let at=(nt+1)%F;a[nt]=Math.atan2(i[at]-i[nt],-(s[at]-s[nt]))}for(let nt=0;nt<F;nt++)k[nt]=Tp(a[nt]-a[(nt-1+F)%F])/Qt;if(r=Ii(k,3,!0,2),1/Math.max(...r.map(Math.abs))<11&&o<40){o++;continue}}else{let X=n.segs&&o===0?n.segs:Rv(n,l,o<14?0:o<26?1:o<38?2:3);r=Ii(Cv(X),5,!1,2),{x:i,z:s,th:a}=Iv(r)}let I=Lv(i,s,e,h+1.2);if(c=I,I>=0||o>=40)break;o++}let u=i.length,d=u*Qt,f={spec:n,id:n.id,name:n.name,biome:n.biome,loop:e,laps:e?n.laps||2:1,N:u,L:d,attempts:o,clearance:c};f.x=Float32Array.from(i),f.z=Float32Array.from(s),f.tx=new Float32Array(u),f.tz=new Float32Array(u);for(let I=0;I<u;I++)f.tx[I]=Math.sin(a[I]),f.tz[I]=-Math.cos(a[I]);f.k=Float32Array.from(r);let p=Ii(r.map(Math.abs),4,e,1);f.ka=Float32Array.from(p);let _=ni(n.seed*31+7),m=Du(n.seed+11),x=Du(n.seed+23),v=new Float64Array(u);if(e){let I=[_()*Nr,_()*Nr,_()*Nr],X=n.biome==="mountain"?9:5;for(let F=0;F<u;F++){let k=F/u*Nr;v[F]=20+X*Math.sin(k+I[0])+X*.5*Math.sin(2*k+I[1])+X*.25*Math.sin(3*k+I[2])}}else{let I=n.biome==="mountain"?_.range(.035,.065):n.biome==="snow"?_.range(-.02,.035):_.range(-.015,.015),X=n.biome==="coast"?24:30;for(let F=0;F<u;F++){let k=F*Qt,W=I+m(k/260)*(n.biome==="coast"?.045:.055)+x(k/70)*.022;n.biome==="coast"&&(W+=(26-X)*.0012),W*=Vt(k/60,0,1)*Vt((d-k)/60,0,1)*.9+.1,v[F]=X,X+=Vt(W,-.11,.11)*Qt}if(n.surface===Be||n.biome==="forest"){let F=0;for(let k=0;k<60&&F<4;k++){let W=_.int(60,u-80),nt=!0;for(let ut=W-25;ut<=W+25;ut++)if(f.ka[ut]>1/260){nt=!1;break}if(!nt)continue;let at=_.range(1,1.9),z=_.range(5,8)/Qt;for(let ut=Math.max(0,W-30);ut<Math.min(u,W+30);ut++)v[ut]+=at*Math.exp(-((ut-W)**2)/(2*z*z));F++}}}f.y=Float32Array.from(Ii(v,3,e,2)),f.bank=Float32Array.from(Ii(Array.from(r,I=>Vt(-I*5.5,-.075,.075)),6,e,2)),f.hw=Float32Array.from(Ii(Array.from(f.ka,I=>h+Vt(I*15-.15,0,1.3)),6,e,1));let w=ni(n.seed*13+5),y=I=>{let X=new Array(u),F=0,k=Object.entries(t.sides),W=k.reduce((nt,at)=>nt+at[1],0);for(;F<u;){let nt=w()*W,at=k[0][0];for(let[ut,_t]of k)if(nt-=_t,nt<=0){at=ut;break}let z=Math.round(w.range(120,320)/Qt);for(let ut=0;ut<z&&F<u;ut++,F++)X[F]=at}return X},A=y(0),b=y(1);if(n.biome==="mountain"||n.biome==="coast")for(let I=0;I<u;I++)A[I]==="wall"&&b[I]==="wall"&&(b[I]=n.biome==="coast"?"sea":"drop"),A[I]==="drop"&&b[I]==="drop"&&(A[I]="wall"),A[I]==="sea"&&b[I]==="sea"&&(A[I]="bank");if(n.biome==="coast"){let I=w.chance(.5)?A:b,X=I===A?b:A;for(let F=0;F<u;F++)X[F]==="sea"&&(X[F]="bank")}for(let I=0;I<u;I++){let X=I*Qt;!e&&(X<70||X>d-90)&&((A[I]==="drop"||A[I]==="sea"||A[I]==="wall")&&(A[I]="flat"),(b[I]==="drop"||b[I]==="sea"||b[I]==="wall")&&(b[I]="flat"))}f.ptype=[A,b],f.rel=new Float32Array(u*2*Oe),f.amp=new Float32Array(u*2*Oe);let g=[new Float64Array(u),new Float64Array(u)];f.btype=new Uint8Array(u*2);for(let I=0;I<2;I++){let X=I?b:A;for(let W=1;W<Oe;W++){let nt=Array.from(X,z=>Ap[z][W]),at=Ii(nt,10,e,2);for(let z=0;z<u;z++)f.rel[(z*2+I)*Oe+W]=at[z],f.amp[(z*2+I)*Oe+W]=Ev[W]*t.rough*(X[z]==="wall"?1.4:X[z]==="drop"||X[z]==="sea"?.8:1)}let F=new Float64Array(u);for(let W=0;W<u;W++){let nt=1/0;for(let at=-14;at<=14;at++){let z=W+at;if(e)z=(z+u)%u;else if(z<0||z>=u)continue;nt=Math.min(nt,Tv[X[z]])}F[W]=nt}let k=Ii(F,5,e,2);for(let W=0;W<u;W++)g[I][W]=k[W],f.btype[W*2+I]=Av[X[W]]}f.lim=new Float32Array(u*2);let S=Ip(f.x,f.z,24);f.grid=S;for(let I=0;I<u;I++)for(let X=0;X<2;X++){let F=X?1:-1,k=-f.tz[I]*F,W=f.tx[I]*F,nt=f.hw[I]+g[X][I];for(let at=0;at<30;at++){let z=f.x[I]+k*nt,ut=f.z[I]+W*nt,_t=1/0;if(S.near(z,ut,nt+14,Pt=>{let Et=Math.abs(I-Pt);e&&(Et=Math.min(Et,u-Et)),!(Et*Qt<nt*1.6+10)&&(_t=Math.min(_t,Math.hypot(z-f.x[Pt],ut-f.z[Pt])-f.hw[Pt]-2.2))}),_t>=0||nt<=f.hw[I]+.9)break;nt=Math.max(f.hw[I]+.9,nt+Math.min(-.25,_t*.6)),(f.btype[I*2+X]===Za||f.btype[I*2+X]===Ur)&&(f.btype[I*2+X]=Ja)}f.lim[I*2+X]=nt}for(let I=0;I<2;I++){let X=new Float64Array(u);for(let k=0;k<u;k++){let W=1/0;for(let nt=-6;nt<=6;nt++){let at=k+nt;if(e)at=(at+u)%u;else if(at<0||at>=u)continue;W=Math.min(W,f.lim[at*2+I])}X[k]=W}let F=Ii(X,3,e,1);for(let k=0;k<u;k++)f.lim[k*2+I]=Math.min(f.lim[k*2+I],F[k]+.15)}f.surf0=n.surface??un,f.verge=t.verge,f.patches=[];let P=ni(n.seed*17+9),E=(I,X,F,k,W)=>{for(let nt=0,at=0;nt<X&&at<80;at++){let z=P.range(120,d-160),ut=P.range(F,k);if(f.patches.some(he=>Math.abs(he.s0-z)<60))continue;let _t=Math.floor(z/Qt),Pt=f.hw[_t],Et=W?-Pt-.5:P.range(-Pt,Pt*.2),kt=W?Pt+.5:Et+P.range(1.8,Pt);f.patches.push({s0:z,s1:z+ut,d0:Et,d1:kt,surf:I,rain:I===mi&&!W}),nt++}};if(f.surf0===Be&&(E(Xn,3,14,26,!1),n.biome==="forest"&&!e&&E(mi,1,12,15,!0)),f.surf0===un&&E(mi,5,6,14,!1),f.surf0===nn&&E(gs,3,18,34,!1),f.patches.sort((I,X)=>I.s0-X.s0),f.mixed=null,n.mixed&&(f.mixed=n.mixed),e)f.startS=0,f.finishS=f.L*f.laps,f.splits=[.5,1,1.5].slice(0,f.laps*2-1).map(I=>I*f.L);else{f.startS=40,f.finishS=d-70;let I=f.finishS-f.startS;f.splits=[f.startS+I/3,f.startS+2*I/3]}f.raceLen=f.finishS-f.startS,f.notes=Fv(f);let C=1/0,D=-1/0,O=1/0,L=-1/0,G=1/0,Z=-1/0;for(let I=0;I<u;I++)C=Math.min(C,f.x[I]),D=Math.max(D,f.x[I]),O=Math.min(O,f.z[I]),L=Math.max(L,f.z[I]),G=Math.min(G,f.y[I]),Z=Math.max(Z,f.y[I]);return f.bounds={x0:C,x1:D,z0:O,z1:L,y0:G,y1:Z,cx:(C+D)/2,cz:(O+L)/2,r:Math.hypot(D-C,L-O)/2},f.baseY=n.biome==="coast"?-3:G-(n.biome==="mountain"?70:30),f.query=(I,X,F,k)=>Nn(f,I,X,F,k),f}var Dv=(n,t)=>n.loop?(t%n.N+n.N)%n.N:Vt(t,0,n.N-1);function Li(n,t,e={}){let i=t/Qt;n.loop?i=(i%n.N+n.N)%n.N:i=Vt(i,0,n.N-1.001);let s=Math.floor(i),r=Dv(n,s+1),a=i-s;e.i=s,e.t=a,e.x=Ki(n.x[s],n.x[r],a),e.z=Ki(n.z[s],n.z[r],a),e.y=Ki(n.y[s],n.y[r],a);let o=Ki(n.tx[s],n.tx[r],a),l=Ki(n.tz[s],n.tz[r],a),c=Math.hypot(o,l)||1;return e.tx=o/c,e.tz=l/c,e.hw=Ki(n.hw[s],n.hw[r],a),e.bank=Ki(n.bank[s],n.bank[r],a),e}function Nv(n,t,e,i){if(n.mixed){for(let s of n.mixed)if(t>=s[0]&&t<s[1])return s[2]}for(let s of n.patches){if(s.s0>t)break;if(t<s.s1&&e>=s.d0&&e<=s.d1&&(!s.rain||n.wet))return s.surf}return n.surf0}function Nn(n,t,e,i,s){let r=n.N,a=9,o=1/0,l=0,c=0;for(let F=-a;F<=a;F++){let k=i+F;if(n.loop)k=(k%r+r)%r;else if(k<0||k>=r-1)continue;let W=n.loop?(k+1)%r:k+1,nt=n.x[k],at=n.z[k],z=n.x[W]-nt,ut=n.z[W]-at,_t=((t-nt)*z+(e-at)*ut)/(z*z+ut*ut);_t=_t<0?0:_t>1?1:_t;let Pt=t-nt-z*_t,Et=e-at-ut*_t,kt=Pt*Pt+Et*Et;kt<o&&(o=kt,l=k,c=_t)}let h=l,u=n.loop?(h+1)%r:Math.min(r-1,h+1),d=c,f=n.x[u]-n.x[h],p=n.z[u]-n.z[h],_=Math.hypot(f,p)||1,m=f/_,x=p/_,v=-x,w=m,y=n.x[h]+f*d,A=n.z[h]+p*d,b=(t-y)*v+(e-A)*w,g=n.y[h]+(n.y[u]-n.y[h])*d,S=n.bank[h]+(n.bank[u]-n.bank[h])*d,P=n.hw[h]+(n.hw[u]-n.hw[h])*d,E=(h+d)*Qt,C,D,O;if(b<=P&&b>=-P)C=g+S*b,D=S,O=Nv(n,E,b,h);else{let F=b>0?1:0,k=(b>0?b:-b)-P,W=(h*2+F)*Oe,nt=(u*2+F)*Oe,at=1;for(;at<Oe-1&&Je[at]<k;)at++;let z=at-1,ut=Vt((k-Je[z])/(Je[at]-Je[z]),0,1),_t=n.rel[W+z]+(n.rel[nt+z]-n.rel[W+z])*d,Pt=n.rel[W+at]+(n.rel[nt+at]-n.rel[W+at])*d;C=g+S*(b>0?P:-P)+_t+(Pt-_t)*ut;let kt=(Pt-_t)/(Je[at]-Je[z]);D=b>0?kt:-kt,O=k<.6?n.surf0===nn?nn:n.surf0===un?Be:n.surf0:n.verge}let L=(n.y[u]-n.y[h])/Qt+b*(n.bank[u]-n.bank[h])/Qt,G=-L*m-D*v,Z=1,I=-L*x-D*w,X=Math.hypot(G,Z,I);return G/=X,Z/=X,I/=X,s.h=C,s.nx=G,s.ny=Z,s.nz=I,s.surf=O,s.d=b,s.s=E,s.i=h,s.t=d,s.hw=P,s.tx=m,s.tz=x,s.yc=g,s.lim=b>0?n.lim[h*2+1]+(n.lim[u*2+1]-n.lim[h*2+1])*d:n.lim[h*2]+(n.lim[u*2]-n.lim[h*2])*d,s}function Pp(n,t,e){let i=1/0,s=0;if(n.grid.near(t,e,60,r=>{let a=(n.x[r]-t)**2+(n.z[r]-e)**2;a<i&&(i=a,s=r)}),i===1/0)for(let r=0;r<n.N;r++){let a=(n.x[r]-t)**2+(n.z[r]-e)**2;a<i&&(i=a,s=r)}return s}var Uv=[[16,"hairpin"],[24,1],[36,2],[55,3],[85,4],[130,5],[220,6]];function Fv(n){let t=n.N,e=Ii(n.k,3,n.loop,1),i=1/230,s=[],r=n.loop?t:t-1,a=0,o=0;if(n.loop){for(let h=0;h<t;h++)if(Math.abs(e[h])<i*.5){o=h;break}}let l=h=>e[(h+o)%t];for(;a<r;){if(Math.abs(l(a))<i){a++;continue}let h=Math.sign(l(a)),u=a,d=1/0,f=a,p=0;for(;u<r&&Math.sign(l(u))===h&&Math.abs(l(u))>=i*.6;){let g=1/Math.abs(l(u));g<d&&(d=g,f=u),p+=l(u)*Qt,u++}let _=(u-a)*Qt;if(Math.abs(p)<.12&&d>160){a=u;continue}let m=6;for(let[g,S]of Uv)if(d<g){m=S;break}let x=Math.abs(p)>1.25&&Math.abs(p)<1.85&&d<26&&_<45,v=[],w=(f-a)/Math.max(1,u-a),y=1/Math.max(1e-4,Math.abs(l(a+Math.min(3,u-a-1)))),A=1/Math.max(1e-4,Math.abs(l(Math.max(a,u-4))));m!=="hairpin"&&!x&&(w>.62&&y>d*1.5?v.push("tightens"):w<.38&&A>d*1.5&&v.push("opens"),(_>110||Math.abs(p)>2.1)&&v.push("long"));let b=(a+o)%t*Qt;s.push({s:b,s1:b+_,dir:h>0?"right":"left",sev:x?"square":m,minR:d,ang:p,mods:v,len:_}),a=u}let c=n.y;for(let h=8;h<t-8;h+=1){let u=4*Qt,d=(c[h-4]+c[h+4]-2*c[h])/(u*u);if(d<-.009&&c[h]>=c[h-1]&&c[h]>=c[h+1]){let f=h*Qt;if(s.some(p=>p.crest&&Math.abs(p.s-f)<40))continue;s.push({s:f-10,s1:f+10,crest:!0,jump:d<-.02,dir:"",sev:0,mods:[],len:20})}}s.sort((h,u)=>h.s-u.s);for(let h=0;h<s.length;h++){let u=s[h],d=s[h+1];d&&!u.crest&&!d.crest&&d.s-u.s1<26&&(u.into=!0),d&&(u.gap=d.s-u.s1),!u.crest&&typeof u.sev=="number"&&u.sev<=2&&h>0&&s[h-1].gap>140&&u.mods.push("caution"),u.text=Ov(u)}return s}function Ov(n){if(n.crest)return n.jump?"Jump":"Crest";let t=n.dir==="left"?"Left":"Right",e=n.sev==="hairpin"?`${t} hairpin`:n.sev==="square"?`Square ${t.toLowerCase()}`:`${t} ${n.sev}`;for(let i of n.mods)e+=" "+i;return n.into&&(e+=", into"),e}function Bu(n,t,e,i=.9){let s=n.N,r=new Float32Array(s),a=9.81,o=Pi[e]||Pi.clear,l=t.vmax||55;for(let u=0;u<s;u++){let d=n.surf0;if(n.mixed)for(let _ of n.mixed)u*Qt>=_[0]&&u*Qt<_[1]&&(d=_[2]);let f=$a[d].mu*o.grip[d]*(t.grip||1)*(t.surf&&t.surf[d]||1)*i,p=Math.max(n.ka[u],1e-4);r[u]=Math.min(l,Math.sqrt(f*a/p))}for(let u of n.notes)if(u.crest){let d=Math.floor(u.s/Qt);for(let f=d;f<d+12&&f<s;f++)r[f]=Math.min(r[f],u.jump?30:38)}for(let u of n.patches)if(u.surf===mi&&u.d1-u.d0>6){let d=Math.floor(u.s0/Qt)-3;for(let f=d;f<d+12&&f<s;f++)f>=0&&(r[f]=Math.min(r[f],19))}let c=(n.surf0===nn?4.3:n.surf0===Be?6:7.6)*(o.grip[n.surf0]||1)*i,h=n.loop?2:1;for(let u=0;u<h;u++)for(let d=s-2+(n.loop?1:0);d>=0;d--){let f=n.loop?(d+1)%s:d+1;r[d]=Math.min(r[d],Math.sqrt(r[f]*r[f]+2*c*Qt))}return r}function zu(n,t,e){let i=Bu(n,t,e,.97),s=n.N,r=u=>(u<12?6.2:u<25?4.4:u<35?2.8:1.6)*(n.surf0===nn?.7:n.surf0===Be?.9:1),a=0,o=0,l=n.laps,c=Math.floor(n.startS/Qt),h=Math.round(n.raceLen/Qt);for(let u=0;u<h;u++){let d=n.loop?(c+u)%s:Math.min(s-1,c+u),f=Math.min(i[d],Math.sqrt(o*o+2*r(o)*Qt));a+=Qt/Math.max(1,(o+f)/2),o=f}return a}var fn=1/120,Hu=9.81,Xs=[{id:"wren",name:"Wren S1",maker:"Halden",unlock:0,kind:"hatch",blurb:"A light front-drive hatchback. Nimble, forgiving and happy to be thrown about.",mass:1e3,len:3.9,wid:1.72,hgt:1.38,wb:2.42,front:.61,cgH:.5,track:1.48,wr:.31,travel:.18,stiff:1,damp:1,arbF:9e3,arbR:4500,drive:"fwd",split:1,torque:205,idle:900,red:7600,gears:[3.35,2.1,1.52,1.2,.98,.83],final:4.05,turbo:!1,brake:10500,bias:.64,steer:.62,grip:1,cdA:.72,yaw:1,surf:[1,1,1,1,1,1,1],vmax:52,stats:{speed:2,accel:2,grip:3,drift:2}},{id:"tarn",name:"Tarn 9 Turbo",maker:"Ostra",unlock:3,kind:"sedan",blurb:"A boxy nineties four-wheel-drive sedan with a big turbo. Planted, fast and loud.",mass:1250,len:4.35,wid:1.76,hgt:1.42,wb:2.56,front:.58,cgH:.52,track:1.52,wr:.32,travel:.19,stiff:1.05,damp:1,arbF:8e3,arbR:7e3,drive:"awd",split:.42,torque:370,idle:950,red:7e3,gears:[3.2,2.05,1.5,1.18,.96,.8],final:4.1,turbo:!0,brake:13500,bias:.6,steer:.6,grip:1.03,cdA:.78,yaw:1.05,surf:[1,1.04,1.05,1.03,1,1,1.02],vmax:60,stats:{speed:4,accel:4,grip:4,drift:3}},{id:"corvid",name:"Corvid RS",maker:"Vire",unlock:8,kind:"coupe",blurb:"A rear-drive coupe with a big six. Slides at a twitch of the throttle; catch it early.",mass:1180,len:4.25,wid:1.78,hgt:1.3,wb:2.5,front:.53,cgH:.47,track:1.54,wr:.32,travel:.17,stiff:1.1,damp:1.05,arbF:9500,arbR:8500,drive:"rwd",split:0,torque:400,idle:900,red:7800,gears:[3.1,2,1.48,1.17,.96,.8],final:3.9,turbo:!1,brake:13e3,bias:.62,steer:.66,grip:1,cdA:.7,yaw:.95,surf:[1.03,.96,.96,.95,1,.97,1],vmax:64,stats:{speed:5,accel:4,grip:3,drift:5}},{id:"mako",name:"Mako 4x4",maker:"Mott",unlock:15,kind:"buggy",blurb:"A long-travel four-wheel-drive buggy. Floats over gravel, mud and snow.",mass:960,len:3.7,wid:1.84,hgt:1.5,wb:2.5,front:.5,cgH:.58,track:1.62,wr:.36,travel:.3,stiff:.8,damp:1.1,arbF:6500,arbR:5500,drive:"awd",split:.5,torque:300,idle:900,red:7200,gears:[3.4,2.2,1.6,1.25,1.02],final:4.2,turbo:!1,brake:11e3,bias:.56,steer:.64,grip:.98,cdA:.9,yaw:1,surf:[.94,1.12,1.14,1.16,1.05,1.1,1.05],vmax:52,stats:{speed:3,accel:4,grip:4,drift:4}}],Qi=n=>Xs.find(t=>t.id===n)||Xs[0];function Gu(n,t){let[e,i,s,r]=n,a=e*e,o=i*i,l=s*s,c=e*i,h=e*s,u=i*s,d=r*e,f=r*i,p=r*s;t[0]=1-2*(o+l),t[1]=2*(c-p),t[2]=2*(h+f),t[3]=2*(c+p),t[4]=1-2*(a+l),t[5]=2*(u-d),t[6]=2*(h-f),t[7]=2*(u+d),t[8]=1-2*(a+o)}function Bv(n,t=0,e=0){let i=Math.cos(n/2),s=Math.sin(n/2),r=Math.cos(t/2),a=Math.sin(t/2),o=Math.cos(e/2),l=Math.sin(e/2),c=[0,s,0,i],h=[a,0,0,r],u=[0,0,l,o];return Lp(Lp(c,h),u)}function Lp(n,t){return[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]]}function Ac(n){let t=[],e=n.wb*(1-n.front),i=n.wb*n.front;for(let a=0;a<4;a++){let o=a<2,l=a%2===0,c=(o?n.front:1-n.front)/2,h=n.mass*Hu*c,u=h/(.45*n.travel)*n.stiff,d=2*.42*Math.sqrt(u*n.mass*c)*n.damp,f=h/u,p=n.wr-n.cgH+(n.travel-f);t.push({front:o,left:l,lx:(l?-1:1)*n.track/2,ly:p,lz:o?-e:i,k:u,c:d,Wst:h,driven:n.drive==="awd"||(n.drive==="fwd"?o:!o),comp:0,compPrev:0,load:0,contact:!1,surf:0,cx:0,cy:0,cz:0,nx:0,ny:1,nz:0,susLen:n.travel,slip:0,slide:0,spin:0,lock:0,rot:0,omega:0,vl:0,vs:0,hit:0})}let s=[n.mass/12*(n.hgt*n.hgt+n.len*n.len)*.85,n.mass/12*(n.wid*n.wid+n.len*n.len)*n.yaw,n.mass/12*(n.wid*n.wid+n.hgt*n.hgt)*1.1],r={def:n,wheels:t,I:s,m:new Float64Array(9),p:[0,0,0],v:[0,0,0],w:[0,0,0],q:[0,0,0,1],steer:0,gear:1,rpm:n.idle,boost:0,shiftT:0,revT:0,throttle:0,brake:0,hb:0,si:0,s:0,lap:0,dist:0,d:0,speed:0,fwdSpeed:0,air:0,upT:0,hit:0,hitT:0,nan:0,onGround:0,slipAngle:0,gripMul:[1,1,1,1,1,1,1],assist:.5,lastSurf:0,nDriven:t.filter(a=>a.driven).length};return Gu(r.q,r.m),r}function Fr(n,t,e,i=0){let s=Li(t,e),r=Math.atan2(-s.tx,-s.tz),a=-s.tz,o=s.tx,l=Math.atan2(t.y[Math.min(t.N-1,s.i+2)]-t.y[Math.max(0,s.i-2)],4*Qt);n.q=Bv(r,l,0),Gu(n.q,n.m),n.p=[s.x+a*i,s.y+s.bank*i+n.def.cgH+.02,s.z+o*i],n.v=[0,0,0],n.w=[0,0,0],n.steer=0,n.gear=1,n.rpm=n.def.idle,n.shiftT=0,n.boost=0,n.upT=0,n.air=0,n.revT=0,n.si=s.i,n.s=e,n.lap=t.loop?Math.floor(e/t.L):0;for(let c of n.wheels)c.comp=c.compPrev=c.Wst/c.k,c.load=c.Wst,c.contact=!0,c.slip=c.slide=c.spin=c.lock=0}function Or(n,t,e){let i=Pi[t]||Pi.clear;for(let s=0;s<7;s++)n.gripMul[s]=i.grip[s]*n.def.grip*n.def.surf[s];n.assist=e}function zv(n,t){let e=Vt((t-n.idle)/(n.red-n.idle),0,1);return n.torque*(.58+.42*Math.sin(Math.min(Math.PI,e*Math.PI*.92+.35)))}var Te={},to={},kv={f:[0,0,0]};function _s(n,t,e,i=fn){let s=n.def,r=n.m,a=s.mass,o=n.wheels,l=n.p,c=n.v,h=n.w,u=r[0],d=r[3],f=r[6],p=r[1],_=r[4],m=r[7],x=-r[2],v=-r[5],w=-r[8],y=c[0]*x+c[1]*v+c[2]*w,A=c[0]*u+c[1]*d+c[2]*f,b=Math.hypot(c[0],c[1],c[2]);n.speed=b,n.fwdSpeed=y;let g=Vt(e.throttle||0,0,1),S=Vt(e.brake||0,0,1),P=e.hb?1:0,E=b>1.5?Math.atan2(A,Math.max(Math.abs(y),1))*Math.sign(y||1):0;n.slipAngle=E;let C=s.steer*Vt(1.3/(1+Math.abs(y)/22),.3,1),D=Vt(e.steer||0,-1,1)*C;y>3&&(D+=Vt(E,-.6,.6)*n.assist*Vt((y-3)/6,0,1)),D=Vt(D,-s.steer,s.steer);let O=4.2*i;if(n.steer+=Vt(D-n.steer,-O,O),e.hold)n.revT=0;else if(n.gear>0)S>.5&&g<.1&&y<.8?(n.revT+=i,n.revT>.35&&(n.gear=-1,n.revT=0)):n.revT=0;else{g>.5&&S<.1&&y>-.8?(n.revT+=i,n.revT>.2&&(n.gear=1,n.revT=0)):n.revT=0;let Y=g;g=S,S=Y}n.throttle=g,n.brake=S,n.hb=P;let L=s.gears,G=n.gear<0?-3.3:L[n.gear-1],Z=0,I=0;for(let Y of o)Y.driven&&(Z+=Y.vl,I++);Z/=I||1;let X=0;for(let Y of o)Y.driven&&(X=Math.max(X,Y.spin));let F=Math.abs(Z)/s.wr*Math.abs(G)*s.final*9.549,k=Math.max(s.idle+g*(n.gear===1||n.gear<0?2600:600)*Vt(1-F/3500,0,1),F)+X*1600*g;(n.air>.15||e.hold)&&(k=s.idle+g*(s.red-s.idle)*.85),n.rpm+=(Math.min(s.red+150,k)-n.rpm)*Math.min(1,i*18),n.shiftT>0?n.shiftT-=i:n.gear>0&&(n.rpm>s.red*.95&&n.gear<L.length&&g>.2?(n.gear++,n.shiftT=.17):n.gear>1&&n.rpm*L[n.gear-2]/L[n.gear-1]<s.red*.8&&(n.rpm<s.red*.5||S>.3&&n.rpm<s.red*.66)&&(n.gear--,n.shiftT=.12));let W=0;if(n.shiftT<=0&&g>0&&!e.hold){let Y=zv(s,n.rpm);s.turbo&&(n.boost+=((n.rpm>3200?g:0)-n.boost)*Math.min(1,i*2.5),Y*=.72+.4*n.boost),n.rpm>=s.red&&(Y*=.1),W=Y*G*s.final*.9/s.wr*g}else s.turbo&&(n.boost*=1-Math.min(1,i*4));let nt=n.gear>0&&g<.05?-Math.sign(Z)*Vt(Math.abs(Z)/2,0,1)*380*(n.rpm/s.red)*Math.abs(G):0,at=0,z=-a*Hu,ut=0,_t=0,Pt=0,Et=0,kt=(Y,U,rt,pt,Q,j)=>{at+=Y,z+=U,ut+=rt;let dt=pt-l[0],N=Q-l[1],V=j-l[2];_t+=N*rt-V*U,Pt+=V*Y-dt*rt,Et+=dt*U-N*Y},he=0;for(let Y of o){let U=l[0]+r[0]*Y.lx+r[1]*Y.ly+r[2]*Y.lz,rt=l[1]+r[3]*Y.lx+r[4]*Y.ly+r[5]*Y.lz,pt=l[2]+r[6]*Y.lx+r[7]*Y.ly+r[8]*Y.lz;Nn(t,U,pt,n.si,Te);let Q=p*Te.nx+_*Te.ny+m*Te.nz,j=Q>.2?(rt-Te.h)*Te.ny/Q:99;j<2&&(Nn(t,U-p*j,pt-m*j,n.si,Te),Q=p*Te.nx+_*Te.ny+m*Te.nz,j=Q>.2?((U-(U-p*j))*Te.nx+(rt-Te.h)*Te.ny+(pt-(pt-m*j))*Te.nz)/Q:99);let dt=s.travel+s.wr;Y.compPrev=Y.comp,j<dt?(Y.contact=!0,he++,Y.comp=dt-j,Y.susLen=Math.max(0,j-s.wr),Y.cx=U-p*j,Y.cy=rt-_*j,Y.cz=pt-m*j,Y.nx=Te.nx,Y.ny=Te.ny,Y.nz=Te.nz,Y.surf=Te.surf):(Y.contact=!1,Y.comp=0,Y.susLen=s.travel,Y.load=0)}for(let Y=0;Y<2;Y++){let U=o[Y*2],rt=o[Y*2+1],pt=Y?s.arbR:s.arbF;for(let Q of[U,rt]){if(!Q.contact)continue;let j=Q.k*Q.comp+Q.c*(Q.comp-Q.compPrev)/i;Q.comp>s.travel&&(j+=Q.k*9*(Q.comp-s.travel)),Q.load=j}if(U.contact&&rt.contact){let Q=pt*(U.comp-rt.comp);U.load+=Q,rt.load-=Q}else U.contact?U.load+=pt*U.comp*.5:rt.contact&&(rt.load+=pt*rt.comp*.5)}let ft=s.brake*S,yt=n.nDriven;for(let Y=0;Y<4;Y++){let U=o[Y];if(U.slip=0,U.slide=0,U.spin=0,U.lock=0,!U.contact){U.omega+=((U.driven?W*.004:0)-U.omega*.6)*i;continue}let rt=Math.max(0,Math.min(U.load,a*Hu*2.2));U.load=rt,kt(p*rt,_*rt,m*rt,U.cx,U.cy,U.cz);let pt=U.front?n.steer:0,Q=Math.cos(pt),j=Math.sin(pt),dt=x*Q+u*j,N=v*Q+d*j,V=w*Q+f*j,tt=dt*U.nx+N*U.ny+V*U.nz;dt-=U.nx*tt,N-=U.ny*tt,V-=U.nz*tt;let mt=Math.hypot(dt,N,V)||1;dt/=mt,N/=mt,V/=mt;let gt=N*U.nz-V*U.ny,St=V*U.nx-dt*U.nz,Ut=dt*U.ny-N*U.nx,Kt=U.cx-l[0],Mt=U.cy-l[1],Lt=U.cz-l[2],Yt=c[0]+h[1]*Lt-h[2]*Mt,Ct=c[1]+h[2]*Kt-h[0]*Lt,de=c[2]+h[0]*Mt-h[1]*Kt,le=Yt*dt+Ct*N+de*V,Le=Yt*gt+Ct*St+de*Ut;U.vl=le,U.vs=Le;let pn=$a[U.surf],ii=Vt(1-.1*(rt/U.Wst-1),.82,1.08),si=pn.mu*n.gripMul[U.surf]*ii,De=si*rt,vi=Math.atan2(Le,Math.max(Math.abs(le),2.5)),sn=Math.abs(vi)/pn.peak,Fi=sn<1?Math.sin(sn*Math.PI/2):Math.max(pn.fall,1-(1-pn.fall)*(sn-1)/1.3),Jn=-Math.sign(vi)*De*Fi,rn=0;U.driven&&(rn+=W/yt+nt/yt);let bs=ft*(U.front?s.bias:1-s.bias)/2,mo=Vt(le/.4,-1,1);rn-=bs*mo,rn-=pn.rr*rt*Vt(le/.5,-1,1),rn-=pn.drag*40*le;let Yr=!1;if(P&&!U.front){let Ln=Math.hypot(le,Le),Oi=De*.78;Ln>.6?(rn=-Oi*le/Ln,Jn=-Oi*Le/Ln):(rn=-Oi*le/.6,Jn=-Oi*Le/.6),U.lock=1,Yr=Ln>1}else{if(U.driven&&Math.abs(W/yt)>De*.95){let Oi=Math.abs(W/yt)/De-.95;U.spin=Math.min(2,Oi*1.6),rn=Math.sign(rn)*De*.9,Jn*=Vt(1-Oi*.9,.3,1)}bs>De*1.05&&Math.abs(le)>1.5&&(U.lock=1,rn=-Math.sign(le)*De*.88,Jn*=.45);let Ln=Math.hypot(rn,Jn);Ln>De&&(rn*=De/Ln,Jn*=De/Ln)}U.slip=Math.max(0,sn-.85)+U.spin+U.lock*(Math.abs(le)>1?1:0),U.slide=Yr?Math.hypot(le,Le):Math.abs(Le)*Vt(sn-.7,0,1)+(U.spin>0?U.spin*6:0)+(U.lock?Math.abs(le):0),kt(dt*rn+gt*Jn,N*rn+St*Jn,V*rn+Ut*Jn,U.cx,U.cy,U.cz),U.omega=U.lock?0:le/s.wr*(1+U.spin*.8)}for(let Y of o)Y.rot+=Y.omega*i;n.onGround=he,n.air=he?0:n.air+i;let At=.6*s.cdA*b;at-=At*c[0],z-=At*c[1],ut-=At*c[2];let it=.18*b*b;if(at-=p*it,z-=_*it,ut-=m*it,he>=2&&n.assist>0&&Math.abs(E)>.2&&y>4){let Y=h[0]*p+h[1]*_+h[2]*m,U=y*Math.tan(Vt(e.steer||0,-1,1)*C)/s.wb,rt=-(Y- -U)*n.I[1]*3.2*n.assist*Vt((Math.abs(E)-.2)*3.3,0,1);_t+=p*rt,Pt+=_*rt,Et+=m*rt}c[0]+=at/a*i,c[1]+=z/a*i,c[2]+=ut/a*i;let ct=r[0]*_t+r[3]*Pt+r[6]*Et,xt=r[1]*_t+r[4]*Pt+r[7]*Et,Rt=r[2]*_t+r[5]*Pt+r[8]*Et,bt=ct/n.I[0]*i,Ht=xt/n.I[1]*i,Bt=Rt/n.I[2]*i;h[0]+=r[0]*bt+r[1]*Ht+r[2]*Bt,h[1]+=r[3]*bt+r[4]*Ht+r[5]*Bt,h[2]+=r[6]*bt+r[7]*Ht+r[8]*Bt;let te=1-i*(he?.15:.6);h[0]*=te,h[1]*=te,h[2]*=te;let Jt=Math.hypot(h[0],h[1],h[2]);Jt>14&&(h[0]*=14/Jt,h[1]*=14/Jt,h[2]*=14/Jt);let re=Math.hypot(c[0],c[1],c[2]);re>95&&(c[0]*=95/re,c[1]*=95/re,c[2]*=95/re),l[0]+=c[0]*i,l[1]+=c[1]*i,l[2]+=c[2]*i;let B=n.q,fe=h[0]*i*.5,ie=h[1]*i*.5,K=h[2]*i*.5,$=B[0]+(fe*B[3]+ie*B[2]-K*B[1]),Tt=B[1]+(ie*B[3]+K*B[0]-fe*B[2]),et=B[2]+(K*B[3]+fe*B[1]-ie*B[0]),lt=B[3]-(fe*B[0]+ie*B[1]+K*B[2]),T=Math.hypot($,Tt,et,lt)||1;B[0]=$/T,B[1]=Tt/T,B[2]=et/T,B[3]=lt/T,Gu(B,r),n.hit=0,Hv(n,t),Nn(t,l[0],l[2],n.si,to);let M=n.s,H=to.s;if(t.loop){let U=n.lap*t.L+H;U-M<-t.L/2?(n.lap++,U+=t.L):U-M>t.L/2&&(n.lap--,U-=t.L),H=U}n.si=to.i,n.s=H,n.d=to.d,n.lastSurf=o[2].contact?o[2].surf:to.surf,n.upT=r[4]<.25?n.upT+i:0,isFinite(l[0])&&isFinite(l[1])&&isFinite(l[2])&&isFinite(c[0])&&isFinite(h[0])&&isFinite(B[0])||(n.nan++,Gv(n,t,M))}var ku=[];function Hv(n,t){let e=n.def,i=n.m,s=n.p;if(!ku.length)for(let d of[-.5,0,.5])for(let f of[-.5,.5])for(let p of[0,1])d===0&&p===1||ku.push([f,p,d]);let r=e.len/2*.96,a=e.wid/2*.95,o=-e.cgH+.17,l=e.hgt-e.cgH-.05,c=0,h=0,u=0;for(let d of ku){let f=d[0]*2*a,p=d[1]?l:o,_=d[2]*2*r*(d[1]?.7:1),m=s[0]+i[0]*f+i[1]*p+i[2]*_,x=s[1]+i[3]*f+i[4]*p+i[5]*_,v=s[2]+i[6]*f+i[7]*p+i[8]*_;Nn(t,m,v,n.si,Te);let w=Math.abs(Te.d);if(w>Te.lim){let y=Te.d>0?-1:1,A=-Te.tz*y,b=Te.tx*y,g=w-Te.lim;Dp(n,m,s[1],v,A,0,b,0,.22,.25),g>c&&(c=g,h=A,u=b)}x<Te.h&&Dp(n,m,x,v,Te.nx,Te.ny,Te.nz,Te.h-x,.05,.45)}if(c>0){let d=Math.min(c,.5);s[0]+=h*d,s[2]+=u*d}}function Dp(n,t,e,i,s,r,a,o,l,c){let h=n.p,u=n.v,d=n.w,f=n.m,p=n.def.mass,_=t-h[0],m=e-h[1],x=i-h[2],v=u[0]+d[1]*x-d[2]*m,w=u[1]+d[2]*_-d[0]*x,y=u[2]+d[0]*m-d[1]*_,A=v*s+w*r+y*a,b=(k,W,nt,at)=>{let z=(f[0]*k+f[3]*W+f[6]*nt)/n.I[0],ut=(f[1]*k+f[4]*W+f[7]*nt)/n.I[1],_t=(f[2]*k+f[5]*W+f[8]*nt)/n.I[2];return at[0]=f[0]*z+f[1]*ut+f[2]*_t,at[1]=f[3]*z+f[4]*ut+f[5]*_t,at[2]=f[6]*z+f[7]*ut+f[8]*_t,at},g=kv.f,S=(k,W,nt)=>{let at=m*nt-x*W,z=x*k-_*nt,ut=_*W-m*k;b(at,z,ut,g);let _t=g[1]*x-g[2]*m,Pt=g[2]*_-g[0]*x,Et=g[0]*m-g[1]*_;return 1/p+_t*k+Pt*W+Et*nt};if(o>0){let k=Math.min(o,.3)*.7;h[0]+=s*k,h[1]+=r*k,h[2]+=a*k}if(A>=0)return;let P=-(1+l)*A/S(s,r,a),E=s*P,C=r*P,D=a*P,O=v-s*A,L=w-r*A,G=y-a*A,Z=Math.hypot(O,L,G);if(Z>1e-4){let k=O/Z,W=L/Z,nt=G/Z,at=Math.min(c*P,Z/S(k,W,nt));E-=k*at,C-=W*at,D-=nt*at}u[0]+=E/p,u[1]+=C/p,u[2]+=D/p;let I=m*D-x*C,X=x*E-_*D,F=_*C-m*E;b(I,X,F,g),d[0]+=g[0],d[1]+=g[1],d[2]+=g[2],n.hit=Math.max(n.hit,P/p)}function Gv(n,t,e){Fr(n,t,Math.max(t.loop?0:2,(isFinite(e)?e:0)%(t.loop?t.L*99:1e9)))}function eo(n,t){t.loop?(Fr(n,t,t.L-4),n.lap=-1,n.s=-4):Fr(n,t,t.startS-3);let e=n.lap,i=n.s;for(let s=0;s<90;s++)_s(n,t,{steer:0,throttle:0,brake:1,hb:1,hold:1});n.v[0]=n.v[1]=n.v[2]=0,n.w[0]=n.w[1]=n.w[2]=0,n.rpm=n.def.idle,n.gear=1,n.revT=0,n.shiftT=0,n.boost=0,n.steer=0,t.loop&&(n.lap=e,n.s=i)}function Rc(n,t){let e=Pp(t,n.p[0],n.p[2]),i=n.s;isFinite(i)||(i=e*Qt);let s=Math.max(t.loop?-1e9:4,i-6),r=n.lap;Fr(n,t,t.loop?(s%t.L+t.L)%t.L:s),t.loop&&(n.lap=r,n.s=r*t.L+(s%t.L+t.L)%t.L,n.s>i&&(n.lap--,n.s-=t.L))}function Cc(n){return[n.p[0],n.p[1],n.p[2],n.q[0],n.q[1],n.q[2],n.q[3],n.steer,n.fwdSpeed]}function Ic(n,t,e,i={}){let s=Bu(n,t.def,e,i.margin??.88),r={},a={prof:s,stuckT:0,wrongT:0,resets:0,hbT:0,line:i.line??.35,pace:i.pace??1};return a.input=o=>{let l=o.m,c=-l[2],h=-l[8],u=l[0],d=l[6],f=o.fwdSpeed,p=o.def,_=Vt(5+.5*Math.abs(f),7,28);Li(n,o.s+_,r);let m=n.k[r.i],x=Vt(-Math.sign(m)*Math.min(1,Math.abs(m)*60)*r.hw*a.line,-r.hw*.6,r.hw*.6),v=r.x+-r.tz*x-o.p[0],w=r.z+r.tx*x-o.p[2],y=c,A=h,b=0,g=Math.hypot(o.v[0],o.v[2]);g>3&&f>0&&(y=o.v[0]/g,A=o.v[2]/g,b=o.slipAngle);let S=v*-A+w*y,P=v*y+w*A,E=Math.atan2(S,Math.max(.1,P)),C=b+Math.atan(2*p.wb*Math.sin(E)/_),D=p.steer*Vt(1.3/(1+Math.abs(f)/22),.3,1),O=f>3?Vt(o.slipAngle,-.6,.6)*o.assist*Vt((f-3)/6,0,1):0,L=Vt((C-O)/D,-1,1),G=Math.floor((o.s+3+Math.max(0,f)*.12)/Qt),Z=n.N,I=n.loop?(G%Z+Z)%Z:Math.min(Z-1,Math.max(0,G)),X=s[I]*a.pace,F=f<X-.6?1:f<X+.4?.35:0,k=f>X+1.2?Vt((f-X)/4,.25,1):0,W=0;for(let z of o.wheels)z.driven&&(W=Math.max(W,z.spin));W>.3&&(F*=.55),Math.abs(o.slipAngle)>.35&&f>8&&(F*=.5);let nt=0;X<12.5&&Math.abs(L)>.85&&f>9&&f<X+7&&a.hbT<.35?(nt=1,a.hbT+=fn):nt||(a.hbT=Math.max(0,a.hbT-fn*.5));let at=c*r.tx+h*r.tz;return a.wrongT=at<-.3?a.wrongT+fn:0,a.stuckT=Math.abs(f)<1.2?a.stuckT+fn:0,(o.upT>1.2||a.stuckT>2.5||a.wrongT>1.5)&&(a.log&&a.log.push({s:Math.round(o.s),why:o.upT>1.2?"up":a.stuckT>2.5?"stuck":"wrong",d:+o.d.toFixed(1)}),Rc(o,n),a.resets++,a.stuckT=0,a.wrongT=0,L=0,F=0,k=0),{steer:L,throttle:F,brake:k,hb:nt}},a}function Vu(n,t,e,i={}){let s=Ac(t);Or(s,e,i.assist??.5),n.wet=e==="rain",i.laps&&n.loop&&(n.laps=i.laps,n.finishS=n.L*n.laps,n.raceLen=n.finishS-n.startS),eo(s,n);let r=Ic(n,s,e,i);r.log=i.log||null;let a=0,o=0,l=0,c=0,h=0,u=0,d=0,f=!1,p={},_=i.limit??600,m=i.rec,x=i.inputs,v=i.fuzz?Vv(i.fuzz):null,w={steer:0,throttle:1,brake:0,hb:0},y=0,A=Math.round(_/fn);for(let b=0;b<A;b++){let g;if(x){let E=x[b];if(!E)break;g=E}else v?((y-=fn)<=0&&(y=.2+v()*1.5,w={steer:v()*2-1,throttle:v()<.7?v():0,brake:v()<.25?v():0,hb:v()<.15?1:0}),g=r.input(s),g={steer:v()<.5?w.steer:g.steer,throttle:w.throttle,brake:w.brake,hb:w.hb}):g=r.input(s);m&&m.push({steer:g.steer,throttle:g.throttle,brake:g.brake,hb:g.hb});let S=s.s;_s(s,n,g),a=(b+1)*fn;let P=Math.max(n.lim[s.si*2],n.lim[s.si*2+1]);u=Math.max(u,Math.abs(s.d)-P),o=Math.max(o,Math.abs(s.d)),l+=s.speed,c++,h=Math.max(h,s.air),p[s.lastSurf]=(p[s.lastSurf]||0)+1;for(let E of s.wheels)E.contact&&(p[E.surf]=(p[E.surf]||0)+.25);if(s.s>=n.finishS&&S<n.finishS&&!i.noFinish){d=a-fn*(s.s-n.finishS)/Math.max(1e-6,s.s-S),f=!0;break}i.onStep&&i.onStep(s,a)}return{t:f?d:a,finished:f,resets:r.resets,nan:s.nan,maxD:o,maxOut:u,avgV:l/Math.max(1,c),maxAir:h,surfaces:p,car:s,steps:c}}function Vv(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Mn=new Zt,ji=n=>new Zt(n),Np={mountain:{grass:7109180,grass2:9144908,rock:8222060,rock2:6051150,shoulder:9208692,high:14673388,base:5200436},forest:{grass:4020776,grass2:5926190,rock:7038558,rock2:5196355,shoulder:7825487,high:4020776,base:2966560},coast:{grass:8949834,grass2:10722396,rock:9274230,rock2:7103320,shoulder:10195325,high:8949834,base:7174728,sand:13811602},snow:{grass:15660024,grass2:14542575,rock:5790563,rock2:4540238,shoulder:13884390,high:16054267,base:15134196}};function Pc(n,t,e,i=!0){let s=document.createElement("canvas");s.width=n,s.height=t;let r=s.getContext("2d");e(r,n,t);let a=new qi(s);return a.colorSpace=Ye,i&&(a.wrapS=a.wrapT=dr),a.anisotropy=8,a}function no(n,t,e,i,s,r,a,o){for(let l=0;l<i;l++){n.fillStyle=s[o()*s.length|0];let c=r+o()*(a-r);n.fillRect(o()*t,o()*e,c,c)}}function Wv(n,t){let e=ni(t);return Pc(128,512,(i,s,r)=>{if(n===un){i.fillStyle="#45464b",i.fillRect(0,0,s,r),no(i,s,r,5e3,["#3a3b40","#505157","#5b5c61","#36373b","#4a4a4f"],1,2.5,e),i.globalAlpha=.18,i.fillStyle="#2c2d31",i.fillRect(s*.18,0,s*.2,r),i.fillRect(s*.62,0,s*.2,r),i.globalAlpha=.35,i.fillStyle="#34353a";for(let a=0;a<3;a++)i.fillRect(e()*s*.7,e()*r,s*(.15+e()*.25),30+e()*80);i.globalAlpha=.92,i.fillStyle="#e9e6dc",i.fillRect(s*.035,0,s*.035,r),i.fillRect(s*.93,0,s*.035,r),i.fillStyle="#e8c547";for(let a=0;a<r;a+=r/2)i.fillRect(s*.49,a,s*.025,r*.19);i.globalAlpha=1}else if(n===Be)i.fillStyle="#8b7b63",i.fillRect(0,0,s,r),no(i,s,r,6e3,["#7a6b55","#9a8a70","#a89a80","#6c5e4b","#857560","#b5a68a"],1,3,e),i.globalAlpha=.28,i.fillStyle="#5f523f",i.fillRect(s*.18,0,s*.2,r),i.fillRect(s*.62,0,s*.2,r),i.globalAlpha=.25,i.fillStyle="#b8aa8e",i.fillRect(s*.43,0,s*.14,r),i.fillRect(0,0,s*.1,r),i.fillRect(s*.9,0,s*.1,r),i.globalAlpha=1,no(i,s,r,500,["#4e4538","#c9bea6","#625646"],2,4.5,e);else{i.fillStyle="#e4eaf1",i.fillRect(0,0,s,r),no(i,s,r,3e3,["#f4f7fb","#d5dde8","#cbd5e2","#ffffff"],1,3,e),i.globalAlpha=.45,i.fillStyle="#b4c0d0",i.fillRect(s*.2,0,s*.17,r),i.fillRect(s*.63,0,s*.17,r),i.globalAlpha=.3,i.fillStyle="#a2afc2";for(let a=0;a<r;a+=6)i.fillRect(s*.22+(e()-.5)*3,a,s*.13,2),i.fillRect(s*.65+(e()-.5)*3,a,s*.13,2);i.globalAlpha=1}})}function Xv(n){let t=ni(n);return Pc(128,128,(e,i,s)=>{e.fillStyle="#c8c8c8",e.fillRect(0,0,i,s),no(e,i,s,2600,["#b0b0b0","#d8d8d8","#bcbcbc","#e6e6e6","#a4a4a4"],1,3,t)})}function qv(n,t="#16243a",e="#ffffff",i=!1){return Pc(512,96,(s,r,a)=>{if(s.fillStyle=t,s.fillRect(0,0,r,a),i)for(let o=0;o<r;o+=16)for(let l=0;l<32;l+=16)s.fillStyle=(o+l)/16%2?"#fff":"#111",s.fillRect(o,l,16,16),s.fillRect(o,a-32+l,16,16);else s.fillStyle="#f0a030",s.fillRect(0,0,r,8),s.fillRect(0,a-8,r,8);s.fillStyle=e,s.font="italic 900 52px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(n,r/2,a/2+2)},!1)}function Yv(){return Pc(128,64,(n,t,e)=>{n.fillStyle="#d42a2a",n.fillRect(0,0,t,e),n.fillStyle="#ffffff";for(let i=0;i<2;i++){let s=18+i*50;n.beginPath(),n.moveTo(s,8),n.lineTo(s+28,32),n.lineTo(s,56),n.lineTo(s+14,56),n.lineTo(s+42,32),n.lineTo(s+14,8),n.closePath(),n.fill()}},!1)}function Sn(n,t,e,i){n=n.index?n.toNonIndexed():n;let s=n.attributes.position,r=s.count,a=new Float32Array(r*3),o=ji(t),l=ji(e??t),c=1/0,h=-1/0;for(let u=0;u<r;u++)c=Math.min(c,s.getY(u)),h=Math.max(h,s.getY(u));for(let u=0;u<r;u++){let d=(s.getY(u)-c)/(h-c||1);Mn.copy(o).lerp(l,Math.pow(d,i??1)),a[u*3]=Mn.r,a[u*3+1]=Mn.g,a[u*3+2]=Mn.b}return n.setAttribute("color",new ve(a,3)),n.computeVertexNormals(),n}function Br(n){let t=0;for(let o of n)t+=o.attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),s=new Float32Array(t*3),r=0;for(let o of n)e.set(o.attributes.position.array,r*3),i.set(o.attributes.normal.array,r*3),s.set(o.attributes.color.array,r*3),r+=o.attributes.position.count,o.dispose();let a=new Re;return a.setAttribute("position",new ve(e,3)),a.setAttribute("normal",new ve(i,3)),a.setAttribute("color",new ve(s,3)),a.computeBoundingSphere(),a}function qs(n,t,e){let i=ni(e),s=n.attributes.position,r=new Map;for(let a=0;a<s.count;a++){let o=`${s.getX(a).toFixed(3)},${s.getY(a).toFixed(3)},${s.getZ(a).toFixed(3)}`,l=r.get(o);l||r.set(o,l=[(i()-.5)*t,(i()-.5)*t,(i()-.5)*t]),s.setXYZ(a,s.getX(a)+l[0],s.getY(a)+l[1],s.getZ(a)+l[2])}return n}function Zv(n){let t=(c,h,u=5914672)=>Sn(new Hn(h*.7,h,c,5).translate(0,c/2,0),u,7031864),e=n==="snow",i=()=>{let c=[t(1.4,.18)],h=e?[2837044,15265525]:n==="mountain"?[2506534,4086834]:[2046498,3496492];return[[1.75,2.4,.9],[1.3,2.1,2.3],[.8,1.9,3.6]].forEach(([u,d,f],p)=>c.push(Sn(qs(new vr(u,d,7,1).translate(0,f+d/2,0),.12,31+p),h[0],e&&p>0?14674162:h[1],e?2.5:1))),Br(c)},s=()=>{let c=[t(2.4,.2)];return c.push(Sn(qs(new Ti(1.9,0).scale(1,.85,1).translate(0,3.6,0),.5,41),3889702,6258482)),c.push(Sn(qs(new Ti(1.2,0).translate(.9,4.4,.4),.3,42),4549162,7113272)),Br(c)},r=()=>{let c=[t(5.2,.17,7031348)];return c.push(Sn(qs(new Ti(1.5,0).scale(1.3,.55,1.3).translate(0,5.6,0),.35,51),2771498,4153907)),c.push(Sn(qs(new Ti(1.1,0).scale(1.2,.5,1.2).translate(.5,6.3,-.3),.3,52),3100974,4616248)),Br(c)},a=()=>Br([t(.8,.15),Sn(qs(new vr(.85,6.5,6,2).translate(0,.6+3.25,0),.15,61),2375722,3824692)]),o=()=>Sn(qs(new Ti(1,0),.45,71),7235680,9209211);return{trees:n==="forest"?[i(),s(),r()]:n==="coast"?[a(),r(),s()]:n==="snow"?[i(),i()]:[i(),r()],rock:o()}}function $v(){let n=Sn(new Hn(.17,.22,.75,6).translate(0,1.12,0),16777215),t=Sn(new Fe(.3,.78,.18).translate(0,.39,0),2764088),e=Sn(new Ti(.13,1).translate(0,1.66,0),14725264),i=Sn(new Fe(.1,.5,.1).translate(0,.25,0).rotateZ(.5).translate(-.18,1.38,0),16777215),s=Sn(new Fe(.1,.5,.1).translate(0,.25,0).rotateZ(-.5).translate(.18,1.38,0),16777215);return Br([n,t,e,i,s])}function Up(n,t){let e=new ln,i=n.N,s=n.loop,r=Np[n.biome]||Np.mountain,a=[],o=K=>(a.push(K),K),l=Lu((n.spec.seed>>>0)*3+1,4),c=ni((n.spec.seed>>>0)+991),h=K=>-n.tz[K],u=K=>n.tx[K],d=K=>s?(K%i+i)%i:Math.min(i-1,Math.max(0,K)),f=s?i:i-1,p={},_=(K,$)=>n.y[K]+n.bank[K]*($?n.hw[K]:-n.hw[K]),m=(K,$,Tt)=>{let et=(K*2+$)*Oe,lt=1;for(;lt<Oe-1&&Je[lt]<Tt;)lt++;let T=lt-1,M=Vt((Tt-Je[T])/(Je[lt]-Je[T]),0,1);return{rel:n.rel[et+T]+(n.rel[et+lt]-n.rel[et+T])*M,amp:n.amp[et+T]+(n.amp[et+lt]-n.amp[et+T])*M}};function x(K,$,Tt){let et=$?1:-1,lt=n.hw[K]+Tt,T=n.x[K]+h(K)*et*lt,M=n.z[K]+u(K)*et*lt,H=!0,Y=-1,U=1/0,rt=lt*1.2/Qt+3,pt=Math.min(2.2*lt+6,130);return n.grid.near(T,M,pt,Q=>{if(!H)return;let j=Math.hypot(T-n.x[Q],M-n.z[Q]);if(j<lt-3){H=!1;return}let dt=Math.abs(K-Q);s&&(dt=Math.min(dt,i-dt)),dt>rt&&j<U&&(U=j,Y=Q)}),{owned:H,px:T,pz:M,jo:Y,dmin:U,D:lt}}function v(K,$,Tt,et){let{rel:lt,amp:T}=m(K,$,Tt),M=_(K,$)+lt,H=l(et.px*.018,et.pz*.018)*T*2.2+l(et.px*.07+9,et.pz*.07)*T*.5;if(et.jo>=0){Nn(n,et.px,et.pz,et.jo,p);let Y=p.h,U=Math.max(1,Math.abs(p.d)-p.hw),pt=1/Math.max(1,Tt)**4,Q=1/U**4;M=(M*pt+Y*Q)/(pt+Q)}return M+H}let w=[-1,-.5,0,.5,1];{let K=(f+1)*w.length,$=new Float32Array(K*3),Tt=new Float32Array(K*2),et=new Float32Array(K*3);for(let H=0;H<=f;H++){let Y=d(H),U=(n.y[d(H+1)]-n.y[d(H-1)])/(2*Qt);for(let rt=0;rt<w.length;rt++){let pt=w[rt]*n.hw[Y],Q=H*w.length+rt;$[Q*3]=n.x[Y]+h(Y)*pt,$[Q*3+1]=n.y[Y]+n.bank[Y]*pt+.004,$[Q*3+2]=n.z[Y]+u(Y)*pt,Tt[Q*2]=(w[rt]+1)/2,Tt[Q*2+1]=H*Qt/8;let j=-U*n.tx[Y]-n.bank[Y]*h(Y),dt=1,N=-U*n.tz[Y]-n.bank[Y]*u(Y),V=Math.hypot(j,dt,N);et[Q*3]=j/V,et[Q*3+1]=dt/V,et[Q*3+2]=N/V}}let lt=o(Wv(n.surf0,n.spec.seed)),T=t.weather==="rain",M=o(new We({map:lt,roughness:T?.32:n.surf0===nn?.7:.92,metalness:0,envMap:t.envMap||null,envMapIntensity:T?1.1:.3,color:T?10132642:16777215}));S($,et,Tt,null,w.length,M,!0,"road")}let y=[new Float32Array(i),new Float32Array(i)],A=[new Float32Array(i*Oe),new Float32Array(i*Oe)],b=o(Xv(n.spec.seed+5)),g=o(new In({vertexColors:!0,map:b}));for(let K=0;K<2;K++){let $=Oe+1,Tt=(f+1)*$,et=new Float32Array(Tt*3),lt=new Float32Array(Tt*3),T=new Float32Array(Tt*2),M=new Float32Array(Tt*3),H=K?1:-1;for(let V=0;V<i;V++){let tt=!1,mt=0,gt=0,St=0;for(let Lt=0;Lt<Oe;Lt++){let Yt=Je[Lt],Ct;if(tt)Yt=mt,Ct=St;else if(Lt<=2)Ct=_(V,K)+m(V,K,Yt).rel;else{let Le=x(V,K,Yt);if(!Le.owned){let pn=gt,ii=Yt;for(let si=0;si<4;si++){let De=(pn+ii)/2;x(V,K,De).owned?pn=De:ii=De}Yt=pn,Le=x(V,K,Yt),tt=!0}Ct=v(V,K,Yt,Le)}mt=Yt,St=Ct,tt||(gt=Yt);let de=n.hw[V]+Yt,le=V*$+Lt;et[le*3]=n.x[V]+h(V)*H*de,et[le*3+1]=Ct,et[le*3+2]=n.z[V]+u(V)*H*de,A[K][V*Oe+Lt]=Ct}y[K][V]=mt;let Ut=V*$+Oe,Kt=V*$+Oe-1,Mt=n.hw[V]+mt+45;et[Ut*3]=n.x[V]+h(V)*H*Mt,et[Ut*3+1]=Math.min(et[Kt*3+1],n.y[V])-40,et[Ut*3+2]=n.z[V]+u(V)*H*Mt}if(s)for(let V=0;V<$;V++){let tt=(i*$+V)*3,mt=V*3;et[tt]=et[mt],et[tt+1]=et[mt+1],et[tt+2]=et[mt+2]}else for(let V=0;V<$;V++){let tt=(i*$+V)*3;if(tt+2<et.length){let mt=((i-1)*$+V)*3;et[tt]=et[mt],et[tt+1]=et[mt+1],et[tt+2]=et[mt+2]}}let Y=(V,tt)=>{V=s?(V%i+i)%i:Vt(V,0,i-1),tt=Vt(tt,0,Oe-1);let mt=(V*$+tt)*3;return[et[mt],et[mt+1],et[mt+2]]};for(let V=0;V<=f;V++){let tt=d(V);for(let mt=0;mt<$;mt++){let gt=Math.min(mt,Oe-1),St=Y(tt+1,gt),Ut=Y(tt-1,gt),Kt=gt+1,Mt=gt-1,Lt=Y(tt,Kt),Yt=Y(tt,Mt),Ct=Lt[0]-Yt[0],de=Lt[1]-Yt[1],le=Lt[2]-Yt[2];Ct*Ct+le*le<.01&&(Ct=h(tt)*H,de=0,le=u(tt)*H);let Le=St[0]-Ut[0],pn=St[1]-Ut[1],ii=St[2]-Ut[2],si=de*ii-le*pn,De=le*Le-Ct*ii,vi=Ct*pn-de*Le;De<0&&(si=-si,De=-De,vi=-vi);let sn=Math.hypot(si,De,vi)||1,Fi=(V*$+mt)*3;M[Fi]=si/sn,M[Fi+1]=De/sn,M[Fi+2]=vi/sn}}let U=ji(r.grass),rt=ji(r.grass2),pt=ji(r.rock),Q=ji(r.rock2),j=ji(r.shoulder),dt=ji(r.high),N=r.sand?ji(r.sand):null;for(let V=0;V<=f;V++){let tt=d(V);for(let mt=0;mt<$;mt++){let gt=V*$+mt,St=et[gt*3],Ut=et[gt*3+1],Kt=et[gt*3+2],Mt=M[gt*3+1],Lt=l(St*.05,Kt*.05)*.5+.5,Yt=l(St*.3+5,Kt*.3)*.5+.5;Mn.copy(U).lerp(rt,Vt(Lt*1.3-.15,0,1));let Ct=Vt((.86-Mt)*4,0,1);Mn.lerp(Yt>.5?pt:Q,Ct),n.biome==="mountain"&&Ut>n.y[tt]+26&&Mn.lerp(dt,Vt((Ut-n.y[tt]-26)/12,0,1)*Vt(Mt*1.4-.4,0,1)),N&&Ut<2.2&&Mn.lerp(N,Vt((2.2-Ut)/1.6,0,1)),mt<=1?Mn.copy(j).multiplyScalar(.9+Yt*.2):mt===2&&Mn.lerp(j,.35),t.weather==="rain"&&Mn.multiplyScalar(.8),lt[gt*3]=Mn.r,lt[gt*3+1]=Mn.g,lt[gt*3+2]=Mn.b,T[gt*2]=St/7,T[gt*2+1]=Kt/7+(mt===$-1?(et[(gt-1)*3+1]-Ut)/7:0)}}S(et,M,T,lt,$,g,K===1,"terrain")}function S(K,$,Tt,et,lt,T,M,H){for(let U=0;U<f;U+=64){let rt=Math.min(f,U+64),pt=rt-U+1,Q=pt*lt,j=new Re;j.setAttribute("position",new ve(K.slice(U*lt*3,(rt+1)*lt*3),3)),j.setAttribute("normal",new ve($.slice(U*lt*3,(rt+1)*lt*3),3)),j.setAttribute("uv",new ve(Tt.slice(U*lt*2,(rt+1)*lt*2),2)),et&&j.setAttribute("color",new ve(et.slice(U*lt*3,(rt+1)*lt*3),3));let dt=[];for(let V=0;V<pt-1;V++)for(let tt=0;tt<lt-1;tt++){let mt=V*lt+tt,gt=(V+1)*lt+tt,St=V*lt+tt+1,Ut=(V+1)*lt+tt+1;M?dt.push(mt,St,gt,gt,St,Ut):dt.push(mt,gt,St,gt,Ut,St)}j.setIndex(Q>65535?new Ds(dt,1):new Ls(dt,1)),j.computeBoundingSphere();let N=new ce(j,T);N.receiveShadow=!0,N.name=H,o(j),e.add(N)}}function P(K,$,Tt){let et=A[$],lt=K*Oe,T=1;for(;T<Oe-1&&Je[T]<Tt;)T++;let M=Vt((Tt-Je[T-1])/(Je[T]-Je[T-1]),0,1),H=et[lt+T-1]+(et[lt+T]-et[lt+T-1])*M,Y=Math.abs(et[lt+T]-et[lt+T-1])/(Je[T]-Je[T-1]);return{h:H,slope:Y}}let E=(K,$,Tt)=>{let et=$?1:-1,lt=n.hw[K]+Tt;return[n.x[K]+h(K)*et*lt,n.z[K]+u(K)*et*lt]},C=n.bounds,D=C.r*2+2400;if(n.biome==="coast"){let K=new ce(o(new ti(D*2,D*2).rotateX(-Math.PI/2)),o(new We({color:t.night?858660:1919580,roughness:.18,metalness:.1,envMap:t.envMap||null,envMapIntensity:.9})));K.position.set(C.cx,0,C.cz),K.receiveShadow=!1,e.add(K);let $=new ce(o(new ti(D*2,D*2).rotateX(-Math.PI/2)),o(new In({color:3824210})));$.position.set(C.cx,-6,C.cz),e.add($)}else{let K=o(new ti(D*2,D*2,40,40).rotateX(-Math.PI/2)),$=K.attributes.position;for(let et=0;et<$.count;et++)$.setY(et,l($.getX(et)*.004,$.getZ(et)*.004)*30-18);K.computeVertexNormals();let Tt=new ce(K,o(new In({color:r.base})));Tt.position.set(C.cx,n.baseY,C.cz),Tt.receiveShadow=!0,e.add(Tt)}let O=t.density,{trees:L,rock:G}=Zv(n.biome);o(G),L.forEach(o);let Z=o(new In({vertexColors:!0})),I=new Se,X=new Rn,F=new q,k=new q,W=new q(0,1,0),nt=K=>Math.floor(K/96),at=nt(i-1)+1,z=[],ut=(K,$,Tt,et,lt,T,M,H=1,Y=null)=>{let U=z[K]||(z[K]=[]);(U[$]||(U[$]=[])).push([Tt,et,lt,T,M,H,Y])},_t={forest:1.05,mountain:.5,coast:.3,snow:.8}[n.biome]*O,Pt={forest:.08,mountain:.32,coast:.22,snow:.18}[n.biome]*O,Et=n.biome==="forest"?[16777215,15925224,15135960,16773320,16767136]:[16777215,15660782,14871775];for(let K=0;K<i;K++)for(let $=0;$<2;$++){let Tt=n.lim[K*2+$]-n.hw[K],et=y[$][K],lt=n.btype[K*2+$]===Za,T=0,M=_t*(lt?1.3:1);for(;c()<M-T;)T++;for(let H=0;H<T;H++){let Y=Tt+1.4,U=Math.min(et-2,85);if(U<=Y)break;let rt=Y+(U-Y)*Math.pow(c(),1.7),pt=P(K,$,rt);if(pt.slope>.75){if(c()<.5){let[mt,gt]=E(K,$,rt);ut("rock",nt(K),mt,pt.h-.3,gt,.6+c()*1.4,c()*6.3,.7)}continue}let[Q,j]=E(K,$,rt),dt=(c()-.5)*Qt,N=Q+n.tx[K]*dt,V=j+n.tz[K]*dt,tt=Math.floor(c()*L.length);ut("t"+tt,nt(K),N,pt.h-.15,V,.75+c()*.7,c()*6.3,.85+c()*.4,Et[Math.floor(c()*Et.length)])}if(c()<Pt*(n.btype[K*2+$]===Ur?2.5:1)){let H=n.btype[K*2+$]===Ur?Tt+.6+c()*2:Tt+1+c()*Math.max(1,Math.min(et,40)-Tt),Y=P(K,$,H),[U,rt]=E(K,$,H);ut("rock",nt(K),U,Y.h-.25,rt,.4+c()*(n.btype[K*2+$]===Ur?1.6:1),c()*6.3,.75)}}let kt=[];for(let[K,$]of Object.entries(z)){let Tt=K==="rock"?G:L[+K.slice(1)];for(let et=0;et<at;et++){let lt=$[et];if(!lt||!lt.length)continue;for(let M=lt.length-1;M>0;M--){let H=Math.floor(c()*(M+1));[lt[M],lt[H]]=[lt[H],lt[M]]}let T=new ui(Tt,Z,lt.length);lt.forEach(([M,H,Y,U,rt,pt,Q],j)=>{X.setFromAxisAngle(W,rt),k.set(U,U*pt,U),F.set(M,H,Y),K==="rock"&&X.setFromEuler(new jn(rt*.7,rt,rt*1.3)),I.compose(F,X,k),T.setMatrixAt(j,I),T.setColorAt(j,Mn.set(Q??16777215))}),T.computeBoundingSphere(),T.castShadow=!0,T.receiveShadow=K==="rock",T.userData.full=lt.length,T.name=K,e.add(T),kt.push(T)}}let he=o(new We({color:12172996,metalness:.6,roughness:.45,envMap:t.envMap||null})),ft=o(new In({color:n.biome==="coast"?11050120:9407104})),yt=[],At=[];for(let K=0;K<2;K++){let $=null,Tt=()=>{if(!$||$.length<3){$=null;return}let et=$.type,lt=et===Ja,T=lt?.42:0,M=lt?.78:.75,H=lt?.05:.45,Y=[],U=[],rt=[];for(let j=0;j<$.length;j++){let dt=$[j],N=n.lim[dt*2+K]+(lt?.05:.25),V=K?1:-1,tt=n.x[dt]+h(dt)*V*N,mt=n.z[dt]+u(dt)*V*N;Nn(n,tt-h(dt)*V*.3,mt-u(dt)*V*.3,dt,p);let gt=p.h,St=h(dt)*V*H,Ut=u(dt)*V*H;if(Y.push(tt,gt+T,mt,tt,gt+M,mt,tt+St,gt+M,mt+Ut,tt+St,gt+T-(lt?0:.6),mt+Ut),U.push(-h(dt)*V,.2,-u(dt)*V,-h(dt)*V,.6,-u(dt)*V,0,1,0,h(dt)*V,0,u(dt)*V),lt&&j%2===0&&yt.push([tt+St*.5,gt,mt+Ut*.5]),j>0){let Kt=(j-1)*4,Mt=j*4;for(let Lt=0;Lt<3;Lt++)K?rt.push(Kt+Lt,Mt+Lt,Kt+Lt+1,Mt+Lt,Mt+Lt+1,Kt+Lt+1):rt.push(Kt+Lt,Kt+Lt+1,Mt+Lt,Mt+Lt,Kt+Lt+1,Mt+Lt+1)}}let pt=o(new Re);pt.setAttribute("position",new be(Y,3)),pt.setAttribute("normal",new be(U,3)),pt.setIndex(rt),pt.computeVertexNormals(),pt.computeBoundingSphere();let Q=new ce(pt,lt?he:ft);Q.castShadow=!lt,Q.receiveShadow=!0,e.add(Q),$=null};for(let et=0;et<i;et+=2){let lt=n.btype[et*2+K];if(lt===Ja||lt===Ou)$&&$.type!==lt&&Tt(),$?$.push(et):($=[et],$.type=lt);else if(Tt(),et%18===0&&lt!==Fu){let T=K?1:-1,M=n.hw[et]+1.2,H=n.x[et]+h(et)*T*M,Y=n.z[et]+u(et)*T*M;Nn(n,H,Y,et,p),At.push([H,p.h,Y])}}Tt()}let it=o(Sn(new Fe(.12,.85,.12).translate(0,.42,0),9080726,10988981));if(yt.length){let K=new ui(it,Z,yt.length);yt.forEach(($,Tt)=>{I.makeTranslation($[0],$[1]-.05,$[2]),K.setMatrixAt(Tt,I)}),K.castShadow=!0,e.add(K)}let ct=o(Br([Sn(new Fe(.12,1,.12).translate(0,.5,0),15921906),Sn(new Fe(.13,.16,.13).translate(0,.84,0),2105376)])),xt=o(new kn({color:t.night?16756784:13664288}));if(At.length){let K=new ui(ct,Z,At.length),$=new ui(o(new Fe(.14,.08,.14)),xt,At.length);At.forEach((Tt,et)=>{I.makeTranslation(Tt[0],Tt[1],Tt[2]),K.setMatrixAt(et,I),I.makeTranslation(Tt[0],Tt[1]+.84,Tt[2]),$.setMatrixAt(et,I)}),e.add(K,$)}let Rt=[];for(let K of n.notes){if(K.crest||!(K.sev==="hairpin"||K.sev==="square"||K.sev<=2))continue;let $=Math.floor(K.s/Qt),Tt=Math.floor(K.s1/Qt),et=K.dir==="right"?0:1,lt=et?1:-1;for(let T=$;T<=Tt;T+=Math.max(3,Math.round((Tt-$)/5))){let M=d(T),H=n.lim[M*2+et]+.6,Y=n.x[M]+h(M)*lt*H,U=n.z[M]+u(M)*lt*H;Nn(n,Y-h(M)*lt,U-u(M)*lt,M,p),Rt.push([Y,p.h,U,Math.atan2(-h(M)*lt,-u(M)*lt),K.dir==="right"?1:-1])}}if(Rt.length){let K=o(Yv()),$=o(new ti(1.4,.7).translate(0,1.15,0)),Tt=o(new In({map:K,side:Wn,emissive:t.night?4198416:0})),et=new ui($,Tt,Rt.length),lt=new ui(it,Z,Rt.length);Rt.forEach(([T,M,H,Y,U],rt)=>{X.setFromAxisAngle(W,Y),k.set(U,1,1),F.set(T,M,H),I.compose(F,X,k),et.setMatrixAt(rt,I),I.makeTranslation(T,M,H),lt.setMatrixAt(rt,I)}),e.add(et,lt)}for(let K of n.patches){if(K.rain&&t.weather!=="rain")continue;let $=K.d1-K.d0>n.hw[Math.floor(K.s0/Qt)]*1.8,Tt=[],et=[],lt=Math.floor(K.s0/Qt),T=Math.ceil(K.s1/Qt);for(let rt=lt;rt<=T;rt++){let pt=d(rt),Q=(rt-lt)/Math.max(1,T-lt),j=$?1:Math.sin(Math.PI*Vt(Q,.02,.98))**.5,dt=(K.d0+K.d1)/2,N=(K.d1-K.d0)/2*j;for(let V of[dt-N,dt+N]){let tt=n.y[pt]+n.bank[pt]*V+($?.1:.025);Tt.push(n.x[pt]+h(pt)*V,tt,n.z[pt]+u(pt)*V)}if(rt>lt){let V=(rt-lt-1)*2;et.push(V,V+1,V+2,V+1,V+3,V+2)}}let M=o(new Re);M.setAttribute("position",new be(Tt,3)),M.setIndex(et),M.computeVertexNormals();let H=K.surf===mi?t.night?1581614:5071216:K.surf===Xn?4864038:13624048,Y=o(new We({color:H,roughness:K.surf===Xn?.6:.06,metalness:0,envMap:t.envMap||null,envMapIntensity:K.surf===Xn?.2:1.2,transparent:!0,opacity:K.surf===Xn?.88:$?.78:.82,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1})),U=new ce(M,Y);U.receiveShadow=!0,e.add(U)}let bt=(K,$,Tt)=>{let et=Li(n,K),lt=Math.atan2(-et.tx,-et.tz),T=et.hw+1.6,M=new ln;M.position.set(et.x,et.y,et.z),M.rotation.y=lt;let H=o(new Fe(.5,5.4,.5).translate(0,2.7,0)),Y=o(new Fe(T*2+.5,1.2,.35)),U=o(new In({color:2303791})),rt=o(qv($,Tt?"#d61f2c":"#16243a","#ffffff",Tt)),pt=o(new In({map:rt,emissive:t.night?3355443:0,emissiveMap:t.night?rt:null})),Q=new ce(H,U);Q.position.x=-T;let j=new ce(H,U);j.position.x=T;let dt=new ce(Y,[U,U,U,U,pt,pt]);dt.position.y=5.2;for(let N of[Q,j,dt])N.castShadow=!0,M.add(N);return e.add(M),M};bt(n.loop?0:n.startS,n.loop?"START \xB7 FINISH":"START",n.loop),n.loop||bt(n.finishS,"FINISH",!0);let Ht=o(new In({color:15769648}));n.splits.forEach(K=>{if(n.loop&&Math.abs(K%n.L)<1)return;let $=Li(n,K);for(let Tt of[-1,1]){let et=new ce(o(new Fe(.1,.9,1.2).translate(0,1.4,0)),Ht);et.position.set($.x+-$.tz*Tt*($.hw+1.4),$.y,$.z+$.tx*Tt*($.hw+1.4)),et.rotation.y=Math.atan2(-$.tx,-$.tz),e.add(et)}});let Bt=[n.loop?20:n.startS+18,n.loop?n.L-40:n.finishS-25],te=n.notes.filter(K=>!K.crest&&(K.sev==="hairpin"||K.sev==="square"||K.sev<=2||K.jump)).sort((K,$)=>(K.minR||99)-($.minR||99)).slice(0,4);for(let K of te)Bt.push((K.s+K.s1)/2);let Jt=[],re=[],B=[15221036,3108822,15909424,3122027,16119285,9060294,16742958,1911364,14236282];for(let K of Bt){let $=Math.floor(K/Qt);for(let Tt=0;Tt<2;Tt++){let et=n.lim[d($)*2+Tt]-n.hw[d($)];if(y[Tt][d($)]<et+5)continue;let T={s:K,members:[]},M=Math.round((6+c()*10)*Math.min(1,O+.3));for(let H=0;H<M;H++){let Y=d($+Math.round((c()-.5)*18)),U=et+2.2+c()*3.5,rt=P(Y,Tt,U);if(rt.slope>.5)continue;let[pt,Q]=E(Y,Tt,U),j=Math.atan2(-(h(Y)*(Tt?1:-1)),-(u(Y)*(Tt?1:-1)));T.members.push(Jt.length),Jt.push({x:pt,y:rt.h,z:Q,yaw:j+(c()-.5)*.8,ph:c()*6.3,col:B[Math.floor(c()*B.length)],hop:0})}T.members.length&&re.push(T)}}let fe=null;Jt.length&&(fe=new ui(o($v()),Z,Jt.length),Jt.forEach((K,$)=>{fe.setColorAt($,Mn.set(K.col))}),fe.castShadow=!0,e.add(fe));let ie=(K,$)=>{if(fe){for(let Tt of re){let et=Math.abs(Tt.s-$)<70;for(let lt of Tt.members){let T=Jt[lt],M=et?Math.max(0,Math.sin(K*9+T.ph))*.22:0;X.setFromAxisAngle(W,T.yaw+(et?Math.sin(K*3+T.ph)*.15:0)),F.set(T.x,T.y+M,T.z),k.set(1,1,1),I.compose(F,X,k),fe.setMatrixAt(lt,I)}}fe.instanceMatrix.needsUpdate=!0}};return ie(0,-999),{group:e,instMeshes:kt,extent:y,setDensity(K){for(let $ of kt)$.count=Math.max(0,Math.round($.userData.full*K))},update(K,$){ie(K,$)},dispose(){e.removeFromParent();for(let K of a)K.dispose&&K.dispose();for(let K of kt)K.dispose();fe&&fe.dispose(),e.traverse(K=>{K.isInstancedMesh&&K.dispose()})}}}function Fp(n,t,e=.6){let i=new ln,s=n.bounds,r=Lu((n.spec.seed>>>0)+77,4),a=[],o=[[s.r+1300,160,520,0],[s.r+2600,300,900,.35]],l=new Zt(t.peak),c=new Zt(t.base),h=new Zt(t.haze),u=new Zt(t.snow),d=new Zt,f=6;for(let[p,_,m,x]of o){let w=[],y=[],A=[];for(let P=0;P<=160;P++){let E=P/160*Math.PI*2,C=Math.sin(E),D=-Math.cos(E),O=r(Math.cos(E)*3+p*.001,Math.sin(E)*3)*.5+.5,L=r(Math.cos(E)*9,Math.sin(E)*9+4)*.5+.5,G=_+(m-_)*Math.pow(O,1.4)*(.8+L*.4),Z=_+(m-_)*e;for(let I=0;I<f;I++){let X=I/(f-1),F=-60+(G+60)*Math.pow(X,.85),k=p+(1-X)*-90+X*140;if(w.push(s.cx+C*k,n.baseY+F,s.cz+D*k),d.copy(c).lerp(l,X),F>Z*.82&&d.lerp(u,Vt((F-Z*.82)/(G*.12+1),0,.9)),d.lerp(h,Vt(.5*(1-X)+x+.08,0,1)),y.push(d.r,d.g,d.b),P>0&&I>0){let W=(P-1)*f+I-1,nt=P*f+I-1;A.push(W,nt,W+1,W+1,nt,nt+1)}}}let b=new Re;b.setAttribute("position",new be(w,3)),b.setAttribute("color",new be(y,3)),b.setIndex(A);let g=new kn({vertexColors:!0,fog:!1,side:Wn,depthWrite:!0});a.push(b,g);let S=new ce(b,g);S.frustumCulled=!1,S.renderOrder=-1,i.add(S)}return{group:i,dispose(){i.removeFromParent(),a.forEach(p=>p.dispose())}}}var io={clear:{top:2899578,horizon:15966836,bottom:6115174,sun:16756842,sunI:2.9,elev:.12,az:1.15,hemiSky:11583464,hemiGround:8018500,hemiI:1.75,fog:14853765,near:160,far:1150,clouds:.45,cloudLit:16757898,cloudDark:8018554,stars:0,exposure:1,light:1,wet:0,mtn:{peak:5919864,base:4012626,haze:14260870,snow:16176840}},rain:{top:4608092,horizon:9279651,bottom:4935768,sun:13029598,sunI:.55,elev:.6,az:1.2,hemiSky:12042960,hemiGround:6119512,hemiI:1.75,fog:9411237,near:30,far:430,clouds:.96,cloudLit:10134704,cloudDark:4870748,stars:0,exposure:1.05,light:.8,wet:1,mtn:{peak:6976640,base:5595242,haze:9411237,snow:13160664}},fog:{top:11187390,horizon:12962768,bottom:10133670,sun:15919836,sunI:.6,elev:.3,az:.8,hemiSky:13949406,hemiGround:8027248,hemiI:1.6,fog:12831182,near:4,far:165,clouds:.7,cloudLit:14212578,cloudDark:10923444,stars:0,exposure:1,light:.95,wet:.3,mtn:{peak:12107976,base:11581632,haze:12962768,snow:14081250}},snow:{top:9215152,horizon:14081510,bottom:11055806,sun:15134463,sunI:.8,elev:.25,az:.6,hemiSky:14739698,hemiGround:9080988,hemiI:1.4,fog:13884131,near:20,far:360,clouds:.9,cloudLit:15265526,cloudDark:10529720,stars:0,exposure:1,light:1,wet:0,mtn:{peak:12766424,base:11187392,haze:13884131,snow:15922938}},night:{top:264469,horizon:1581628,bottom:329484,sun:10467046,sunI:.32,elev:.55,az:-.9,hemiSky:4082800,hemiGround:1184282,hemiI:.6,fog:1120814,near:40,far:520,clouds:.25,cloudLit:3424350,cloudDark:791072,stars:1,exposure:1.1,light:.35,wet:0,mtn:{peak:1317936,base:791072,haze:1318194,snow:5924480}}},Jv="varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",Kv=`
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
}`;function Op(n,t){let e={uTop:{value:new Zt},uHorizon:{value:new Zt},uBottom:{value:new Zt},uSunDir:{value:new q(0,1,0)},uSunCol:{value:new Zt},uCloudLit:{value:new Zt},uCloudDark:{value:new Zt},uClouds:{value:0},uStars:{value:0},uTime:{value:0},uMoon:{value:0}},i=new yn({uniforms:e,vertexShader:Jv,fragmentShader:Kv,side:cn,depthWrite:!1,fog:!1}),s=new ce(new Ta(1,32,16),i);s.scale.setScalar(4e3),s.frustumCulled=!1,s.renderOrder=-10,t.add(s);let r=new Ra(16777215,4473924,1);t.add(r);let a=new Da(16777215,2);a.castShadow=!0,a.shadow.bias=-5e-4,a.shadow.normalBias=.03;let o=a.shadow.camera;o.left=-40,o.right=40,o.top=40,o.bottom=-40,o.near=1,o.far=260,t.add(a,a.target),t.fog=new fa(16777215,100,1e3);let l=new q,c=io.clear,h=null,u=new Lr(n);function d(p,_=0){c=io[p]||io.clear;let m=c;e.uTop.value.set(m.top),e.uHorizon.value.set(m.horizon),e.uBottom.value.set(m.bottom),e.uSunCol.value.set(m.sun),e.uCloudLit.value.set(m.cloudLit),e.uCloudDark.value.set(m.cloudDark),e.uClouds.value=m.clouds,e.uStars.value=m.stars,e.uMoon.value=p==="night"?1:0;let x=m.az+_;l.set(Math.sin(x)*Math.cos(m.elev),Math.sin(m.elev),-Math.cos(x)*Math.cos(m.elev)).normalize(),e.uSunDir.value.copy(l),r.color.set(m.hemiSky),r.groundColor.set(m.hemiGround),r.intensity=m.hemiI,a.color.set(m.sun),a.intensity=m.sunI,t.fog.color.set(m.fog),t.fog.near=m.near,t.fog.far=m.far,n.toneMappingExposure=m.exposure;let v=new Ps,w=new ce(s.geometry,i);return w.scale.setScalar(100),v.add(w),h&&h.dispose(),h=u.fromScene(v,.02,.1,400),h.texture}function f(p,_,m){s.position.copy(_);let x=Math.max(22,Math.min(60,m));Math.abs(o.right-x)>2&&(o.left=-x,o.right=x,o.top=x,o.bottom=-x,o.updateProjectionMatrix()),a.target.position.copy(p),a.position.copy(p).addScaledVector(l,120);let v=a.shadow.mapSize.x||1024,w=x*2/v;a.target.position.x=Math.round(a.target.position.x/w)*w,a.target.position.z=Math.round(a.target.position.z/w)*w,a.position.x=Math.round(a.position.x/w)*w,a.position.z=Math.round(a.position.z/w)*w}return{sky:s,hemi:r,sun:a,uniforms:e,apply:d,follow:f,get look(){return c},get sunDir(){return l},get envMap(){return h?h.texture:null},tick(p){e.uTime.value=p}}}function Bp(n){let t=new q(46,26,46),e=2200,i=new Re,s=new Float32Array(e*2*3),r=new Float32Array(e*2);for(let p=0;p<e;p++){let _=Math.random(),m=Math.random(),x=Math.random();for(let v=0;v<2;v++)s.set([_,m,x],(p*2+v)*3),r[p*2+v]=v}i.setAttribute("position",new ve(s,3)),i.setAttribute("end",new ve(r,1));let a={uTime:{value:0},uCam:{value:new q},uBox:{value:t},uVel:{value:new q},uCol:{value:new Zt(13161182)},uA:{value:.32}},o=new yn({uniforms:a,transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute float end; uniform float uTime; uniform vec3 uCam, uBox, uVel; varying float vA;
      void main(){ vec3 fall = vec3(1.5, -24.0, 0.6) - uVel * 0.6; vec3 p = position * uBox + fall * uTime; p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam;
        p -= normalize(fall) * end * 0.9; vA = 1.0 - end * 0.7; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:"uniform vec3 uCol; uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(uCol, uA * vA); }"}),l=new pa(i,o);l.frustumCulled=!1,l.visible=!1,n.add(l);let c=new Re,h=new Float32Array(e*3);for(let p=0;p<e*3;p++)h[p]=Math.random();c.setAttribute("position",new ve(h,3));let u=new yn({uniforms:{...a,uScale:{value:300}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`uniform float uTime, uScale; uniform vec3 uCam, uBox, uVel;
      void main(){ vec3 fall = vec3(0.6, -2.4, 0.3) - uVel * 0.35; vec3 p = position * uBox + fall * uTime; p.x += sin(uTime * 0.9 + position.y * 40.0) * 0.8; p.z += cos(uTime * 0.7 + position.x * 30.0) * 0.8;
        p = mod(p - uCam + uBox * 0.5, uBox) - uBox * 0.5 + uCam; vec4 mv = viewMatrix * vec4(p, 1.0); gl_PointSize = clamp(uScale * 0.09 / -mv.z, 1.0, 14.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform vec3 uCol; uniform float uA; void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; gl_FragColor = vec4(uCol, uA * (1.0 - d)); }"}),d=new Ns(c,u);d.frustumCulled=!1,d.visible=!1,n.add(d);let f="none";return{set(p,_=1){f=p==="rain"?"rain":p==="snow"?"snow":"none",l.visible=f==="rain",d.visible=f==="snow";let m=Math.round(e*_);i.setDrawRange(0,m*2),c.setDrawRange(0,m),a.uCol.value.set(f==="snow"?16777215:13161182),a.uA.value=f==="snow"?.85:.3},update(p,_,m,x){a.uTime.value=p,a.uCam.value.copy(_),a.uVel.value.copy(m),u.uniforms.uScale.value=x},get mode(){return f}}}var Qv=`attribute float size; attribute vec4 rgba; uniform float uScale; varying vec4 vC;
#include <fog_pars_vertex>
void main(){ vC = rgba; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(uScale * size / -mvPosition.z, 420.0); gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`,jv=`uniform vec3 uLight; varying vec4 vC;
#include <fog_pars_fragment>
void main(){ vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = vC.a * (1.0 - d) * (1.0 - d * 0.3);
  gl_FragColor = vec4(vC.rgb * uLight, a);
#include <fog_fragment>
#include <colorspace_fragment>
}`;function zp(n){let e=new Float32Array(4800),i=new Float32Array(1600),s=new Float32Array(1600*4),r=new Float32Array(1600*3),a=new Float32Array(1600),o=new Float32Array(1600),l=new Float32Array(1600),c=new Float32Array(1600),h=new Float32Array(1600),u=new Float32Array(1600),d=new Float32Array(1600),f=new Re;f.setAttribute("position",new ve(e,3).setUsage(Vs)),f.setAttribute("size",new ve(i,1).setUsage(Vs)),f.setAttribute("rgba",new ve(s,4).setUsage(Vs));let p=new yn({uniforms:yc.merge([zt.fog,{uScale:{value:400},uLight:{value:new Zt(1,1,1)}}]),vertexShader:Qv,fragmentShader:jv,transparent:!0,depthWrite:!1,fog:!0}),_=new Ns(f,p);_.frustumCulled=!1,_.renderOrder=5,n.add(_);let m=0,x=0,v=1600,w=new Zt;function y(E,C,D,O,L,G,Z,I,X,F,k,W=0,nt=1){let at=m;m=(m+1)%v,e[at*3]=E,e[at*3+1]=C,e[at*3+2]=D,r[at*3]=O,r[at*3+1]=L,r[at*3+2]=G,w.set(F),s[at*4]=w.r,s[at*4+1]=w.g,s[at*4+2]=w.b,s[at*4+3]=k,i[at]=Z,d[at]=Z,l[at]=I,a[at]=X,o[at]=X,c[at]=W,h[at]=nt,u[at]=k}function A(E){x=0;for(let C=0;C<v;C++){if(a[C]<=0){s[C*4+3]!==0&&(s[C*4+3]=0,i[C]=0);continue}x++,a[C]-=E;let D=Math.exp(-h[C]*E);r[C*3]*=D,r[C*3+1]=r[C*3+1]*D-c[C]*E,r[C*3+2]*=D,e[C*3]+=r[C*3]*E,e[C*3+1]+=r[C*3+1]*E,e[C*3+2]+=r[C*3+2]*E;let O=1-a[C]/o[C];i[C]=d[C]+l[C]*O,s[C*4+3]=a[C]>0?u[C]*Math.min(1,O*8)*(1-O):0}f.attributes.position.needsUpdate=!0,f.attributes.size.needsUpdate=!0,f.attributes.rgba.needsUpdate=!0}let b=Math.random;function g(E,C,D,O,L,G,Z,I=1){let X=E.cx,F=E.cy+.05,k=E.cz,W=C[0],nt=C[2],at=z=>{let ut=z*G*I,_t=Math.floor(ut);return b()<ut-_t&&_t++,_t};if(D===un){if(O>2.5)for(let z=at(Math.min(60,O*4));z>0;z--)y(X+(b()-.5)*.3,F+.1,k+(b()-.5)*.3,W*.15+(b()-.5),.6+b()*.8,nt*.15+(b()-.5),.9,5.5,1.6+b(),15132390,.34,-.4,1.4);if(Z&&L>12)for(let z=at(L*.9);z>0;z--)y(X,F,k,W*.5+(b()-.5)*2,.8+b()*1.5,nt*.5+(b()-.5)*2,.5,2.5,.5+b()*.3,14673646,.22,2,2)}else if(D===Be||D===ms){let z=D===Be?13086860:10129258;if(L>4)for(let ut=at(L*.7+O*5);ut>0;ut--)y(X+(b()-.5)*.4,F+.15,k+(b()-.5)*.4,W*.25+(b()-.5)*1.5,.4+b()*1.2,nt*.25+(b()-.5)*1.5,1.2,6+b()*3,1.8+b()*1.4,z,.26,-.15,1.1);if(O>2)for(let ut=at(O*7);ut>0;ut--)y(X,F+.05,k,-W*.15+(b()-.5)*4,1.5+b()*3,-nt*.15+(b()-.5)*4,.09,0,.7,b()<.5?5918270:9075298,.95,9.8,.3)}else if(D===nn||D===gs){if(L>4||O>1.5)for(let z=at(L*.6+O*8);z>0;z--)y(X+(b()-.5)*.4,F+.1,k+(b()-.5)*.4,W*.3+(b()-.5)*3,.8+b()*2.2,nt*.3+(b()-.5)*3,.7,3.5+b()*2,1+b()*.8,16777215,.5,1.2,1.6);if(O>3)for(let z=at(O*4);z>0;z--)y(X,F,k,(b()-.5)*3,2+b()*2,(b()-.5)*3,.16,0,.6,16054527,.9,9.8,.4)}else if(D===Xn){if(L>3)for(let z=at(L*1.2+O*6);z>0;z--)y(X,F,k,W*.3+(b()-.5)*3,1+b()*3,nt*.3+(b()-.5)*3,.14,.1,.8,b()<.5?4140832:5915696,.95,9.8,.4)}else if(D===mi&&L>2)for(let z=at(L*3);z>0;z--)y(X+(b()-.5)*.4,F,k+(b()-.5)*.4,W*.4+(b()-.5)*4,2+b()*3+L*.1,nt*.4+(b()-.5)*4,.35,1.5,.9+b()*.4,15266559,.55,9.8,.5)}function S(E,C,D,O,L,G,Z,I=9.8){for(let X=0;X<O;X++)y(E,C,D,(b()-.5)*G,b()*G*.8,(b()-.5)*G,Z,Z*2,.6+b()*.6,L,.7,I,.8)}function P(){a.fill(0);for(let E=0;E<1600;E++)s[E*4+3]=0,i[E]=0;m=0,f.attributes.rgba.needsUpdate=!0}return{emit:y,update:A,wheel:g,burst:S,clear:P,pts:_,mat:p,setLimit(E){v=Math.max(100,Math.min(1600,E)),m>=v&&(m=0);for(let C=v;C<1600;C++)a[C]=0,s[C*4+3]=0,i[C]=0},setScale(E){p.uniforms.uScale.value=E},setLight(E,C){p.uniforms.uLight.value.set(C||16777215).multiplyScalar(E)},get alive(){return x}}}function kp(n){let e=new Float32Array(21600),i=new Float32Array(1800*4*4),s=new Uint16Array(1800*6);for(let v=0;v<1800;v++){let w=v*4;s.set([w,w+1,w+2,w+1,w+3,w+2],v*6)}let r=new Re,a=new ve(e,3).setUsage(Vs),o=new ve(i,4).setUsage(Vs);r.setAttribute("position",a),r.setAttribute("color",o),r.setIndex(new ve(s,1));let l=new kn({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),c=new ce(r,l);c.frustumCulled=!1,c.renderOrder=2,n.add(c);let h=0,u=0,d=1/0,f=-1,p=[null,null,null,null],_=new Zt,m={[un]:[1118484,.6],[Be]:[5063218,.42],[nn]:[9083568,.45],[Xn]:[3023382,.6],[ms]:[3813408,.4],[gs]:[11978972,.35]};function x(v,w,y,A){let b=m[A];if(!b||!w.contact||y<=0){p[v]=null;return}let g=w.cx,S=w.cy+.02,P=w.cz,E=p[v];if(!E){p[v]={x:g,y:S,z:P};return}let C=g-E.x,D=P-E.z,O=Math.hypot(C,D);if(O<.35)return;if(O>3){p[v]={x:g,y:S,z:P};return}let L=-D/O*.12,G=C/O*.12,Z=h;h=(h+1)%1800,u=Math.min(1800,u+1);let I=Z*12;e.set([E.x-L,E.y,E.z-G,E.x+L,E.y,E.z+G,g-L,S,P-G,g+L,S,P+G],I),_.set(b[0]);let X=Math.min(1,y)*b[1];for(let F=0;F<4;F++)i.set([_.r,_.g,_.b,F<2?E.a??X:X],Z*16+F*4);p[v]={x:g,y:S,z:P,a:X},d=Math.min(d,Z),f=Math.max(f,Z)}return{add:x,mesh:c,break(v){p[v]=null},flush(){f<0||(a.clearUpdateRanges(),o.clearUpdateRanges(),a.addUpdateRange(d*12,(f-d+1)*12),o.addUpdateRange(d*16,(f-d+1)*16),a.needsUpdate=!0,o.needsUpdate=!0,d=1/0,f=-1)},clear(){e.fill(0),i.fill(0),h=0,u=0,p.fill(null),a.clearUpdateRanges(),o.clearUpdateRanges(),a.needsUpdate=!0,o.needsUpdate=!0},get count(){return u}}}function Wu(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,i=e.attributes.position,s=i.count,r;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)r=i.array;else{r=new Float64Array(s*3);for(let y=0;y<s;y++)r[3*y+0]=i.getX(y),r[3*y+1]=i.getY(y),r[3*y+2]=i.getZ(y)}let a=Math.cos(t),o=(1+1e-10)*100,l=s/3,c=new Float64Array(l*3);for(let y=0;y<l;y++){let A=9*y,b=r[A+0],g=r[A+1],S=r[A+2],P=r[A+3],E=r[A+4],C=r[A+5],D=r[A+6],O=r[A+7],L=r[A+8],G=D-P,Z=O-E,I=L-C,X=b-P,F=g-E,k=S-C,W=Z*k-I*F,nt=I*X-G*k,at=G*F-Z*X,z=1/(Math.sqrt(W*W+nt*nt+at*at)||1);c[3*y+0]=W*z,c[3*y+1]=nt*z,c[3*y+2]=at*z}let h=new Int32Array(s),u=new Float64Array(s*3),d=1;for(;d<s*2;)d<<=1;let f=d-1,p=new Int32Array(d),_=0;for(let y=0;y<s;y++){let A=3*y,b=Math.trunc(r[A+0]*o),g=Math.trunc(r[A+1]*o),S=Math.trunc(r[A+2]*o),P=(Math.imul(b,73856093)^Math.imul(g,19349663)^Math.imul(S,83492791))&f;for(;;){let E=p[P];if(E===0){let D=3*_;u[D+0]=b,u[D+1]=g,u[D+2]=S,p[P]=_+1,h[y]=_++;break}let C=3*(E-1);if(u[C+0]===b&&u[C+1]===g&&u[C+2]===S){h[y]=E-1;break}P=P+1&f}}let m=new Int32Array(_+1);for(let y=0;y<s;y++)m[h[y]+1]++;for(let y=0;y<_;y++)m[y+1]+=m[y];let x=new Int32Array(s),v=m.slice(0,_);for(let y=0;y<l;y++){let A=3*y;x[v[h[A+0]]++]=y,x[v[h[A+1]]++]=y,x[v[h[A+2]]++]=y}let w=new Float32Array(s*3);for(let y=0;y<l;y++){let A=3*y,b=c[A+0],g=c[A+1],S=c[A+2];for(let P=0;P<3;P++){let E=A+P,C=h[E],D=0,O=0,L=0;for(let Z=m[C],I=m[C+1];Z<I;Z++){let X=3*x[Z],F=c[X+0],k=c[X+1],W=c[X+2];b*F+g*k+S*W>a&&(D+=F,O+=k,L+=W)}let G=1/(Math.sqrt(D*D+O*O+L*L)||1);w[3*E+0]=D*G,w[3*E+1]=O*G,w[3*E+2]=L*G}}return e.setAttribute("normal",new ve(w,3,!1)),e}var Lc=[{id:"midnight",name:"Midnight",base:"#1c3d8c",a:"#f2c230",b:"#ffffff",rim:14267482,pat:"stripes"},{id:"ember",name:"Ember",base:"#e2562b",a:"#2a1a3e",b:"#ffd27a",rim:2763312,pat:"split"},{id:"glacier",name:"Glacier",base:"#eef1f4",a:"#22a7c4",b:"#18263c",rim:15263978,pat:"retro"},{id:"carbon",name:"Carbon",base:"#202227",a:"#d8283a",b:"#f2f2f2",rim:10133672,pat:"band"},{id:"moss",name:"Moss",base:"#355a39",a:"#e9ddb2",b:"#c8452e",rim:15326642,pat:"retro"},{id:"dune",name:"Dune",base:"#d9b26a",a:"#3a2a1a",b:"#f4efe4",rim:3811866,pat:"band"},{id:"violet",name:"Afterglow",base:"#4a2a7a",a:"#ff8a4a",b:"#ffd0e0",rim:16747082,pat:"split"},{id:"mint",name:"Mint",base:"#9fe0cc",a:"#1d2a3a",b:"#ffffff",rim:1911354,pat:"stripes"}],Xu={wren:[0,1,2,7],tarn:[0,3,2,5],corvid:[3,6,1,2],mako:[5,4,1,0]},tM={wren:"7",tarn:"22",corvid:"9",mako:"44"},eM={hatch:{L:3.9,W:1.72,H:1.38,uf:.78,wb:2.42,wr:.31,body:[[.06,.24],[3.84,.24],[3.9,.36],[3.9,.64],[3.84,.93],[3.55,.97],[1.35,.95],[.4,.83],[.08,.74],[0,.56],[.02,.34]],cabin:[[1.28,.93],[1.98,1.33],[3.12,1.36],[3.74,.95]],cabinW:.84},sedan:{L:4.35,W:1.76,H:1.42,uf:.86,wb:2.56,wr:.32,body:[[.06,.24],[4.28,.24],[4.35,.36],[4.35,.66],[4.3,.96],[3.6,.99],[1.45,.96],[.32,.86],[.04,.76],[0,.5],[.02,.32]],cabin:[[1.5,.96],[2.16,1.38],[3.1,1.4],[3.6,.99]],cabinW:.86},coupe:{L:4.25,W:1.78,H:1.3,uf:.85,wb:2.5,wr:.32,body:[[.06,.22],[4.18,.22],[4.25,.34],[4.25,.64],[4.2,.9],[4.06,.95],[1.55,.9],[.4,.79],[.06,.66],[0,.46],[.02,.3]],cabin:[[1.62,.9],[2.32,1.27],[2.95,1.29],[4,.94]],cabinW:.82},buggy:{L:3.7,W:1.84,H:1.5,uf:.62,wb:2.5,wr:.36,open:!0,body:[[.1,.36],[3.6,.36],[3.7,.62],[3.5,.86],[2.7,.88],[2.5,.96],[1.1,.82],[.3,.74],[0,.56]],cabin:null,tubW:.72}};function Hp(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new qi(i);return s.colorSpace=Ye,s.anisotropy=4,s}function nM(n,t,e,i){return Hp(1024,384,(s,r,a)=>{let o=f=>f/n.L*r,l=f=>(1-f/n.H)*a;s.fillStyle=t.base,s.fillRect(0,0,r,a),s.fillStyle=t.a,t.pat==="stripes"?(s.fillRect(0,l(.72),r,l(.62)-l(.72)),s.fillStyle=t.b,s.fillRect(0,l(.6),r,l(.57)-l(.6)),s.fillStyle=t.a,s.beginPath(),s.moveTo(o(n.L*.55),l(.95)),s.quadraticCurveTo(o(n.L*.8),l(.5),o(n.L),l(.4)),s.lineTo(o(n.L),l(.62)),s.quadraticCurveTo(o(n.L*.82),l(.68),o(n.L*.65),l(.97)),s.fill()):t.pat==="split"?(s.beginPath(),s.moveTo(o(n.L*.3),l(1)),s.lineTo(o(n.L*.62),l(0)),s.lineTo(r,l(0)),s.lineTo(r,l(1)),s.fill(),s.fillStyle=t.b,s.beginPath(),s.moveTo(o(n.L*.26),l(1)),s.lineTo(o(n.L*.58),l(0)),s.lineTo(o(n.L*.6),l(0)),s.lineTo(o(n.L*.28),l(1)),s.fill()):t.pat==="retro"?[t.a,t.b,t.a].forEach((p,_)=>{s.fillStyle=p;let m=_*.1;s.beginPath(),s.moveTo(o(n.uf+.3+m*n.L),l(.24)),s.lineTo(o(n.uf+.3+(m+.05)*n.L),l(.24)),s.lineTo(o(n.L*(.5+m)),l(1)),s.lineTo(o(n.L*(.45+m)),l(1)),s.fill()}):(s.fillRect(0,l(.8),r,l(.44)-l(.8)),s.fillStyle=t.b,s.fillRect(0,l(.82),r,6),s.fillRect(0,l(.44),r,6));let c=s.createLinearGradient(0,l(.5),0,a);c.addColorStop(0,"rgba(90,72,52,0)"),c.addColorStop(1,"rgba(90,72,52,0.55)"),s.fillStyle=c,s.fillRect(0,l(.5),r,a-l(.5));let h=o(n.uf+n.wb*.47),u=l(.66),d=a*.12;s.fillStyle="#ffffff",s.beginPath(),s.ellipse(h,u,d*1.25,d,0,0,Math.PI*2),s.fill(),s.strokeStyle=t.a,s.lineWidth=6,s.stroke(),s.fillStyle="#111",s.font=`italic 900 ${Math.round(d*1.5)}px system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(e,h,u+2),s.font=`italic 800 ${Math.round(a*.06)}px system-ui, sans-serif`,s.fillStyle=t.b,s.fillText("RALLY SPRINT",o(n.L*.86),l(.5)),s.fillText(i.toUpperCase(),o(n.uf+.1),l(.58))})}function iM(n,t){return Hp(256,256,(e,i,s)=>{e.fillStyle=n.base,e.fillRect(0,0,i,s),t!=="band"?(e.fillStyle=n.a,e.fillRect(i*.3,0,i*.14,s),e.fillRect(i*.56,0,i*.14,s)):(e.fillStyle=n.a,e.fillRect(i*.44,0,i*.12,s))})}function qu(n,t=0,e=null,i={}){let s=eM[n.kind],r=new ln,a=new ln;r.add(a);let o=[],l=ft=>(o.push(ft),ft),c=n.wb*(1-n.front),h=-c-s.uf+s.L/2,u=!!i.ghost,d=u?l(new kn({color:12575999,transparent:!0,opacity:.3,depthWrite:!1})):null,f=ft=>u?d:l(ft),p=(ft,yt)=>(ft.rotateY(-Math.PI/2),ft.translate(yt/2,-n.cgH,-s.L/2+h),ft),_=Xu[n.id]||[0,1,2,3],m=Lc[_[t%_.length]],x=f(new We({roughness:.38,metalness:.2,envMap:e,envMapIntensity:.9})),v=f(new We({roughness:.32,metalness:.2,envMap:e,envMapIntensity:1})),w=f(new We({color:1447707,roughness:.6,metalness:.1})),y=f(new We({color:1845043,roughness:.06,metalness:.55,envMap:e,envMapIntensity:1.6})),A=new Us;if(s.open)s.body.forEach(([ft,yt],At)=>At?A.lineTo(ft,yt):A.moveTo(ft,yt));else{let ft=s.wr+.07,yt=s.uf+s.wb,At=.24,it=s.body;A.moveTo(it[0][0],it[0][1]),A.lineTo(s.uf-ft,At),A.absarc(s.uf,s.wr,ft,Math.PI,0,!0),A.lineTo(yt-ft,At),A.absarc(yt,s.wr,ft,Math.PI,0,!0),A.lineTo(it[1][0],it[1][1]);for(let ct=2;ct<it.length;ct++)A.lineTo(it[ct][0],it[ct][1])}A.closePath();let b=s.open?s.W*s.tubW:s.W-.1,g=l(new br(A,{depth:b,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:8}));{let ft=g.attributes.uv,yt=g.attributes.position,At=g.groups[0];for(let it=At.start;it<At.start+At.count;it++){let ct=yt.getX(it),xt=yt.getY(it);ft.setXY(it,(yt.getZ(it)<b/2?s.L-ct:ct)/s.L,xt/s.H)}for(let it=g.groups[1].start;it<g.groups[1].start+g.groups[1].count;it++)ft.setXY(it,yt.getX(it)/s.L,(yt.getZ(it)+.05)/(b+.1))}{let ft=g.attributes.position,yt=b/2,At=Math.max(...s.body.map(ct=>ct[1])),it=(ct,xt,Rt)=>{let bt=Math.min(1,Math.max(0,(Rt-ct)/(xt-ct)));return bt*bt*(3-2*bt)};for(let ct=0;ct<ft.count;ct++){let xt=ft.getX(ct),Rt=ft.getY(ct),bt=1-.13*it(.5,0,xt)-.08*it(s.L-.45,s.L,xt)-.07*it(At-.25,At,Rt)-.05*it(.36,.2,Rt);s.open&&(bt=1-.1*it(.4,0,xt)-.06*it(.3,.6,Rt)),ft.setZ(ct,yt+(ft.getZ(ct)-yt)*bt)}Wu(g,1.25)}p(g,b);let S=new ce(g,[x,v]);if(S.castShadow=!0,a.add(S),s.cabin){let ft=new Us;s.cabin.forEach(([Ht,Bt],te)=>te?ft.lineTo(Ht,Bt):ft.moveTo(Ht,Bt)),ft.closePath();let yt=s.W*s.cabinW,At=l(new br(ft,{depth:yt,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2,curveSegments:4}));{let Ht=At.attributes.position,Bt=s.cabin[0][1],te=s.cabin[2][1];for(let Jt=0;Jt<Ht.count;Jt++){let re=Math.min(1,Math.max(0,(Ht.getY(Jt)-Bt)/(te-Bt)));Ht.setZ(Jt,yt/2+(Ht.getZ(Jt)-yt/2)*(1-.16*re))}Wu(At,1)}p(At,yt);let it=new ce(At,y);it.castShadow=!0,a.add(it);let ct=s.cabin[1],xt=s.cabin[2],Rt=new ce(l(new Fe(yt*.84-.04,.05,xt[0]-ct[0]+.05)),v);Rt.position.set(0,(ct[1]+xt[1])/2+.035-n.cgH,(ct[0]+xt[0])/2-s.L/2+h),a.add(Rt);let bt=(Ht,Bt,te,Jt)=>{for(let re of[-1,1]){let B=Math.hypot(te-Ht,Jt-Bt),fe=new ce(l(new Fe(.06,B,.09)),w);fe.position.set(re*(yt/2*.92+.03),(Bt+Jt)/2-n.cgH,(Ht+te)/2-s.L/2+h),fe.rotation.x=Math.atan2(te-Ht,Jt-Bt),a.add(fe)}};bt(s.cabin[0][0]+.02,s.cabin[0][1],ct[0],ct[1]),bt((ct[0]+xt[0])/2,s.cabin[0][1]+.02,(ct[0]+xt[0])/2,ct[1]),bt(xt[0],xt[1],s.cabin[3][0]-.02,s.cabin[3][1])}let P=ft=>ft-s.L/2+h,E=ft=>ft-n.cgH,C=(ft,yt,At,it,ct,xt,Rt,bt=0)=>{let Ht=new ce(l(new Fe(ft,yt,At)),Rt);return Ht.position.set(it,ct,xt),Ht.rotation.x=bt,Ht.castShadow=!0,a.add(Ht),Ht},D=(ft,yt,At,it,ct,xt,Rt="z",bt=10)=>{let Ht=l(new Hn(ft,ft,yt,bt));Rt==="z"?Ht.rotateX(Math.PI/2):Rt==="x"&&Ht.rotateZ(Math.PI/2);let Bt=new ce(Ht,xt);return Bt.position.set(At,it,ct),a.add(Bt),Bt},O=(ft,yt,At,it)=>{let ct=new q().subVectors(yt,ft),xt=new ce(l(new Hn(At,At,ct.length(),6)),it);xt.position.copy(ft).addScaledVector(ct,.5),xt.quaternion.setFromUnitVectors(new q(0,1,0),ct.normalize()),xt.castShadow=!0,a.add(xt)},L=f(new We({color:16774876,emissive:16773576,emissiveIntensity:.6,roughness:.2})),G=f(new We({color:5900810,emissive:16722458,emissiveIntensity:.5,roughness:.3})),Z=s.body.find(ft=>ft[0]<.05)||[0,.5],I=E(s.open?.62:Z[1]+.12),X=P(.04),F=P(s.L-.02),k=E(s.open?.66:.78);for(let ft of[-1,1])n.kind==="hatch"?D(.09,.06,ft*.56,I,X,L,"z",14):C(.34,.12,.05,ft*.55,I,X,L),C(s.open?.12:.34,s.open?.1:.16,.05,ft*(s.open?.48:.58),k,F,G);s.open||(C(.5,.12,.03,0,E(.5),P(s.L+.03),f(new In({color:15921126}))),C(s.W*.8,.1,.12,0,E(.27),P(s.L-.02),w),C(s.W*.86,.1,.1,0,E(.28),P(.04),w)),C(s.open?.6:.62,.12,.04,0,I-.13,X+.01,w);let W=new ln;a.add(W);let nt=f(new We({color:16776168,emissive:16774352,emissiveIntensity:2.2}));for(let ft of[-.45,-.15,.15,.45]){let yt=D(.085,.07,ft,I-.02,X-.08,w,"z",12);W.add(yt);let At=D(.07,.02,ft,I-.02,X-.12,nt,"z",12);W.add(At)}W.visible=!1;let at=w;if(n.kind==="sedan"){C(s.W*.88,.04,.32,0,E(1.16),P(4.12),v);for(let ft of[-1,1])C(.05,.18,.1,ft*.6,E(1.06),P(4.12),w);C(.5,.06,.4,0,E(.9),P(.95),w),C(.3,.05,.25,0,E(1.43),P(2.6),w)}else if(n.kind==="coupe"){C(s.W*.86,.035,.22,0,E(1),P(4.08),v);for(let ft of[-1,1])C(.04,.08,.08,ft*.55,E(.96),P(4.08),w);for(let ft of[-1,1])D(.045,.2,ft*.35,E(.3),P(s.L+.04),w,"z",8)}else if(n.kind==="hatch")C(s.W*.78,.035,.22,0,E(1.37),P(3.7),v,-.2);else if(n.kind==="buggy"){let ft=f(new We({color:2763825,roughness:.4,metalness:.6})),yt=s.W*s.tubW/2-.02,At=(ct,xt,Rt)=>new q(ct,E(xt),P(Rt));for(let ct of[-1,1])O(At(ct*yt,.82,1.05),At(ct*yt*.85,1.48,1.7),.03,ft),O(At(ct*yt*.85,1.48,1.7),At(ct*yt*.85,1.48,2.6),.03,ft),O(At(ct*yt*.85,1.48,2.6),At(ct*yt,.88,3.2),.03,ft),O(At(ct*yt,.86,2.6),At(ct*yt*.85,1.48,2.6),.03,ft),O(At(ct*yt,.6,.05),At(ct*yt*1.05,.9,-.12),.03,ft);O(At(-yt*.85,1.48,1.7),At(yt*.85,1.48,1.7),.03,ft),O(At(-yt*.85,1.48,2.6),At(yt*.85,1.48,2.6),.03,ft),O(At(-yt*1.05,.9,-.12),At(yt*1.05,.9,-.12),.03,ft),C(yt*1.7,.04,.95,0,E(1.51),P(2.15),v),C(yt*1.4,.08,.08,0,E(1.56),P(1.72),L);let it=new ce(l(new Hn(.3,.3,.2,14).rotateX(Math.PI/2)),f(new We({color:1579034,roughness:.9})));it.position.set(0,E(1),P(3.45)),it.rotation.x=.5,a.add(it),C(.5,.35,.5,0,E(1.1),P(2.15),w)}if(s.cabin)for(let ft of[-1,1])C(.14,.08,.1,ft*(s.W/2+.03),E(s.cabin[0][1]+.1),P(s.cabin[0][0]+.25),v);for(let ft of[-1,1])for(let yt of[s.uf+.42,s.uf+s.wb+.42])C(.26,.24,.02,ft*(n.track/2),E(.2),P(yt),at);let z=f(new We({color:1579035,roughness:.92})),ut=f(new We({color:m.rim,roughness:.32,metalness:.75,envMap:e})),_t=l(new Hn(n.wr,n.wr,.24,20).rotateZ(Math.PI/2)),Pt=l(new Hn(n.wr*.62,n.wr*.62,.25,12).rotateZ(Math.PI/2)),Et=l(new Fe(.26,n.wr*1.15,.05)),kt=[];for(let ft=0;ft<4;ft++){let yt=ft<2,At=ft%2===0,it=new ln,ct=new ln;it.add(ct),r.add(it);let xt=new ce(_t,z),Rt=new ce(Pt,ut);xt.castShadow=!0,ct.add(xt,Rt);for(let bt=0;bt<3;bt++){let Ht=new ce(Et,ut);Ht.rotation.x=bt/3*Math.PI,ct.add(Ht)}it.position.set((At?-1:1)*n.track/2,n.wr-n.cgH,yt?-c:n.wb*n.front),kt.push({pivot:it,spin:ct,front:yt,left:At})}function he(ft){if(m=Lc[_[ft%_.length]],!u){for(let yt of[x,v])yt.map&&yt.map.dispose();x.map=nM(s,m,tM[n.id]||"1",n.maker),v.map=iM(m,m.pat),x.needsUpdate=!0,v.needsUpdate=!0,ut.color.set(m.rim)}}return he(t),{root:r,body:a,wheels:kt,def:n,get livery(){return m},paint:he,setLights(ft,yt,At){u||(L.emissiveIntensity=ft,G.emissiveIntensity=yt,W.visible=At)},dispose(){r.removeFromParent();for(let ft of o)ft.dispose&&ft.dispose();u||(x.map&&x.map.dispose(),v.map&&v.map.dispose())}}}function Gp(n){let t=null,e=null,i=!!n.get("muted",!1),s=()=>!1,r=null,a=null,o=!1,l={};function c(){if(t){t.state==="suspended"&&!s()&&t.resume().catch(()=>{});return}let g=window.AudioContext||window.webkitAudioContext;if(g)try{t=new g,e=t.createGain(),e.gain.value=i?0:.85,e.connect(t.destination)}catch{t=null}}addEventListener("pointerdown",c,!0),addEventListener("keydown",g=>{g.key!=="Escape"&&c()},!0);let h=(g,S)=>{if(!t||i||t.state!=="running")return!1;let P=t.currentTime;return S&&l[g]&&P-l[g]<S?!1:(l[g]=P,!0)};function u(){if(!r){let g=t.sampleRate*2;r=t.createBuffer(1,g,t.sampleRate);let S=r.getChannelData(0);for(let P=0;P<g;P++)S[P]=Math.random()*2-1}return r}function d(){let g=t.createBufferSource();return g.buffer=u(),g.loop=!0,g.start(0,Math.random()),g}function f(...g){for(let S=0;S<g.length-1;S++)g[S].connect(g[S+1]);return g[g.length-1]}function p(g,S,P=1){let E=t.createBiquadFilter();return E.type=g,E.frequency.value=S,E.Q.value=P,E}function _(g=0){let S=t.createGain();return S.gain.value=g,S}function m(g,S){let P=t.createOscillator();return P.type=g,P.frequency.value=S,P.start(),P}function x(){if(!(o||!t)){o=!0;try{let g=t.createWaveShaper(),S=new Float32Array(256);for(let ct=0;ct<256;ct++){let xt=ct/128-1;S[ct]=Math.tanh(xt*2.2)}g.curve=S;let P=p("lowpass",900,2.2),E=_(0),C=_(1),D=m("sawtooth",40),O=m("square",20),L=m("sawtooth",80),G=m("sine",7),Z=_(3),I=_(.5),X=_(.32),F=_(.14);f(G,Z),Z.connect(D.frequency),D.connect(I),O.connect(X),L.connect(F),I.connect(C),X.connect(C),F.connect(C),f(C,g,P,E,e);let k=f(d(),p("bandpass",400,1.2),_(0));k.connect(e);let W=m("sine",3e3),nt=_(0);f(W,nt,e);let at=m("triangle",1e3),z=f(d(),p("bandpass",1700,6)),ut=_(0);at.connect(ut),z.connect(ut),ut.connect(e);let _t=p("lowpass",1100,.7),Pt=_(0);f(d(),_t,Pt,e);let Et=m("square",23),kt=_(0);f(Et,kt),kt.connect(Pt.gain);let he=_(0);f(d(),p("bandpass",2600,.6),he,e);let ft=_(0);f(d(),p("lowpass",700,1),ft,e);let yt=p("bandpass",600,.4),At=_(0);f(d(),yt,At,e);let it=_(0);f(d(),p("highpass",2600,.3),it,e),a={o1:D,o2:O,o3:L,eLP:P,eG:E,intake:k,turbo:W,turboG:nt,squealO:at,squealG:ut,crunchG:Pt,crunchLP:_t,crunchAMG:kt,hissG:he,waterG:ft,windF:yt,windG:At,rainG:it,lastThr:0,lastGear:1,boost:0}}catch{a=null}}}function v(g,S,P="sine",E=.1,C=0,D=0){try{let O=t.currentTime+C,L=t.createOscillator(),G=t.createGain();L.type=P,L.frequency.setValueAtTime(g,O),D&&L.frequency.exponentialRampToValueAtTime(D,O+S),G.gain.setValueAtTime(1e-4,O),G.gain.exponentialRampToValueAtTime(E,O+.01),G.gain.exponentialRampToValueAtTime(1e-4,O+S),L.connect(G),G.connect(e),L.start(O),L.stop(O+S+.03)}catch{}}function w(g,S,P,E,C="bandpass",D=0,O=1){try{let L=t.createBufferSource(),G=t.createBiquadFilter(),Z=t.createGain(),I=t.currentTime+D;L.buffer=u(),G.type=C,G.Q.value=O,G.frequency.setValueAtTime(P,I),G.frequency.exponentialRampToValueAtTime(E,I+g),Z.gain.setValueAtTime(S,I),Z.gain.exponentialRampToValueAtTime(1e-4,I+g),L.connect(G),G.connect(Z),Z.connect(e),L.start(I,Math.random()),L.stop(I+g+.02)}catch{}}let y=(g,S,P=.04)=>g.setTargetAtTime(S,t.currentTime,P);function A(g){if(!t||t.state!=="running"||(o||x(),!a))return;let S=g.on&&!i,P=g.rpm/g.red,E=Math.max(18,g.rpm/60*2);if(y(a.o1.frequency,E,.015),y(a.o2.frequency,E*.5,.015),y(a.o3.frequency,E*2.01,.015),y(a.eLP.frequency,380+2600*g.thr*(.4+P)+900*P,.03),y(a.eG.gain,S?.05+.08*g.thr+.05*P:0,.03),y(a.intake.gain,S?g.thr*P*.05:0,.05),g.turbo&&(y(a.turbo.frequency,2200+g.boost*3800,.08),y(a.turboG.gain,S?g.boost*.012:0,.06),a.lastThr>.6&&g.thr<.2&&g.boost>.5&&h("bov",.4)&&w(.35,.09,5e3,1800,"highpass",0,.7)),g.gear>a.lastGear&&h("shift",.1)&&(w(.06,.08,1800,300,"bandpass",0,1.5),a.eG.gain.setValueAtTime(.02,t.currentTime)),a.lastThr>.5&&g.thr<.1&&P>.6&&h("crackle",.15))for(let D=0;D<3;D++)w(.04,.06,900,200,"lowpass",D*.07+Math.random()*.04);a.lastThr=g.thr,a.lastGear=g.gear;let C=Math.min(1,g.speed/40);y(a.squealG.gain,S?Math.min(.09,g.tarmacSlide*.012):0,.05),y(a.squealO.frequency,950+Math.sin(t.currentTime*13)*60+g.tarmacSlide*20,.05),y(a.crunchG.gain,S?Math.min(.16,g.gravel*(.03+C*.09)):0,.05),y(a.crunchAMG.gain,S?Math.min(.08,g.gravel*.04):0,.05),y(a.crunchLP.frequency,700+C*1400,.1),y(a.hissG.gain,S?Math.min(.08,g.snow*(.015+C*.06)):0,.05),y(a.waterG.gain,S?Math.min(.2,g.water*(.05+C*.2)):0,.03),y(a.windG.gain,S?C*C*.06:0,.1),y(a.windF.frequency,400+C*900,.2),y(a.rainG.gain,g.rain&&!i?.03:0,.3)}return{sfx:{hit(g){if(!h("hit",.12))return;let S=Math.min(.5,.08+g*.05);v(90,.25,"sine",S,0,45),w(.25,S*.8,1400,200,"lowpass"),g>3&&w(.5,S*.4,4e3,1500,"bandpass",.02,2)},land(g){h("land",.2)&&(v(70,.2,"sine",Math.min(.35,g*.08),0,40),w(.15,Math.min(.2,g*.05),800,150,"lowpass"))},splash(){h("splash",.3)&&(w(.8,.3,2500,400,"bandpass",0,.6),w(.5,.2,600,150,"lowpass",.05))},beep(g){h("beep"+g,.2)&&v(g?880:440,g?.5:.18,"square",.06)},split(g){h("split",.3)&&(v(g?784:523,.12,"triangle",.07),v(g?1046:392,.2,"triangle",.07,.1))},finish(){h("finish")&&([523,659,784,1046].forEach((g,S)=>v(g,.3,"triangle",.08,S*.1)),v(1318,.6,"triangle",.06,.4))},medal(g){if(!h("medal"))return;([[523,659],[587,740,880],[659,830,988,1318]][Math.max(0,g-1)]||[440]).forEach((P,E)=>v(P,.35,"sine",.08,.5+E*.12))},unlock(){h("unlock")&&[392,523,659,784,1046].forEach((g,S)=>v(g,.25,"square",.04,S*.08))},click(){h("click",.04)&&v(700,.04,"square",.03)},reset(){h("reset",.3)&&v(300,.2,"sine",.06,0,600)}},unlock:c,engine:A,get ctx(){return t},get muted(){return i},setMuted(g){i=g,n.set("muted",g),e&&(e.gain.value=g?0:.85)},setBlocked(g){s=g},silence(){if(a&&t)for(let g of[a.eG,a.intake,a.turboG,a.squealG,a.crunchG,a.crunchAMG,a.hissG,a.waterG,a.windG,a.rainG])g.gain.setTargetAtTime(0,t.currentTime,.02)},suspend(){t&&t.state==="running"&&t.suspend().catch(()=>{})},resume(){t&&t.state==="suspended"&&t.resume().catch(()=>{})}}}function Vp(n){let t=n.getContext("2d"),e=1,i=1,s=1,r=1,a=null;function o(p,_,m){s=m,e=Math.round(p*s),i=Math.round(_*s),n.width=e,n.height=i,r=Math.max(.62,Math.min(1.25,Math.min(p/900,_/560)))*s}function l(p){let _=Math.max(1,Math.floor(p.N/220)),m=[],x=1/0,v=-1/0,w=1/0,y=-1/0;for(let A=0;A<p.N;A+=_)m.push([p.x[A],p.z[A]]),x=Math.min(x,p.x[A]),v=Math.max(v,p.x[A]),w=Math.min(w,p.z[A]),y=Math.max(y,p.z[A]);p.loop||m.push([p.x[p.N-1],p.z[p.N-1]]),a={pts:m,x0:x,x1:v,z0:w,z1:y,loop:p.loop}}let c=(p,_=800,m=!0)=>`${m?"italic ":""}${_} ${Math.round(p*r)}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;function h(p,_,m,x,v=10,w=.55){t.fillStyle=`rgba(10,14,26,${w})`,t.beginPath(),t.roundRect(p,_,m,x,v*r),t.fill()}function u(p,_,m,x,v="#fff",w="left",y=800,A=!0){t.font=c(x,y,A),t.textAlign=w,t.textBaseline="alphabetic",t.fillStyle="rgba(0,0,0,0.45)",t.fillText(p,_+1.5*r,m+2*r),t.fillStyle=v,t.fillText(p,_,m)}function d(p,_,m,x){if(t.save(),t.translate(p,_),t.lineCap="round",t.lineJoin="round",t.strokeStyle="#fff",t.fillStyle="#fff",t.lineWidth=m*.16,x.crest){t.beginPath(),t.moveTo(-m*.6,m*.35),t.quadraticCurveTo(0,-m*.6,m*.6,m*.35),t.stroke(),x.jump&&(t.beginPath(),t.moveTo(0,-m*.75),t.lineTo(-m*.18,-m*.45),t.lineTo(m*.18,-m*.45),t.closePath(),t.fill()),t.restore();return}let v=x.dir==="left"?-1:1;t.scale(v,1);let w,y,A;if(t.beginPath(),t.moveTo(-m*.15,m*.6),x.sev==="hairpin")t.lineTo(-m*.15,-m*.1),t.arc(m*.12,-m*.1,m*.27,Math.PI,0,!1),t.lineTo(m*.39,m*.2),w=m*.39,y=m*.3,A=Math.PI/2;else if(x.sev==="square")t.lineTo(-m*.15,-m*.25),t.lineTo(m*.45,-m*.25),w=m*.55,y=-m*.25,A=0;else{let g=.35+(7-x.sev)/6*1.15,S=m*.85,P=-m*.15+S,E=m*.6-m*.25;t.lineTo(-m*.15,m*.35),t.arc(P,E,S,Math.PI,Math.PI+g,!1),w=P-Math.cos(g)*S,y=E-Math.sin(g)*S,A=g-Math.PI/2}t.stroke(),t.translate(w,y),t.rotate(A),t.beginPath(),t.moveTo(m*.2,0),t.lineTo(-m*.12,-m*.2),t.lineTo(-m*.12,m*.2),t.closePath(),t.fill(),t.restore()}function f(p){if(t.clearRect(0,0,e,i),!p.show)return;let _=14*r,m=p.topPad*s,x=200*r,v=p.delta!=null?74*r:56*r;if(h(_,_,x,v),u(hn(p.t),_+14*r,_+38*r,32,"#fff","left",900,!1),u(p.stageLabel,_+14*r,_+52*r+(p.delta!=null,0),11,"rgba(255,255,255,0.7)","left",700,!1),p.delta!=null){let E=p.delta<=0;u(Nu(p.delta),_+14*r,_+68*r,14,E?"#6ee68a":"#ff7a6a","left",900,!1),u("vs ghost",_+80*r,_+68*r,11,"rgba(255,255,255,0.6)","left",700,!1)}if(p.note){let E=Math.min(e-2*_-2*x*0,330*r),C=66*r,D=(e-E)/2,O=p.narrow?_+v+10*r:_;h(D,O,E,C,12,.62);let L=Vt(1-p.noteDist/160,0,1);t.fillStyle=p.note.sev==="hairpin"||p.note.sev===1||p.note.sev==="square"||(p.note.mods||[]).includes("caution")?"rgba(255,90,60,0.9)":"rgba(255,190,60,0.9)",t.beginPath(),t.roundRect(D,O,C,C,12*r),t.fill(),d(D+C/2,O+C/2,C*.62,p.note),u(p.note.text.toUpperCase(),D+C+12*r,O+30*r,17,"#fff","left",900),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(D+C+12*r,O+42*r,E-C-26*r,5*r),t.fillStyle="#ffd25a",t.fillRect(D+C+12*r,O+42*r,(E-C-26*r)*L,5*r),u(p.noteDist>5?Math.round(p.noteDist/10)*10+" m":"now",D+C+12*r,O+60*r,11,"rgba(255,255,255,0.75)","left",700,!1),p.note2&&u("then "+p.note2.text.toLowerCase(),D+E-12*r,O+60*r,11,"rgba(255,255,255,0.75)","right",700,!1)}if(a&&!p.hideMap){let E=(p.narrow?96:128)*r,C=E*.8,D=e-_-E,O=m+_*.5;h(D,O,E,C,10,.45);let L=9*r,G=(E-L*2)/(a.x1-a.x0||1),Z=(C-L*2)/(a.z1-a.z0||1),I=Math.min(G,Z),X=D+(E-(a.x1-a.x0)*I)/2,F=O+(C-(a.z1-a.z0)*I)/2,k=(nt,at)=>[X+(nt-a.x0)*I,F+(at-a.z0)*I];t.lineJoin="round",t.lineCap="round",t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=5*r,t.beginPath(),a.pts.forEach(([nt,at],z)=>{let[ut,_t]=k(nt,at);z?t.lineTo(ut,_t):t.moveTo(ut,_t)}),a.loop&&t.closePath(),t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=2*r,t.stroke();let W=(nt,at,z,ut)=>{let[_t,Pt]=k(nt,at);t.fillStyle="#0b0f1a",t.beginPath(),t.arc(_t,Pt,ut+1.5*r,0,7),t.fill(),t.fillStyle=z,t.beginPath(),t.arc(_t,Pt,ut,0,7),t.fill()};if(!a.loop){let nt=a.pts[a.pts.length-1];W(nt[0],nt[1],"#ff5a5a",3*r)}p.ghost&&W(p.ghost[0],p.ghost[1],"#9fd4ff",3.5*r),p.car&&W(p.car[0],p.car[1],"#ffd25a",4.5*r)}let w=i>e,y=58*r,A=p.touch?e/2:e-_-y-6*r,b=p.touch&&w?i-176*s-y:i-_-y-(p.touch?4*r:0);t.fillStyle="rgba(10,14,26,0.55)",t.beginPath(),t.arc(A,b,y,0,7),t.fill();let g=Math.PI*.75,S=Math.PI*2.25;t.lineWidth=7*r,t.lineCap="butt",t.strokeStyle="rgba(255,255,255,0.15)",t.beginPath(),t.arc(A,b,y-10*r,g,S),t.stroke();let P=Vt(p.rpmK,0,1);if(t.strokeStyle=P>.9?"#ff5a4a":P>.75?"#ffb84a":"#ffe08a",t.beginPath(),t.arc(A,b,y-10*r,g,g+(S-g)*P),t.stroke(),u(String(Math.round(p.speed)),A,b+8*r,30,"#fff","center",900,!1),u("km/h",A,b+24*r,10,"rgba(255,255,255,0.65)","center",700,!1),u(p.gear<0?"R":String(p.gear),A,b-20*r,15,"#ffd25a","center",900,!1),p.progress!=null){let E=Math.min(e*.5,420*r),C=p.touch?(e-E)/2:_,D=p.touch?b-y-16*r:i-_-8*r;t.fillStyle="rgba(10,14,26,0.5)",t.fillRect(C,D,E,6*r),t.fillStyle="#ffd25a",t.fillRect(C,D,E*Vt(p.progress,0,1),6*r);for(let O of p.splits||[])t.fillStyle="#fff",t.fillRect(C+E*O-r,D-2*r,2*r,10*r);p.ghostProgress!=null&&(t.fillStyle="#9fd4ff",t.fillRect(C+E*Vt(p.ghostProgress,0,1)-2*r,D-3*r,4*r,12*r)),p.lapText&&u(p.lapText,C,D-8*r,12,"#fff","left",800,!1)}if(p.countdown!=null){let E=p.countdown,C=46*r,D=12*r,O=3*C+2*D,L=(e-O)/2,G=i*.26;h(L-14*r,G-14*r,O+28*r,C+28*r,14,.6);for(let Z=0;Z<3;Z++){let I=E<=0?"go":Z<3-E+1?"red":"off";t.fillStyle=I==="go"?"#46e070":I==="red"?"#ff3b2f":"rgba(255,255,255,0.12)",t.beginPath(),t.arc(L+C/2+Z*(C+D),G+C/2,C/2,0,7),t.fill()}E<=0&&u("GO!",e/2,G+C+60*r,44,"#46e070","center",900)}if(p.split&&p.split.a>0){t.globalAlpha=p.split.a;let E=p.split.delta==null||p.split.delta<=0;u(p.split.title,e/2,i*.34,15,"rgba(255,255,255,0.85)","center",800),u(hn(p.split.t),e/2,i*.34+34*r,30,"#fff","center",900,!1),p.split.delta!=null&&u(Nu(p.split.delta),e/2,i*.34+58*r,20,E?"#6ee68a":"#ff7a6a","center",900,!1),t.globalAlpha=1}if(p.msg&&(t.globalAlpha=p.msg.a??1,u(p.msg.text,e/2,i*.44,p.msg.size||36,p.msg.color||"#fff","center",900),p.msg.sub&&u(p.msg.sub,e/2,i*.44+28*r,15,"rgba(255,255,255,0.85)","center",700,!1),t.globalAlpha=1),p.drops)for(let E of p.drops)t.fillStyle=`rgba(200,215,235,${E.a})`,t.beginPath(),t.ellipse(E.x*e,E.y*i,E.r*r,E.r*r*1.25,0,0,7),t.fill(),t.fillStyle=`rgba(255,255,255,${E.a*.8})`,t.beginPath(),t.arc(E.x*e-E.r*.3*r,E.y*i-E.r*.4*r,E.r*.3*r,0,7),t.fill()}return{resize:o,draw:f,setStage:l,get W(){return e},get H(){return i}}}function Yu(n,t=900,e=0){let i=10+e,s=Math.ceil(n*t),r=new Float32Array(Math.min(s,n*120)*i),a=0;return{rate:n,stride:i,push(o,l,c){if(a>=s)return;if((a+1)*i>r.length){let u=new Float32Array(Math.min(s*i,r.length*2));u.set(r),r=u}let h=a*i;for(let u=0;u<9;u++)r[h+u]=o[u];if(r[h+9]=l,c)for(let u=0;u<e;u++)r[h+10+u]=c[u];a++},get n(){return a},get data(){return r},clear(){a=0},freeze(){return{rate:n,stride:i,n:a,data:r.slice(0,a*i)}}}}function Zu(n,t,e){let i=Math.max(0,Math.min(n.n-1.001,t*n.rate)),s=Math.floor(i),r=i-s,a=s*n.stride,o=Math.min(n.n-1,s+1)*n.stride,l=n.data;e.x=l[a]+(l[o]-l[a])*r,e.y=l[a+1]+(l[o+1]-l[a+1])*r,e.z=l[a+2]+(l[o+2]-l[a+2])*r;let c=l[a+3],h=l[a+4],u=l[a+5],d=l[a+6],f=l[o+3],p=l[o+4],_=l[o+5],m=l[o+6];c*f+h*p+u*_+d*m<0&&(f=-f,p=-p,_=-_,m=-m),c+=(f-c)*r,h+=(p-h)*r,u+=(_-u)*r,d+=(m-d)*r;let x=Math.hypot(c,h,u,d)||1;return e.qx=c/x,e.qy=h/x,e.qz=u/x,e.qw=d/x,e.steer=l[a+7]+(l[o+7]-l[a+7])*r,e.speed=l[a+8]+(l[o+8]-l[a+8])*r,e.s=l[a+9]+(l[o+9]-l[a+9])*r,e.i=s,e}function $u(n,t){let e=n.data,i=n.stride,s=0,r=n.n-1;if(r<1||t<=e[9])return 0;if(t>=e[r*i+9])return r/n.rate;for(;r-s>1;){let l=s+r>>1;e[l*i+9]<t?s=l:r=l}let a=e[s*i+9],o=e[r*i+9];return(s+(o>a?(t-a)/(o-a):0))/n.rate}var Wp=n=>({steer:Math.round((n.steer||0)*127)/127,throttle:Math.round((n.throttle||0)*255)/255,brake:Math.round((n.brake||0)*255)/255,hb:n.hb?1:0});function Xp(n=120*900){let t=[],e=null,i=0;return{push(s){if(i>=n)return;i++;let r=Math.round(s.steer*127),a=Math.round(s.throttle*255),o=Math.round(s.brake*255),l=s.hb?1:0;e&&e[1]===r&&e[2]===a&&e[3]===o&&e[4]===l&&e[0]<65535?e[0]++:(e=[1,r,a,o,l],t.push(e))},get n(){return i},get runs(){return t},clear(){t.length=0,e=null,i=0}}}function qp(n){let t=[];for(let[e,i,s,r,a]of n){let o={steer:i/127,throttle:s/255,brake:r/255,hb:a};for(let l=0;l<e;l++)t.push(o)}return t}function sM(n){let t="";for(let e=0;e<n.length;e+=32768)t+=String.fromCharCode.apply(null,n.subarray(e,e+32768));return btoa(t)}function rM(n){let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e}function Ju(n){let t=n.rec,e=t.n,i=new ArrayBuffer(e*24),s=new DataView(i);for(let a=0;a<e;a++){let o=a*t.stride,l=a*24,c=t.data;s.setInt32(l,Math.round(c[o]*1e3),!0),s.setInt32(l+4,Math.round(c[o+1]*1e3),!0),s.setInt32(l+8,Math.round(c[o+2]*1e3),!0);for(let h=0;h<4;h++)s.setInt16(l+12+h*2,Math.round(c[o+3+h]*32767),!0);s.setInt8(l+20,Math.round(Math.max(-1,Math.min(1,c[o+7]/.8))*127)),s.setInt8(l+21,Math.round(Math.max(-127,Math.min(127,c[o+8]/.6)))),s.setUint16(l+22,Math.round(Math.max(0,c[o+9])*10),!0)}let r=null;return n.inputs&&n.inputs.length*5<6e4&&(r=n.inputs.map(a=>a.join(".")).join(",")),JSON.stringify({v:1,id:n.id,car:n.car,livery:n.livery,t:n.t,rate:t.rate,n:e,d:sM(new Uint8Array(i)),inputs:r,weather:n.weather,assist:n.assist})}function Ku(n){try{let t=JSON.parse(n);if(t.v!==1)return null;let e=rM(t.d),i=new DataView(e.buffer),s=t.n,r=10,a=new Float32Array(s*r);for(let l=0;l<s;l++){let c=l*24,h=l*r;a[h]=i.getInt32(c,!0)/1e3,a[h+1]=i.getInt32(c+4,!0)/1e3,a[h+2]=i.getInt32(c+8,!0)/1e3;for(let u=0;u<4;u++)a[h+3+u]=i.getInt16(c+12+u*2,!0)/32767;a[h+7]=i.getInt8(c+20)/127*.8,a[h+8]=i.getInt8(c+21)*.6,a[h+9]=i.getUint16(c+22,!0)/10}let o=t.inputs?t.inputs.split(",").map(l=>l.split(".").map(Number)):null;return{id:t.id,car:t.car,livery:t.livery,t:t.t,weather:t.weather,assist:t.assist,inputs:o,rec:{rate:t.rate,stride:r,n:s,data:a}}}catch{return null}}function Yp(n){return{load(t){let e=n.get("ghost:"+t,null);if(!e)return null;let i=Ku(e);return i&&this.touch(t),i},save(t){let e=n.get("ghosts",[]).filter(i=>i.id!==t.id);for(e.push({id:t.id,t:t.t,at:Date.now()}),e.sort((i,s)=>s.at-i.at);e.length>12;){let i=e.pop();n.del("ghost:"+i.id)}n.set("ghost:"+t.id,Ju(t)),n.set("ghosts",e)},touch(t){let e=n.get("ghosts",[]),i=e.find(s=>s.id===t);i&&(i.at=Date.now(),n.set("ghosts",e))},list(){return n.get("ghosts",[])}}}var Qu="rally-sprint",es=window.SL,Dt=n=>document.querySelector(n),Oc=new URLSearchParams(location.search),aM=Oc.has("debug"),Ke={get(n,t){try{let e=localStorage.getItem(Qu+":"+n);return e==null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem(Qu+":"+n,JSON.stringify(t))}catch{}},del(n){try{localStorage.removeItem(Qu+":"+n)}catch{}}},Zp=Dt("#live"),$p=0,Wr=n=>{clearTimeout($p),Zp.textContent="",$p=setTimeout(()=>{Zp.textContent=n},60)},oM=matchMedia("(prefers-reduced-motion: reduce)").matches,Zc=matchMedia("(pointer: coarse)").matches,uo=Dt("#cv"),dn;try{dn=new Sc({canvas:uo,antialias:!(Zc&&devicePixelRatio>=2),powerPreference:"high-performance"})}catch{throw Dt("#nogl").hidden=!1,Dt("#title").hidden=!0,es&&es.ready&&es.ready(),new Error("WebGL is not available")}dn.outputColorSpace=Ye;dn.toneMapping=Na;dn.shadowMap.enabled=!0;dn.shadowMap.type=Bs;dn.info.autoReset=!1;var $n=new Ps,_e=new on(60,1,.1,7e3),Di=Op(dn,$n),$c=Bp($n),_i=zp($n),Ys=kp($n),Zn=Gp(Ke),wn=Zn.sfx,cf=Vp(Dt("#hud")),oo=Yp(Ke),vs=new Ia(16773334,0,170,.62,.5,1.15);vs.castShadow=!1;$n.add(vs,vs.target);var Uc=new Pa(13161727,0,18,1.6);$n.add(Uc);var lM=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"rgba(0,0,0,0.6)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new qi(n)})(),zr=new ce(new ti(1,1).rotateX(-Math.PI/2),new kn({map:lM,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));zr.renderOrder=1;$n.add(zr);var Bc=[{pr:2,shadow:2048,shadows:!0,parts:1,trees:1,precip:1},{pr:1.5,shadow:1024,shadows:!0,parts:.8,trees:.85,precip:.8},{pr:1,shadow:1024,shadows:!0,parts:.55,trees:.7,precip:.6},{pr:.75,shadow:512,shadows:!1,parts:.35,trees:.45,precip:.4}],xi=Oc.has("q")?Vt(Number(Oc.get("q"))|0,0,3):Zc?1:0,Jp=Oc.has("q"),lo=1;function zc(){let n=Bc[xi];lo=Math.min(devicePixelRatio||1,n.pr),dn.setPixelRatio(lo),Di.sun.castShadow=n.shadows,Di.sun.shadow.mapSize.x!==n.shadow&&(Di.sun.shadow.mapSize.set(n.shadow,n.shadow),Di.sun.shadow.map&&(Di.sun.shadow.map.dispose(),Di.sun.shadow.map=null)),_i.setLimit(Math.round(1600*n.parts)),ee&&(ee.track.setDensity(n.trees),$c.set(ee.weather,n.precip)),rm()}function rm(){let n=innerWidth,t=innerHeight;dn.setSize(n,t,!1),_e.aspect=n/t,_e.updateProjectionMatrix(),cf.resize(n,t,Math.min(devicePixelRatio||1,2)),_i.setScale(t*lo*.5/Math.tan(_e.fov*Math.PI/360))}addEventListener("resize",()=>{rm(),ho||Xc()});var vt={mode:["trial","rally","daily"].includes(Ke.get("mode","trial"))?Ke.get("mode","trial"):"trial",sel:Vt(Ke.get("sel",0)|0,0,gi.length),seed:Ke.get("seed",1)|0||1,wx:Ke.get("wx",{}),car:Ke.get("car","wren"),liv:Ke.get("liv",{}),best:Ke.get("best",{}),settings:Object.assign({steer:"buttons",assist:1,ghost:1,cam:0},Ke.get("settings",{})),rally:Ke.get("rally",null),rallySeed:Ke.get("rallySeed",1)|0||1,rallyBest:Ke.get("rallyBest",{})};function Fn(){for(let n of["mode","sel","seed","wx","car","liv","best","settings","rally","rallySeed","rallyBest"])Ke.set(n,vt[n])}var Zs=[1.08,1.18,1.32],kc=["","bronze","silver","gold"];function Kp(n,t){return n<=t*Zs[0]?3:n<=t*Zs[1]?2:n<=t*Zs[2]?1:0}function $s(){let n=0;for(let t of Object.values(vt.best))n+=t.medal||0;for(let t of Object.values(vt.rallyBest))n+=t.medal||0;return n}var am=n=>$s()>=n.unlock;am(Qi(vt.car))||(vt.car="wren");function om(n){let t=["mountain","forest","coast","snow"],e=Ec("rally"+n),i=e%4,s=[];for(let r=0;r<4;r++){let a=t[(r+i)%4],o=Qa(a),l=o[(e>>>r*3+2)%o.length],c=Ka(n*10+r+1e3,{biome:a,loop:!1,weather:l});c.length=1700+(e>>>r*5)%600,c.id=`r-${n}-${r}`,c.name=`${xs[a].name} \xB7 SS${r+1}`,s.push(c)}return s}function Js(){if(vt.mode==="daily")return Tc(Uu());if(vt.mode==="rally"){let n=vt.rally&&vt.rally.seed===vt.rallySeed?vt.rally:null;return om(vt.rallySeed)[n?Math.min(3,n.idx):0]}return vt.sel<gi.length?gi[vt.sel]:Ka(vt.seed)}function Xr(n){if(vt.mode!=="trial")return n.weather;let t=vt.wx[n.id];return Qa(n.biome).includes(t)?t:n.weather}var lm=(n,t)=>n.id+":"+t,ee=null,qn=null,tf="",Qe=null,ef="",En={car:null,def:null};function Jc(n,t){let e=n.id+":"+t;if(ee&&ee.key===e)return ee;ee&&(ee.track.dispose(),ee.mtn.dispose());let i=ja(n);i.wet=t==="rain";let s=Li(i,i.startS+20),r=Di.apply(t,Math.atan2(s.tx,-s.tz)+(t==="clear"?.25:0)),a=io[t],o=Up(i,{weather:t,envMap:r,density:1,night:t==="night"});o.setDensity(Bc[xi].trees);let l=Fp(i,a.mtn,n.biome==="snow"?.3:.62);return $n.add(o.group,l.group),$c.set(t,Bc[xi].precip),_i.setLight(a.light,t==="night"?8425648:16777215),cf.setStage(i),Ys.clear(),_i.clear(),ee={spec:n,weather:t,st:i,track:o,mtn:l,key:e,envMap:r,tv:hM(i),pars:{}},tf="",ef="",ee}function cm(n){return ee.pars[n.id]||(ee.pars[n.id]=zu(ee.st,n,ee.weather)),ee.pars[n.id]}function Gr(){let n=Qi(vt.car),t=vt.liv[n.id]|0,e=n.id+":"+(ee?ee.key:"");if(qn&&tf===e){qn.liv!==t&&(qn.paint(t),qn.liv=t);return}qn&&qn.dispose(),qn=qu(n,t,ee?ee.envMap:null),qn.liv=t,tf=e,$n.add(qn.root),(!En.car||En.def!==n)&&(En.car=Ac(n),En.def=n),Or(En.car,ee.weather,vt.settings.assist?.5:0);let i=ee.weather==="night"||ee.weather==="fog";qn.setLights(i?3:ee.weather==="rain"?1.4:.5,.6,ee.weather==="night")}function cM(n){let t=n+":"+(ee?ee.key:"");Qe&&ef===t||(Qe&&Qe.dispose(),Qe=qu(Qi(n),0,null,{ghost:!0}),ef=t,Qe.root.visible=!1,$n.add(Qe.root))}function hM(n){let t=[],i=n.loop?n.L:n.N*Qt-40,s=0;for(let r=30;r<i;r+=85){let a=Li(n,r),o=a.i,l=n.k[Math.min(n.N-1,o+20)];s=Math.abs(l)>.004?l>0?0:1:1-s;let c=s?1:-1,h=n.lim[o*2+s]+3.5,u=a.x+-a.tz*c*h,d=a.z+a.tx*c*h,f={};Nn(n,u- -a.tz*c*2,d-a.tx*c*2,o,f),t.push({s:r,x:u,y:Math.max(f.h,a.y)+2.6+r%3,z:d})}return t}var wt="title",ao=0,It=null;function uM(){let n=Js(),t=Xr(n);Jc(n,t),Gr();let e=ee.st,i=Qi(vt.car),s=En.car;Or(s,t,vt.settings.assist?.5:0),eo(s,e);let r=lm(n,t),a=vt.best[r],o=vt.settings.ghost?oo.load(r):null;o&&cM(o.car),It={spec:n,weather:t,st:e,key:r,def:i,car:s,best:a,ghost:o,t:0,steps:0,countdown:3.2,splitHit:[],splitT:[],finishT:0,resets:0,hits:0,rec:Yu(30,900,4),grec:Yu(10,900),log:Xp(),prevP:[...s.p],prevQ:[...s.q],alpha:0,acc:0,noteIdx:0,splitMsg:null,msg:null,air:0,wasWater:!1,doneT:0,maxSpeed:0,bot:null,par:cm(i)};for(let l of s.wheels)l.contact=!0;Ys.clear(),_i.clear(),oe.intro=0,oe.init=!1}function Ms(){uM(),wt="countdown",Ui(),Wr(`${It.spec.name}. ${Pi[It.weather].name}. ${It.st.loop?It.st.laps+" laps. ":""}Three, two, one.`),uf(),fo(),uo.focus({preventScroll:!0})}var qe={up:0,down:0,left:0,right:0,hb:0},hm={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"},Ni={left:0,right:0,gas:0,brake:0,hb:0},Pn={steer:0,thr:0,brk:0,hb:0,active:!1,prev:[]},bn={on:!1,steer:0,center:null,last:0},so=0,Hc=null;function fM(){Pn.active=!1;let n=navigator.getGamepads?navigator.getGamepads():[];for(let t of n){if(!t||!t.connected)continue;let e=o=>t.buttons[o]?t.buttons[o].value||(t.buttons[o].pressed?1:0):0,i=t.axes[0]||0;i=Math.abs(i)<.12?0:Math.sign(i)*((Math.abs(i)-.12)/.88)**1.3;let s=e(15)-e(14);Pn.steer=i||s,Pn.thr=e(7),Pn.brk=e(6),Pn.hb=e(0)>.5?1:0,Pn.active=!0;let r=t.buttons.map(o=>o&&o.pressed),a=o=>r[o]&&!Pn.prev[o];a(3)&&co(),a(1)&&wt==="race"&&Qc(),a(9)&&(wt==="race"||wt==="countdown"?qr():wt==="paused"?Ss():wt==="title"&&Ms()),a(0)&&wt==="title"&&Ms(),Pn.prev=r;break}}function dM(n){if(Hc)return Hc;let t=(qe.right||Ni.right?1:0)-(qe.left||Ni.left?1:0),e=t===0?7:Math.sign(t)!==Math.sign(so)&&so!==0?9:3.6;so+=Vt(t-so,-e*n,e*n);let i=so;return Pn.active&&Pn.steer&&(i=Pn.steer),bn.on&&bn.last&&!t&&(i=bn.steer),{steer:Vt(i,-1,1),throttle:Math.max(qe.up,Ni.gas,Pn.thr),brake:Math.max(qe.down,Ni.brake,Pn.brk),hb:qe.hb||Ni.hb||Pn.hb?1:0}}function Qp(n){if(n.beta==null||n.gamma==null)return;let t=n.beta*Math.PI/180,e=n.gamma*Math.PI/180,i=-Math.cos(t)*Math.sin(e),s=Math.sin(t),r=((screen.orientation&&screen.orientation.angle)??window.orientation??0)*Math.PI/180,o=-(i*Math.cos(r)-s*Math.sin(r));bn.center===null&&(bn.center=o),o-=bn.center,bn.steer=Vt(Math.abs(o)<.03?0:(o-Math.sign(o)*.03)/.42,-1,1),bn.last=performance.now()}async function pM(n){let t=Dt("#tiltNote");if(!n){bn.on=!1,removeEventListener("deviceorientation",Qp),document.body.classList.remove("tilt"),t.hidden=!0;return}let e=i=>{vt.settings.steer="buttons",Fn(),po(),bn.on=!1,document.body.classList.remove("tilt"),t.textContent=i,t.hidden=!1};try{let i=window.DeviceOrientationEvent;if(!i){e("This device has no tilt sensor, so the arrow buttons stay.");return}if(typeof i.requestPermission=="function"&&await i.requestPermission()!=="granted"){e("Tilt steering was not allowed, so the arrow buttons stay.");return}bn.on=!0,bn.center=null,bn.last=0,addEventListener("deviceorientation",Qp),document.body.classList.add("tilt"),t.textContent="Hold the device the way you like to steer from; that becomes straight ahead.",t.hidden=!1,setTimeout(()=>{bn.on&&!bn.last&&e("No tilt readings arrived, so the arrow buttons are back.")},1800)}catch{e("Tilt steering is not available here, so the arrow buttons stay.")}}function mM(n){let t=It,e=t.car,i=t.st;if(t.prevP[0]=e.p[0],t.prevP[1]=e.p[1],t.prevP[2]=e.p[2],t.prevQ[0]=e.q[0],t.prevQ[1]=e.q[1],t.prevQ[2]=e.q[2],t.prevQ[3]=e.q[3],wt==="countdown"){_s(e,i,{steer:0,throttle:n.throttle,brake:1,hb:1,hold:1});return}if(wt==="done"||wt==="results"){t.bot||(t.bot=Ic(i,e,t.weather,{pace:.3}));let a=t.bot.input(e);_s(e,i,{steer:a.steer,throttle:e.fwdSpeed<6?.25:0,brake:e.fwdSpeed>8?.7:0,hb:0});return}let s=Wp(n);t.log.push(s);let r=e.s;_s(e,i,s),t.steps++,t.t=t.steps*fn,t.maxSpeed=Math.max(t.maxSpeed,e.speed),t.steps%(120/30)===0&&t.rec.push(Cc(e),e.s,[e.wheels[0].slide,e.wheels[1].slide,e.wheels[2].slide,e.wheels[3].slide]),t.steps%(120/10)===0&&t.grec.push(Cc(e),e.s),i.splits.forEach((a,o)=>{if(t.splitHit[o]||e.s<a||r>=a)return;t.splitHit[o]=!0;let l=t.t-fn*(e.s-a)/Math.max(1e-6,e.s-r);t.splitT[o]=l;let c=null;t.best&&t.best.splits&&t.best.splits[o]!=null?c=t.best.splits[o]:t.ghost&&(c=$u(t.ghost.rec,a)),t.splitMsg={title:i.loop&&(o+1)%2===0?`LAP ${(o+1)/2}`:`SPLIT ${o+1}`,t:l,delta:c!=null?l-c:null,a:3.2},wn.split(c==null||l<=c)}),e.s>=i.finishS&&r<i.finishS&&(t.finishT=t.t-fn*(e.s-i.finishS)/Math.max(1e-6,e.s-r),gM())}function gM(){let n=It;wt="done",n.doneT=0,n.grec.push(Cc(n.car),n.car.s),wn.finish(),n.msg={text:"FINISH",sub:hn(n.finishT),color:"#ffd25a",a:1};let t=n.finishT,e=n.par,i=Kp(t,e),s=vt.best[n.key],r=!s||t<s.t,a=$s();if(r){vt.best[n.key]={t:+t.toFixed(3),car:n.def.id,medal:Math.max(i,s&&s.medal||0),splits:n.splitT.map(o=>+o.toFixed(3))};try{oo.save({id:n.key,car:n.def.id,livery:vt.liv[n.def.id]|0,t,rec:n.grec.freeze(),inputs:n.log.runs.map(o=>o.slice()),weather:n.weather,assist:vt.settings.assist?.5:0})}catch{}}else i>(s.medal||0)&&(vt.best[n.key].medal=i);if(n.result={t,par:e,medal:i,isBest:r,prev:s,ptsBefore:a},vt.mode==="rally"){let o=vt.rally&&vt.rally.seed===vt.rallySeed?vt.rally:{seed:vt.rallySeed,idx:0,times:[],pars:[]};if(o.times[o.idx]=+t.toFixed(3),o.pars[o.idx]=+e.toFixed(3),o.idx++,vt.rally=o,o.idx>=4){let l=o.times.reduce((d,f)=>d+f,0),c=o.pars.reduce((d,f)=>d+f,0),h=Kp(l,c),u=vt.rallyBest[o.seed];(!u||l<u.t)&&(vt.rallyBest[o.seed]={t:+l.toFixed(3),medal:Math.max(h,u?u.medal:0)}),n.rallyDone={total:l,parT:c,medal:h}}}vt.mode==="daily"&&(n.daily=!0),n.ptsAfter=$s(),Fn(),n.replay=n.rec.freeze(),Wr(`Finished in ${hn(t)}.${i?" "+kc[i]+" medal.":""}${r&&s?" New best time.":""}`)}function um(){let n=It,t=n.result;wt="results";let e=vt.mode==="rally"&&vt.rally;Dt("#resTitle").textContent=n.rallyDone?"Rally complete":e?`Stage ${e.idx} of 4 complete`:vt.mode==="daily"?"Daily stage complete":"Stage complete";let i=n.rallyDone?n.rallyDone.total:t.t,s=n.rallyDone?n.rallyDone.medal:t.medal;Dt("#resTime").textContent=hn(i);let r=Dt("#resMedal");r.className="medal "+(kc[s]||"none"),r.textContent=s?["","B","S","G"][s]:"\u2013",r.setAttribute("aria-label",s?kc[s]+" medal":"no medal"),Dt("#resBest").textContent=n.rallyDone?`Stage times: ${vt.rally.times.map(u=>hn(u)).join(" \xB7 ")}`:t.isBest?t.prev?`New best! ${(t.prev.t-t.t).toFixed(2)} s quicker`:"First time set on this stage":`Best ${hn(t.prev.t)} (+${(t.t-t.prev.t).toFixed(2)})`,Dt("#resBest").classList.toggle("new",!!t.isBest);let a=n.rallyDone?n.rallyDone.parT:t.par;Dt("#resTargets").innerHTML=[["gold","#ffcf3f",0],["silver","#d0d6de",1],["bronze","#d98a4a",2]].map(([u,d,f])=>`<span><i style="background:${d}"></i>${hn(a*Zs[f],1)}</span>`).join("");let o=[["Top speed",Math.round(n.maxSpeed*3.6)+" km/h"],["Resets",String(n.resets)]];n.splitT.forEach((u,d)=>o.push([n.st.loop&&(d+1)%2===0?`Lap ${(d+1)/2}`:`Split ${d+1}`,hn(u)])),e&&o.push(["Rally total",hn(vt.rally.times.reduce((u,d)=>u+d,0))]),Dt("#resStats").innerHTML=o.map(([u,d])=>`<div><span>${u}</span><b>${d}</b></div>`).join("");let l=Xs.filter(u=>u.unlock>t.ptsBefore&&u.unlock<=n.ptsAfter),c=Dt("#unlock");c.hidden=!l.length,l.length&&(c.textContent=`New car unlocked: ${l.map(u=>u.maker+" "+u.name).join(", ")}!`,wn.unlock());let h=Dt("#resNext");e&&!n.rallyDone?(h.firstChild.textContent="Next stage",Dt("#resRetry").hidden=!0):n.rallyDone?(h.firstChild.textContent="New rally",Dt("#resRetry").hidden=!0):(h.firstChild.textContent="Retry",Dt("#resRetry").hidden=!0),s&&wn.medal(s),Ui(),h.focus({preventScroll:!0})}var oe={mode:vt.settings.cam|0,dir:new q(0,0,-1),init:!1,intro:0,shake:0,tv:-1,replayChase:!1,y:0},Me=new q,ze=new Rn,ke=new q,ts=new q,Gc=new q,jp=new Rn;function co(){if(wt==="replay"){oe.replayChase=!oe.replayChase;return}oe.mode=(oe.mode+1)%3,vt.settings.cam=oe.mode,Fn(),Wr(["Chase camera","Far chase camera","Bumper camera"][oe.mode])}function hf(n,t,e){let i={};return Nn(ee.st,n,t,e,i),i.h}function xM(n){let t=En.car,e=En.def,i=_e.aspect<.8,s=60,r=Gc;if(wt==="title"||wt==="garage"||wt==="paused"&&Un==="title"){let a=innerHeight<521,o=i?11.5:a?9:8.4,l=i?60:50,c=.55,h=i?.29:a?.3:.34,u=Math.sin(ao*.11)*.7+.35;ke.set(0,0,-1).applyQuaternion(ze),ke.y=0,ke.normalize();let d=ke.x*Math.cos(u)-ke.z*Math.sin(u),f=ke.x*Math.sin(u)+ke.z*Math.cos(u);_e.position.set(Me.x+d*o,Me.y+c,Me.z+f*o);let p=hf(_e.position.x,_e.position.z,t.si);_e.position.y<p+.9&&(_e.position.y=p+.9);let _=Math.atan((.5-h)*2*Math.tan(l*Math.PI/360)),m=Math.atan((_e.position.y-Me.y)/o);r.set(Me.x,_e.position.y-o*Math.tan(_+m),Me.z),s=l}else if(wt==="replay"){let a=Xe.pose.s,o=ee.tv,l=ee.st.L;if(oe.replayChase)return tm(n,i),em(n,62,Gc);let c=ee.st.loop?(a%l+l)%l:a,h=-1;for(let f=0;f<o.length;f++)if(o[f].s>=c-28){h=f;break}h<0&&(h=o.length-1);let u=o[h];_e.position.set(u.x,u.y,u.z),r.set(Me.x,Me.y+.3,Me.z);let d=_e.position.distanceTo(Me);s=Vt(2*Math.atan(5.5/d)*180/Math.PI,10,58)}else if(oe.mode===2&&wt!=="results")ke.set(0,-e.cgH+.72,-e.len/2+.2).applyQuaternion(ze).add(Me),_e.position.copy(ke),ts.set(0,-.04,-1).applyQuaternion(ze),r.copy(ke).add(ts),s=72+Math.min(8,t.speed*.12),oe.init=!1;else if(tm(n,i),s=(i?70:58)+Math.min(10,t.speed*.16),wt==="countdown"&&oe.intro<1){oe.intro=Math.min(1,oe.intro+n/2.6);let a=1-(1-oe.intro)**3,o=(1-a)*2.4,l=6+(1-a)*2;ke.set(Math.sin(o)*l,1.2+a*.9,Math.cos(o)*l).applyQuaternion(ze).add(Me),_e.position.lerp(ke,1-a)}em(n,s,r)}function tm(n,t){let e=En.car;ke.set(0,0,-1).applyQuaternion(ze),ke.y=0,ke.normalize(),ts.set(e.v[0],0,e.v[2]);let i=ts.length(),s=Gc.copy(ke);i>3&&e.fwdSpeed>0&&s.lerp(ts.normalize(),Vt(i/25,0,1)*.55).normalize(),oe.init||(oe.dir.copy(s),oe.y=Me.y,oe.init=!0),oe.dir.lerp(s,1-Math.exp(-3.4*n)).normalize();let r=oe.mode===1,a=(r?8.6:5.9)*(t?1.25:1)+Math.min(1.5,i*.02),o=r?3:2;oe.y=Pu(oe.y,Me.y,e.air>.1?3:9,n),_e.position.set(Me.x-oe.dir.x*a,oe.y+o,Me.z-oe.dir.z*a);let l=hf(_e.position.x,_e.position.z,e.si);_e.position.y<l+.9&&(_e.position.y=l+.9),Gc.set(Me.x+oe.dir.x*3.5,oe.y+.95,Me.z+oe.dir.z*3.5)}function em(n,t,e){oe.shake>0&&!oM&&(_e.position.x+=(Math.random()-.5)*oe.shake*.3,_e.position.y+=(Math.random()-.5)*oe.shake*.2),oe.shake=Math.max(0,oe.shake-n*3),_e.lookAt(e),Math.abs(_e.fov-t)>.05&&(_e.fov=Pu(_e.fov,t,4,n),_e.updateProjectionMatrix(),_i.setScale(innerHeight*lo*.5/Math.tan(_e.fov*Math.PI/360))),_e.updateMatrixWorld()}var Yn={},Xe={t:0,pose:{},rec:null,speed:1},ys=[];function Vc(n){ao+=n,Di.tick(ao);let t=En.car;if(!t||!ee)return;let e={steer:0,throttle:0,brake:0,hb:0};if(wt==="countdown"||wt==="race"||wt==="done"||wt==="results"){e=dM(n),rf&&wt==="race"&&(It.botDrv||(It.botDrv=Ic(It.st,t,It.weather)),e=It.botDrv.input(t)),It.acc+=n;let h=0;for(;It.acc>=fn&&h<10;)mM(e),It.acc-=fn,h++,wt==="done"&&It.doneT;if(h>=10&&(It.acc=0),It.alpha=It.acc/fn,wt==="countdown"){let d=Math.ceil(It.countdown-.2);It.countdown-=n;let f=Math.ceil(It.countdown-.2);f!==d&&f>=1&&f<=3&&wn.beep(!1),It.countdown<=.2&&(wt="race",wn.beep(!0),It.go=1.2,Wr("Go!"),eo(t,It.st),It.prevP=[...t.p],It.prevQ=[...t.q],It.acc=0)}if(It.go>0&&(It.go-=n),wt==="done"&&(It.doneT+=n,It.doneT>1.6&&um()),wt==="race"){t.upT>2.5&&Qc(),It.splitMsg&&(It.splitMsg.a=Math.min(1,It.splitMsg.a-n*.45)),t.hit>2.5&&(wn.hit(t.hit),oe.shake=Math.min(1,oe.shake+t.hit*.08),It.hits++);let d=t.air;It.air>.35&&d===0&&wn.land(It.air*4),It.air=d}let u=It.alpha;Me.set(It.prevP[0]+(t.p[0]-It.prevP[0])*u,It.prevP[1]+(t.p[1]-It.prevP[1])*u,It.prevP[2]+(t.p[2]-It.prevP[2])*u),jp.set(It.prevQ[0],It.prevQ[1],It.prevQ[2],It.prevQ[3]),ze.set(t.q[0],t.q[1],t.q[2],t.q[3]),ze.slerpQuaternions(jp,ze,u)}else if(wt==="replay"){Xe.t+=n*Xe.speed;let h=Xe.rec;Xe.t>h.n/h.rate+1.5&&(Xe.t=0),Zu(h,Xe.t,Xe.pose),Me.set(Xe.pose.x,Xe.pose.y,Xe.pose.z),ze.set(Xe.pose.qx,Xe.pose.qy,Xe.pose.qz,Xe.pose.qw)}else Me.set(t.p[0],t.p[1],t.p[2]),ze.set(t.q[0],t.q[1],t.q[2],t.q[3]);if(_M(qn,Me,ze,t,wt==="replay"?Xe.pose:null),Qe){let h=It&&It.ghost&&(wt==="race"||wt==="countdown"||wt==="done")?It.ghost:null;if(Qe.root.visible=!!h&&It.t<h.t+1.5&&wt!=="countdown",Qe.root.visible){Zu(h.rec,It.t,Yn),Qe.root.position.set(Yn.x,Yn.y,Yn.z),Qe.root.quaternion.set(Yn.qx,Yn.qy,Yn.qz,Yn.qw);for(let d of Qe.wheels)d.spin.rotation.x-=Yn.speed*n/Qe.def.wr,d.front&&(d.pivot.rotation.y=-Yn.steer);let u=Qe.root.position.distanceTo(Me);Qe.root.traverse(d=>{d.material&&d.material.opacity!==void 0&&(d.material.opacity=Vt((u-2)/10,.08,.3))})}}let i=wt==="race"||wt==="done"||wt==="countdown",s=0,r=0,a=0,o=0;if(i||wt==="results"){let h=Bc[xi].parts,u=It.weather==="rain";t.wheels.forEach((f,p)=>{if(!f.contact){Ys.break(p);return}let _=f.slide;_i.wheel(f,t.v,f.surf,_,t.speed,n,u&&f.surf===un,h);let m=f.surf===un?_>3:f.surf===nn||f.surf===Be||f.surf===Xn?_>1.5||t.speed>3&&f.surf===nn:_>2;Ys.add(p,f,m?Vt(_/8,.35,1):0,f.surf),f.surf===un?s+=Math.max(0,_-2):f.surf===Be||f.surf===ms||f.surf===Xn?r+=.25+_*.05:f.surf===nn||f.surf===gs?a+=.25+_*.04:f.surf===mi&&(o+=.25)});let d=o>0;if(d&&!It.wasWater&&t.speed>6){wn.splash();for(let f of t.wheels)_i.burst(f.cx,f.cy,f.cz,14,15266559,6+t.speed*.2,.4)}It.wasWater=d}_i.update(n),Ys.flush(),Zn.engine({rpm:t.rpm,red:t.def.red,thr:t.throttle,gear:t.gear,boost:t.boost,turbo:t.def.turbo,speed:t.speed,tarmacSlide:s,gravel:r,snow:a,water:o,rain:ee.weather==="rain"&&wt!=="title",on:i||wt==="results"});let l=ee.weather==="night",c=ee.weather==="fog"||ee.weather==="rain"||ee.weather==="snow";if(qn){let h=i&&t.brake>.1||wt==="countdown";qn.setLights(l?3.2:c?1.6:.5,h?2.6:l?.9:.5,l)}vs.intensity=l?90:c?22:0,Uc.intensity=l?14:ee.weather==="fog"?4:0,Uc.intensity&&Uc.position.copy(_e.position).lerp(Me,.35).add(ts.set(0,1.5,0)),vs.intensity&&(ke.set(0,.1-t.def.cgH+.65,-t.def.len/2).applyQuaternion(ze).add(Me),vs.position.copy(ke),ts.set(0,-.12,-1).applyQuaternion(ze).multiplyScalar(30).add(ke),vs.target.position.copy(ts),vs.target.updateMatrixWorld());{let h=hf(Me.x,Me.z,t.si);zr.position.set(Me.x,h+.03,Me.z);let u=Math.atan2(-2*(ze.x*ze.z+ze.w*ze.y),1-2*(ze.y*ze.y+ze.x*ze.x));zr.rotation.y=u,zr.scale.set(t.def.wid*1.5,1,t.def.len*1.25),zr.material.opacity=Vt(1-(Me.y-h-t.def.cgH)*.6,0,1)*(l?.9:.7)}if(ee.track.update(ao,It?It.car.s:-999),xM(n),Di.follow(Me,_e.position,46),ke.set(t.v[0],t.v[1],t.v[2]),$c.update(ao,_e.position,wt==="replay"?ts.set(0,0,0):ke,innerHeight*lo),ee.weather==="rain"&&oe.mode===2&&i){Math.random()<n*6&&ys.length<24&&ys.push({x:Math.random(),y:Math.random()*.8,r:3+Math.random()*6,a:.5});for(let h=ys.length-1;h>=0;h--){let u=ys[h];u.a-=n*(.12+t.speed*.01),u.y+=n*t.speed*.004,u.a<=0&&ys.splice(h,1)}}else ys.length=0}function _M(n,t,e,i,s){if(n){n.root.position.copy(t),n.root.quaternion.copy(e),n.root.visible=!(oe.mode===2&&(wt==="race"||wt==="countdown"||wt==="done"));for(let r=0;r<4;r++){let a=n.wheels[r],o=i.wheels[r];if(s){a.pivot.position.y=o.ly-i.def.travel*.55,a.spin.rotation.x-=s.speed*(1/60)/i.def.wr,a.front&&(a.pivot.rotation.y=-s.steer);continue}a.pivot.position.set(o.lx,o.ly-o.susLen,o.lz),a.spin.rotation.x=-o.rot,a.front&&(a.pivot.rotation.y=-i.steer)}}}function yM(){let n=wt==="countdown"||wt==="race"||wt==="done";if(!n||!It)return{show:!1};let t=It,e=t.car,i=t.st,s=null,r=null,a=0,o=e.s;if(wt!=="done"){let d=i.L,f=i.loop?Math.floor(Math.max(0,o)/d)*d:0,p=i.notes;for(let _=0;_<p.length*2&&!r;_++){let m=p[_%p.length],x=m.s+(i.loop?f+Math.floor(_/p.length)*d:0);if(!i.loop&&_>=p.length)break;x+(m.crest?0:Math.min(25,m.len*.5))<o||(s?r=m:(s=m,a=Math.max(0,x-o)))}}let l=null,c=null,h=null;t.ghost&&wt!=="countdown"&&(e.s>i.startS+5&&(l=t.t-$u(t.ghost.rec,e.s)),Qe&&Qe.root.visible&&(c=[Yn.x,Yn.z],h=(Yn.s-i.startS)/i.raceLen));let u=i.loop?Math.min(i.laps,Math.max(1,e.lap+1)):0;return{show:n,t:wt==="done"?t.finishT:t.t,delta:wt==="done"?null:l,stageLabel:`${t.spec.name} \xB7 ${Pi[t.weather].name}`,note:s,note2:r,noteDist:a,speed:Math.abs(e.fwdSpeed)*3.6,gear:e.gear,rpmK:(e.rpm-e.def.idle)/(e.def.red-e.def.idle),car:[Me.x,Me.z],ghost:c,progress:(e.s-i.startS)/i.raceLen,ghostProgress:h,splits:i.splits.map(d=>(d-i.startS)/i.raceLen),lapText:i.loop?`LAP ${u}/${i.laps}`:"",countdown:wt==="countdown"?Math.ceil(t.countdown-.2):t.go>0?0:null,split:t.splitMsg,msg:wt==="done"?t.msg:e.upT>.8||vM()?{text:"PRESS R TO RESET",size:20,sub:Vr?"or tap the reset button":"",color:"#ffd25a"}:null,touch:Vr&&(wt==="race"||wt==="countdown"),topPad:62,narrow:innerWidth<640,hideMap:innerWidth<380,drops:ys.length?ys:null}}var Wc=0;function vM(){return Wc>3}var ho=!1,nf=0,kr=0,ju=0,Dc=0,ro=0,Nc=0,sf=0,Fc=0,rf=!1;function Xc(){dn.info.reset(),dn.render($n,_e),cf.draw(yM())}function fm(n){if(kr=0,!ho)return;let t=n-(nf||n),e=Math.min(.05,t/1e3);nf=n,fM(),wt==="race"&&En.car&&(Wc=En.car.speed<1&&(qe.up||Ni.gas||Pn.thr>.5)?Wc+e:0),Vc(e),Xc(),++ju===2&&es&&es.ready&&es.ready(),!Jp&&xi<3&&ju>3&&(Nc=t>100?Nc+1:0,Nc>=3&&(xi++,zc(),Nc=0,Dc=0,ro=0)),!Jp&&xi<3&&ju>60&&(Dc+=e,ro++,ro>=120&&(Dc/ro>1/45&&(xi++,zc()),Dc=0,ro=0)),sf+=e,Fc++,kr=requestAnimationFrame(fm)}function fo(){ho||(ho=!0,nf=0,kr=requestAnimationFrame(fm))}function af(){ho=!1,kr&&cancelAnimationFrame(kr),kr=0}var Un=null,of=!1;function qr(n=!0){if(wt!=="paused"){Un=wt,wt="paused",af(),Zn.silence(),Zn.suspend(),qe.up=qe.down=qe.left=qe.right=qe.hb=0;for(let t in Ni)Ni[t]=0;n&&(Un==="race"||Un==="countdown"||Un==="done")&&(Dt("#pause").hidden=!1,Dt("#topbar").hidden=!0,Dt("#touch").hidden=!0,Dt("#resume").focus({preventScroll:!0}))}}function Ss(){wt!=="paused"||document.hidden||of||Dt("#help").open||Dt("#settings").open||(wt=Un,Dt("#pause").hidden=!0,Zn.resume(),Ui(),fo())}if(es)try{es.onPause(()=>{of=!0,qr()}),es.onResume(()=>{of=!1,Un!=="race"&&Un!=="countdown"&&Ss()})}catch{}Zn.setBlocked(()=>wt==="paused");document.addEventListener("visibilitychange",()=>{document.hidden?qr():Un!=="race"&&Un!=="countdown"&&Ss()});var Vr=Zc;function uf(){document.body.classList.toggle("touch",Vr),document.body.classList.toggle("tilt",bn.on)}function Ui(){let n=wt==="race"||wt==="countdown"||wt==="done";Dt("#title").hidden=wt!=="title",Dt("#garage").hidden=wt!=="garage",Dt("#results").hidden=wt!=="results",Dt("#topbar").hidden=!n,Dt("#touch").hidden=!(n&&Vr),Dt("#replayBar").hidden=wt!=="replay",wt!=="paused"&&(Dt("#pause").hidden=!0),wt==="title"&&qc()}function qc(){for(let o of document.querySelectorAll("[data-mode]"))o.setAttribute("aria-pressed",String(o.dataset.mode===vt.mode));let n=Js(),t=Xr(n),e=Qi(vt.car),i=vt.rally&&vt.rally.seed===vt.rallySeed?vt.rally:null,s=Dt("#stLbl");vt.mode==="trial"?s.innerHTML=`${n.name}<small>${vt.sel<gi.length?"Classic "+(vt.sel+1)+" of "+gi.length+" \xB7 "+xs[n.biome].name:"Random stage \xB7 seed "+vt.seed}</small>`:vt.mode==="rally"?s.innerHTML=`Rally ${vt.rallySeed}<small>Stage ${i?Math.min(4,i.idx+1):1} of 4 \xB7 ${n.name}</small>`:s.innerHTML=`${n.name}<small>${xs[n.biome].name} \xB7 same for everyone today</small>`,Dt("#stPrev").disabled=vt.mode==="daily",Dt("#stNext").disabled=vt.mode==="daily",Dt("#stPrev").setAttribute("aria-label",vt.mode==="rally"?"Previous rally":"Previous stage"),Dt("#stNext").setAttribute("aria-label",vt.mode==="rally"?"Next rally":"Next stage"),Dt("#wxLbl").innerHTML=`${Pi[t].name}<small>${$a[n.surface??0].name}</small>`,Dt("#wxPrev").disabled=Dt("#wxNext").disabled=vt.mode!=="trial",Dt("#carLbl").textContent=`${e.maker} ${e.name}`,Dt("#ptsAmt").textContent=$s();let r=vt.best[lm(n,t)],a="";if(ee&&ee.key===n.id+":"+t){let o=cm(e);a=(r?`Best <b>${hn(r.t)}</b>${r.medal?` <span class="m">\u2605 ${kc[r.medal]}</span>`:""} \xB7 `:"")+`Gold ${hn(o*Zs[0],1)} \xB7 Silver ${hn(o*Zs[1],1)} \xB7 Bronze ${hn(o*Zs[2],1)}`,vt.mode==="rally"&&i&&i.idx>0&&i.idx<4&&(a=`Rally time so far <b>${hn(i.times.reduce((l,c)=>l+c,0))}</b> \xB7 `+a)}Dt("#info").innerHTML=a,Dt("#play").firstChild.textContent=vt.mode==="rally"&&i&&i.idx>0&&i.idx<4?"Continue":"Race"}var nm=0;function ff(){clearTimeout(nm),qc(),nm=setTimeout(()=>{if(wt!=="title"&&wt!=="garage")return;let n=Js();Jc(n,Xr(n)),Gr(),Kc(),qc()},180)}function Kc(){let n=ee.st,t=En.car;Fr(t,n,n.loop?6:n.startS+8);for(let e=0;e<60;e++)_s(t,n,{steer:0,throttle:0,brake:1,hb:1,hold:1});It=null,oe.init=!1}for(let n of document.querySelectorAll("[data-mode]"))n.addEventListener("click",()=>{vt.mode=n.dataset.mode,Fn(),wn.click(),ff()});Dt("#stPrev").addEventListener("click",()=>dm(-1));Dt("#stNext").addEventListener("click",()=>dm(1));function dm(n){wn.click(),vt.mode==="trial"?(vt.sel=(vt.sel+n+gi.length+1)%(gi.length+1),vt.sel===gi.length&&n>0&&Ke.get("seenRandom",0)&&(vt.seed=vt.seed%9999+1),Ke.set("seenRandom",1)):vt.mode==="rally"&&(vt.rallySeed=Math.max(1,vt.rallySeed+n),vt.rally&&vt.rally.seed!==vt.rallySeed&&(vt.rally=null)),Fn(),ff()}Dt("#wxPrev").addEventListener("click",()=>pm(-1));Dt("#wxNext").addEventListener("click",()=>pm(1));function pm(n){if(vt.mode!=="trial")return;let t=Js(),e=Qa(t.biome),i=e.indexOf(Xr(t));vt.wx[t.id]=e[(i+n+e.length)%e.length],Fn(),wn.click(),ff()}Dt("#play").addEventListener("click",()=>Ms());Dt("#resNext").addEventListener("click",()=>{vt.mode==="rally"&&It&&It.rallyDone&&(vt.rallySeed++,vt.rally=null,Fn()),Ms()});Dt("#resRetry").addEventListener("click",()=>Ms());Dt("#resMenu").addEventListener("click",Yc);Dt("#resReplay").addEventListener("click",mm);Dt("#replayExit").addEventListener("click",df);Dt("#replayCam").addEventListener("click",()=>{oe.replayChase=!oe.replayChase});Dt("#resume").addEventListener("click",Ss);Dt("#restart").addEventListener("click",()=>{Dt("#pause").hidden=!0,wt=Un,vt.mode==="rally"&&It&&It.result,Ms()});Dt("#quit").addEventListener("click",()=>{Dt("#pause").hidden=!0,wt=Un,Yc()});Dt("#pauseBtn").addEventListener("click",()=>qr());Dt("#camBtn").addEventListener("click",()=>{co(),uo.focus({preventScroll:!0})});Dt("#resetBtn").addEventListener("click",()=>{Qc(),uo.focus({preventScroll:!0})});function Qc(){if(!(wt!=="race"||!It)){Rc(It.car,It.st),It.prevP=[...It.car.p],It.prevQ=[...It.car.q],It.resets++;for(let n=0;n<4;n++)Ys.break(n);wn.reset(),oe.init=!1,Wc=0}}function Yc(){wt="title",Qe&&(Qe.root.visible=!1);let n=Js();Jc(n,Xr(n)),Gr(),Kc(),Zn.silence(),Ui(),fo(),Dt("#play").focus({preventScroll:!0})}function mm(){!It||!It.replay||It.replay.n<2||(Xe.rec=It.replay,Xe.t=0,oe.replayChase=!1,wt="replay",Ui(),Zn.silence(),Wr("Replay. Press C to change camera, Escape or Enter to leave."))}function df(){wt==="replay"&&(wt="results",Ui(),Dt("#resNext").focus({preventScroll:!0}))}function gm(){wt="garage",lf(),Ui(),(document.querySelector(".car[aria-pressed=true]")||Dt("#garageDone")).focus({preventScroll:!0})}function pf(){wt="title",Ui(),Dt("#garageBtn").focus({preventScroll:!0})}function lf(){let n=$s(),t=Dt("#cars");t.replaceChildren();for(let s of Xs){let r=document.createElement("button");r.type="button",r.className="btn car"+(n>=s.unlock?"":" locked"),r.setAttribute("aria-pressed",String(s.id===vt.car));let a=Object.entries(s.stats).map(([o,l])=>`<span>${o}</span><span class="bar"><i style="width:${l*20}%"></i></span>`).join("");r.innerHTML=`<small>${s.maker}</small><b>${s.name}</b><small>${n>=s.unlock?{fwd:"Front-wheel drive",rwd:"Rear-wheel drive",awd:"Four-wheel drive"}[s.drive]:"\u{1F512} "+s.unlock+" medal points"}</small><span class="bars">${a}</span>`,r.setAttribute("aria-label",`${s.maker} ${s.name}${n>=s.unlock?"":", locked: earn "+s.unlock+" medal points"}`),r.addEventListener("click",()=>{if(n<s.unlock){Dt("#carBlurb").textContent=`Locked. Earn ${s.unlock} medal points to drive the ${s.name} (you have ${n}). ${s.blurb}`,wn.click();return}vt.car=s.id,Fn(),wn.click(),Gr(),Kc(),lf()}),t.append(r)}let e=Qi(vt.car);Dt("#carBlurb").textContent=e.blurb;let i=Dt("#liveries");i.replaceChildren(),(Xu[e.id]||[0]).forEach((s,r)=>{let a=Lc[s],o=document.createElement("button");o.type="button",o.className="btn sw",o.style.background=`linear-gradient(135deg, ${a.base} 55%, ${a.a} 55% 75%, ${a.b} 75%)`,o.setAttribute("aria-label",a.name+" livery"),o.setAttribute("aria-pressed",String((vt.liv[e.id]|0)===r)),o.title=a.name,o.addEventListener("click",()=>{vt.liv[e.id]=r,Fn(),Gr(),lf(),wn.click(),Wr(a.name+" livery")}),i.append(o)})}Dt("#garageBtn").addEventListener("click",gm);Dt("#garageDone").addEventListener("click",()=>{pf(),qc()});var yi=Dt("#settings");function po(){for(let n of yi.querySelectorAll("[data-steer]"))n.setAttribute("aria-pressed",String(n.dataset.steer===vt.settings.steer));for(let n of yi.querySelectorAll("[data-assist]"))n.setAttribute("aria-pressed",String(+n.dataset.assist==(vt.settings.assist?1:0)));for(let n of yi.querySelectorAll("[data-ghost]"))n.setAttribute("aria-pressed",String(+n.dataset.ghost==(vt.settings.ghost?1:0)))}for(let n of yi.querySelectorAll("[data-steer]"))n.addEventListener("click",()=>{vt.settings.steer=n.dataset.steer,Fn(),po(),pM(n.dataset.steer==="tilt")});for(let n of yi.querySelectorAll("[data-assist]"))n.addEventListener("click",()=>{vt.settings.assist=+n.dataset.assist,Fn(),po(),En.car&&ee&&Or(En.car,ee.weather,vt.settings.assist?.5:0)});for(let n of yi.querySelectorAll("[data-ghost]"))n.addEventListener("click",()=>{vt.settings.ghost=+n.dataset.ghost,Fn(),po()});Dt("#setBtn").addEventListener("click",()=>{po(),yi.showModal?yi.showModal():yi.setAttribute("open",""),Dt("#setTitle").focus()});Dt("#setClose").addEventListener("click",()=>yi.close());var xm=document.querySelectorAll("[data-mute]");function mf(){for(let n of xm)n.setAttribute("aria-pressed",String(Zn.muted)),n.setAttribute("aria-label","Mute sound")}for(let n of xm)n.addEventListener("click",()=>{Zn.setMuted(!Zn.muted),mf()});mf();var Hr=Dt("#help");Dt("#helpBtn").addEventListener("click",()=>{Hr.showModal?Hr.showModal():Hr.setAttribute("open",""),Dt("#helpTitle").focus()});Dt("#helpClose").addEventListener("click",()=>Hr.close());Hr.addEventListener("close",()=>{wt==="paused"&&Un!=="race"&&Un!=="countdown"&&Ss()});addEventListener("keydown",n=>{if(Hr.open||yi.open)return;if(wt==="garage"){n.key==="Escape"&&pf();return}if(wt==="replay"){n.key==="Escape"||n.key==="Enter"?(n.preventDefault(),df()):(n.key==="c"||n.key==="C")&&co();return}let t=hm[n.key];if(t){if(wt!=="title"&&wt!=="results")n.preventDefault();else if(n.target.tagName==="BUTTON"&&(t==="left"||t==="right"||t==="up"||t==="down"))return;qe[t]=1;return}if(n.key===" "||n.code==="Space"){if(n.target.tagName==="BUTTON"&&wt!=="race"&&wt!=="countdown")return;n.preventDefault(),qe.hb=1;return}if((n.key==="c"||n.key==="C")&&!n.repeat){co();return}if((n.key==="r"||n.key==="R")&&!n.repeat){Qc();return}if((n.key==="p"||n.key==="P"||n.key==="Escape")&&!n.repeat){wt==="race"||wt==="countdown"||wt==="done"?qr():wt==="paused"&&Ss();return}if((n.key==="m"||n.key==="M")&&!n.repeat){Zn.setMuted(!Zn.muted),mf();return}n.key==="Enter"&&n.target.tagName!=="BUTTON"&&(wt==="title"?Ms():wt==="paused"?Ss():wt==="results"&&Dt("#resNext").click())});addEventListener("keyup",n=>{let t=hm[n.key];t&&(qe[t]=0),(n.key===" "||n.code==="Space")&&(qe.hb=0)});addEventListener("blur",()=>{qe.up=qe.down=qe.left=qe.right=qe.hb=0});for(let[n,t]of[["#tL","left"],["#tR","right"],["#tGas","gas"],["#tBrake","brake"],["#tHb","hb"]]){let e=Dt(n),i=r=>{r.preventDefault(),Ni[t]=1,e.classList.add("on");try{e.setPointerCapture(r.pointerId)}catch{}},s=()=>{Ni[t]=0,e.classList.remove("on")};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),e.addEventListener("lostpointercapture",s)}addEventListener("pointerdown",n=>{n.pointerType==="touch"&&!Vr&&(Vr=!0,uf(),(wt==="race"||wt==="countdown")&&Ui())},!0);uo.addEventListener("contextmenu",n=>n.preventDefault());Zc&&(Dt("#keys").textContent="Steer on the left, gas and brake on the right. Tilt steering is in Settings.");{let n=Js();Jc(n,Xr(n)),Gr(),Kc()}zc();uf();Ui();vt.settings.steer==="tilt"&&(vt.settings.steer="buttons");Vc(.016);dn.compile($n,_e);fo();if(aM){let n=e=>typeof e=="string"?e.startsWith("d-")?Tc(e.slice(2)):gi.find(i=>i.id===e):e&&e.seed!==void 0?e:Ka(e|0),t=()=>{let e=En.car,i=It;return{state:wt,quality:xi,mode:vt.mode,stage:ee&&ee.spec.id,weather:ee&&ee.weather,car:vt.car,t:i?+i.t.toFixed(3):0,finishT:i?+i.finishT.toFixed(3):0,s:e?+e.s.toFixed(1):0,speed:e?+(e.speed*3.6).toFixed(0):0,gear:e&&e.gear,resets:i?i.resets:0,nan:e?e.nan:0,medal:i&&i.result?i.result.medal:null,points:$s(),particles:_i.alive,skids:Ys.count,x:e&&+e.p[0].toFixed(2),y:e&&+e.p[1].toFixed(2),z:e&&+e.p[2].toFixed(2),finite:e?e.p.every(isFinite)&&e.v.every(isFinite):!0}};window.__rs={snap:t,CARS:Xs,CLASSICS:gi,stageWeathers:Qa,dailySpec:Tc,todayKey:Uu,seededSpec:Ka,rallySpecs:om,stage(e){let i=ja(n(e));return{id:i.id,N:i.N,L:i.L,notes:i.notes.length,attempts:i.attempts,clearance:i.clearance,loop:i.loop,laps:i.laps,biome:i.biome,surf:i.surf0,sample:i.notes.slice(0,6).map(s=>s.text),hash:Array.from(i.x.filter((s,r)=>r%50===0)).map(s=>s.toFixed(2)).join(",")}},simulate(e,i="wren",s,r={}){let a=n(e),o=ja(a),l=Qi(i),c=s||a.weather,h=Vu(o,l,c,r);return{id:a.id,weather:c,car:i,t:+h.t.toFixed(3),finished:h.finished,resets:h.resets,nan:h.nan,par:+zu(o,l,c).toFixed(2),maxD:+h.maxD.toFixed(2),maxOut:+h.maxOut.toFixed(2),avgKmh:+(h.avgV*3.6).toFixed(1),surfaces:h.surfaces,maxAir:+h.maxAir.toFixed(2),final:h.car.p.map(u=>+u.toFixed(4)),steps:h.steps,finite:h.car.p.every(isFinite)}},replayInputs(e,i,s,r,a=.5){let o=n(e),l=ja(o),c=Qi(i),h=Vu(l,c,s,{inputs:qp(r),assist:a,limit:900});return{t:h.t,finished:h.finished,final:h.car.p.slice(),steps:h.steps}},setMode(e,i={}){return vt.mode=e,i.sel!==void 0&&(vt.sel=i.sel),i.seed!==void 0&&(vt.seed=i.seed),i.rallySeed!==void 0&&(vt.rallySeed=i.rallySeed,vt.rally=null),i.car&&(vt.car=i.car),i.weather&&(vt.wx[Js().id]=i.weather),Fn(),Yc(),t()},start(e={}){return e.mode&&this.setMode(e.mode,e),Ms(),e.skipCountdown&&(It.countdown=.21),t()},step(e,i,s){af();let r=Math.round(e*60);rf=i==="bot";for(let a=0;a<r&&!(wt==="paused"||(Hc=i&&i!=="bot"?i:null,Vc(1/60),wt==="results"&&!(i&&i.keepGoing)));a++);return Hc=null,rf=!1,s||Xc(),t()},lastRun(){return It?{t:It.finishT,key:It.key,runs:It.log.runs.map(e=>e.slice()),car:It.def.id,weather:It.weather,spec:It.spec,ghostN:It.grec.n,assist:vt.settings.assist?.5:0}:null},ghost(e){let i=oo.load(e);return i?{t:i.t,car:i.car,n:i.rec.n,inputs:i.inputs?i.inputs.length:0,first:[i.rec.data[0],i.rec.data[1],i.rec.data[2]],lastS:i.rec.data[(i.rec.n-1)*i.rec.stride+9],runs:i.inputs,weather:i.weather,assist:i.assist}:null},ghostList:()=>oo.list(),best:()=>vt.best,points:$s,unlocked:()=>Xs.filter(e=>am(e)).map(e=>e.id),addBest(e,i,s){vt.best[e]={t:i,car:"wren",medal:s},Fn()},resetSave(){for(let e of["best","rally","rallyBest","car","liv","ghosts"])Ke.del(e);for(let e of oo.list())Ke.del("ghost:"+e.id)},toTitle:Yc,showResults:()=>um(),startReplay:mm,endReplay:df,openGarage:gm,closeGarage:pf,cycleCam:co,pause:qr,resume:Ss,replayStep(e){af();for(let i=0;i<Math.round(e*60);i++)Vc(1/60);return Xc(),{t:Xe.t,s:Xe.pose.s}},setCam(e){oe.mode=e},setQuality(e){xi=e,zc()},fps(){let e=Fc?Fc/sf:0;return sf=0,Fc=0,e},resume2(){fo()},info(){let e=dn.info.render;return{calls:e.calls,triangles:e.triangles,geometries:dn.info.memory.geometries,textures:dn.info.memory.textures,programs:dn.info.programs?dn.info.programs.length:0}},get state(){return wt},get race(){return It},get quality(){return xi},encodeGhost:Ju,decodeGhost:Ku,scene:$n,fx:_i,env:Di,precip:$c,get cur(){return ee}}}})();
