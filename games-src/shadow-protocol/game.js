"use strict";(()=>{var tu=0,ic=1,nu=2;var zi=1,iu=2,Ns=3,bi=0,$t=1,En=2,Hi=0,Us=1,Rr=2,sc=3,rc=4,su=5;var Gi=100,ru=101,au=102,ou=103,lu=104,cu=200,hu=201,uu=202,du=203,ac=204,oc=205,fu=206,pu=207,mu=208,gu=209,xu=210,_u=211,yu=212,vu=213,Mu=214,Ra=0,Ca=1,Ia=2,vs=3,Pa=4,La=5,Da=6,Na=7,oo=0,Su=1,bu=2,Wn=0,lc=1,cc=2,hc=3,uc=4,dc=5,fc=6,pc=7;var mc=300,Vi=301,Fs=302,lo=303,co=304,Ua=1e3,zn=1001,Fa=1002,Xt=1003,Eu=1004;var Cr=1005;var ln=1006,ho=1007;var ai=1008;var dn=1009,gc=1010,xc=1011,Os=1012,uo=1013,Un=1014,Tn=1015,Fn=1016,fo=1017,po=1018,Wi=1020,_c=35902,yc=35899,vc=1021,Mc=1022,On=1023,ii=1026,oi=1027,mo=1028,go=1029,Ei=1030,xo=1031;var _o=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,yo=35840,vo=35841,Mo=35842,So=35843,bo=36196,Eo=37492,To=37496,wo=37488,Ao=37489,Nr=37490,Ro=37491,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,ko=37818,zo=37819,Ho=37820,Go=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Ur=36285,Zo=36286;var sr=2300,Oa=2301,wa=2302,Zl=2303,$l=2400,Jl=2401,Kl=2402;var Tu=3200;var Fr=0,wu=1,li="",Wt="srgb",rr="srgb-linear",ar="linear",yt="srgb";var Aa=7680;var Au=519,Ru=512,Cu=513,Iu=514,Sc=515,Pu=516,Lu=517,bc=518,Ec=519,Tc=35044;var wc="300 es",vn=2e3,Ms=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Du(){let i=or("canvas");return i.style.display="block",i}var bh={},Ss=null;function lr(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function Nu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Nu(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Nu(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in bh||(bh[e]=!0,je(...i))}function Uu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fu={[Ra]:Ra,[Ia]:Da,[Pa]:Pa,[vs]:La,[Ca]:Ca,[Da]:Ia,[Na]:Na,[La]:vs},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,Ba=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function gf(i,e){return(i%e+e)%e}function Tl(i,e,t){return(1-t)*i+t*e}function Ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bu(i,e){if(e.constructor===Float32Array)return i;let t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ku(i,e){if(e.constructor===Float32Array)return i;let t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pc=class Pc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pc.prototype.isVector2=!0;var et=Pc,Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],g=n[s+3],l=r[a+0],x=r[a+1],m=r[a+2],S=r[a+3];if(g!==S||c!==l||h!==x||u!==m){let p=c*l+h*x+u*m+g*S;p<0&&(l=-l,x=-x,m=-m,S=-S,p=-p);let f=1-o;if(p<.9995){let M=Math.acos(p),A=Math.sin(M);f=Math.sin(f*M)/A,o=Math.sin(o*M)/A,c=c*f+l*o,h=h*f+x*o,u=u*f+m*o,g=g*f+S*o}else{c=c*f+l*o,h=h*f+x*o,u=u*f+m*o,g=g*f+S*o;let M=1/Math.sqrt(c*c+h*h+u*u+g*g);c*=M,h*=M,u*=M,g*=M}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],g=r[a],l=r[a+1],x=r[a+2],m=r[a+3];return e[t]=o*m+u*g+c*x-h*l,e[t+1]=c*m+u*l+h*g-o*x,e[t+2]=h*m+u*x+o*l-c*g,e[t+3]=u*m-o*g-c*l-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),g=o(r/2),l=c(n/2),x=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=l*u*g+h*x*m,this._y=h*x*g-l*u*m,this._z=h*u*m+l*x*g,this._w=h*u*g-l*x*m;break;case"YXZ":this._x=l*u*g+h*x*m,this._y=h*x*g-l*u*m,this._z=h*u*m-l*x*g,this._w=h*u*g+l*x*m;break;case"ZXY":this._x=l*u*g-h*x*m,this._y=h*x*g+l*u*m,this._z=h*u*m+l*x*g,this._w=h*u*g-l*x*m;break;case"ZYX":this._x=l*u*g-h*x*m,this._y=h*x*g+l*u*m,this._z=h*u*m-l*x*g,this._w=h*u*g+l*x*m;break;case"YZX":this._x=l*u*g+h*x*m,this._y=h*x*g+l*u*m,this._z=h*u*m-l*x*g,this._w=h*u*g-l*x*m;break;case"XZY":this._x=l*u*g-h*x*m,this._y=h*x*g-l*u*m,this._z=h*u*m+l*x*g,this._w=h*u*g+l*x*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],u=t[6],g=t[10],l=n+o+g;if(l>0){let x=.5/Math.sqrt(l+1);this._w=.25/x,this._x=(u-c)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(n>o&&n>g){let x=2*Math.sqrt(1+n-o-g);this._w=(u-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(o>g){let x=2*Math.sqrt(1+o-n-g);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+u)/x}else{let x=2*Math.sqrt(1+g-n-o);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(c+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);c=Math.sin(c*h)/u,t=Math.sin(t*h)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),u=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+c*h+a*g-o*u,this.y=n+c*u+o*h-r*g,this.z=s+c*g+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var $=Lc,wl=new $,Eh=new Mn,Dc=class Dc{constructor(e,t,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],g=n[7],l=n[2],x=n[5],m=n[8],S=s[0],p=s[3],f=s[6],M=s[1],A=s[4],b=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*S+o*M+c*R,r[3]=a*p+o*A+c*w,r[6]=a*f+o*b+c*_,r[1]=h*S+u*M+g*R,r[4]=h*p+u*A+g*w,r[7]=h*f+u*b+g*_,r[2]=l*S+x*M+m*R,r[5]=l*p+x*A+m*w,r[8]=l*f+x*b+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],g=u*a-o*h,l=o*c-u*r,x=h*r-a*c,m=t*g+n*l+s*x;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=g*S,e[1]=(s*h-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=l*S,e[4]=(u*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=x*S,e[7]=(n*c-h*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Al.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dc.prototype.isMatrix3=!0;var nt=Dc,Al=new nt,Th=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xf(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Th,fromXYZ:wh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var ct=xf();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=or("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_f=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rl(s[a].image)):r.push(Rl(s[a]))}else r=Rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var yf=0,Cl=new $,cn=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=ln,a=ai,o=On,c=dn,h=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xi(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ua:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ua:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=mc;cn.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],g=c[8],l=c[1],x=c[5],m=c[9],S=c[2],p=c[6],f=c[10];if(Math.abs(u-l)<.01&&Math.abs(g-S)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+l)<.1&&Math.abs(g+S)<.1&&Math.abs(m+p)<.1&&Math.abs(h+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,b=(x+1)/2,R=(f+1)/2,w=(u+l)/4,_=(g+S)/4,E=(m+p)/4;return A>b&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=_/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(g-S)*(g-S)+(l-u)*(l-u));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(g-S)/M,this.z=(l-u)/M,this.w=Math.acos((h+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var At=Nc,za=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ao=class ao{constructor(e,t,n,s,r,a,o,c,h,u,g,l,x,m,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,u,g,l,x,m,S,p)}set(e,t,n,s,r,a,o,c,h,u,g,l,x,m,S,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=h,f[6]=u,f[10]=g,f[14]=l,f[3]=x,f[7]=m,f[11]=S,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let l=a*u,x=a*g,m=o*u,S=o*g;t[0]=c*u,t[4]=-c*g,t[8]=h,t[1]=x+m*h,t[5]=l-S*h,t[9]=-o*c,t[2]=S-l*h,t[6]=m+x*h,t[10]=a*c}else if(e.order==="YXZ"){let l=c*u,x=c*g,m=h*u,S=h*g;t[0]=l+S*o,t[4]=m*o-x,t[8]=a*h,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=x*o-m,t[6]=S+l*o,t[10]=a*c}else if(e.order==="ZXY"){let l=c*u,x=c*g,m=h*u,S=h*g;t[0]=l-S*o,t[4]=-a*g,t[8]=m+x*o,t[1]=x+m*o,t[5]=a*u,t[9]=S-l*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let l=a*u,x=a*g,m=o*u,S=o*g;t[0]=c*u,t[4]=m*h-x,t[8]=l*h+S,t[1]=c*g,t[5]=S*h+l,t[9]=x*h-m,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let l=a*c,x=a*h,m=o*c,S=o*h;t[0]=c*u,t[4]=S-l*g,t[8]=m*g+x,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=x*g+m,t[10]=l-S*g}else if(e.order==="XZY"){let l=a*c,x=a*h,m=o*c,S=o*h;t[0]=c*u,t[4]=-g,t[8]=h*u,t[1]=l*g+S,t[5]=a*u,t[9]=x*g-m,t[2]=m*g-x,t[6]=o*u,t[10]=S*g+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vf,e,Mf)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),fi.crossVectors(n,fn),fi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),fi.crossVectors(n,fn)),fi.normalize(),ea.crossVectors(fn,fi),s[0]=fi.x,s[4]=ea.x,s[8]=fn.x,s[1]=fi.y,s[5]=ea.y,s[9]=fn.y,s[2]=fi.z,s[6]=ea.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],g=n[5],l=n[9],x=n[13],m=n[2],S=n[6],p=n[10],f=n[14],M=n[3],A=n[7],b=n[11],R=n[15],w=s[0],_=s[4],E=s[8],P=s[12],C=s[1],U=s[5],z=s[9],D=s[13],y=s[2],V=s[6],B=s[10],H=s[14],G=s[3],X=s[7],Q=s[11],te=s[15];return r[0]=a*w+o*C+c*y+h*G,r[4]=a*_+o*U+c*V+h*X,r[8]=a*E+o*z+c*B+h*Q,r[12]=a*P+o*D+c*H+h*te,r[1]=u*w+g*C+l*y+x*G,r[5]=u*_+g*U+l*V+x*X,r[9]=u*E+g*z+l*B+x*Q,r[13]=u*P+g*D+l*H+x*te,r[2]=m*w+S*C+p*y+f*G,r[6]=m*_+S*U+p*V+f*X,r[10]=m*E+S*z+p*B+f*Q,r[14]=m*P+S*D+p*H+f*te,r[3]=M*w+A*C+b*y+R*G,r[7]=M*_+A*U+b*V+R*X,r[11]=M*E+A*z+b*B+R*Q,r[15]=M*P+A*D+b*H+R*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],u=e[2],g=e[6],l=e[10],x=e[14],m=e[3],S=e[7],p=e[11],f=e[15],M=c*x-h*l,A=o*x-h*g,b=o*l-c*g,R=a*x-h*u,w=a*l-c*u,_=a*g-o*u;return t*(S*M-p*A+f*b)-n*(m*M-p*R+f*w)+s*(m*A-S*R+f*_)-r*(m*b-S*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-n*(r*u-o*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],u=e[8],g=e[9],l=e[10],x=e[11],m=e[12],S=e[13],p=e[14],f=e[15],M=t*o-n*a,A=t*c-s*a,b=t*h-r*a,R=n*c-s*o,w=n*h-r*o,_=s*h-r*c,E=u*S-g*m,P=u*p-l*m,C=u*f-x*m,U=g*p-l*S,z=g*f-x*S,D=l*f-x*p,y=M*D-A*z+b*U+R*C-w*P+_*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/y;return e[0]=(o*D-c*z+h*U)*V,e[1]=(s*z-n*D-r*U)*V,e[2]=(S*_-p*w+f*R)*V,e[3]=(l*w-g*_-x*R)*V,e[4]=(c*C-a*D-h*P)*V,e[5]=(t*D-s*C+r*P)*V,e[6]=(p*b-m*_-f*A)*V,e[7]=(u*_-l*b+x*A)*V,e[8]=(a*z-o*C+h*E)*V,e[9]=(n*C-t*z-r*E)*V,e[10]=(m*w-S*b+f*M)*V,e[11]=(g*b-u*w-x*M)*V,e[12]=(o*P-a*U-c*E)*V,e[13]=(t*U-n*P+s*E)*V,e[14]=(S*A-m*R-p*M)*V,e[15]=(u*R-g*A+l*M)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,u=a+a,g=o+o,l=r*h,x=r*u,m=r*g,S=a*u,p=a*g,f=o*g,M=c*h,A=c*u,b=c*g,R=n.x,w=n.y,_=n.z;return s[0]=(1-(S+f))*R,s[1]=(x+b)*R,s[2]=(m-A)*R,s[3]=0,s[4]=(x-b)*w,s[5]=(1-(l+f))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(m+A)*_,s[9]=(p-M)*_,s[10]=(1-(l+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),c=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let h=1/a,u=1/o,g=1/c;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=g,Cn.elements[9]*=g,Cn.elements[10]*=g,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=vn,c=!1){let h=this.elements,u=2*r/(t-e),g=2*r/(n-s),l=(t+e)/(t-e),x=(n+s)/(n-s),m,S;if(c)m=r/(a-r),S=a*r/(a-r);else if(o===vn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ms)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=g,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vn,c=!1){let h=this.elements,u=2/(t-e),g=2/(n-s),l=-(t+e)/(t-e),x=-(n+s)/(n-s),m,S;if(c)m=1/(a-r),S=a/(a-r);else if(o===vn)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ms)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=g,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=m,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ao.prototype.isMatrix4=!0;var mt=ao,ns=new $,Cn=new mt,vf=new $(0,0,0),Mf=new $(1,1,1),fi=new $,ea=new $,fn=new $,Ah=new mt,Rh=new Mn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],g=s[2],l=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(l,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sf=0,Ch=new $,is=new Mn,Jn=new mt,ta=new $,Ys=new $,bf=new $,Ef=new Mn,Ih=new $(1,0,0),Ph=new $(0,1,0),Lh=new $(0,0,1),Dh={type:"added"},Tf={type:"removed"},ss={type:"childadded",child:null},Il={type:"childremoved",child:null},Ut=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Sn,n=new Mn,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new nt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ys,ta,this.up):Jn.lookAt(ta,Ys,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),ss.child=e,this.dispatchEvent(ss),ss.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tf),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,bf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let g=c[h];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),u=a(e.images),g=a(e.shapes),l=a(e.skeletons),x=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),l.length>0&&(n.skeletons=l),x.length>0&&(n.animations=x),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new $(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},wf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),f=this._getHandJoint(h,S);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],l=u.position.distanceTo(g.position),x=.02,m=.005;h.inputState.pinching&&l>x+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&l<=x-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},na={h:0,s:0,l:0};function Pl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=gf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pl(a,r,e+1/3),this.g=Pl(a,r,e),this.b=Pl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ct.workingToColorSpace(en.copy(this),e),Math.round(ut(en.r*255,0,255))*65536+Math.round(ut(en.g*255,0,255))*256+Math.round(ut(en.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let g=a-o;switch(h=u<=.5?g/(a+o):g/(2-a-o),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Wt){ct.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(na);let n=Tl(pi.h,na.h,t),s=Tl(pi.s,na.s,t),r=Tl(pi.l,na.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ye;Ye.NAMES=zu;var hr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fi=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new $,Kn=new $,Ll=new $,Qn=new $,rs=new $,as=new $,Nh=new $,Dl=new $,Nl=new $,Ul=new $,Fl=new At,Ol=new At,Bl=new At,ti=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),Kn.subVectors(n,t),Ll.subVectors(e,t);let a=In.dot(In),o=In.dot(Kn),c=In.dot(Ll),h=Kn.dot(Kn),u=Kn.dot(Ll),g=a*h-o*o;if(g===0)return r.set(0,0,0),null;let l=1/g,x=(h*c-o*u)*l,m=(a*u-o*c)*l;return r.set(1-x-m,m,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fl.setScalar(0),Ol.setScalar(0),Bl.setScalar(0),Fl.fromBufferAttribute(e,t),Ol.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),Kn.subVectors(e,t),In.cross(Kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),In.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),Dl.subVectors(e,n);let c=rs.dot(Dl),h=as.dot(Dl);if(c<=0&&h<=0)return t.copy(n);Nl.subVectors(e,s);let u=rs.dot(Nl),g=as.dot(Nl);if(u>=0&&g<=u)return t.copy(s);let l=c*g-u*h;if(l<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(rs,a);Ul.subVectors(e,r);let x=rs.dot(Ul),m=as.dot(Ul);if(m>=0&&x<=m)return t.copy(r);let S=x*h-c*m;if(S<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(as,o);let p=u*m-x*g;if(p<=0&&g-u>=0&&x-m>=0)return Nh.subVectors(r,s),o=(g-u)/(g-u+(x-m)),t.copy(s).addScaledVector(Nh,o);let f=1/(p+S+l);return a=S*f,o=l*f,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),sa.subVectors(this.max,Zs),os.subVectors(e.a,Zs),ls.subVectors(e.b,Zs),cs.subVectors(e.c,Zs),mi.subVectors(ls,os),gi.subVectors(cs,ls),Li.subVectors(os,cs);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return!kl(t,os,ls,cs,sa)||(t=[1,0,0,0,1,0,0,0,1],!kl(t,os,ls,cs,sa))?!1:(ra.crossVectors(mi,gi),t=[ra.x,ra.y,ra.z],kl(t,os,ls,cs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new $,new $,new $,new $,new $,new $,new $,new $],Pn=new $,ia=new Gn,os=new $,ls=new $,cs=new $,mi=new $,gi=new $,Li=new $,Zs=new $,sa=new $,ra=new $,Di=new $;function kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),h=t.dot(Di),u=n.dot(Di);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Dt=new $,aa=new et,Af=0,Nt=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.array)}};var ur=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rf=new Gn,$s=new $,zl=new $,si=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(zl)),this.expandByPoint($s.copy(e.center).sub(zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cf=0,yn=new mt,Hl=new Ut,hs=new $,pn=new Gn,Js=new Gn,Vt=new $,Ft=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?dr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(pn.min,Js.min),pn.expandByPoint(Vt),Vt.addVectors(pn.max,Js.max),pn.expandByPoint(Vt)):(pn.expandByPoint(Js.min),pn.expandByPoint(Js.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Vt.fromBufferAttribute(o,h),c&&(hs.fromBufferAttribute(e,h),Vt.add(hs)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new $,c[P]=new $;let u=new $,g=new $,l=new $,x=new et,m=new et,S=new et,p=new $,f=new $;function M(P,C,U){h[P]=h[C]=h[U]=1,u.fromBufferAttribute(n,P),g.fromBufferAttribute(n,C),l.fromBufferAttribute(n,U),x.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),S.fromBufferAttribute(r,U),g.sub(u),l.sub(u),m.sub(x),S.sub(x);let z=1/(m.x*S.y-S.x*m.y);isFinite(z)&&(p.copy(g).multiplyScalar(S.y).addScaledVector(l,-m.y).multiplyScalar(z),f.copy(l).multiplyScalar(m.x).addScaledVector(g,-S.x).multiplyScalar(z),o[P].add(p),o[C].add(p),o[U].add(p),c[P].add(f),c[C].add(f),c[U].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,C=A.length;P<C;++P){let U=A[P],z=U.start,D=U.count;for(let y=z,V=z+D;y<V;y+=3)M(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let b=new $,R=new $,w=new $,_=new $;function E(P){w.fromBufferAttribute(s,P),_.copy(w);let C=o[P];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),R.crossVectors(_,C);let z=R.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,z)}for(let P=0,C=n.count;P<C;++P)h[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,x=n.count;l<x;l++)n.setXYZ(l,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,h=new $,u=new $,g=new $;if(e)for(let l=0,x=e.count;l<x;l+=3){let m=e.getX(l+0),S=e.getX(l+1),p=e.getX(l+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,p),o.add(u),c.add(u),h.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let l=0,x=t.count;l<x;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),a.fromBufferAttribute(t,l+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(l+0,u.x,u.y,u.z),n.setXYZ(l+1,u.x,u.y,u.z),n.setXYZ(l+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,c){let h=o.array,u=o.itemSize,g=o.normalized,l=new h.constructor(c.length*u),x=0,m=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?x=c[S]*o.data.stride+o.offset:x=c[S]*u;for(let f=0;f<u;f++)l[m++]=h[x++]}return new Nt(l,u,g)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,g=h.length;u<g;u++){let l=h[u],x=e(l,n);c.push(x)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let g=0,l=h.length;g<l;g++){let x=h[g];u.push(x.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],g=r[h];for(let l=0,x=g.length;l<x;l++)u.push(g[l].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let g=a[h];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var on=new $,ws=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$o(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.data.array)}},Gl=new $,If=new $,Pf=new nt,mn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gl.subVectors(n,t).cross(If.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pf.getNormalMatrix(e),s=this.coplanarPoint(Gl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lf=0,Ln=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Us,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},us,Ks=new $,ds=new $,fs=new $,ps=new et,Qs=new et,Hu=new mt,oa=new $,js=new $,la=new $,Fh=new et,Vl=new et,Oh=new et,As=class extends Ut{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fr(t,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new ws(n,3,0,!1)),us.setAttribute("uv",new ws(n,2,3,!1))}this.geometry=us,this.material=e,this.center=new et(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ca(oa.set(-.5,-.5,0),fs,a,ds,s,r),ca(js.set(.5,-.5,0),fs,a,ds,s,r),ca(la.set(.5,.5,0),fs,a,ds,s,r),Fh.set(0,0),Vl.set(1,0),Oh.set(1,1);let o=e.ray.intersectTriangle(oa,js,la,!1,Ks);if(o===null&&(ca(js.set(-.5,.5,0),fs,a,ds,s,r),Vl.set(0,1),o=e.ray.intersectTriangle(oa,la,js,!1,Ks),o===null))return;let c=e.ray.origin.distanceTo(Ks);c<e.near||c>e.far||t.push({distance:c,point:Ks.clone(),uv:ti.getInterpolation(Ks,oa,js,la,Fh,Vl,Oh,new et),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ca(i,e,t,n,s,r){ps.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Qs.x=r*ps.x-s*ps.y,Qs.y=s*ps.x+r*ps.y):Qs.copy(ps),i.copy(e),i.x+=Qs.x,i.y+=Qs.y,i.applyMatrix4(Hu)}var ei=new $,Wl=new $,ha=new $,ua=new $,Rs=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),ua.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),c=-ua.dot(ha),h=ua.lengthSq(),u=Math.abs(1-a*a),g,l,x,m;if(u>0)if(g=a*c-o,l=a*o-c,m=r*u,g>=0)if(l>=-m)if(l<=m){let S=1/u;g*=S,l*=S,x=g*(g+a*l+2*o)+l*(a*g+l+2*c)+h}else l=r,g=Math.max(0,-(a*l+o)),x=-g*g+l*(l+2*c)+h;else l=-r,g=Math.max(0,-(a*l+o)),x=-g*g+l*(l+2*c)+h;else l<=-m?(g=Math.max(0,-(-a*r+o)),l=g>0?-r:Math.min(Math.max(-r,-c),r),x=-g*g+l*(l+2*c)+h):l<=m?(g=0,l=Math.min(Math.max(-r,-c),r),x=l*(l+2*c)+h):(g=Math.max(0,-(a*r+o)),l=g>0?r:Math.min(Math.max(-r,-c),r),x=-g*g+l*(l+2*c)+h);else l=a>0?-r:r,g=Math.max(0,-(a*l+o)),x=-g*g+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Wl).addScaledVector(ha,l),x}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,l=this.origin;return h>=0?(n=(e.min.x-l.x)*h,s=(e.max.x-l.x)*h):(n=(e.max.x-l.x)*h,s=(e.min.x-l.x)*h),u>=0?(r=(e.min.y-l.y)*u,a=(e.max.y-l.y)*u):(r=(e.max.y-l.y)*u,a=(e.min.y-l.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-l.z)*g,c=(e.max.z-l.z)*g):(o=(e.max.z-l.z)*g,c=(e.min.z-l.z)*g),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,u=o.z,g=e.x-a.x,l=e.y-a.y,x=e.z-a.z,m=t.x-a.x,S=t.y-a.y,p=t.z-a.z,f=n.x-a.x,M=n.y-a.y,A=n.z-a.z,b=Math.abs(c),R=Math.abs(h),w=Math.abs(u),_,E,P,C,U,z,D,y,V,B,H,G;if(b>=R&&b>=w?(P=c,z=g,V=m,G=f,c>=0?(_=h,E=u,C=l,U=x,D=S,y=p,B=M,H=A):(_=u,E=h,C=x,U=l,D=p,y=S,B=A,H=M)):R>=w?(P=h,z=l,V=S,G=M,h>=0?(_=u,E=c,C=x,U=g,D=p,y=m,B=A,H=f):(_=c,E=u,C=g,U=x,D=m,y=p,B=f,H=A)):(P=u,z=x,V=p,G=A,u>=0?(_=c,E=h,C=g,U=l,D=m,y=S,B=f,H=M):(_=h,E=c,C=l,U=g,D=S,y=m,B=M,H=f)),P===0)return null;let X=_/P,Q=E/P,te=1/P,oe=C-X*z,he=U-Q*z,Z=D-X*V,ce=y-Q*V,_e=B-X*G,Re=H-Q*G,ye=_e*ce-Re*Z,K=oe*Re-he*_e,me=Z*he-ce*oe;if(s){if(ye<0||K<0||me<0)return null}else if((ye<0||K<0||me<0)&&(ye>0||K>0||me>0))return null;let fe=ye+K+me;if(fe===0)return null;let Ae=te*(ye*z+K*V+me*G);return(fe>0?Ae<0:Ae>0)?null:this.at(Ae/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bh=new mt,Ni=new Rs,da=new si,kh=new $,fa=new $,pa=new $,ma=new $,Xl=new $,ga=new $,zh=new $,xa=new $,$e=class extends Ut{constructor(e=new Ft,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ga.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],g=r[c];u!==0&&(Xl.fromBufferAttribute(g,e),a?ga.addScaledVector(Xl,u):ga.addScaledVector(Xl.sub(t),u))}t.add(ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(da.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(da,kh)===null||Ni.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,l=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=l.length;m<S;m++){let p=l[m],f=a[p.materialIndex],M=Math.max(p.start,x.start),A=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let b=M,R=A;b<R;b+=3){let w=o.getX(b),_=o.getX(b+1),E=o.getX(b+2);s=_a(this,f,e,n,h,u,g,w,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let p=m,f=S;p<f;p+=3){let M=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=_a(this,a,e,n,h,u,g,M,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,S=l.length;m<S;m++){let p=l[m],f=a[p.materialIndex],M=Math.max(p.start,x.start),A=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let b=M,R=A;b<R;b+=3){let w=b,_=b+1,E=b+2;s=_a(this,f,e,n,h,u,g,w,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let p=m,f=S;p<f;p+=3){let M=p,A=p+1,b=p+2;s=_a(this,a,e,n,h,u,g,M,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Df(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===bi,o),c===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(xa);return h<t.near||h>t.far?null:{distance:h,point:xa.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,fa),i.getVertexPosition(c,pa),i.getVertexPosition(h,ma);let u=Df(i,e,t,n,fa,pa,ma,zh);if(u){let g=new $;ti.getBarycoord(zh,fa,pa,ma,g),s&&(u.uv=ti.getInterpolatedAttribute(s,o,c,h,g,new et)),r&&(u.uv1=ti.getInterpolatedAttribute(r,o,c,h,g,new et)),a&&(u.normal=ti.getInterpolatedAttribute(a,o,c,h,g,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new $,materialIndex:0};ti.getNormal(fa,pa,ma,l.normal),u.face=l,u.barycoord=g}return u}var pr=class extends cn{constructor(e=null,t=1,n=1,s,r,a,o,c,h=Xt,u=Xt,g,l){super(null,a,o,c,h,u,s,r,g,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new mt,Hh=new mt,ya=[],Gh=new Gn,Nf=new mt,er=new $e,tr=new si,Vn=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Gh.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),tr.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Hh.multiplyMatrices(n,ms),er.matrixWorld=Hh,er.raycast(e,ya);for(let a=0,o=ya.length;a<o;a++){let c=ya[a];c.instanceId=r,c.object=this,t.push(c)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,mo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ui=new si,Uf=new et(.5,.5),va=new $,_i=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],u=r[4],g=r[5],l=r[6],x=r[7],m=r[8],S=r[9],p=r[10],f=r[11],M=r[12],A=r[13],b=r[14],R=r[15];if(s[0].setComponents(h-a,x-u,f-m,R-M).normalize(),s[1].setComponents(h+a,x+u,f+m,R+M).normalize(),s[2].setComponents(h+o,x+g,f+S,R+A).normalize(),s[3].setComponents(h-o,x-g,f-S,R-A).normalize(),n)s[4].setComponents(c,l,p,b).normalize(),s[5].setComponents(h-c,x-l,f-p,R-b).normalize();else if(s[4].setComponents(h-c,x-l,f-p,R-b).normalize(),t===vn)s[5].setComponents(h+c,x+l,f+p,R+b).normalize();else if(t===Ms)s[5].setComponents(c,l,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Uf.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vh=new mt,Ga=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Is=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Va=new $,Wa=new $,Wh=new mt,nr=new Rs,Ma=new si,ql=new $,Xh=new $,mr=class extends Ut{constructor(e=new Ft,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Va.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Va.distanceTo(Wa);e.setAttribute("lineDistance",new vt(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Wh.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,u=n.index,l=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let S=x,p=m-1;S<p;S+=h){let f=u.getX(S),M=u.getX(S+1),A=Sa(this,e,nr,c,f,M,S);A&&t.push(A)}if(this.isLineLoop){let S=u.getX(m-1),p=u.getX(x),f=Sa(this,e,nr,c,S,p,m-1);f&&t.push(f)}}else{let x=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let S=x,p=m-1;S<p;S+=h){let f=Sa(this,e,nr,c,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){let S=Sa(this,e,nr,c,m-1,x,m-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Va.fromBufferAttribute(o,s),Wa.fromBufferAttribute(o,r),t.distanceSqToSegment(Va,Wa,ql,Xh)>n)return;ql.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ql);if(!(h<e.near||h>e.far))return{distance:h,point:Xh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gr=class extends cn{constructor(e=[],t=Vi,n,s,r,a,o,c,h,u){super(e,t,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends cn{constructor(e,t,n,s,r,a,o,c,h){super(e,t,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends cn{constructor(e,t,n=Un,s,r,a,o=Xt,c=Xt,h,u=ii,g=1){if(u!==ii&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:g};super(l,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xr=class extends ri{constructor(e,t=Un,n=Vi,s,r,a=Xt,o=Xt,c,h=ii){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ct=class i extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],g=[],l=0,x=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(g,2));function m(S,p,f,M,A,b,R,w,_,E,P){let C=b/_,U=R/E,z=b/2,D=R/2,y=w/2,V=_+1,B=E+1,H=0,G=0,X=new $;for(let Q=0;Q<B;Q++){let te=Q*U-D;for(let oe=0;oe<V;oe++){let he=oe*C-z;X[S]=he*M,X[p]=te*A,X[f]=y,h.push(X.x,X.y,X.z),X[S]=0,X[p]=0,X[f]=w>0?1:-1,u.push(X.x,X.y,X.z),g.push(oe/_),g.push(1-Q/E),H+=1}}for(let Q=0;Q<E;Q++)for(let te=0;te<_;te++){let oe=l+te+V*Q,he=l+te+V*(Q+1),Z=l+(te+1)+V*(Q+1),ce=l+(te+1)+V*Q;c.push(oe,he,ce),c.push(he,Z,ce),G+=6}o.addGroup(x,G,P),x+=G,l+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yr=class i extends Ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],l=[],x=[],m=0,S=[],p=n/2,f=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(x,2));function M(){let b=new $,R=new $,w=0,_=(t-e)/n;for(let E=0;E<=r;E++){let P=[],C=E/r,U=C*(t-e)+e;for(let z=0;z<=s;z++){let D=z/s,y=D*c+o,V=Math.sin(y),B=Math.cos(y);R.x=U*V,R.y=-C*n+p,R.z=U*B,g.push(R.x,R.y,R.z),b.set(V,_,B).normalize(),l.push(b.x,b.y,b.z),x.push(D,1-C),P.push(m++)}S.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let C=S[P][E],U=S[P+1][E],z=S[P+1][E+1],D=S[P][E+1];(e>0||P!==0)&&(u.push(C,U,D),w+=3),(t>0||P!==r-1)&&(u.push(U,z,D),w+=3)}h.addGroup(f,w,0),f+=w}function A(b){let R=m,w=new et,_=new $,E=0,P=b===!0?e:t,C=b===!0?1:-1;for(let z=1;z<=s;z++)g.push(0,p*C,0),l.push(0,C,0),x.push(.5,.5),m++;let U=m;for(let z=0;z<=s;z++){let y=z/s*c+o,V=Math.cos(y),B=Math.sin(y);_.x=P*B,_.y=p*C,_.z=P*V,g.push(_.x,_.y,_.z),l.push(0,C,0),w.x=V*.5+.5,w.y=B*.5*C+.5,x.push(w.x,w.y),m++}for(let z=0;z<s;z++){let D=R+z,y=U+z;b===!0?u.push(y,y+1,D):u.push(y+1,y,D),E+=3}h.addGroup(f,E,b===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xa=class i extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new $,b=new $,R=new $;for(let w=0;w<t.length;w+=3)x(t[w+0],A),x(t[w+1],b),x(t[w+2],R),c(A,b,R,M)}function c(M,A,b,R){let w=R+1,_=[];for(let E=0;E<=w;E++){_[E]=[];let P=M.clone().lerp(b,E/w),C=A.clone().lerp(b,E/w),U=w-E;for(let z=0;z<=U;z++)z===0&&E===w?_[E][z]=P:_[E][z]=P.clone().lerp(C,z/U)}for(let E=0;E<w;E++)for(let P=0;P<2*(w-E)-1;P++){let C=Math.floor(P/2);P%2===0?(l(_[E][C+1]),l(_[E+1][C]),l(_[E][C])):(l(_[E][C+1]),l(_[E+1][C+1]),l(_[E+1][C]))}}function h(M){let A=new $;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(M),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){let M=new $;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let b=p(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;a.push(b,1-R)}m(),g()}function g(){for(let M=0;M<a.length;M+=6){let A=a[M+0],b=a[M+2],R=a[M+4],w=Math.max(A,b,R),_=Math.min(A,b,R);w>.9&&_<.1&&(A<.2&&(a[M+0]+=1),b<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function l(M){r.push(M.x,M.y,M.z)}function x(M,A){let b=M*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function m(){let M=new $,A=new $,b=new $,R=new $,w=new et,_=new et,E=new et;for(let P=0,C=0;P<r.length;P+=9,C+=6){M.set(r[P+0],r[P+1],r[P+2]),A.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),E.set(a[C+4],a[C+5]),R.copy(M).add(A).add(b).divideScalar(3);let U=p(R);S(w,C+0,M,U),S(_,C+2,A,U),S(E,C+4,b,U)}}function S(M,A,b,R){R<0&&M.x===1&&(a[A]=M.x-1),b.x===0&&b.z===0&&(a[A]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var vr=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dn=class i extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,g=e/o,l=t/c,x=[],m=[],S=[],p=[];for(let f=0;f<u;f++){let M=f*l-a;for(let A=0;A<h;A++){let b=A*g-r;m.push(b,-M,0),S.push(0,0,1),p.push(A/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let A=M+h*f,b=M+h*(f+1),R=M+1+h*(f+1),w=M+1+h*f;x.push(A,b,w),x.push(b,R,w)}this.setIndex(x),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yi=class i extends Ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],u=[],g=e,l=(t-e)/s,x=new $,m=new et;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let f=r+p/n*a;x.x=g*Math.cos(f),x.y=g*Math.sin(f),c.push(x.x,x.y,x.z),h.push(0,0,1),m.x=(x.x/t+1)/2,m.y=(x.y/t+1)/2,u.push(m.x,m.y)}g+=l}for(let S=0;S<s;S++){let p=S*(n+1);for(let f=0;f<n;f++){let M=f+p,A=M,b=M+n+1,R=M+n+2,w=M+1;o.push(A,b,w),o.push(b,R,w)}}this.setIndex(o),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bi=class i extends Ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],g=new $,l=new $,x=[],m=[],S=[],p=[];for(let f=0;f<=n;f++){let M=[],A=f/n,b=a+A*o,R=e*Math.cos(b),w=Math.sqrt(e*e-R*R),_=0;f===0&&a===0?_=.5/t:f===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let P=E/t,C=s+P*r;g.x=-w*Math.cos(C),g.y=R,g.z=w*Math.sin(C),m.push(g.x,g.y,g.z),l.copy(g).normalize(),S.push(l.x,l.y,l.z),p.push(P+_,1-A),M.push(h++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let A=u[f][M+1],b=u[f][M],R=u[f+1][M],w=u[f+1][M+1];(f!==0||a>0)&&x.push(A,b,w),(f!==n-1||c<Math.PI)&&x.push(b,R,w)}this.setIndex(x),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qh(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ff(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Gu={clone:qi,merge:nn},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hn=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case Kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,c=2*n-t;break;case Kl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this._offsetPrev,g=this._offsetNext,l=this._weightPrev,x=this._weightNext,m=(n-t)/(s-t),S=m*m,p=S*m,f=-l*p+2*l*S-l*m,M=(1+l)*p+(-1.5-2*l)*S+(-.5+l)*m+1,A=(-1-x)*p+(1.5+x)*S+.5*m,b=x*p-x*S;for(let R=0;R!==o;++R)r[R]=f*a[u+R]+M*a[h+R]+A*a[c+R]+b*a[g+R];return r}},Ja=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=(n-t)/(s-t),g=1-u;for(let l=0;l!==o;++l)r[l]=a[h+l]*g+a[c+l]*u;return r}},Ka=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let m=(n-t)/(s-t),S=1-m;for(let p=0;p!==o;++p)r[p]=a[h+p]*S+a[c+p]*m;return r}let l=o*2,x=e-1;for(let m=0;m!==o;++m){let S=a[h+m],p=a[c+m],f=x*l+m*2,M=g[f],A=g[f+1],b=e*l+m*2,R=u[b],w=u[b+1],_=zf(n,t,M,R,s);r[m]=Vu(_,S,A,w,p)}return r}};function Vu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function zf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Vu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=kf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ba(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case Zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ba(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ba(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){tt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&mf(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){tt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)c=!0;else{let g=o*n,l=g-n,x=g+n;for(let m=0;m!==n;++m){let S=t[g+m];if(S!==t[l+m]||S!==t[x+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let g=o*n,l=a*n;for(let x=0;x!==n;++x)t[l+x]=t[g+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Oa;var Mi=class extends xn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=sr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="color";var eo=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="number";var to=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)Mn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Mr=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends xn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=sr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends xn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,g){return h.push(u,g),this},this.removeHandler=function(u){let g=h.indexOf(u);return g!==-1&&h.splice(g,2),this},this.getHandler=function(u){for(let g=0,l=h.length;g<l;g+=2){let x=h[g],m=h[g+1];if(x.global&&(x.lastIndex=0),x.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wu=new io,so=class{constructor(e){this.manager=e!==void 0?e:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sr=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Yl=new mt,$h=new $,Jh=new $,br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$h.setFromMatrixPosition(e.matrixWorld),t.position.copy($h),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new $,Ta=new Mn,kn=new $,Er=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ta,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Ta,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xi=new $,Kh=new et,Qh=new et,tn=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Kh,Qh),t.subVectors(Qh,Kh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ql=class extends br{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},ki=class extends Ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Tr=class extends Er{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jl=class extends br{constructor(){super(new Tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=-90,_s=1,Ds=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(xs,_s,e,t);s.layers=this.layers,this.add(s);let r=new tn(xs,_s,e,t);r.layers=this.layers,this.add(r);let a=new tn(xs,_s,e,t);a.layers=this.layers,this.add(a);let o=new tn(xs,_s,e,t);o.layers=this.layers,this.add(o);let c=new tn(xs,_s,e,t);c.layers=this.layers,this.add(c);let h=new tn(xs,_s,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,g=e.getRenderTarget(),l=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,l,x),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ro=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rc="\\[\\]\\.:\\/",Hf=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",Gf="[^"+Rc.replace("\\.","")+"]",Vf=/((?:WC+[\/:])*)/.source.replace("WC",Cc),Wf=/(WCOD+)?/.source.replace("WCOD",Gf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),Yf=new RegExp("^"+Vf+Wf+Xf+qf+"$"),Zf=["material","materials","bones","map"],ec=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ec;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l_=new Float32Array(1);var jh=new mt,Ar=class{constructor(e,t,n=0,s=1/0){this.ray=new Rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(e,t=!0,n=[]){return tc(e,this,n,t),n.sort(eu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tc(e[s],this,n,t);return n.sort(eu),n}};function eu(i,e){return i.distance-e.distance}function tc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)tc(r[a],e,t,!0)}}var Uc=class Uc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Uc.prototype.isMatrix2=!0;var nc=Uc;function Ic(i,e,t,n){let s=$f(n);switch(t){case vc:return i*e;case mo:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case xo:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case _o:return i*e*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:case So:return Math.max(i,16)*Math.max(e,8)/4;case yo:case Mo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Eo:case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Nr:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ur:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $f(i){switch(i){case dn:case gc:return{byteLength:1,components:1};case Os:case xc:case Fn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Un:case uo:case Tn:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function tp(i){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,g=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,u),o.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,c,h){let u=c.array,g=c.updateRanges;if(i.bindBuffer(h,o),g.length===0)i.bufferSubData(h,0,u);else{g.sort((x,m)=>x.start-m.start);let l=0;for(let x=1;x<g.length;x++){let m=g[l],S=g[x];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++l,g[l]=S)}g.length=l+1;for(let x=0,m=g.length;x<m;x++){let S=g[x];i.bufferSubData(h,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,jp=`uniform sampler2D dfgLUT;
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
}`,em=`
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
#endif`,tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform float backgroundBlurriness;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,M0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,R0=`#define TOON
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
}`,C0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,D0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:dp,beginnormal_vertex:fp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:yp,clipping_planes_vertex:vp,color_fragment:Mp,color_pars_fragment:Sp,color_pars_vertex:bp,color_vertex:Ep,common:Tp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Ip,colorspace_fragment:Pp,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:Zp,lights_toon_pars_fragment:$p,lights_phong_fragment:Jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Qp,lights_physical_pars_fragment:jp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,lightprobes_pars_fragment:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:dm,metalnessmap_pars_fragment:fm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Im,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Nm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:km,shadowmask_pars_fragment:zm,skinbase_vertex:Hm,skinning_pars_vertex:Gm,skinning_vertex:Vm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:$m,transmission_pars_fragment:Jm,uv_pars_fragment:Km,uv_pars_vertex:Qm,uv_vertex:jm,worldpos_vertex:e0,background_vert:t0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:s0,cube_vert:r0,cube_frag:a0,depth_vert:o0,depth_frag:l0,distance_vert:c0,distance_frag:h0,equirect_vert:u0,equirect_frag:d0,linedashed_vert:f0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:y0,meshmatcap_frag:v0,meshnormal_vert:M0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:w0,meshtoon_vert:A0,meshtoon_frag:R0,points_vert:C0,points_frag:I0,shadow_vert:P0,shadow_frag:L0,sprite_vert:D0,sprite_frag:N0},Ne={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qn={basic:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:nn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:nn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ye(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:nn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:nn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:nn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:nn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:nn([Ne.common,Ne.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:nn([Ne.lights,Ne.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};qn.physical={uniforms:nn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Jo={r:0,b:0,g:0},U0=new mt,fd=new nt;fd.set(-1,0,0,0,1,0,0,0,1);function F0(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,c,h,u=null,g=0,l=null;function x(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let b=M.backgroundBlurriness>0;A=e.get(A,b)}return A}function m(M){let A=!1,b=x(M);b===null?p(a,o):b&&b.isColor&&(p(b,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,A){let b=x(A);b&&b.isCubeTexture?(h===void 0&&(h=new $e(new Ct(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:qi(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(A.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(fd),h.material.toneMapped=ct.getTransfer(b.colorSpace)!==yt,(u!==b||g!==b.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,g=b.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new $e(new Dn(2,2),new bn({name:"BackgroundMaterial",uniforms:qi(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=ct.getTransfer(b.colorSpace)!==yt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||g!==b.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,g=b.version,l=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,A){M.getRGB(Jo,Ac(i)),t.buffers.color.setClear(Jo.r,Jo.g,Jo.b,A,r)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:m,addToRenderList:S,dispose:f}}function O0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(U,z,D,y,V){let B=!1,H=g(U,y,D,z);r!==H&&(r=H,h(r.object)),B=x(U,y,D,V),B&&m(U,y,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(U,z,D,y),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function h(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function g(U,z,D,y){let V=y.wireframe===!0,B=n[z.id];B===void 0&&(B={},n[z.id]=B);let H=U.isInstancedMesh===!0?U.id:0,G=B[H];G===void 0&&(G={},B[H]=G);let X=G[D.id];X===void 0&&(X={},G[D.id]=X);let Q=X[V];return Q===void 0&&(Q=l(c()),X[V]=Q),Q}function l(U){let z=[],D=[],y=[];for(let V=0;V<t;V++)z[V]=0,D[V]=0,y[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:y,object:U,attributes:{},index:null}}function x(U,z,D,y){let V=r.attributes,B=z.attributes,H=0,G=D.getAttributes();for(let X in G)if(G[X].location>=0){let te=V[X],oe=B[X];if(oe===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),te===void 0||te.attribute!==oe||oe&&te.data!==oe.data)return!0;H++}return r.attributesNum!==H||r.index!==y}function m(U,z,D,y){let V={},B=z.attributes,H=0,G=D.getAttributes();for(let X in G)if(G[X].location>=0){let te=B[X];te===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(te=U.instanceColor));let oe={};oe.attribute=te,te&&te.data&&(oe.data=te.data),V[X]=oe,H++}r.attributes=V,r.attributesNum=H,r.index=y}function S(){let U=r.newAttributes;for(let z=0,D=U.length;z<D;z++)U[z]=0}function p(U){f(U,0)}function f(U,z){let D=r.newAttributes,y=r.enabledAttributes,V=r.attributeDivisors;D[U]=1,y[U]===0&&(i.enableVertexAttribArray(U),y[U]=1),V[U]!==z&&(i.vertexAttribDivisor(U,z),V[U]=z)}function M(){let U=r.newAttributes,z=r.enabledAttributes;for(let D=0,y=z.length;D<y;D++)z[D]!==U[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function A(U,z,D,y,V,B,H){H===!0?i.vertexAttribIPointer(U,z,D,V,B):i.vertexAttribPointer(U,z,D,y,V,B)}function b(U,z,D,y){S();let V=y.attributes,B=D.getAttributes(),H=z.defaultAttributeValues;for(let G in B){let X=B[G];if(X.location>=0){let Q=V[G];if(Q===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let te=Q.normalized,oe=Q.itemSize,he=e.get(Q);if(he===void 0)continue;let Z=he.buffer,ce=he.type,_e=he.bytesPerElement,Re=ce===i.INT||ce===i.UNSIGNED_INT||Q.gpuType===uo;if(Q.isInterleavedBufferAttribute){let ye=Q.data,K=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,me=Q.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)f(X.location+fe,ye.meshPerAttribute);U.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let fe=0;fe<X.locationSize;fe++)A(X.location+fe,oe/X.locationSize,ce,te,K*_e,(me+oe/X.locationSize*fe)*_e,Re)}else{if(Q.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)f(X.location+ye,Q.meshPerAttribute);U.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ye=0;ye<X.locationSize;ye++)A(X.location+ye,oe/X.locationSize,ce,te,oe*_e,oe/X.locationSize*ye*_e,Re)}}else if(H!==void 0){let te=H[G];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}M()}function R(){P();for(let U in n){let z=n[U];for(let D in z){let y=z[D];for(let V in y){let B=y[V];for(let H in B)u(B[H].object),delete B[H];delete y[V]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let D in z){let y=z[D];for(let V in y){let B=y[V];for(let H in B)u(B[H].object),delete B[H];delete y[V]}}delete n[U.id]}function _(U){for(let z in n){let D=n[z];for(let y in D){let V=D[y];if(V[U.id]===void 0)continue;let B=V[U.id];for(let H in B)u(B[H].object),delete B[H];delete V[U.id]}}}function E(U){for(let z in n){let D=n[z],y=U.isInstancedMesh===!0?U.id:0,V=D[y];if(V!==void 0){for(let B in V){let H=V[B];for(let G in H)u(H[G].object),delete H[G];delete V[B]}delete D[y],Object.keys(D).length===0&&delete n[z]}}}function P(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function B0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let l=0;for(let x=0;x<u;x++)l+=h[x];t.update(l,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==On&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Tn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(je("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:b,maxSamples:R,samples:w}}function z0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,l){let x=g.length!==0||l||n!==0||s;return s=l,n=g.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,l){t=u(g,l,0)},this.setState=function(g,l,x){let m=g.clippingPlanes,S=g.clipIntersection,p=g.clipShadows,f=i.get(g);if(!s||m===null||m.length===0||r&&!p)r?u(null):h();else{let M=r?0:n,A=M*4,b=f.clippingState||null;c.value=b,b=u(m,l,A,x);for(let R=0;R!==A;++R)b[R]=t[R];f.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,l,x,m){let S=g!==null?g.length:0,p=null;if(S!==0){if(p=c.value,m!==!0||p===null){let f=x+S*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let A=0,b=x;A!==S;++A,b+=4)a.copy(g[A]).applyMatrix4(M,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var kr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Hi});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=ln),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Xu=256,H0=3,G0=20,pd=256,md=16,V0=3,W0=new $,X0=new Ye,ks=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new $e(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=W0}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,l=c.autoClearColor,x=c.autoClearDepth,m=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(X0));let p=new Ds(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=g,c.autoClearColor=l,c.autoClearDepth=x,c.autoClearStencil=m,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xu,Ou(e))}_fromTexture(e,t){e.mapping===Vi||e.mapping===Fs?this._setSize(e.image.length===0?Xu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qu(e,!1,!1),n=Math.log2(e)-H0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vi||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q0(),this._integrationMaterial=Y0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/md);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-V0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function qu(i,e,t){return new kr(i,{minFilter:ai,generateMipmaps:e,type:Fn,colorSpace:rr,depthBuffer:t})}function zr(i,e,t){return new bn({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:$t,blending:Hi,depthTest:!1,depthWrite:!1})}function q0(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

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
	`)}function Y0(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:md}},`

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
	`)}function Z0(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G0}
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
	`)}function Yu(){return zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(){return zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,x=!1){return l==null?null:x?a(l):r(l)}function r(l){if(l&&l.isTexture){let x=l.mapping;if(x===lo||x===co)if(e.has(l)){let m=e.get(l).texture;return o(m,l.mapping)}else{let m=l.image;if(m&&m.height>0){let S=new kr(m.height);return S.fromEquirectangularTexture(i,l),e.set(l,S),l.addEventListener("dispose",h),o(S.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let x=l.mapping,m=x===lo||x===co,S=x===Vi||x===Fs;if(m||S){let p=t.get(l),f=p!==void 0?p.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return n===null&&(n=new ks(i)),p=m?n.fromEquirectangular(l,p):n.fromCubemap(l,p),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),p.texture;if(p!==void 0)return p.texture;{let M=l.image;return m&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new ks(i)),p=m?n.fromEquirectangular(l):n.fromCubemap(l),p.texture.pmremVersion=l.pmremVersion,t.set(l,p),l.addEventListener("dispose",u),p.texture):null}}}return l}function o(l,x){return x===lo?l.mapping=Vi:x===co&&(l.mapping=Fs),l}function c(l){let x=0,m=6;for(let S=0;S<m;S++)l[S]!==void 0&&x++;return x===m}function h(l){let x=l.target;x.removeEventListener("dispose",h);let m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function u(l){let x=l.target;x.removeEventListener("dispose",u);let m=t.get(x);m!==void 0&&(t.delete(x),m.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function J0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function h(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(m){let S=m.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function g(m){let S=m.index,p=m.attributes.position,f=0;if(p===void 0)return;let M=S!==null?S.array.length:p.array.length/3-1,A=p.count>=65535?dr:ur,b=new A(Math.ceil(M/3)*6,1),R=b.array;if(S!==null){let _=S.array;f=S.version;for(let E=0,P=0;E<M;E+=3){let C=_[E+0],U=_[E+1],z=_[E+2];R[P++]=C,R[P++]=U,R[P++]=U,R[P++]=z,R[P++]=z,R[P++]=C}}else{f=p.version;for(let _=0,E=0;_<M;_+=3){let P=_+0,C=_+1,U=_+2;R[E++]=P,R[E++]=C,R[E++]=C,R[E++]=U,R[E++]=U,R[E++]=P}}b.version=f;let w=r.get(m);w&&e.remove(w),r.set(m,b)}function l(m){let S=r.get(m);if(S){let p=m.index;p!==null&&S.version<p.version&&g(m)}else g(m);return r.get(m)}function x(){for(let m in s){let S=s[m].deref();S!==void 0&&c(S)}}return{get:h,update:u,getWireframeAttribute:l,dispose:x}}function Q0(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function c(g,l){i.drawElements(n,l,r,g*a),t.update(l,n,1)}function h(g,l,x){x!==0&&(i.drawElementsInstanced(n,l,r,g*a,x),t.update(l,n,x))}function u(g,l,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,r,g,0,x);let S=0;for(let p=0;p<x;p++)S+=l[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function j0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function eg(i,e,t){let n=new WeakMap,s=new At;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,l=n.get(o);if(l===void 0||l.count!==g){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};l!==void 0&&l.texture.dispose();let x=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;x===!0&&(A=1),m===!0&&(A=2),S===!0&&(A=3);let b=o.attributes.position.count*A,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*R*4*g),_=new cr(w,b,R,g);_.type=Tn,_.needsUpdate=!0;let E=A*4;for(let C=0;C<g;C++){let U=p[C],z=f[C],D=M[C],y=b*R*4*C;for(let V=0;V<U.count;V++){let B=V*E;x===!0&&(s.fromBufferAttribute(U,V),w[y+B+0]=s.x,w[y+B+1]=s.y,w[y+B+2]=s.z,w[y+B+3]=0),m===!0&&(s.fromBufferAttribute(z,V),w[y+B+4]=s.x,w[y+B+5]=s.y,w[y+B+6]=s.z,w[y+B+7]=0),S===!0&&(s.fromBufferAttribute(D,V),w[y+B+8]=s.x,w[y+B+9]=s.y,w[y+B+10]=s.z,w[y+B+11]=D.itemSize===4?s.w:1)}}l={count:g,texture:_,size:new et(b,R)},n.set(o,l),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let S=0;S<h.length;S++)x+=h[S];let m=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function tg(i,e,t,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,g=h.geometry,l=e.get(h,g);if(r.get(l)!==u&&(e.update(l),r.set(l,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return l}function o(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var ng={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function ig(i,e,t,n,s,r){let a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new Ft;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let g=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new $e(u,g),x=new Tr(-1,1,1,-1,0,1),m=null,S=null,p=!1,f,M=null,A=[],b=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),c!==null&&c.setSize(R,w);for(let _=0;_<A.length;_++){let E=A[_];E.setSize&&E.setSize(R,w)}},this.setEffects=function(R){A=R,b=A.length>0&&A[0].isRenderPass===!0;let w=a.width,_=a.height;A.length>0&&o===null&&(o=new gn(w,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(w,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(P=>P.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&h===null&&(h=new ri(w,_),r===!0&&(h.format=oi,h.type=Wi)),a.dispose(),a.depthTexture=E?h:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let P=0;P<A.length;P++){let C=A[P];C.setSize&&C.setSize(w,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(R,w){if(p||R.toneMapping===Wn&&A.length===0)return!1;if(M=w,w!==null){let _=w.width,E=w.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return b===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=Wn,!0},this.hasRenderPass=function(){return b},this.end=function(R,w){R.toneMapping=f,p=!0;let _=a,E=o;for(let P=0;P<A.length;P++){let C=A[P];C.enabled!==!1&&(C.render(R,E,_,w),C.needsSwap!==!1&&(_=E,E=E===o?c:o))}if(m!==R.outputColorSpace||S!==R.toneMapping){m=R.outputColorSpace,S=R.toneMapping,g.defines={},ct.getTransfer(m)===yt&&(g.defines.SRGB_TRANSFER="");let P=ng[S];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(M),R.render(l,x),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var gd=new cn,xd=new ri(1,1),_d=new xr(1),yd=new cr,vd=new Ha,Md=new gr,$u=[],Ju=[],Ku=new Float32Array(16),Qu=new Float32Array(9),ju=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$u[s];if(r===void 0&&(r=new Float32Array(s),$u[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;ju.set(n),i.uniformMatrix2fv(this.addr,!1,ju),zt(t,n)}}function cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),zt(t,n)}}function hg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Ku.set(n),i.uniformMatrix4fv(this.addr,!1,Ku),zt(t,n)}}function ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function el(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(xd):r=gd,t.setTexture2D(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vd,s)}function Mg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(_d):r=Md,t.setTextureCube(e||r,s)}function Sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yd,s)}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Eg(i,e){i.uniform1fv(this.addr,e)}function Tg(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function wg(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ag(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Rg(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cg(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Pg(i,e){i.uniform1iv(this.addr,e)}function Lg(i,e){i.uniform2iv(this.addr,e)}function Dg(i,e){i.uniform3iv(this.addr,e)}function Ng(i,e){i.uniform4iv(this.addr,e)}function Ug(i,e){i.uniform1uiv(this.addr,e)}function Fg(i,e){i.uniform2uiv(this.addr,e)}function Og(i,e){i.uniform3uiv(this.addr,e)}function Bg(i,e){i.uniform4uiv(this.addr,e)}function kg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(xd):a=gd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vd,r[a])}function Hg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(_d):a=Md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gg(i,e,t){let n=this.cache,s=e.length,r=jo(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yd,r[a])}function Vg(i){switch(i){case 5126:return Eg;case 35664:return Tg;case 35665:return wg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}},kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function ed(i,e){i.seq.push(e),i.map[e.id]=e}function Wg(i,e,t){let n=i.name,s=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){ed(t,h===void 0?new Bc(o,i,e):new kc(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new zc(o),ed(t,g)),t=g}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Wg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nd=new nt;function Zg(i){ct._getMatrix(nd,ct.workingColorSpace,i);let e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yg(i.getShaderSource(e),o)}else return r}function $g(i,e){let t=Zg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function Kg(i,e){let t=Jg[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new $;function Qg(){ct.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Br(i){return i!==""}function sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(nx,ix)}function ix(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hc(t)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(sx,rx)}function rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ax={[zi]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[Fs]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[oo]:"ENVMAP_BLENDING_MULTIPLY",[Su]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ox(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cx(t),g=ux(t),l=jg(t),x=ex(r),m=s.createProgram(),S,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(S=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?at.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,$g("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Hc(a),a=sd(a,t),a=rd(a,t),o=Hc(o),o=sd(o,t),o=rd(o,t),a=ad(a),o=ad(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=f+S+a,A=f+p+o,b=td(s,s.VERTEX_SHADER,M),R=td(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(R)||"",y=U.trim(),V=z.trim(),B=D.trim(),H=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,R);else{let X=id(s,b,"vertex"),Q=id(s,R,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+y+`
`+X+`
`+Q)}else y!==""?je("WebGLProgram: Program Info Log:",y):(V===""||B==="")&&(G=!1);G&&(C.diagnostics={runnable:H,programLog:y,vertexShader:{log:V,prefix:S},fragmentShader:{log:B,prefix:p}})}s.deleteShader(b),s.deleteShader(R),_=new Bs(s,m),E=tx(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Xg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=R,this}var fx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=fx++,this.code=e,this.usedTimes=0}};function px(i){return i===Ei||i===Nr||i===Ur}function mx(i,e,t,n,s,r){let a=new Es,o=new Gc,c=new Set,h=[],u=new Map,g=n.logarithmicDepthBuffer,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,E,P,C,U,z){let D=C.fog,y=U.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||V,B),G=l[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let Q=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,te=Q!==void 0?Q.length:0,oe=0;y.morphAttributes.position!==void 0&&(oe=1),y.morphAttributes.normal!==void 0&&(oe=2),y.morphAttributes.color!==void 0&&(oe=3);let he,Z,ce,_e;if(G){let De=qn[G];he=De.vertexShader,Z=De.fragmentShader}else{he=_.vertexShader,Z=_.fragmentShader;let De=o.getVertexShaderStage(_),St=o.getFragmentShaderStage(_);o.update(_,De,St),ce=De.id,_e=St.id}let Re=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),K=U.isInstancedMesh===!0,me=U.isBatchedMesh===!0,fe=!!_.map,Ae=!!_.matcap,Xe=!!H,d=Xe&&H.isPMREMTexture===!0,I=!!_.aoMap,Y=!!_.lightMap,q=!!_.bumpMap&&_.wireframe===!1,se=!!_.normalMap,Te=!!_.displacementMap,ve=!!_.emissiveMap,pe=!!_.metalnessMap,Be=!!_.roughnessMap,Ge=_.anisotropy>0,N=_.clearcoat>0,ke=_.diffuseRoughness>0,ze=_.dispersion>0,Je=_.retroreflectivity>0,Se=_.iridescence>0,ht=_.sheen>0,Oe=_.transmission>0,Qe=Ge&&!!_.anisotropyMap,L=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,J=N&&!!_.clearcoatRoughnessMap,F=ke&&!!_.diffuseRoughnessMap,k=Se&&!!_.iridescenceMap,ae=Se&&!!_.iridescenceThicknessMap,le=ht&&!!_.sheenColorMap,ne=ht&&!!_.sheenRoughnessMap,ee=!!_.specularMap,ge=!!_.specularColorMap,O=!!_.specularIntensityMap,de=Oe&&!!_.transmissionMap,ue=Oe&&!!_.thicknessMap,Ie=!!_.gradientMap,we=!!_.alphaMap,Ce=_.alphaTest>0,Ze=!!_.alphaHash,rt=!!_.extensions,be=Wn;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(be=i.toneMapping);let Ke=d?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,st={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:he,fragmentShader:Z,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:me,batchingColor:me&&U._colorsTexture!==null,instancing:K,instancingColor:K&&U.instanceColor!==null,instancingMorph:K&&U.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Ae,envMap:Xe,envMapMode:Xe&&H.mapping,envMapPMREM:d,envMapMaxLod:d?Ke.length-1:null,envMapSize:d?Ke[0].width:null,aoMap:I,lightMap:Y,bumpMap:q,normalMap:se,displacementMap:Te,emissiveMap:ve,normalMapObjectSpace:se&&_.normalMapType===wu,normalMapTangentSpace:se&&_.normalMapType===Fr,packedNormalMap:se&&_.normalMapType===Fr&&px(_.normalMap.format),metalnessMap:pe,roughnessMap:Be,anisotropy:Ge,anisotropyMap:Qe,clearcoat:N,clearcoatMap:L,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:ke,diffuseRoughnessMap:F,dispersion:ze,retroreflection:Je,iridescence:Se,iridescenceMap:k,iridescenceThicknessMap:ae,sheen:ht,sheenColorMap:le,sheenRoughnessMap:ne,specularMap:ee,specularColorMap:ge,specularIntensityMap:O,transmission:Oe,transmissionMap:de,thicknessMap:ue,gradientMap:Ie,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:Ce,alphaHash:Ze,combine:_.combine,mapUv:fe&&x(_.map.channel),aoMapUv:I&&x(_.aoMap.channel),lightMapUv:Y&&x(_.lightMap.channel),bumpMapUv:q&&x(_.bumpMap.channel),normalMapUv:se&&x(_.normalMap.channel),displacementMapUv:Te&&x(_.displacementMap.channel),emissiveMapUv:ve&&x(_.emissiveMap.channel),metalnessMapUv:pe&&x(_.metalnessMap.channel),roughnessMapUv:Be&&x(_.roughnessMap.channel),anisotropyMapUv:Qe&&x(_.anisotropyMap.channel),clearcoatMapUv:L&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&x(_.diffuseRoughnessMap.channel),iridescenceMapUv:k&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(_.sheenRoughnessMap.channel),specularMapUv:ee&&x(_.specularMap.channel),specularColorMapUv:ge&&x(_.specularColorMap.channel),specularIntensityMapUv:O&&x(_.specularIntensityMap.channel),transmissionMapUv:de&&x(_.transmissionMap.channel),thicknessMapUv:ue&&x(_.thicknessMap.channel),alphaMapUv:we&&x(_.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||Ge),vertexNormals:!!y.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!y.attributes.uv&&(fe||we),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||y.attributes.normal===void 0&&se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:ve&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===$t,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function S(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)E.push(P),E.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(E,_),f(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function f(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let E=l[_.type],P;if(E){let C=qn[E];P=Gu.clone(C.uniforms)}else P=_.uniforms;return P}function A(_,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new dx(i,E,_,s),h.push(P),u.set(E,P)),P}function b(_){if(--_.usedTimes===0){let E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:M,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:h,dispose:w}}function gx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(l){let x=0;return l.isInstancedMesh&&(x+=2),l.isSkinnedMesh&&(x+=1),x}function o(l,x,m,S,p,f){let M=i[e];return M===void 0?(M={id:l.id,object:l,geometry:x,material:m,materialVariant:a(l),groupOrder:S,renderOrder:l.renderOrder,z:p,group:f},i[e]=M):(M.id=l.id,M.object=l,M.geometry=x,M.material=m,M.materialVariant=a(l),M.groupOrder=S,M.renderOrder=l.renderOrder,M.z=p,M.group=f),e++,M}function c(l,x,m,S,p,f,M){M.reversedDepth===!0&&(p=-p);let A=o(l,x,m,S,p,f);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function h(l,x,m,S,p,f){let M=o(l,x,m,S,p,f);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(l,x){t.length>1&&t.sort(l||xx),n.length>1&&n.sort(x||ld),s.length>1&&s.sort(x||ld)}function g(){for(let l=e,x=i.length;l<x;l++){let m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:g,sort:u}}function _x(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new cd,i.set(n,[a])):s>=r.length?(a=new cd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Ye};break;case"SpotLight":t={position:new $,direction:new $,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mx=0;function Sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new yx,t=vx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new $);let s=new $,r=new mt,a=new mt;function o(h){let u=0,g=0,l=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let x=0,m=0,S=0,p=0,f=0,M=0,A=0,b=0,R=0,w=0,_=0,E=0,P=0,C=0;h.sort(Sx);for(let z=0,D=h.length;z<D;z++){let y=h[z],V=y.color,B=y.intensity,H=y.distance,G=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===Ei?G=y.shadow.map.texture:G=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)u+=V.r*B,g+=V.g*B,l+=V.b*B;else if(y.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(y.sh.coefficients[X],B);C++}else if(y.isSunLight){let X=e.get(y);if(X.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Q=y.shadow,te=t.get(y);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=te,n.sunShadowMap[m]=G;let oe=Q.getViewportCount();for(let he=0;he<oe;he++)n.sunShadowMatrix[S+he]=Q.getMatrix(he),n.sunShadowCascade[S+he]=Q._cascadeData[he];S+=oe,m++}n.sun[x]=X,x++}else if(y.isDirectionalLight){let X=e.get(y);if(X.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let Q=y.shadow,te=t.get(y);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=y.shadow.matrix,R++}n.directional[p]=X,p++}else if(y.isSpotLight){let X=e.get(y);X.position.setFromMatrixPosition(y.matrixWorld),X.color.copy(V).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(y.angle),X.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),X.decay=y.decay,n.spot[M]=X;let Q=y.shadow;if(y.map&&(n.spotLightMap[E]=y.map,E++,Q.updateMatrices(y),y.castShadow&&P++),n.spotLightMatrix[M]=Q.matrix,y.castShadow){let te=t.get(y);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[M]=te,n.spotShadowMap[M]=G,_++}M++}else if(y.isRectAreaLight){let X=e.get(y);X.color.copy(V).multiplyScalar(B),X.halfWidth.set(y.width*.5,0,0),X.halfHeight.set(0,y.height*.5,0),n.rectArea[A]=X,A++}else if(y.isPointLight){let X=e.get(y);if(X.color.copy(y.color).multiplyScalar(y.intensity),X.distance=y.distance,X.decay=y.decay,y.castShadow){let Q=y.shadow,te=t.get(y);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=G,n.pointShadowMatrix[f]=y.shadow.matrix,w++}n.point[f]=X,f++}else if(y.isHemisphereLight){let X=e.get(y);X.skyColor.copy(y.color).multiplyScalar(B),X.groundColor.copy(y.groundColor).multiplyScalar(B),n.hemi[b]=X,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=l;let U=n.hash;(U.sunLength!==x||U.directionalLength!==p||U.pointLength!==f||U.spotLength!==M||U.rectAreaLength!==A||U.hemiLength!==b||U.numSunShadows!==m||U.numDirectionalShadows!==R||U.numPointShadows!==w||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==C)&&(n.sun.length=x,n.directional.length=p,n.spot.length=M,n.rectArea.length=A,n.point.length=f,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,U.sunLength=x,U.directionalLength=p,U.pointLength=f,U.spotLength=M,U.rectAreaLength=A,U.hemiLength=b,U.numSunShadows=m,U.numDirectionalShadows=R,U.numPointShadows=w,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=C,n.version=Mx++)}function c(h,u){let g=0,l=0,x=0,m=0,S=0,p=0,f=u.matrixWorldInverse;for(let M=0,A=h.length;M<A;M++){let b=h[M];if(b.isSunLight){let R=n.sun[g];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),g++}else if(b.isDirectionalLight){let R=n.directional[l];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),l++}else if(b.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),m++}else if(b.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let R=n.point[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),x++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:o,setupView:c,state:n}}function hd(i){let e=new bx(i),t=[],n=[],s=[];function r(g){u.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function c(){e.setup(t),s.sort((g,l)=>g.priority-l.priority||g.id-l.id)}function h(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Ex(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hd(i),e.set(s,[o])):r>=a.length?(o=new hd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Rx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],ud=new mt,Or=new $,Oc=new $;function Cx(i,e,t){let n=new _i,s=new et,r=new et,a=new At,o=new Ya,c=new Za,h={},u=t.maxTextureSize,g={[bi]:$t,[$t]:bi,[En]:En},l=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:Tx,fragmentShader:wx}),x=l.clone();x.defines.HORIZONTAL_PASS=1;let m=new Ft;m.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new $e(m,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zi;let f=this.type;this.render=function(w,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===iu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zi);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=f!==this.type;D&&_.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(V=>V.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,V=w.length;y<V;y++){let B=w[y],H=B.shadow;if(H===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let G=H.getFrameExtents();s.multiply(G),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ns){if(B.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new gn(s.x,s.y,{format:Ei,type:Fn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new ri(s.x,s.y,Tn),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt}else B.isPointLight?(H.map=new kr(s.x),H.map.depthTexture=new xr(s.x,Un)):(H.map=new gn(s.x,s.y),H.map.depthTexture=new ri(s.x,s.y,Un)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=ii,this.type===zi?(H.map.depthTexture.compareFunction=X?bc:Sc,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xt,H.map.depthTexture.magFilter=Xt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();B.isPointLight!==!0&&H.updateMatrices(B,E);let te=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let oe=0;oe<Q;oe++){let he=H.getCamera(oe);if(B.isPointLight){let Z=H.camera,ce=H.matrix,_e=B.distance||Z.far;_e!==Z.far&&(Z.far=_e,Z.updateProjectionMatrix()),Or.setFromMatrixPosition(B.matrixWorld),Z.position.copy(Or),Oc.copy(Z.position),Oc.add(Ax[oe]),Z.up.copy(Rx[oe]),Z.lookAt(Oc),Z.updateMatrixWorld(),ce.makeTranslation(-Or.x,-Or.y,-Or.z),ud.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ud,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(oe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(a)}n=H.getFrustum(oe),b(_,E,he,B,te,this.type)}H.isPointLightShadow!==!0&&this.type===Ns&&M(H,E),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,U)};function M(w,_){let E=e.update(S);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:Ei,type:Fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),l.uniforms.shadow_pass.value=w.map.depthTexture,l.uniforms.resolution.value.set(w.map.width,w.map.height),l.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,E,l,S,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,E,x,S,null)}function A(w,_,E,P){let C=null,U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=C.uuid,D=_.uuid,y=h[z];y===void 0&&(y={},h[z]=y);let V=y[D];V===void 0&&(V=C.clone(),y[D]=V,_.addEventListener("dispose",R)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Ns?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:g[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=E}return C}function b(w,_,E,P,C,U){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Ns)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let y=e.update(w),V=w.material;if(Array.isArray(V)){let B=y.groups;for(let H=0,G=B.length;H<G;H++){let X=B[H],Q=V[X.materialIndex];if(Q&&Q.visible){let te=A(w,Q,P,U);w.onBeforeShadow(i,w,_,E,y,te,X),i.renderBufferDirect(E,null,y,te,w,X),w.onAfterShadow(i,w,_,E,y,te,X)}}}else if(V.visible){let B=A(w,V,P,U);w.onBeforeShadow(i,w,_,E,y,B,null),i.renderBufferDirect(E,null,y,B,w,null),w.onAfterShadow(i,w,_,E,y,B,null)}}let D=w.children;for(let y=0,V=D.length;y<V;y++)b(D[y],_,E,P,C,U)}function R(w){w.target.removeEventListener("dispose",R);for(let E in h){let P=h[E],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ix(i,e){function t(){let O=!1,de=new At,ue=null,Ie=new At(0,0,0,0);return{setMask:function(we){ue!==we&&!O&&(i.colorMask(we,we,we,we),ue=we)},setLocked:function(we){O=we},setClear:function(we,Ce,Ze,rt,be){be===!0&&(we*=rt,Ce*=rt,Ze*=rt),de.set(we,Ce,Ze,rt),Ie.equals(de)===!1&&(i.clearColor(we,Ce,Ze,rt),Ie.copy(de))},reset:function(){O=!1,ue=null,Ie.set(-1,0,0,0)}}}function n(){let O=!1,de=!1,ue=null,Ie=null,we=null;return{setReversed:function(Ce){if(de!==Ce){let Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),de=Ce;let rt=we;we=null,this.setClear(rt)}},getReversed:function(){return de},setTest:function(Ce){Ce?ye(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!O&&(i.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(de&&(Ce=Fu[Ce]),Ie!==Ce){switch(Ce){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ce}},setLocked:function(Ce){O=Ce},setClear:function(Ce){we!==Ce&&(we=Ce,de&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){O=!1,ue=null,Ie=null,we=null,de=!1}}}function s(){let O=!1,de=null,ue=null,Ie=null,we=null,Ce=null,Ze=null,rt=null,be=null;return{setTest:function(Ke){O||(Ke?ye(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Ke){de!==Ke&&!O&&(i.stencilMask(Ke),de=Ke)},setFunc:function(Ke,st,De){(ue!==Ke||Ie!==st||we!==De)&&(i.stencilFunc(Ke,st,De),ue=Ke,Ie=st,we=De)},setOp:function(Ke,st,De){(Ce!==Ke||Ze!==st||rt!==De)&&(i.stencilOp(Ke,st,De),Ce=Ke,Ze=st,rt=De)},setLocked:function(Ke){O=Ke},setClear:function(Ke){be!==Ke&&(i.clearStencil(Ke),be=Ke)},reset:function(){O=!1,de=null,ue=null,Ie=null,we=null,Ce=null,Ze=null,rt=null,be=null}}}let r=new t,a=new n,o=new s,c={},h=new WeakMap,u={},g={},l={},x=new WeakMap,m=[],S=null,p=!1,f=null,M=null,A=null,b=null,R=null,w=null,_=null,E=new Ye(0,0,0),P=0,C=!1,U=null,z=null,D=null,y=null,V=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=G>=2);let Q=null,te={},oe=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),Z=new At().fromArray(oe),ce=new At().fromArray(he);function _e(O,de,ue,Ie){let we=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(O,Ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ue;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(de+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ce}let Re={};Re[i.TEXTURE_2D]=_e(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=_e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=_e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=_e(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(vs),q(!1),se(ic),ye(i.CULL_FACE),I(Hi);function ye(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function K(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function me(O,de){return l[O]!==de?(i.bindFramebuffer(O,de),l[O]=de,O===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=de),O===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=de),!0):!1}function fe(O,de){let ue=m,Ie=!1;if(O){ue=x.get(de),ue===void 0&&(ue=[],x.set(de,ue));let we=O.textures;if(ue.length!==we.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=we.length;Ce<Ze;Ce++)ue[Ce]=i.COLOR_ATTACHMENT0+Ce;ue.length=we.length,Ie=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(ue)}function Ae(O){return S!==O?(i.useProgram(O),S=O,!0):!1}let Xe={[Gi]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[au]:i.FUNC_REVERSE_SUBTRACT};Xe[ou]=i.MIN,Xe[lu]=i.MAX;let d={[cu]:i.ZERO,[hu]:i.ONE,[uu]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[yu]:i.ONE_MINUS_CONSTANT_COLOR,[vu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(O,de,ue,Ie,we,Ce,Ze,rt,be,Ke){if(O===Hi){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(ye(i.BLEND),p=!0),O!==su){if(O!==f||Ke!==C){if((M!==Gi||R!==Gi)&&(i.blendEquation(i.FUNC_ADD),M=Gi,R=Gi),Ke)switch(O){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}A=null,b=null,w=null,_=null,E.set(0,0,0),P=0,f=O,C=Ke}return}we=we||de,Ce=Ce||ue,Ze=Ze||Ie,(de!==M||we!==R)&&(i.blendEquationSeparate(Xe[de],Xe[we]),M=de,R=we),(ue!==A||Ie!==b||Ce!==w||Ze!==_)&&(i.blendFuncSeparate(d[ue],d[Ie],d[Ce],d[Ze]),A=ue,b=Ie,w=Ce,_=Ze),(rt.equals(E)===!1||be!==P)&&(i.blendColor(rt.r,rt.g,rt.b,be),E.copy(rt),P=be),f=O,C=!1}function Y(O,de){O.side===En?K(i.CULL_FACE):ye(i.CULL_FACE);let ue=O.side===$t;de&&(ue=!ue),q(ue),O.blending===Us&&O.transparent===!1?I(Hi):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ie=O.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ve(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(O){U!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),U=O)}function se(O){O!==tu?(ye(i.CULL_FACE),O!==z&&(O===ic?i.cullFace(i.BACK):O===nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),z=O}function Te(O){O!==D&&(H&&i.lineWidth(O),D=O)}function ve(O,de,ue){O?(ye(i.POLYGON_OFFSET_FILL),(y!==de||V!==ue)&&(y=de,V=ue,a.getReversed()&&(de=-de,ue=-ue),i.polygonOffset(de,ue))):K(i.POLYGON_OFFSET_FILL)}function pe(O){O?ye(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Be(O){O===void 0&&(O=i.TEXTURE0+B-1),Q!==O&&(i.activeTexture(O),Q=O)}function Ge(O,de,ue){ue===void 0&&(Q===null?ue=i.TEXTURE0+B-1:ue=Q);let Ie=te[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},te[ue]=Ie),(Ie.type!==O||Ie.texture!==de)&&(Q!==ue&&(i.activeTexture(ue),Q=ue),i.bindTexture(O,de||Re[O]),Ie.type=O,Ie.texture=de)}function N(){let O=te[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Je(){try{i.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Se(){try{i.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Qe(){try{i.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function v(){try{i.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function J(){try{i.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function F(O){return g[O]!==void 0?g[O]:i.getParameter(O)}function k(O,de){g[O]!==de&&(i.pixelStorei(O,de),g[O]=de)}function ae(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function le(O){ce.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function ne(O,de){let ue=h.get(de);ue===void 0&&(ue=new WeakMap,h.set(de,ue));let Ie=ue.get(O);Ie===void 0&&(Ie=i.getUniformBlockIndex(de,O.name),i.uniformBlockBinding(de,Ie,Ie),ue.set(O,Ie))}function ee(O,de,ue){let we=h.get(de).get(O);c[we]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ue),c[we]=ue)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},Q=null,te={},l={},c={},x=new WeakMap,m=[],S=null,p=!1,f=null,M=null,A=null,b=null,R=null,w=null,_=null,E=new Ye(0,0,0),P=0,C=!1,U=null,z=null,D=null,y=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:K,bindFramebuffer:me,drawBuffers:fe,useProgram:Ae,setBlending:I,setMaterial:Y,setFlipSided:q,setCullFace:se,setLineWidth:Te,setPolygonOffset:ve,setScissorTest:pe,activeTexture:Be,bindTexture:Ge,unbindTexture:N,compressedTexImage2D:ke,compressedTexImage3D:ze,texImage2D:v,texImage3D:J,pixelStorei:k,getParameter:F,updateUBOMapping:ne,uniformBlockBinding:ee,texStorage2D:Qe,texStorage3D:L,texSubImage2D:Je,texSubImage3D:Se,compressedTexSubImage2D:ht,compressedTexSubImage3D:Oe,scissor:ae,viewport:le,reset:ge}}function Px(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new et,u=new WeakMap,g=new Set,l,x=new WeakMap,m=new Set,S=new FinalizationRegistry(L=>m.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,v){return p?new OffscreenCanvas(L,v):or("canvas")}function M(L,v,J){let F=1,k=Qe(L);if((k.width>J||k.height>J)&&(F=J/Math.max(k.width,k.height)),F<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ae=Math.floor(F*k.width),le=Math.floor(F*k.height);l===void 0&&(l=f(ae,le));let ne=v?f(ae,le):l;return ne.width=ae,ne.height=le,ne.getContext("2d").drawImage(L,0,0,ae,le),je("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ae+"x"+le+")."),ne}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L;return L}function A(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,v,J,F,k,ae=!1){if(L!==null){if(i[L]!==void 0)return i[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le;F&&(le=e.get("EXT_texture_norm16"),le||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=v;if(v===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8),J===i.UNSIGNED_SHORT&&le&&(ne=le.R16_EXT),J===i.SHORT&&le&&(ne=le.R16_SNORM_EXT)),v===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),v===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8),J===i.UNSIGNED_SHORT&&le&&(ne=le.RG16_EXT),J===i.SHORT&&le&&(ne=le.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),v===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),v===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),v===i.RGB&&(J===i.UNSIGNED_SHORT&&le&&(ne=le.RGB16_EXT),J===i.SHORT&&le&&(ne=le.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),v===i.RGBA){let ee=ae?ar:ct.getTransfer(k);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=ee===yt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&le&&(ne=le.RGBA16_EXT),J===i.SHORT&&le&&(ne=le.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(L,v){let J;return L?v===null||v===Un||v===Wi?J=i.DEPTH24_STENCIL8:v===Tn?J=i.DEPTH32F_STENCIL8:v===Os&&(J=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Un||v===Wi?J=i.DEPTH_COMPONENT24:v===Tn?J=i.DEPTH_COMPONENT32F:v===Os&&(J=i.DEPTH_COMPONENT16),J}function E(L,v){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xt&&L.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?v.mipmaps.length:1}function P(L){let v=new WeakRef(L);n.get(L).__ref=v,m.add(v),S.register(L,v,v)}function C(L){let v=n.get(L).__ref;v!==void 0&&(m.delete(v),S.unregister(v))}function U(L){D(L.target)}function z(L){y(L.target)}function D(L){L.removeEventListener("dispose",U),C(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&g.delete(L)}function y(L){L.removeEventListener("dispose",z),C(L),G(L)}function V(){for(let L of m){let v=L.deref();v!==void 0&&(v.isRenderTarget===!0?y(v):D(v))}m.clear(),g.clear()}function B(L){let v=n.get(L);if(v.__webglInit===void 0)return;let J=L.source,F=x.get(J);if(F){let k=F[v.__cacheKey];k.usedTimes--,k.usedTimes===0&&H(L),Object.keys(F).length===0&&x.delete(J)}n.remove(L)}function H(L){let v=n.get(L);i.deleteTexture(v.__webglTexture);let J=L.source,F=x.get(J);delete F[v.__cacheKey],a.memory.textures--}function G(L){let v=n.get(L);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&D(J),L.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let ae=0;ae<v.__webglFramebuffer[k].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[k][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=L.textures;for(let k=0,ae=F.length;k<ae;k++){let le=n.get(F[k]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(F[k])}n.remove(L)}let X=0;function Q(){X=0}function te(){return X}function oe(L){X=L}function he(){let L=X;return L>=s.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function Z(L){let v=[];return v.push(L.wrapS),v.push(L.wrapT),v.push(L.wrapR||0),v.push(L.magFilter),v.push(L.minFilter),v.push(L.anisotropy),v.push(L.internalFormat),v.push(L.format),v.push(L.type),v.push(L.generateMipmaps),v.push(L.mipmapsAutoUpdate),v.push(L.premultiplyAlpha),v.push(L.flipY),v.push(L.unpackAlignment),v.push(L.colorSpace),v.join()}function ce(L,v){let J=n.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let F=L.image;if(F===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(J,L,v);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+v)}function _e(L,v){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Y(J,L,v);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+v)}function Re(L,v){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Y(J,L,v);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+v)}function ye(L,v){let J=n.get(L);if(L.version>0&&J.__version!==L.version){q(J,L,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+v)}let K={[Ua]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},me={[Xt]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},fe={[Ru]:i.NEVER,[Ec]:i.ALWAYS,[Cu]:i.LESS,[Sc]:i.LEQUAL,[Iu]:i.EQUAL,[bc]:i.GEQUAL,[Pu]:i.GREATER,[Lu]:i.NOTEQUAL};function Ae(L,v){if(v.type===Tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===ho||v.magFilter===Cr||v.magFilter===ai||v.minFilter===ln||v.minFilter===ho||v.minFilter===Cr||v.minFilter===ai)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,K[v.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,K[v.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,K[v.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,me[v.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Cr&&v.minFilter!==ai||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(L,v){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,v.addEventListener("dispose",U),P(v));let F=v.source,k=x.get(F);k===void 0&&(k={},x.set(F,k));let ae=Z(v);if(ae!==L.__cacheKey){k[ae]===void 0&&(k[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),k[ae].usedTimes++;let le=k[L.__cacheKey];le!==void 0&&(k[L.__cacheKey].usedTimes--,le.usedTimes===0&&H(v)),L.__cacheKey=ae,L.__webglTexture=k[ae].texture}return J}function d(L,v,J){return Math.floor(Math.floor(L/J)/v)}function I(L,v,J,F){let ae=L.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,J,F,v.data);else{ae.sort((O,de)=>O.start-de.start);let le=0;for(let O=1;O<ae.length;O++){let de=ae[le],ue=ae[O],Ie=de.start+de.count,we=d(ue.start,v.width,4),Ce=d(de.start,v.width,4);ue.start<=Ie+1&&we===Ce&&d(ue.start+ue.count-1,v.width,4)===we?de.count=Math.max(de.count,ue.start+ue.count-de.start):(++le,ae[le]=ue)}ae.length=le+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let O=0,de=ae.length;O<de;O++){let ue=ae[O],Ie=Math.floor(ue.start/4),we=Math.ceil(ue.count/4),Ce=Ie%v.width,Ze=Math.floor(Ie/v.width),rt=we,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ze,rt,be,J,F,v.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Y(L,v,J){let F=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(F=i.TEXTURE_3D);let k=Xe(L,v),ae=v.source;t.bindTexture(F,L.__webglTexture,i.TEXTURE0+J);let le=n.get(ae);if(ae.version!==le.__version||k===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let be=ct.getPrimaries(ct.workingColorSpace),Ke=v.colorSpace===li?null:ct.getPrimaries(v.colorSpace),st=v.colorSpace===li||be===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=M(v.image,!1,s.maxTextureSize);ee=Oe(v,ee);let ge=r.convert(v.format,v.colorSpace),O=r.convert(v.type),de=w(v.internalFormat,ge,O,v.normalized,v.colorSpace,v.isVideoTexture);Ae(F,v);let ue,Ie=v.mipmaps,we=v.isVideoTexture!==!0,Ce=le.__version===void 0||k===!0,Ze=ae.dataReady,rt=E(v,ee);if(v.isDepthTexture)de=_(v.format===oi,v.type),Ce&&(we?t.texStorage2D(i.TEXTURE_2D,1,de,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,de,ee.width,ee.height,0,ge,O,null));else if(v.isDataTexture)if(Ie.length>0){we&&Ce&&t.texStorage2D(i.TEXTURE_2D,rt,de,Ie[0].width,Ie[0].height);for(let be=0,Ke=Ie.length;be<Ke;be++)ue=Ie[be],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ue.width,ue.height,ge,O,ue.data):t.texImage2D(i.TEXTURE_2D,be,de,ue.width,ue.height,0,ge,O,ue.data);v.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(i.TEXTURE_2D,rt,de,ee.width,ee.height),Ze&&I(v,ee,ge,O)):t.texImage2D(i.TEXTURE_2D,0,de,ee.width,ee.height,0,ge,O,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,de,Ie[0].width,Ie[0].height,ee.depth);for(let be=0,Ke=Ie.length;be<Ke;be++)if(ue=Ie[be],v.format!==On)if(ge!==null)if(we){if(Ze)if(v.layerUpdates.size>0){let st=Ic(ue.width,ue.height,v.format,v.type);for(let De of v.layerUpdates){let St=ue.data.subarray(De*st/ue.data.BYTES_PER_ELEMENT,(De+1)*st/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,De,ue.width,ue.height,1,ge,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ue.width,ue.height,ee.depth,ge,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,de,ue.width,ue.height,ee.depth,0,ue.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ue.width,ue.height,ee.depth,ge,O,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,de,ue.width,ue.height,ee.depth,0,ge,O,ue.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(i.TEXTURE_2D,rt,de,Ie[0].width,Ie[0].height);for(let be=0,Ke=Ie.length;be<Ke;be++)ue=Ie[be],v.format!==On?ge!==null?we?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ue.width,ue.height,ge,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,be,de,ue.width,ue.height,0,ue.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ue.width,ue.height,ge,O,ue.data):t.texImage2D(i.TEXTURE_2D,be,de,ue.width,ue.height,0,ge,O,ue.data)}else if(v.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,de,ee.width,ee.height,ee.depth),Ze)if(v.layerUpdates.size>0){let be=Ic(ee.width,ee.height,v.format,v.type);for(let Ke of v.layerUpdates){let st=ee.data.subarray(Ke*be/ee.data.BYTES_PER_ELEMENT,(Ke+1)*be/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ee.width,ee.height,1,ge,O,st)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,O,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,ee.width,ee.height,ee.depth,0,ge,O,ee.data);else if(v.isData3DTexture)we?(Ce&&t.texStorage3D(i.TEXTURE_3D,rt,de,ee.width,ee.height,ee.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,O,ee.data)):t.texImage3D(i.TEXTURE_3D,0,de,ee.width,ee.height,ee.depth,0,ge,O,ee.data);else if(v.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(i.TEXTURE_2D,rt,de,ee.width,ee.height);else{let be=ee.width,Ke=ee.height;for(let st=0;st<rt;st++)t.texImage2D(i.TEXTURE_2D,st,de,be,Ke,0,ge,O,null),be>>=1,Ke>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ee.parentNode!==be){be.appendChild(ee),g.add(v),be.onpaint=Ke=>{let st=Ke.changedElements;for(let De of g)st.includes(De.image)&&(De.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{let st=i.RGBA,De=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,De,St,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(we&&Ce){let be=Qe(Ie[0]);t.texStorage2D(i.TEXTURE_2D,rt,de,be.width,be.height)}for(let be=0,Ke=Ie.length;be<Ke;be++)ue=Ie[be],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ge,O,ue):t.texImage2D(i.TEXTURE_2D,be,de,ge,O,ue);v.generateMipmaps=!1}else if(we){if(Ce){let be=Qe(ee);t.texStorage2D(i.TEXTURE_2D,rt,de,be.width,be.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,O,ee)}else t.texImage2D(i.TEXTURE_2D,0,de,ge,O,ee);A(v)&&v.mipmapsAutoUpdate===!0&&b(F),le.__version=ae.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function q(L,v,J){if(v.image.length!==6)return;let F=Xe(L,v),k=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let ae=n.get(k);if(k.version!==ae.__version||F===!0){t.activeTexture(i.TEXTURE0+J);let le=ct.getPrimaries(ct.workingColorSpace),ne=v.colorSpace===li?null:ct.getPrimaries(v.colorSpace),ee=v.colorSpace===li||le===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,O=v.image[0]&&v.image[0].isDataTexture,de=[];for(let De=0;De<6;De++)!ge&&!O?de[De]=M(v.image[De],!0,s.maxCubemapSize):de[De]=O?v.image[De].image:v.image[De],de[De]=Oe(v,de[De]);let ue=de[0],Ie=r.convert(v.format,v.colorSpace),we=r.convert(v.type),Ce=w(v.internalFormat,Ie,we,v.normalized,v.colorSpace),Ze=v.isVideoTexture!==!0,rt=ae.__version===void 0||F===!0,be=k.dataReady,Ke=E(v,ue);Ae(i.TEXTURE_CUBE_MAP,v);let st;if(v.isDepthTexture){if(Ce=_(v.format===oi,v.type),rt)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ue.width,ue.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,ue.width,ue.height,0,Ie,we,null)}else if(ge){Ze&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ce,ue.width,ue.height);for(let De=0;De<6;De++){st=de[De].mipmaps;for(let St=0;St<st.length;St++){let Ht=st[St];v.format!==On?Ie!==null?Ze?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St,0,0,Ht.width,Ht.height,Ie,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St,Ce,Ht.width,Ht.height,0,Ht.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St,0,0,Ht.width,Ht.height,Ie,we,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St,Ce,Ht.width,Ht.height,0,Ie,we,Ht.data)}}}else{if(st=v.mipmaps,Ze&&rt){st.length>0&&Ke++;let De=Qe(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(O){Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,de[De].width,de[De].height,Ie,we,de[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,de[De].width,de[De].height,0,Ie,we,de[De].data);for(let St=0;St<st.length;St++){let ui=st[St].image[De].image;Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St+1,0,0,ui.width,ui.height,Ie,we,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St+1,Ce,ui.width,ui.height,0,Ie,we,ui.data)}}else{Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Ie,we,de[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,Ie,we,de[De]);for(let St=0;St<st.length;St++){let Ht=st[St];Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St+1,0,0,Ie,we,Ht.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,St+1,Ce,Ie,we,Ht.image[De])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ae.__version=k.version,v.onUpdate&&v.onUpdate(v)}L.__version=v.version}function se(L,v,J,F,k,ae){let le=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),ee=w(J.internalFormat,le,ne,J.normalized,J.colorSpace),ge=n.get(v),O=n.get(J);if(O.__renderTarget=v,!ge.__hasExternalTextures){let de=Math.max(1,v.width>>ae),ue=Math.max(1,v.height>>ae);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,ae,ee,de,ue,v.depth,0,le,ne,null):t.texImage2D(k,ae,ee,de,ue,0,le,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,k,O.__webglTexture,0,Je(v)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,k,O.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(L,v,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),v.depthBuffer){let F=v.depthTexture,k=F&&F.isDepthTexture?F.type:null,ae=_(v.stencilBuffer,k),le=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(v),ae,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,L)}else{let F=v.textures;for(let k=0;k<F.length;k++){let ae=F[k],le=r.convert(ae.format,ae.colorSpace),ne=r.convert(ae.type),ee=w(ae.internalFormat,le,ne,ae.normalized,ae.colorSpace);Se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je(v),ee,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je(v),ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(L,v,J){let F=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(v.depthTexture);k.__renderTarget=v;let ae=F?v.depthTexture.image[0]:v.depthTexture.image;(!k.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),F?ye(v.depthTexture,0):ce(v.depthTexture,0);let le=k.__webglTexture,ne=Je(v),ee=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ge=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ii)Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,le,0);else if(v.depthTexture.format===oi)Se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ee,le,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ee,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(L){let v=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==L.depthTexture){let F=L.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),F){let k=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,F.removeEventListener("dispose",k)};F.addEventListener("dispose",k),v.__depthDisposeCallback=k}v.__boundDepthTexture=F}if(L.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let F=0;F<6;F++)ve(v.__webglFramebuffer[F],L,F);else L.texture.mipmaps.length>0?ve(v.__webglFramebuffer[0],L,0):ve(v.__webglFramebuffer,L,0);else if(J){v.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[F]),v.__webglDepthbuffer[F]===void 0)v.__webglDepthbuffer[F]=i.createRenderbuffer(),Te(v.__webglDepthbuffer[F],L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ae)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Te(v.__webglDepthbuffer,L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,v,J){let F=n.get(L);v!==void 0&&se(F.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&pe(L)}function Ge(L){let v=L.texture,J=n.get(L),F=n.get(v);L.addEventListener("dispose",z),P(L);let k=L.textures,ae=L.isWebGLCubeRenderTarget===!0,le=k.length>1;if(le||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=v.version,a.memory.textures++),ae){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let ee=0;ee<v.mipmaps.length;ee++)J.__webglFramebuffer[ne][ee]=i.createFramebuffer()}else J.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<v.mipmaps.length;ne++)J.__webglFramebuffer[ne]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(le)for(let ne=0,ee=k.length;ne<ee;ne++){let ge=n.get(k[ne]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Se(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<k.length;ne++){let ee=k[ne];J.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let ge=r.convert(ee.format,ee.colorSpace),O=r.convert(ee.type),de=w(ee.internalFormat,ge,O,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),ue=Je(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,de,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,v);for(let ne=0;ne<6;ne++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)se(J.__webglFramebuffer[ne][ee],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ee);else se(J.__webglFramebuffer[ne],L,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);A(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(le){for(let ne=0,ee=k.length;ne<ee;ne++){let ge=k[ne],O=n.get(ge),de=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(de=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,O.__webglTexture),Ae(de,ge),se(J.__webglFramebuffer,L,ge,i.COLOR_ATTACHMENT0+ne,de,0),A(ge)&&b(de)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,F.__webglTexture),Ae(ne,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)se(J.__webglFramebuffer[ee],L,v,i.COLOR_ATTACHMENT0,ne,ee);else se(J.__webglFramebuffer,L,v,i.COLOR_ATTACHMENT0,ne,0);A(v)?b(ne):v.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&pe(L)}function N(L){let v=L.textures;for(let J=0,F=v.length;J<F;J++){let k=v[J];if(A(k)&&k.mipmapsAutoUpdate===!0){let ae=R(L),le=n.get(k).__webglTexture;t.bindTexture(ae,le),b(ae),t.unbindTexture()}}}let ke=[];function ze(L){if(L.samples>0){if(Se(L)===!1){let v=L.textures,J=L.width,F=L.height,k=i.COLOR_BUFFER_BIT,ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(L),ne=v.length>1;if(ne)for(let ge=0;ge<v.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ge]);let O=n.get(v[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,J,F,0,0,J,F,k,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ke.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ge=0;ge<v.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,le.__webglColorRenderbuffer[ge]);let O=n.get(v[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let v=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Je(L){return Math.min(s.maxSamples,L.samples)}function Se(L){let v=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(L){let v=a.render.frame;u.get(L)!==v&&(u.set(L,v),L.update())}function Oe(L,v){let J=L.colorSpace,F=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==rr&&J!==li&&(ct.getTransfer(J)===yt?(F!==On||k!==dn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",J)),v}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=he,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=_e,this.setTexture3D=Re,this.setTextureCube=ye,this.rebindTextures=Be,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Se,this.dispose=V}function Lx(i,e){function t(n,s=li){let r,a=ct.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return i.BYTE;if(n===xc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===On)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===vo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Eo||n===To||n===wo||n===Ao||n===Nr||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Eo)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===Ur||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,g=null,l=null,x=null,m=null,S=typeof XRWebGLBinding<"u",p=new Wc,f={},M=t.getContextAttributes(),A=null,b=null,R=[],w=[],_=new et,E=null,P=null,C=new tn;C.viewport=new At;let U=new tn;U.viewport=new At;let z=[C,U],D=new ro,y=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=R[Z];return ce===void 0&&(ce=new Ts,R[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=R[Z];return ce===void 0&&(ce=new Ts,R[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=R[Z];return ce===void 0&&(ce=new Ts,R[Z]=ce),ce.getHandSpace()};function B(Z){let ce=w.indexOf(Z.inputSource);if(ce===-1)return;let _e=R[ce];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,h||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<R.length;Z++){let ce=w[Z];ce!==null&&(w[Z]=null,R[Z].disconnect(ce))}y=null,V=null,p.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(A),x=null,l=null,g=null,s=null,b=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return l!==null?l:x},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Re=null,ye=null;M.depth&&(ye=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?oi:ii,Re=M.stencil?Wi:Un);let K={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};g=this.getBinding(),l=g.createProjectionLayer(K),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),b=new gn(l.textureWidth,l.textureHeight,{format:On,type:dn,depthTexture:new ri(l.textureWidth,l.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1,storeMultisampledDepthBuffer:l.ignoreDepthValues===!1,storeMultisampledStencilBuffer:l.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new gn(x.framebufferWidth,x.framebufferHeight,{format:On,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Z){for(let ce=0;ce<Z.removed.length;ce++){let _e=Z.removed[ce],Re=w.indexOf(_e);Re>=0&&(w[Re]=null,R[Re].disconnect(_e))}for(let ce=0;ce<Z.added.length;ce++){let _e=Z.added[ce],Re=w.indexOf(_e);if(Re===-1){for(let K=0;K<R.length;K++)if(K>=w.length){w.push(_e),Re=K;break}else if(w[K]===null){w[K]=_e,Re=K;break}if(Re===-1)break}let ye=R[Re];ye&&ye.connect(_e)}}function X(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ce=Z.near,_e=Z.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),D.near=U.near=C.near=ce,D.far=U.far=C.far=_e,(y!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),y=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,C.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Re=Z.parent,ye=D.cameras;X(D,Re);for(let K=0;K<ye.length;K++)X(ye[K],Re);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,D,Re)};function Q(Z,ce,_e){_e===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ba*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(l===null&&x===null))return c},this.setFoveation=function(Z){c=Z,l!==null&&(l.fixedFoveation=Z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return f[Z]};let te=null;function oe(Z,ce){if(u=ce.getViewerPose(h||a),m=ce,u!==null){let _e=u.views;x!==null&&(e.setRenderTargetFramebuffer(b,x.framebuffer),e.setRenderTarget(b));let Re=!1;_e.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let fe=0;fe<_e.length;fe++){let Ae=_e[fe],Xe=null;if(x!==null)Xe=x.getViewport(Ae);else{let I=g.getViewSubImage(l,Ae);Xe=I.viewport,fe===0&&(e.setRenderTargetTextures(b,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(b))}let d=z[fe];d===void 0&&(d=new tn,d.layers.enable(fe),d.viewport=new At,z[fe]=d),d.matrix.fromArray(Ae.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.projectionMatrix.fromArray(Ae.projectionMatrix),d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),fe===0&&(D.matrix.copy(d.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push(d)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){g=n.getBinding();let fe=g.getDepthInformation(_e[0]);fe&&fe.isValid&&fe.texture&&p.init(fe,s.renderState)}if(ye&&ye.includes("camera-access")&&S){e.state.unbindTexture(),g=n.getBinding();for(let fe=0;fe<_e.length;fe++){let Ae=_e[fe].camera;if(Ae){let Xe=f[Ae];Xe||(Xe=new _r,f[Ae]=Xe);let d=g.getCameraImage(Ae);Xe.sourceTexture=d}}}}for(let _e=0;_e<R.length;_e++){let Re=w[_e],ye=R[_e];Re!==null&&ye!==void 0&&ye.update(Re,ce,h||a)}te&&te(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let he=new dd;he.setAnimationLoop(oe),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}},Ux=new mt,Sd=new nt;Sd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ac(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,A,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),g(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),l(p,f),f.isMeshPhysicalMaterial&&x(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),S(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,M,A):f.isSpriteMaterial?h(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$t&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$t&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=e.get(f),A=M.envMap,b=M.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Sd),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,M,A){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=A*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function g(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function l(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function x(p,f,M){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function S(p,f){let M=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},r={};function a(M,A){let b=A.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,A){let b=s[M.id];b===void 0&&(m(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",p));let R=A.program;n.updateUBOMapping(M,R);let w=e.render.frame;r[M.id]!==w&&(h(M),r[M.id]=w)}function c(M){let A=i.createBuffer(),b=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(M){let A=s[M.id],b=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,_=b.length;w<_;w++){let E=b[w];if(Array.isArray(E))for(let P=0,C=E.length;P<C;P++)u(E[P],w,P,R);else u(E,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,b,R){if(l(M,A,b,R)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let E=0;for(let P=0;P<_.length;P++){let C=_[P],U=S(C,!0);g(C,M.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function g(M,A,b){typeof M=="number"||typeof M=="boolean"?A[b]=M:M.isMatrix3?(A[b]=M.elements[0],A[b+1]=M.elements[1],A[b+2]=M.elements[2],A[b+3]=0,A[b+4]=M.elements[3],A[b+5]=M.elements[4],A[b+6]=M.elements[5],A[b+7]=0,A[b+8]=M.elements[6],A[b+9]=M.elements[7],A[b+10]=M.elements[8],A[b+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-b),b):M.toArray(A,b)}function l(M,A,b,R){let w=M.value,_=A+"_"+b;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let E=R[_],P=!1;for(let C=0;C<w.length;C++)x(w[C],E,C)===!0&&(P=!0);return P}return x(w,R,_)}function x(M,A,b){if(A[b]===void 0)return typeof M=="number"||typeof M=="boolean"?A[b]=M:ArrayBuffer.isView(M)?A[b]=M.slice():A[b]=M.clone(),!0;{let R=A[b];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function m(M){let A=M.uniforms,b=0,R=16;for(let _=0,E=A.length;_<E;_++){let P=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,U=P.length;C<U;C++){let z=P[C],D=Array.isArray(z.value)?z.value:[z.value],y=Array.isArray(A[_])||Array.isArray(z.value),V=b;for(let H=0,G=D.length;H<G;H++){let X=D[H],Q=S(X,y),te=b%R,oe=te%Q.boundary,he=te+oe;b+=oe,he!==0&&R-he<Q.storage&&(b+=R-he),H===0&&(V=b),b+=Q.storage}let B=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new B((b-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let w=b%R;return w>0&&(b+=R-w),M.__size=b,M.__cache={},this}function S(M,A){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):je("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){let A=M.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xn=null;function kx(){return Xn===null&&(Xn=new pr(Bx,16,16,Ei,Fn),Xn.name="DFG_LUT",Xn.minFilter=ln,Xn.magFilter=ln,Xn.wrapS=zn,Xn.wrapT=zn,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}var Qo=class{constructor(e={}){let{canvas:t=Du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:l=!1,outputBufferType:x=dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=x,p=new Set([_o,xo,go]),f=new Set([dn,Un,Os,Wi,fo,po]),M=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,w=null,_=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,z=null,D=null,y=null,V=null;this._outputColorSpace=Wt;let B=0,H=0,G=null,X=-1,Q=null,te=new At,oe=new At,he=null,Z=new Ye(0),ce=0,_e=t.width,Re=t.height,ye=1,K=null,me=null,fe=new At(0,0,_e,Re),Ae=new At(0,0,_e,Re),Xe=!1,d=new _i,I=new Ga,Y=!1,q=!1,se=new mt,Te=new $,ve=new At,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ge(){return G===null?ye:1}let N=n;function ke(T,W){return t.getContext(T,W)}let ze,Je,Se,ht,Oe,Qe,L,v,J,F,k,ae,le,ne,ee,ge,O,de,ue,Ie,we,Ce,Ze;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",De,!1),N===null){let W="webgl2";if(N=ke(W,T),N===null)throw ke(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",De,!1),tt("WebGLRenderer: "+T.message),T}function rt(){ze=new J0(N),ze.init(),we=new Lx(N,ze),Je=new k0(N,ze,e,we),Se=new Ix(N,ze),Je.reversedDepthBuffer&&l&&Se.buffers.depth.setReversed(!0),D=N.createFramebuffer(),y=N.createFramebuffer(),V=N.createFramebuffer(),ht=new j0(N),Oe=new gx,Qe=new Px(N,ze,Se,Oe,Je,we,ht),L=new $0(C),v=new tp(N),Ce=new O0(N,v),J=new K0(N,v,ht,Ce),F=new tg(N,J,v,Ce,ht),de=new eg(N,Je,Qe),ee=new z0(Oe),k=new mx(C,L,ze,Je,Ce,ee),ae=new Fx(C,Oe),le=new _x,ne=new Ex(ze),O=new F0(C,L,Se,F,m,c),ge=new Cx(C,F,Je),Ze=new Ox(N,ht,Je,Se),ue=new B0(N,ze,ht),Ie=new Q0(N,ze,ht),ht.programs=k.programs,C.capabilities=Je,C.extensions=ze,C.properties=Oe,C.renderLists=le,C.shadowMap=ge,C.state=Se,C.info=ht}S!==dn&&(P=new ig(S,t.width,t.height,o,s,r));let be=new Xc(C,N);this.xr=be,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(T){T!==void 0&&(ye=T,this.setSize(_e,Re,!1))},this.getSize=function(T){return T.set(_e,Re)},this.setSize=function(T,W,re=!0){if(be.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=T,Re=W,t.width=Math.floor(T*ye),t.height=Math.floor(W*ye),re===!0&&(t.style.width=T+"px",t.style.height=W+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(_e*ye,Re*ye).floor()},this.setDrawingBufferSize=function(T,W,re){_e=T,Re=W,ye=re,t.width=Math.floor(T*re),t.height=Math.floor(W*re),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(S===dn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,W,re,j){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,W,re,j),Se.viewport(te.copy(fe).multiplyScalar(Ge()).round())},this.getScissor=function(T){return T.copy(Ae)},this.setScissor=function(T,W,re,j){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,W,re,j),Se.scissor(oe.copy(Ae).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){Se.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,re=!0){let j=0;if(T){let ie=!1;if(G!==null){let Le=G.texture.format;ie=p.has(Le)}if(ie){let Le=G.texture.type,He=f.has(Le),Pe=O.getClearColor(),Ue=O.getClearAlpha(),qe=Pe.r,it=Pe.g,ot=Pe.b;He?(M[0]=qe,M[1]=it,M[2]=ot,M[3]=Ue,N.clearBufferuiv(N.COLOR,0,M)):(A[0]=qe,A[1]=it,A[2]=ot,A[3]=Ue,N.clearBufferiv(N.COLOR,0,A))}else j|=N.COLOR_BUFFER_BIT}W&&(j|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",De,!1),O.dispose(),le.dispose(),ne.dispose(),Qe.dispose(),Oe.dispose(),L.dispose(),F.dispose(),J.dispose(),Ce.dispose(),Ze.dispose(),k.dispose(),be.dispose(),be.removeEventListener("sessionstart",fh),be.removeEventListener("sessionend",ph),Ci.stop()};function Ke(T){T.preventDefault(),lr("WebGLRenderer: Context Lost."),U=!0}function st(){lr("WebGLRenderer: Context Restored."),U=!1;let T=ht.autoReset,W=ge.enabled,re=ge.autoUpdate,j=ge.needsUpdate,ie=ge.type;rt(),ht.autoReset=T,ge.enabled=W,ge.autoUpdate=re,ge.needsUpdate=j,ge.type=ie}function De(T){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let W=T.target;W.removeEventListener("dispose",St),Ht(W)}function Ht(T){ui(T),Oe.remove(T)}function ui(T){let W=Oe.get(T).programs;W!==void 0&&(W.forEach(function(re){k.releaseProgram(re)}),T.isShaderMaterial&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,re,j,ie,Le){W===null&&(W=pe);let He=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Pe=uf(T,W,re,j,ie);Se.setMaterial(j,He);let Ue=re.index,qe=1;if(j.wireframe===!0){if(Ue=J.getWireframeAttribute(re),Ue===void 0)return;qe=2}let it=re.drawRange,ot=re.attributes.position,Ve=it.start*qe,lt=(it.start+it.count)*qe;Le!==null&&(Ve=Math.max(Ve,Le.start*qe),lt=Math.min(lt,(Le.start+Le.count)*qe)),Ue!==null?(Ve=Math.max(Ve,0),lt=Math.min(lt,Ue.count)):ot!=null&&(Ve=Math.max(Ve,0),lt=Math.min(lt,ot.count));let Lt=lt-Ve;if(Lt<0||Lt===1/0)return;Ce.setup(ie,j,Pe,re,Ue);let Tt,Et=ue;if(Ue!==null&&(Tt=v.get(Ue),Et=Ie,Et.setIndex(Tt)),ie.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*Ge()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(ie.isLine){let Kt=j.linewidth;Kt===void 0&&(Kt=1),Se.setLineWidth(Kt*Ge()),ie.isLineSegments?Et.setMode(N.LINES):ie.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else ie.isPoints?Et.setMode(N.POINTS):ie.isSprite&&Et.setMode(N.TRIANGLES);if(ie.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Et.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Kt=ie._multiDrawStarts,We=ie._multiDrawCounts,an=ie._multiDrawCount,xt=Ue?v.get(Ue).bytesPerElement:1,Ii=Oe.get(j).currentProgram.getUniforms();for(let Qt=0;Qt<an;Qt++)Ii.setValue(N,"_gl_DrawID",Qt),Et.render(Kt[Qt]/xt,We[Qt])}else if(ie.isInstancedMesh)Et.renderInstances(Ve,Lt,ie.count);else if(re.isInstancedBufferGeometry){let Kt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,We=Math.min(re.instanceCount,Kt);Et.renderInstances(Ve,Lt,We)}else Et.render(Ve,Lt)};function dh(T,W,re,j){z!==null&&T.isNodeMaterial&&z.setObject(j,T),Y===!0&&ee.setState(T,re,!1),T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,qs(T,W,j),T.side=bi,T.needsUpdate=!0,qs(T,W,j),T.side=En):qs(T,W,j)}this.compile=function(T,W,re=null){re===null&&(re=T),z!==null&&z.renderStart(T,W,re),w=ne.get(re),w.init(W),E.push(w),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(W.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),T!==re&&T.traverseVisible(function(ie){ie.isLight&&ie.layers.test(W.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),q=this.localClippingEnabled,Y=ee.init(this.clippingPlanes,q),Y===!0&&ee.setGlobalState(this.clippingPlanes,W),z!==null&&ge.render(w.state.shadowsArray,re,W);let j=new Set;return T.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Le=ie.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let Pe=Le[He];dh(Pe,re,W,ie),j.add(Pe)}else dh(Le,re,W,ie),j.add(Le)}),w=E.pop(),z!==null&&z.renderEnd(),j},this.compileAsync=function(T,W,re=null){let j=this.compile(T,W,re);return new Promise(ie=>{function Le(){if(j.forEach(function(He){let Ue=Oe.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&j.delete(He)}),j.size===0){ie(T);return}setTimeout(Le,10)}ze.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Sl=null;function cf(T){Sl&&Sl(T)}function fh(){Ci.stop()}function ph(){Ci.start()}let Ci=new dd;Ci.setAnimationLoop(cf),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){Sl=T,be.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},be.addEventListener("sessionstart",fh),be.addEventListener("sessionend",ph),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,W);let re=be.enabled===!0&&be.isPresenting===!0,j=P!==null&&(G===null||re)&&P.begin(C,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(W),W=be.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,W,G),w=ne.get(T,E.length),w.init(W),w.state.textureUnits=Qe.getTextureUnits(),E.push(w),se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?I.setFromArrayCamera(W):d.setFromProjectionMatrix(se,vn,W.reversedDepth),q=this.localClippingEnabled,Y=ee.init(this.clippingPlanes,q),R=le.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let He=C.xr.getDepthSensingMesh();He!==null&&bl(He,W,-1/0,C.sortObjects)}bl(T,W,0,C.sortObjects),R.finish(),z!==null&&z.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(K,me),Be=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Be&&O.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Y===!0&&ee.beginShadows();let ie=w.state.shadowsArray;if(ge.render(ie,T,W),Y===!0&&ee.endShadows(),(j&&P.hasRenderPass())===!1){let He=R.opaque,Pe=R.transmissive;if(w.setupLights(),W.isArrayCamera){let Ue=W.cameras;if(Pe.length>0)for(let qe=0,it=Ue.length;qe<it;qe++){let ot=Ue[qe];gh(He,Pe,T,ot)}Be&&O.render(T);for(let qe=0,it=Ue.length;qe<it;qe++){let ot=Ue[qe];mh(R,T,ot,ot.viewport)}}else Pe.length>0&&gh(He,Pe,T,W),Be&&O.render(T),mh(R,T,W)}G!==null&&H===0&&(Qe.updateMultisampleRenderTarget(G),Qe.updateRenderTargetMipmap(G)),j&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,W),Ce.resetDefaultState(),X=-1,Q=null,E.pop(),E.length>0?(w=E[E.length-1],Qe.setTextureUnits(w.state.textureUnits),Y===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,z!==null&&z.renderEnd()};function bl(T,W,re,j){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let He=W.isArrayCamera?I:d;if(!T.frustumCulled||T.intersectsFrustum(He)){j&&ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(se);let Pe=F.update(T),Ue=T.material;Ue.visible&&R.push(T,Pe,Ue,re,ve.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let He=W.isArrayCamera?I:d;if(!T.frustumCulled||T.intersectsFrustum(He)){let Pe=F.update(T),Ue=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ve.copy(T.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ve.copy(Pe.boundingSphere.center)),ve.applyMatrix4(T.matrixWorld).applyMatrix4(se)),Array.isArray(Ue)){let qe=Pe.groups;for(let it=0,ot=qe.length;it<ot;it++){let Ve=qe[it],lt=Ue[Ve.materialIndex];lt&&lt.visible&&R.push(T,Pe,lt,re,ve.z,Ve,W)}}else Ue.visible&&R.push(T,Pe,Ue,re,ve.z,null,W)}}}let Le=T.children;for(let He=0,Pe=Le.length;He<Pe;He++)bl(Le[He],W,re,j)}function mh(T,W,re,j){let{opaque:ie,transmissive:Le,transparent:He}=T;w.setupLightsView(re),Y===!0&&ee.setGlobalState(C.clippingPlanes,re),j&&Se.viewport(te.copy(j)),ie.length>0&&Qr(ie,W,re),Le.length>0&&Qr(Le,W,re),He.length>0&&Qr(He,W,re),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function gh(T,W,re,j){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let Ve=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new gn(1,1,{generateMipmaps:!0,type:Ve?Fn:dn,minFilter:ai,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Le=w.state.transmissionRenderTarget[j.id],He=j.viewport||te;Le.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),Ue=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(Le),C.getClearColor(Z),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Be&&O.render(re);let it=C.toneMapping;C.toneMapping=Wn;let ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),Y===!0&&ee.setGlobalState(C.clippingPlanes,j),Qr(T,re,j),Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let lt=0,Lt=W.length;lt<Lt;lt++){let Tt=W[lt],{object:Et,geometry:Kt,material:We,group:an}=Tt;if(We.side===En&&Et.layers.test(j.layers)){let xt=We.side;We.side=$t,We.needsUpdate=!0,xh(Et,re,j,Kt,We,an),We.side=xt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le))}C.setRenderTarget(Pe,Ue,qe),C.setClearColor(Z,ce),ot!==void 0&&(j.viewport=ot),C.toneMapping=it}function Qr(T,W,re){let j=W.isScene===!0?W.overrideMaterial:null;for(let ie=0,Le=T.length;ie<Le;ie++){let He=T[ie],{object:Pe,geometry:Ue,group:qe}=He,it=He.material;it.allowOverride===!0&&j!==null&&(it=j),Pe.layers.test(re.layers)&&xh(Pe,W,re,Ue,it,qe)}}function xh(T,W,re,j,ie,Le){z!==null&&ie.isNodeMaterial&&z.setObject(T,ie),T.onBeforeRender(C,W,re,j,ie,Le),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ie.onBeforeRender(C,W,re,j,T,Le),ie.transparent===!0&&ie.side===En&&ie.forceSinglePass===!1?(ie.side=$t,ie.needsUpdate=!0,C.renderBufferDirect(re,W,j,ie,T,Le),ie.side=bi,ie.needsUpdate=!0,C.renderBufferDirect(re,W,j,ie,T,Le),ie.side=En):C.renderBufferDirect(re,W,j,ie,T,Le),T.onAfterRender(C,W,re,j,ie,Le)}function _h(T){let W=0;for(let re of T)re.texture!==null&&W++;return W}function qs(T,W,re){W.isScene!==!0&&(W=pe);let j=Oe.get(T),ie=w.state.lights,Le=w.state.shadowsArray,He=ie.state.version,Pe=k.getParameters(T,ie.state,Le,W,re,w.state.lightProbeGridArray),Ue=k.getProgramCacheKey(Pe),qe=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let it=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=L.get(T.envMap||j.environment,it),j.envMapRotation=j.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",St),qe=new Map,j.programs=qe,j.programVariants=new Map);let ot=qe.get(Ue);if(ot!==void 0){if(j.currentProgram===ot&&j.lightsStateVersion===He)return vh(T,Pe),ot}else Pe.uniforms=k.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,re,Pe),T.onBeforeCompile(Pe,C),ot=k.acquireProgram(Pe,Ue),qe.set(Ue,ot),j.uniforms=Pe.uniforms;let Ve=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),vh(T,Pe),j.needsLights=ff(T),j.lightsStateVersion=He,j.needsLights&&(Ve.ambientLightColor.value=ie.state.ambient,Ve.lightProbe.value=ie.state.probe,Ve.sunLights.value=ie.state.sun,Ve.sunLightShadows.value=ie.state.sunShadow,Ve.directionalLights.value=ie.state.directional,Ve.directionalLightShadows.value=ie.state.directionalShadow,Ve.spotLights.value=ie.state.spot,Ve.spotLightShadows.value=ie.state.spotShadow,Ve.rectAreaLights.value=ie.state.rectArea,Ve.ltc_1.value=ie.state.rectAreaLTC1,Ve.ltc_2.value=ie.state.rectAreaLTC2,Ve.pointLights.value=ie.state.point,Ve.pointLightShadows.value=ie.state.pointShadow,Ve.hemisphereLights.value=ie.state.hemi,Ve.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ve.sunShadowCascade.value=ie.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ie.state.spotLightMatrix,Ve.spotLightMap.value=ie.state.spotLightMap,Ve.pointShadowMatrix.value=ie.state.pointShadowMatrix),j.numLightProbeGrids=_h(w.state.lightProbeGridArray),j.currentProgram=ot,j.uniformsList=null,ot}function hf(T,W,re,j,ie){let Le=Oe.get(T),He=Le.currentProgram.id+","+j+","+ie,Pe=Le.programVariants.get(He);return Pe===void 0?(Pe=qs(T,W,re),Le.programVariants.set(He,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=j,Le.toneMapping=ie),Pe}function yh(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Bs.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function vh(T,W){let re=Oe.get(T);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function uf(T,W,re,j,ie){W.isScene!==!0&&(W=pe),Qe.resetTextureUnits();let Le=W.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Pe=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ct.workingColorSpace,Ue=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,qe=L.get(j.envMap||He,Ue),it=j.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ot=!!re.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!re.morphAttributes.position,lt=!!re.morphAttributes.normal,Lt=!!re.morphAttributes.color,Tt=Wn;j.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=C.toneMapping);let Et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Kt=Et!==void 0?Et.length:0,We=Oe.get(j),an=w.state.lights;if(Y===!0&&(q===!0||T!==Q)){let Rt=T===Q&&j.id===X;ee.setState(j,T,Rt)}let xt=!1,Ii=!1;j.version===We.__version?We.needsLights&&We.lightsStateVersion!==an.state.version||ie.isBatchedMesh&&We.batching===!1||!ie.isBatchedMesh&&We.batching===!0||ie.isBatchedMesh&&We.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&We.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&We.instancing===!1||!ie.isInstancedMesh&&We.instancing===!0||ie.isSkinnedMesh&&We.skinning===!1||!ie.isSkinnedMesh&&We.skinning===!0||ie.isInstancedMesh&&We.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&We.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&We.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&We.instancingMorph===!1&&ie.morphTexture!==null||We.envMap!==qe||j.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ee.numPlanes||We.numIntersection!==ee.numIntersection)||We.vertexAlphas!==it||We.vertexTangents!==ot||We.morphTargets!==Ve||We.morphNormals!==lt||We.morphColors!==Lt||We.morphTargetsCount!==Kt||We.numLightProbeGrids!==_h(w.state.lightProbeGridArray)?xt=!0:(We.outputColorSpace!==Pe||We.toneMapping!==Tt)&&(Ii=!0):(xt=!0,We.__version=j.version);let Qt=We.currentProgram;(xt===!0||Ii===!0)&&(Qt=Ii===!0?hf(j,W,ie,Pe,Tt):qs(j,W,ie),z&&j.isNodeMaterial&&z.onUpdateProgram(j,Qt,We));let jr=!1,di=!1,Pi=!1,pt=Qt.getUniforms(),Yt=We.uniforms;if(Se.useProgram(Qt.program)&&(jr=!0,di=!0,Pi=!0),j.id!==X&&(X=j.id,di=!0),jr||Q!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",T.projectionMatrix),pt.setValue(N,"viewMatrix",T.matrixWorldInverse);let Gt=pt.map.cameraPosition;Gt!==void 0&&Gt.setValue(N,Te.setFromMatrixPosition(T.matrixWorld)),Je.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&pt.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,di=!0,Pi=!0)}if(We.needsLights&&(an.state.sunShadowMap.length>0&&pt.setValue(N,"sunShadowMap",an.state.sunShadowMap,Qe),an.state.directionalShadowMap.length>0&&pt.setValue(N,"directionalShadowMap",an.state.directionalShadowMap,Qe),an.state.spotShadowMap.length>0&&pt.setValue(N,"spotShadowMap",an.state.spotShadowMap,Qe),an.state.pointShadowMap.length>0&&pt.setValue(N,"pointShadowMap",an.state.pointShadowMap,Qe)),ie.isSkinnedMesh){pt.setOptional(N,ie,"bindMatrix"),pt.setOptional(N,ie,"bindMatrixInverse");let Rt=ie.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue(N,"boneTexture",Rt.boneTexture,Qe))}ie.isBatchedMesh&&(pt.setOptional(N,ie,"batchingTexture"),pt.setValue(N,"batchingTexture",ie._matricesTexture,Qe),pt.setOptional(N,ie,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",ie._indirectTexture,Qe),pt.setOptional(N,ie,"batchingColorTexture"),ie._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",ie._colorsTexture,Qe));let Rn=re.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&de.update(ie,re,Qt),(di||We.receiveShadow!==ie.receiveShadow)&&(We.receiveShadow=ie.receiveShadow,pt.setValue(N,"receiveShadow",ie.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(Yt.envMapIntensity.value=W.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=kx()),di){if(pt.setValue(N,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&df(Yt,Pi),Le&&j.fog===!0&&ae.refreshFogUniforms(Yt,Le),ae.refreshMaterialUniforms(Yt,j,ye,Re,w.state.transmissionRenderTarget[T.id]),We.needsLights&&We.numLightProbeGrids>0){let Rt=b,Gt=0;for(let $n of w.state.lightProbeGridArray)$n.texture!==null&&(Rt.textures[Gt]=$n.texture,Rt.min[Gt]=$n.boundingBox.min,Rt.max[Gt]=$n.boundingBox.max,Rt.resolution[Gt]=$n.resolution,Gt++);for(let $n in Rt)Rt[$n].length=Gt;Yt.probesSH.value=Rt.textures,Yt.probesMin.value=Rt.min,Yt.probesMax.value=Rt.max,Yt.probesResolution.value=Rt.resolution}Bs.upload(N,yh(We),Yt,Qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Bs.upload(N,yh(We),Yt,Qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&pt.setValue(N,"center",ie.center),pt.setValue(N,"modelViewMatrix",ie.modelViewMatrix),pt.setValue(N,"normalMatrix",ie.normalMatrix),pt.setValue(N,"modelMatrix",ie.matrixWorld),j.uniformsGroups!==void 0){let Rt=j.uniformsGroups;for(let Gt=0,$n=Rt.length;Gt<$n;Gt++){let Sh=Rt[Gt];Ze.update(Sh,Qt),Ze.bind(Sh,Qt)}}return Qt}function df(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function ff(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,W,re){let j=Oe.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=W,Oe.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:re,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let re=Oe.get(T);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,re=0){G=T,B=W,H=re;let j=null,ie=!1,Le=!1;if(T){let Pe=Oe.get(T);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(N.FRAMEBUFFER,Pe.__webglFramebuffer),te.copy(T.viewport),oe.copy(T.scissor),he=T.scissorTest,Se.viewport(te),Se.scissor(oe),Se.setScissorTest(he),X=-1;return}else if(Pe.__webglFramebuffer===void 0)Qe.setupRenderTarget(T);else if(Pe.__hasExternalTextures)Qe.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let it=T.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&Oe.has(it)&&(T.width!==it.image.width||T.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(T)}}let Ue=T.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);let qe=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?j=qe[W][re]:j=qe[W],ie=!0):T.samples>0&&Qe.useMultisampledRTT(T)===!1?j=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?j=qe[re]:j=qe,te.copy(T.viewport),oe.copy(T.scissor),he=T.scissorTest}else te.copy(fe).multiplyScalar(ye).floor(),oe.copy(Ae).multiplyScalar(ye).floor(),he=Xe;if(re!==0&&(j=D),Se.bindFramebuffer(N.FRAMEBUFFER,j)&&Se.drawBuffers(T,j),Se.viewport(te),Se.scissor(oe),Se.setScissorTest(he),ie){let Pe=Oe.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,re)}else if(Le){let Pe=W;for(let Ue=0;Ue<T.textures.length;Ue++){let qe=Oe.get(T.textures[Ue]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ue,qe.__webglTexture,re,Pe)}}else if(T!==null&&re!==0){let Pe=Oe.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pe.__webglTexture,re)}X=-1};function Mh(T){let W=Oe.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Je.textureFormatReadable(T.format),W.__typeReadable=Je.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,re,j,ie,Le,He,Pe=0){if(!(T&&T.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Se.bindFramebuffer(N.FRAMEBUFFER,Ue);try{let qe=T.textures[Pe],it=qe.format,ot=qe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);let Ve=Mh(qe);if(Ve.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-j&&re>=0&&re<=T.height-ie&&N.readPixels(W,re,j,ie,we.convert(it),we.convert(ot),Le)}finally{let qe=G!==null?Oe.get(G).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(T,W,re,j,ie,Le,He,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(W>=0&&W<=T.width-j&&re>=0&&re<=T.height-ie){Se.bindFramebuffer(N.FRAMEBUFFER,Ue);let qe=T.textures[Pe],it=qe.format,ot=qe.type;T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pe);let Ve=Mh(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,Le.byteLength,N.STREAM_READ),N.readPixels(W,re,j,ie,we.convert(it),we.convert(ot),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Lt=G!==null?Oe.get(G).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,Lt);let Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Uu(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Le),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(lt),N.deleteSync(Tt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,re=0){let j=Math.pow(2,-re),ie=Math.floor(T.image.width*j),Le=Math.floor(T.image.height*j),He=W!==null?W.x:0,Pe=W!==null?W.y:0;Qe.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,re,0,0,He,Pe,ie,Le),Se.unbindTexture()},this.copyTextureToTexture=function(T,W,re=null,j=null,ie=0,Le=0){let He,Pe,Ue,qe,it,ot,Ve,lt,Lt,Tt=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(re!==null)He=re.max.x-re.min.x,Pe=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,it=re.min.y,ot=re.isBox3?re.min.z:0;else{let pt=Math.pow(2,-ie);He=Math.floor(Tt.width*pt),Pe=Math.floor(Tt.height*pt),T.isDataArrayTexture?Ue=Tt.depth:T.isData3DTexture?Ue=Math.floor(Tt.depth*pt):Ue=1,qe=0,it=0,ot=0}j!==null?(Ve=j.x,lt=j.y,Lt=j.z):(Ve=0,lt=0,Lt=0);let Et=we.convert(W.format),Kt=we.convert(W.type),We;W.isData3DTexture?(Qe.setTexture3D(W,0),We=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Qe.setTexture2DArray(W,0),We=N.TEXTURE_2D_ARRAY):(Qe.setTexture2D(W,0),We=N.TEXTURE_2D),Se.activeTexture(N.TEXTURE0),Se.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),Se.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Se.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let an=Se.getParameter(N.UNPACK_ROW_LENGTH),xt=Se.getParameter(N.UNPACK_IMAGE_HEIGHT),Ii=Se.getParameter(N.UNPACK_SKIP_PIXELS),Qt=Se.getParameter(N.UNPACK_SKIP_ROWS),jr=Se.getParameter(N.UNPACK_SKIP_IMAGES);Se.pixelStorei(N.UNPACK_ROW_LENGTH,Tt.width),Se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tt.height),Se.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),Se.pixelStorei(N.UNPACK_SKIP_ROWS,it),Se.pixelStorei(N.UNPACK_SKIP_IMAGES,ot);let di=T.isDataArrayTexture||T.isData3DTexture,Pi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let pt=Oe.get(T),Yt=Oe.get(W),Rn=Oe.get(pt.__renderTarget),Rt=Oe.get(Yt.__renderTarget);Se.bindFramebuffer(N.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Gt=0;Gt<Ue;Gt++)di&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,ie,ot+Gt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(W).__webglTexture,Le,Lt+Gt)),N.blitFramebuffer(qe,it,qe+He,it+Pe,Ve,lt,Ve+He,lt+Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ie!==0||T.isRenderTargetTexture||Oe.has(T)){let pt=Oe.get(T),Yt=Oe.get(W);Se.bindFramebuffer(N.READ_FRAMEBUFFER,y),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Rn=0;Rn<Ue;Rn++)di?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.__webglTexture,ie,ot+Rn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,ie),Pi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,Le,Lt+Rn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,Le),ie!==0?N.blitFramebuffer(qe,it,qe+He,it+Pe,Ve,lt,Ve+He,lt+Pe,N.COLOR_BUFFER_BIT,N.NEAREST):Pi?N.copyTexSubImage3D(We,Le,Ve,lt,Lt+Rn,qe,it,He,Pe):N.copyTexSubImage2D(We,Le,Ve,lt,qe,it,He,Pe);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pi?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(We,Le,Ve,lt,Lt,He,Pe,Ue,Et,Kt,Tt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(We,Le,Ve,lt,Lt,He,Pe,Ue,Et,Tt.data):N.texSubImage3D(We,Le,Ve,lt,Lt,He,Pe,Ue,Et,Kt,Tt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Le,Ve,lt,He,Pe,Et,Kt,Tt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Le,Ve,lt,Tt.width,Tt.height,Et,Tt.data):N.texSubImage2D(N.TEXTURE_2D,Le,Ve,lt,He,Pe,Et,Kt,Tt);Se.pixelStorei(N.UNPACK_ROW_LENGTH,an),Se.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),Se.pixelStorei(N.UNPACK_SKIP_PIXELS,Ii),Se.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),Se.pixelStorei(N.UNPACK_SKIP_IMAGES,jr),Le===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&N.generateMipmap(We),Se.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&Qe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Qe.setTextureCube(T,0):T.isData3DTexture?Qe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Qe.setTexture2DArray(T,0):Qe.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){B=0,H=0,G=null,Se.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var sn=(i,e,t)=>i<e?e:i>t?t:i;var Hs=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));var TM=Math.PI*2;function zx(i,e=0,t=0,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)^Math.imul(n|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}var Yi=(i,e,t,n)=>zx(i,e,t,n)/4294967296;function Zi(i){let e=i>>>0,t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>n+Math.floor(t()*(s-n+1)),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.state=()=>e,t.setState=n=>{e=n>>>0},t}var wM=Zi(1592594996^Date.now()&65535);function bd(i){let e=new Int32Array(i),t=new Float64Array(i),n=0;return{get size(){return n},clear(){n=0},push(s,r){if(n>=e.length){let o=new Int32Array(e.length*2),c=new Float64Array(e.length*2);o.set(e),c.set(t),e=o,t=c}let a=n++;for(;a>0;){let o=a-1>>1;if(t[o]<=r)break;e[a]=e[o],t[a]=t[o],a=o}e[a]=s,t[a]=r},pop(){let s=e[0],r=e[--n],a=t[n],o=0;for(;;){let c=2*o+1;if(c>=n||(c+1<n&&t[c+1]<t[c]&&c++,t[c]>=a))break;e[o]=e[c],t[o]=t[c],o=c}return e[o]=r,t[o]=a,s}}}var dt=1/30,xe={VOID:0,FLOOR:1,WALL:2,DOOR:3,LOCK:4,GRATE:5,DUCT:6,HIDE:7,CUPBOARD:8,PILLAR:9,GLASS:10,TABLE:11,LAMP:12,EXIT:13,RESTRICT:14,WATER:15,RUG:16},Td=new Uint8Array(32);for(let i of[xe.VOID,xe.WALL,xe.DUCT,xe.PILLAR,xe.CUPBOARD])Td[i]=1;var wd=new Uint8Array(32);for(let i of[xe.FLOOR,xe.DOOR,xe.GRATE,xe.DUCT,xe.HIDE,xe.EXIT,xe.RESTRICT,xe.RUG,xe.LOCK])wd[i]=1;var Ad=new Uint8Array(32);for(let i of[xe.FLOOR,xe.DOOR,xe.GRATE,xe.HIDE,xe.EXIT,xe.RESTRICT,xe.RUG,xe.LOCK])Ad[i]=1;var Yn={sneak:2.2,run:4.4,duct:1.5,drag:1.3,patrol:1.5,investigate:2.3,hunt:3.2,chase:3.7},$i={range:7.5,fov:.72,near:1.7,nearFov:1.9},Ed=30,Bn=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};function tl(i,e={}){let t=i.W,n=i.H,s=t*n,r=i.tiles.slice(),a=Zi((i.seed??1)*7919+13),o=(d,I)=>d<0||I<0||d>=t||I>=n?-1:I*t+d,c=(d,I)=>{let Y=o(Math.floor(d),Math.floor(I));return Y<0?xe.VOID:r[Y]},h=i.light,u=(d,I)=>{let Y=o(Math.floor(d),Math.floor(I));return Y<0?0:h[Y]},g=new Map;for(let d of i.doors)g.set(d.y*t+d.x,{...d,open:0,unlocked:!d.lock});let l={L:i,W:t,H:n,N:s,tile:r,light:h,doors:g,t:0,step:0,result:null,reason:"",events:[],player:{x:i.start.x+.5,y:i.start.y+.5,hd:i.start.hd??-Math.PI/2,running:!1,moving:0,hidden:!1,hideAt:-1,duct:!1,disguise:null,keys:new Set,coins:i.coins??3,carry:-1,stepT:0},guards:i.guards.map((d,I)=>x(d,I)),cameras:i.cameras.map(d=>({...d,a:d.a0,dir:1,meter:0,offUntil:0,range:d.range??8,fov:d.fov??.4,speed:d.speed??.45,pause:0})),lasers:i.lasers.map(d=>({...d,on:!0})),terminals:i.terminals.map(d=>({...d,used:!1})),items:i.items.map(d=>({...d,taken:!1})),alarm:0,alarms:0,lastKnown:null,reinforced:!1,maxMeter:0,takedowns:0,bodiesFound:0,lasersTripped:0,hack:null,thrown:[],log:[],collected:0,needed:i.items.filter(d=>d.kind==="goal").length};function x(d,I){let Y=d.route.map(([q,se,Te=0,ve])=>({x:q+.5,y:se+.5,w:Te,f:ve===void 0?null:ve}));return{id:I,x:Y[0].x,y:Y[0].y,hd:Y[0].f??0,route:Y,ri:0,waitT:Y[0].w,state:"patrol",meter:0,faction:d.faction||"security",ko:!1,stashed:!1,stripped:!1,path:null,pi:0,tx:0,ty:0,searchT:0,lost:0,lookT:0,look:0,seen:!1,foundT:0,speedK:d.speed??1,moving:0,extra:!!d.extra}}let m=d=>{l.events.push(d),l.events.length>200&&l.events.splice(0,l.events.length-200)},S=(d,I="info")=>{l.log.push({t:l.t,text:d,kind:I}),l.log.length>40&&l.log.shift(),m({type:"msg",text:d,kind:I})};l.say=S;function p(d){let I=g.get(d);return I&&I.open>0}function f(d){let I=r[d];return!!(Td[I]||(I===xe.DOOR||I===xe.LOCK)&&!p(d))}function M(d){if(d<0)return!1;let I=r[d];if(!wd[I])return!1;if(I===xe.LOCK){let Y=g.get(d);return Y.unlocked||Y.lock&&l.player.keys.has(Y.lock)}return!0}function A(d){return d>=0&&Ad[r[d]]===1}l.walkP=M,l.walkG=A,l.at=o,l.tileAt=c,l.lightAt=u;function b(d,I,Y,q){let se=Math.floor(d),Te=Math.floor(I),ve=Math.floor(Y),pe=Math.floor(q),Be=Y-d,Ge=q-I,N=Be>0?1:-1,ke=Ge>0?1:-1,ze=Be?(N>0?se+1-d:d-se)/Math.abs(Be):1/0,Je=Ge?(ke>0?Te+1-I:I-Te)/Math.abs(Ge):1/0,Se=Be?1/Math.abs(Be):1/0,ht=Ge?1/Math.abs(Ge):1/0;for(let Oe=0;Oe<80&&(se!==ve||Te!==pe)&&(ze<Je?(ze+=Se,se+=N):(Je+=ht,Te+=ke),!(se===ve&&Te===pe));Oe++){let Qe=o(se,Te);if(Qe<0||f(Qe))return!1}return!0}l.los=b;function R(d,I,Y,q,se,Te=$i.range,ve=$i.fov){let pe=q-d,Be=se-I,Ge=Math.hypot(pe,Be),N=Te*(.5+.5*u(q,se));if(Ge>N&&Ge>$i.near)return 0;let ke=Math.abs(Bn(Math.atan2(Be,pe)-Y)),ze=ke<=ve&&Ge<=N,Je=Ge<=$i.near&&ke<=$i.nearFov;return!ze&&!Je||!b(d,I,q,se)?0:Ge}l.canSee=R;let w=bd(s*4),_=new Float32Array(s),E=new Int32Array(s),P=new Uint8Array(s);function C(d,I,Y,q,se){let Te=o(Math.floor(d),Math.floor(I)),ve=o(Math.floor(Y),Math.floor(q));if(Te<0||ve<0)return null;if(Te===ve)return[[Y,q]];_.fill(1e9),E.fill(-1),P.fill(0),w.clear(),_[Te]=0,w.push(Te,0);let pe=ve%t,Be=ve/t|0;for(;w.size;){let N=w.pop();if(P[N])continue;if(P[N]=1,N===ve)break;let ke=N%t,ze=N/t|0;for(let Je=-1;Je<=1;Je++)for(let Se=-1;Se<=1;Se++){if(!Se&&!Je)continue;let ht=o(ke+Se,ze+Je);if(ht<0||P[ht]||!se(ht)||Se&&Je&&(!se(o(ke+Se,ze))||!se(o(ke,ze+Je))))continue;let Oe=_[N]+(Se&&Je?1.414:1);Oe<_[ht]&&(_[ht]=Oe,E[ht]=N,w.push(ht,Oe+Math.hypot(ke+Se-pe,ze+Je-Be)))}}if(E[ve]<0)return null;let Ge=[];for(let N=ve;N!==Te&&N>=0;N=E[N])Ge.push([N%t+.5,(N/t|0)+.5]);return Ge.reverse(),Ge[Ge.length-1]=[Y,q],Ge}l.path=(d,I,Y,q,se="guard")=>C(d,I,Y,q,se==="guard"?A:M);function U(d,I,Y){return d.path=C(d.x,d.y,I,Y,A),d.pi=0,d.tx=I,d.ty=Y,!!d.path}function z(d,I){if(d.moving=0,!d.path||d.pi>=d.path.length)return!0;let[Y,q]=d.path[d.pi],se=Y-d.x,Te=q-d.y,ve=Math.hypot(se,Te),pe=I*dt;return ve>.001&&D(d,Math.atan2(Te,se),6),ve<=pe?(d.x=Y,d.y=q,d.pi++):(d.x+=se/ve*pe,d.y+=Te/ve*pe),d.moving=1,d.pi>=d.path.length}function D(d,I,Y){let q=Bn(I-d.hd);d.hd=Bn(d.hd+sn(q,-Y*dt,Y*dt))}function y(d,I,Y=a){if(d.ko)return;let q=d.state;if(q==="patrol"){let se=d.route[d.ri];if(d.waitT>0){if(d.waitT-=dt,se.f!==null&&D(d,se.f+(se.w>2.5?Math.sin((l.t+d.id)*.9)*.6:0),3),d.waitT<=0){d.ri=(d.ri+1)%d.route.length;let Te=d.route[d.ri];d.path=C(d.x,d.y,Te.x,Te.y,A),d.pi=0}return}if(!d.path){let Te=d.route[d.ri];if(d.path=C(d.x,d.y,Te.x,Te.y,A),d.pi=0,!d.path){d.waitT=1;return}}z(d,Yn.patrol*d.speedK)&&(d.path=null,d.waitT=Math.max(.001,d.route[d.ri].w),d.route.length===1&&(d.waitT=1e9));return}if(q==="distracted"||q==="investigate"){if(!d.path&&!U(d,d.tx,d.ty)){d.state="search",d.searchT=4,d.look=d.hd;return}(z(d,q==="distracted"?Yn.investigate*.85:Yn.investigate)||Math.hypot(d.x-d.tx,d.y-d.ty)<.6)&&(d.state="search",d.searchT=4.5,d.look=d.hd,d.path=null);return}if(q==="search"){d.searchT-=dt,D(d,d.look+Math.sin(d.searchT*1.6)*1.3,2.5),d.searchT<=0&&(d.state="return",d.path=null);return}if(q==="return"){let se=d.route[d.ri];if(!d.path&&!U(d,se.x,se.y)){d.state="patrol",d.waitT=1;return}z(d,Yn.patrol*d.speedK)&&(d.state="patrol",d.path=null,d.waitT=Math.max(.001,se.w),d.route.length===1&&(d.waitT=1e9));return}if(q==="suspicious"){D(d,Math.atan2(d.ty-d.y,d.tx-d.x),3),d.moving=0;return}if(q==="alert"){let se=l.player;I&&d.seen?(!d.path||d.repath--<=0)&&(U(d,se.x,se.y),d.repath=6):d.path||U(d,d.tx,d.ty),z(d,Yn.chase);return}if(q==="hunt"){if(!d.path||d.pi>=d.path.length){let se=l.lastKnown||{x:d.x,y:d.y};for(let Te=0;Te<12;Te++){let ve=se.x+(Y()-.5)*9,pe=se.y+(Y()-.5)*9;if(A(o(Math.floor(ve),Math.floor(pe)))&&U(d,Math.floor(ve)+.5,Math.floor(pe)+.5))break}}z(d,Yn.hunt),d.moving||D(d,d.hd+2,2)}}function V(d){if(d.ko)return;let I=l.player;d.seen=!1;let Y=0;if(!I.hidden&&!I.duct&&(Y=R(d.x,d.y,d.hd,I.x,I.y)),I.hidden&&(d.state==="hunt"||d.state==="alert")&&Math.hypot(d.x-I.x,d.y-I.y)<.95){if(d.foundT+=dt,d.foundT>1.2)return B(d)}else d.foundT=0;if(Y){let se=Y,Te=u(I.x,I.y),ve=c(I.x,I.y)===xe.RESTRICT,pe=I.running||I.carry>=0||l.hack||I.duct,Be=1.15*(.45+.55*Te)*(se<2.5?2.2:1)*(I.running?1.4:1);I.disguise&&I.disguise===d.faction&&!ve&&!pe&&(Be=se<2?.35:0),l.alarm>0&&(Be*=I.disguise===d.faction&&se>3?.3:2),Be>0&&(d.meter=Math.min(1,d.meter+Be*dt),d.tx=I.x,d.ty=I.y,d.seen=!0)}else d.state!=="alert"&&(d.meter=Math.max(0,d.meter-.2*dt));d.seen&&(l.maxMeter=Math.max(l.maxMeter,d.meter));for(let se of l.guards)if(!(!se.ko||se.stashed||se===d||se.found)&&I.carry!==se.id&&R(d.x,d.y,d.hd,se.x,se.y,$i.range*.8)){se.found=!0,l.bodiesFound++,S("A guard has found a body!","alert"),d.state="alert",d.tx=se.x,d.ty=se.y,d.path=null,H(se.x,se.y,"body");return}let q=d.state;if(d.meter>=1&&q!=="alert"){d.state="alert",d.path=null,d.lost=0,H(I.x,I.y,"seen"),m({type:"spotted",id:d.id});return}if(q==="alert"){if(d.seen){if(d.lost=0,l.lastKnown={x:I.x,y:I.y},l.alarm=Ed,Math.hypot(d.x-I.x,d.y-I.y)<.8)return B(d)}else d.lost+=dt,d.lost>2.5&&(d.state="hunt",d.path=null);return}if(d.meter>=.3&&(q==="patrol"||q==="return"||q==="search"||q==="distracted"||q==="investigate")&&d.seen){q!=="suspicious"&&m({type:"suspicious",id:d.id}),d.state="suspicious",d.path=null;return}q==="suspicious"&&!d.seen&&d.meter<.28?(d.state="investigate",d.path=null):q==="suspicious"&&!d.seen&&(d.susT=(d.susT||0)+dt,d.susT>1.2&&(d.susT=0,d.state="investigate",d.path=null))}function B(d){l.result||(l.result="caught",l.reason="You were caught.",m({type:"caught",id:d.id}),S("Caught!","alert"))}function H(d,I,Y){l.lastKnown={x:d,y:I},l.alarm<=0&&(l.alarms++,S(Y==="laser"?"Laser tripped! Alarm!":Y==="camera"?"A camera spotted you! Alarm!":Y==="body"?"Alarm! They found a body.":"You have been spotted! Alarm!","alert"),m({type:"alarm",why:Y})),l.alarm=Ed;for(let q of l.guards)!q.ko&&q.state!=="alert"&&(q.state="hunt",q.path=null);if(!l.reinforced&&i.reinforce){l.reinforced=!0;for(let q of i.reinforce){let se=x({route:[[q[0],q[1],1e9]],faction:"security",extra:!0},l.guards.length);se.state="hunt",l.guards.push(se)}S("Reinforcements are on their way in.","warn")}}l.raise=H;function G(d,I,Y,q){m({type:"noise",x:d,y:I,r:Y,kind:q});for(let se of l.guards){if(se.ko||se.state==="alert"||se.state==="hunt")continue;let Te=Math.hypot(se.x-d,se.y-I);Te>Y||!b(se.x,se.y,d,I)&&Te>Y*.55||(se.state=q==="coin"?"distracted":"investigate",se.tx=d,se.ty=I,se.path=null,se.meter=Math.max(se.meter,q==="coin"?.05:.15),m({type:"hear",id:se.id}))}}l.noise=G;function X(d){if(l.t<d.offUntil){d.meter=0;return}d.pause>0?d.pause-=dt:(d.a+=d.dir*d.speed*dt,d.a>d.a1?(d.a=d.a1,d.dir=-1,d.pause=1):d.a<d.a0&&(d.a=d.a0,d.dir=1,d.pause=1))}function Q(d){if(l.t<d.offUntil)return;let I=l.player;!I.hidden&&!I.duct&&I.disguise!=="security"&&R(d.x,d.y,d.a,I.x,I.y,d.range,d.fov)?(d.meter=Math.min(1,d.meter+1.25*(.45+.55*u(I.x,I.y))*(l.alarm>0?2:1)*dt),l.maxMeter=Math.max(l.maxMeter,d.meter),d.meter>=1&&(H(I.x,I.y,"camera"),d.meter=.6)):d.meter=Math.max(0,d.meter-.35*dt);for(let q of l.guards)q.ko&&!q.stashed&&!q.found&&I.carry!==q.id&&R(d.x,d.y,d.a,q.x,q.y,d.range,d.fov)&&(q.found=!0,l.bodiesFound++,H(q.x,q.y,"body"))}function te(d){if(!d.on)return;let I=l.player;if(I.duct)return;let Y=d.x1-d.x0,q=d.y1-d.y0,se=Y*Y+q*q||1,Te=sn(((I.x-d.x0)*Y+(I.y-d.y0)*q)/se,0,1);Math.hypot(d.x0+Y*Te-I.x,d.y0+q*Te-I.y)<.28?d.trip||(d.trip=!0,l.lasersTripped++,H(I.x,I.y,"laser"),m({type:"laser"})):d.trip=!1}let oe=.3;function he(d,I){for(let Y=Math.floor(I-oe);Y<=Math.floor(I+oe);Y++)for(let q=Math.floor(d-oe);q<=Math.floor(d+oe);q++){let se=o(q,Y);if(M(se))continue;let Te=sn(d,q,q+1),ve=sn(I,Y,Y+1);if((Te-d)**2+(ve-I)**2<oe*oe)return!0}return!1}function Z(d){let I=l.player;if(I.moving=0,l.hack)return;let Y=d.mx||0,q=d.my||0,se=Math.hypot(Y,q);if(se>1&&(Y/=se,q/=se),I.hidden)if(se>.5)ye();else return;let Te=c(I.x,I.y);I.duct=Te===xe.DUCT,I.running=!!d.run&&se>.1&&!I.duct&&I.carry<0;let ve=I.duct?Yn.duct:I.carry>=0?Yn.drag:I.running?Yn.run:Yn.sneak;if(se>.05){let pe=Y*ve*dt,Be=q*ve*dt;he(I.x+pe,I.y)?he(I.x+pe,I.y-Math.sign(Be||1)*.02):I.x+=pe,he(I.x,I.y+Be)||(I.y+=Be),ce(I,Math.atan2(q,Y)),I.moving=se;for(let Ge of l.guards){if(Ge.ko&&!Ge.stashed||Ge.stashed)continue;let N=I.x-Ge.x,ke=I.y-Ge.y,ze=Math.hypot(N,ke);if(ze<.55&&ze>.001){let Je=(.55-ze)/ze;he(I.x+N*Je,I.y+ke*Je)||(I.x+=N*Je,I.y+=ke*Je)}}I.running&&(I.stepT-=dt)<=0&&(I.stepT=.4,G(I.x,I.y,4.5,"steps"))}else d.face!==void 0&&ce(I,d.face);if(I.carry>=0){let pe=l.guards[I.carry];pe.x=I.x-Math.cos(I.hd)*.55,pe.y=I.y-Math.sin(I.hd)*.55}for(let pe of l.items)!pe.taken&&(pe.kind==="key"||pe.kind==="coin")&&Math.hypot(pe.x+.5-I.x,pe.y+.5-I.y)<.6&&_e(pe);c(I.x,I.y)===xe.EXIT&&l.collected>=l.needed&&I.carry<0&&Ae()}function ce(d,I){let Y=Bn(I-d.hd);d.hd=Bn(d.hd+sn(Y,-14*dt,14*dt))}function _e(d){let I=l.player;d.taken=!0,d.kind==="key"?(I.keys.add(d.color),S(`Picked up the ${d.color} keycard.`,"good")):d.kind==="coin"?(I.coins+=d.n??2,S(`Picked up ${d.n??2} coins.`,"good")):d.kind==="uniform"?(I.disguise=d.faction,S(`You are wearing a ${Ji[d.faction]} uniform. ${Ji[d.faction][0].toUpperCase()+Ji[d.faction].slice(1)} staff will not look twice, unless you get close or act oddly.`,"good")):d.kind==="goal"?(l.collected++,S(l.collected>=l.needed?`${d.name||"Objective"} secured. Get to the exit.`:`${d.name||"Objective"} secured.`,"good")):d.kind==="optional"&&S(`${d.name||"Bonus objective"}: done.`,"good"),m({type:"take",kind:d.kind})}function Re(d){let I=l.player;I.hidden=!0,I.hideAt=d,I.x=d%t+.5,I.y=(d/t|0)+.5,m({type:"hide"})}function ye(){let d=l.player;d.hidden=!1,d.hideAt=-1,m({type:"unhide"})}function K(){let d=l.player;if(l.result)return null;if(l.hack)return{kind:"cancel",text:"Stop hacking"};if(d.hidden)return{kind:"unhide",text:"Leave the hiding place"};let I=(q,se,Te=1.15)=>Math.hypot(q+.5-d.x,se+.5-d.y)<Te;if(d.carry>=0){for(let q=-1;q<=1;q++)for(let se=-1;se<=1;se++){let Te=o(Math.floor(d.x)+se,Math.floor(d.y)+q);if(Te>=0&&r[Te]===xe.CUPBOARD&&I(Te%t,Te/t|0,1.55))return{kind:"stash",text:"Hide the body in the cupboard",i:Te}}return{kind:"drop",text:"Put the body down"}}for(let q of l.items)if(!q.taken&&(q.kind==="goal"||q.kind==="optional"||q.kind==="uniform")&&I(q.x,q.y,q.kind==="uniform"?1.15:1.6))return{kind:"take",it:q,text:q.kind==="uniform"?`Put on the ${Ji[q.faction]} uniform`:q.kind==="goal"?`Take ${q.name||"the objective"}`:`${q.verb||"Take"} ${q.name||"it"}`};for(let q of l.terminals)if(!q.used&&I(q.x,q.y,1.6))return{kind:"hack",tm:q,text:`Hack the terminal: ${q.label||"override"}`};for(let q of l.guards)if(!(!q.ko||q.stashed||Math.hypot(q.x-d.x,q.y-d.y)>1.1))return!q.stripped&&d.disguise!==q.faction?{kind:"strip",g:q,text:`Take the ${Ji[q.faction]} uniform`}:{kind:"drag",g:q,text:"Drag the body"};for(let q=-1;q<=1;q++)for(let se=-1;se<=1;se++){let Te=Math.floor(d.x)+se,ve=Math.floor(d.y)+q,pe=o(Te,ve);if(pe>=0&&(r[pe]===xe.HIDE||r[pe]===xe.CUPBOARD)&&I(Te,ve,1.2)&&!l.guards.some(Be=>Be.stashed&&Be.stashAt===pe))return{kind:"hide",i:pe,text:r[pe]===xe.CUPBOARD?"Hide in the cupboard":`Hide ${i.hideWord||"behind the curtain"}`}}let Y=[...g.values()].find(q=>q.lock&&!q.unlocked&&!d.keys.has(q.lock)&&I(q.x,q.y,1.3));return Y?{kind:"locked",text:Y.lock==="term"?"Locked: find the terminal that opens it":`Locked: needs the ${Y.lock} keycard`,passive:!0}:null}l.prompt=K,l.act=()=>{let d=K();if(!d||d.passive)return null;let I=l.player;if(d.kind==="cancel")l.hack=null,m({type:"hackEnd",ok:!1});else if(d.kind==="unhide")ye();else if(d.kind==="stash"){let Y=l.guards[I.carry];Y.stashed=!0,Y.stashAt=d.i,Y.x=d.i%t+.5,Y.y=(d.i/t|0)+.5,I.carry=-1,S("Body hidden.","good"),m({type:"stash"})}else d.kind==="drop"?(I.carry=-1,m({type:"drop"})):d.kind==="take"?_e(d.it):d.kind==="hack"?me(d.tm):d.kind==="strip"?(d.g.stripped=!0,I.disguise=d.g.faction,S(`You put on the ${Ji[d.g.faction]} uniform.`,"good"),m({type:"take",kind:"uniform"})):d.kind==="drag"?(I.carry=d.g.id,m({type:"drag"})):d.kind==="hide"&&Re(d.i);return d.kind},l.takedownTarget=()=>{let d=l.player;if(d.hidden||d.carry>=0||l.hack||d.duct)return null;let I=null,Y=1.3;for(let q of l.guards){if(q.ko)continue;let se=q.x-d.x,Te=q.y-d.y,ve=Math.hypot(se,Te);ve>Y||Math.abs(Bn(Math.atan2(Te,se)-d.hd))>1.1||Math.abs(Bn(Math.atan2(-Te,-se)-q.hd))<1.25&&q.state!=="distracted"&&q.state!=="search"||q.state!=="alert"&&(Y=ve,I=q)}return I},l.takedown=()=>{let d=l.takedownTarget();if(!d)return!1;d.ko=!0,d.state="ko",d.path=null,d.meter=0,l.takedowns++,G(d.x,d.y,2.2,"scuffle"),S("Guard down. Hide the body before someone finds it.","info"),m({type:"takedown",id:d.id});for(let I of l.guards)if(!I.ko&&R(I.x,I.y,I.hd,d.x,d.y,$i.range*.8)){I.state="alert",I.tx=d.x,I.ty=d.y,I.path=null,d.found=!0,l.bodiesFound++,H(l.player.x,l.player.y,"seen");break}return!0},l.throwAt=(d,I)=>{let Y=l.player;if(Y.coins<=0||Y.hidden||Y.duct||l.hack||l.result)return!1;let q=d-Y.x,se=I-Y.y,Te=Math.hypot(q,se);if(Te<.5)return!1;let ve=Math.min(7,Te);q/=Te,se/=Te;let pe=0;for(let Be=.2;Be<=ve;Be+=.2){let Ge=o(Math.floor(Y.x+q*Be),Math.floor(Y.y+se*Be));if(Ge<0||f(Ge)&&r[Ge]!==xe.DOOR||r[Ge]===xe.GLASS)break;pe=Be}return pe<.5?!1:(Y.coins--,l.thrown.push({x0:Y.x,y0:Y.y,x1:Y.x+q*pe,y1:Y.y+se*pe,t:0,T:.25+pe*.06}),Y.hd=Math.atan2(se,q),m({type:"throw"}),!0)};function me(d){let I=Zi((i.seed??1)*31+d.x*7+d.y*13),Y=d.nodes??i.hackNodes??5,q=[];for(let se=0;se<Y;se++){let Te,ve,pe=0;do Te=.12+I()*.76,ve=.14+I()*.72,pe++;while(pe<40&&q.some(Be=>Math.hypot(Be.x-Te,Be.y-ve)<.2));q.push({x:Te,y:ve})}l.hack={tm:d,nodes:q,next:0,t:0,mistakes:0},m({type:"hackStart"})}l.hackPick=d=>{let I=l.hack;return I?d===I.next?(I.next++,m({type:"hackNode",k:d}),I.next>=I.nodes.length&&(fe(I.tm),l.hack=null,m({type:"hackEnd",ok:!0})),!0):(I.next=0,I.mistakes++,m({type:"hackMiss"}),!1):!1};function fe(d){d.used=!0;let I=d.effect;if(I.kind==="cams"){for(let Y of l.cameras)(I.group===void 0||Y.group===I.group)&&(Y.offUntil=l.t+(I.time??90));S(`Cameras looped for ${I.time??90} seconds.`,"good")}else if(I.kind==="lasers"){for(let Y of l.lasers)(I.group===void 0||Y.group===I.group)&&(Y.on=!1);S("Laser grid switched off.","good")}else if(I.kind==="door"){for(let Y of g.values())Y.group===I.group&&(Y.unlocked=!0);S("Door unlocked.","good")}m({type:"terminal",kind:I.kind})}function Ae(){l.result||(l.result="done",l.reason="Mission complete.",l.rating=Xe(),m({type:"done"}))}function Xe(){let d=(i.optional||[]).map(q=>q.kind==="item"?l.items.some(se=>se.kind==="optional"&&se.taken&&(!q.name||se.name===q.name)):q.kind==="notakedown"?l.takedowns===0:q.kind==="noalarm"?l.alarms===0:q.kind==="loopcams"?l.terminals.some(se=>se.used&&se.effect.kind==="cams"):q.kind==="nolaser"?l.lasersTripped===0:q.kind==="disguise"?!!l.player.disguise:!1),I=l.alarms===0&&l.maxMeter<.5&&l.bodiesFound===0,Y=1+(l.alarms===0?1:0)+(d.length&&d.every(Boolean)?1:0);return{time:l.t,alarms:l.alarms,takedowns:l.takedowns,bodies:l.bodiesFound,ghost:I,opt:d,stars:Y,par:i.par??120,underPar:l.t<=(i.par??120),seen:Math.round(l.maxMeter*100)}}return l.rating=null,l.stepOnce=(d={})=>{if(!l.result){l.step++,l.t=l.step*dt;for(let[I,Y]of g){let q=Y.x+.5,se=Y.y+.5,Te=l.player,ve=Math.hypot(Te.x-q,Te.y-se)<.95&&(Y.unlocked||!Y.lock||Te.keys.has(Y.lock));if(!ve){for(let Be of l.guards)if(!Be.ko&&Math.hypot(Be.x-q,Be.y-se)<.95){ve=!0;break}}let pe=Y.open>0;Y.open=ve?.6:Math.max(0,Y.open-dt),!pe&&Y.open>0&&m({type:"door",i:I})}d.act&&l.act(),d.takedown&&l.takedown(),d.throwAt&&l.throwAt(d.throwAt[0],d.throwAt[1]),d.hack!==void 0&&d.hack!==null&&l.hackPick(d.hack),Z(d);for(let I=l.thrown.length-1;I>=0;I--){let Y=l.thrown[I];Y.t+=dt,Y.t>=Y.T&&(l.thrown.splice(I,1),G(Y.x1,Y.y1,6.5,"coin"))}for(let I of l.guards)y(I,!0);for(let I of l.cameras)X(I);for(let I of l.guards)l.result||V(I);for(let I of l.cameras)l.result||Q(I);for(let I of l.lasers)l.result||te(I);if(l.hack&&(l.hack.t+=dt),l.alarm>0&&!l.guards.some(Y=>Y.seen&&Y.state==="alert")&&(l.alarm-=dt,l.alarm<=0)){l.alarm=0;for(let Y of l.guards)!Y.ko&&(Y.state==="hunt"||Y.state==="alert")&&(Y.state="search",Y.searchT=3,Y.look=Y.hd,Y.path=null,Y.meter=0);S("The alarm has been called off. They are going back to their posts.","info"),m({type:"calm"})}}},l.forecast=(d,I)=>{let Y=l.guards.map(Ge=>({...Ge,path:Ge.path?Ge.path.slice():null})),q=l.cameras.map(Ge=>({...Ge})),se=l.t,Te=l.step,ve=[],pe=Zi(l.step*31+7),Be=l.t;for(let Ge=0;Ge<d;Ge++){ve.push({g:Y.filter(N=>!N.ko).map(N=>({id:N.id,x:N.x,y:N.y,hd:N.hd,faction:N.faction,state:N.state})),c:q.map(N=>({x:N.x,y:N.y,a:N.a,range:N.range,fov:N.fov,off:l.t<N.offUntil}))});for(let N=0;N<I;N++){l.t+=dt;for(let ke of Y)y(ke,!1,pe);for(let ke of q)X(ke)}}return l.t=Be,ve},l.check=()=>{let d=l.player;if(![d.x,d.y,d.hd].every(Number.isFinite))return"player";for(let I of l.guards)if(![I.x,I.y,I.hd,I.meter].every(Number.isFinite))return"guard "+I.id;for(let I of l.cameras)if(!Number.isFinite(I.a))return"camera";return null},l.hash=()=>{let d=2166136261,I=Y=>{d^=Math.round(Y*100)&65535,d=Math.imul(d,16777619)>>>0};for(let Y of l.guards)I(Y.x),I(Y.y),I(Y.hd);for(let Y of l.cameras)I(Y.a);return I(l.player.x),I(l.player.y),d.toString(16)},l.FACTION=Ji,l}var Ji={security:"security",staff:"catering",lab:"lab",dock:"dockhand",guest:"party guest"};var Hx="0123456789adefhijkmnpqswxz";function nl(i){let e=i.map,t=e.length,n=Math.max(...e.map(D=>D.length)),s=new Uint8Array(n*t),r=new Uint8Array(n*t),a={},o=[],c=[],h=[],u=[],g=[],l=[],x={x:1,y:1},m=0,S=0,p=0,f=i.terminals||[],M=i.cameras||[];for(let D=0;D<t;D++)for(let y=0;y<n;y++){let V=e[D][y]??" ",B=D*n+y,H=xe.FLOOR;switch(V){case"#":H=xe.WALL;break;case" ":H=xe.VOID;break;case",":H=xe.RUG;break;case"S":x={x:y,y:D,hd:i.startHd};break;case"X":H=xe.EXIT;break;case"D":H=xe.DOOR,c.push({x:y,y:D,lock:null});break;case"R":case"B":case"Y":H=xe.LOCK,c.push({x:y,y:D,lock:{R:"red",B:"blue",Y:"yellow"}[V]});break;case"Q":H=xe.LOCK,c.push({x:y,y:D,lock:"term",group:0});break;case"r":case"b":case"y":o.push({x:y,y:D,kind:"key",color:{r:"red",b:"blue",y:"yellow"}[V]});break;case"c":o.push({x:y,y:D,kind:"coin",n:2});break;case"U":o.push({x:y,y:D,kind:"uniform",faction:(Array.isArray(i.uniform)?i.uniform[p++]:i.uniform)||"staff"});break;case"O":H=xe.TABLE,o.push({x:y,y:D,kind:"goal",name:i.goalName||"the package"});break;case"o":H=xe.TABLE,o.push({x:y,y:D,kind:"optional",name:i.bonusName||"the bonus item",verb:i.bonusVerb||"Take"});break;case"T":H=xe.TABLE,h.push({x:y,y:D,...f[m++]||{effect:{kind:"cams"},label:"loop the cameras"}});break;case"C":{let G=M[S++]||[0,180];u.push({x:y+.5,y:D+.5,a0:G[0]*Math.PI/180,a1:G[1]*Math.PI/180,group:G[2]??0,range:G[3]});break}case"-":case"|":break;case"l":l.push({x:y+.5,y:D+.5,r:i.lampR??4.5});break;case"L":H=xe.LAMP,l.push({x:y+.5,y:D+.5,r:i.lampR??4.5});break;case"H":H=xe.HIDE;break;case"K":H=xe.CUPBOARD;break;case"V":H=xe.GRATE;break;case"v":H=xe.DUCT;break;case"P":H=xe.PILLAR;break;case"t":H=xe.TABLE;break;case"g":H=xe.GLASS;break;case"~":H=xe.WATER;break;case"Z":H=xe.RESTRICT;break;default:Hx.includes(V)&&(a[V]={x:y,y:D})}s[B]=H,r[B]=V===","?1:0}let A=new Set,b=i.laserGroups||[];for(let D=0;D<t;D++)for(let y=0;y<n;y++){let V=e[D][y];if(V!=="-"&&V!=="|"||A.has(D*n+y))continue;let B=y,H=D;if(V==="-"){for(;e[D][B+1]==="-";)B++;for(let G=y;G<=B;G++)A.add(D*n+G);g.push({x0:y,y0:D+.5,x1:B+1,y1:D+.5,group:b[g.length]??0})}else{for(;e[H+1]&&e[H+1][y]==="|";)H++;for(let G=D;G<=H;G++)A.add(G*n+y);g.push({x0:y+.5,y0:D,x1:y+.5,y1:H+1,group:b[g.length]??0})}}for(let[D,y,V]of i.lights||[])l.push({x:D+.5,y:y+.5,r:V});let R=new Float32Array(n*t),w=i.ambient??.25,_=(D,y)=>{if(D<0||y<0||D>=n||y>=t)return!0;let V=s[y*n+D];return V===xe.WALL||V===xe.VOID||V===xe.PILLAR||V===xe.CUPBOARD},E=(D,y,V,B)=>{let H=Math.ceil(Math.hypot(V-D,B-y)*3);for(let G=1;G<H;G++){let X=G/H,Q=Math.floor(D+(V-D)*X),te=Math.floor(y+(B-y)*X);if(Q===Math.floor(V)&&te===Math.floor(B))break;if(_(Q,te))return!1}return!0};for(let D=0;D<t;D++)for(let y=0;y<n;y++){let V=w;for(let B of l){let H=Math.hypot(y+.5-B.x,D+.5-B.y);H>=B.r||E(B.x,B.y,y+.5,D+.5)&&(V=Math.max(V,w+(1-w)*Math.pow(1-H/B.r,.6)))}R[D*n+y]=Math.min(1,V)}let P=D=>{let[y,V,B]=D.split(":"),H=a[y];if(!H)throw new Error(`${i.id}: no waypoint ${y}`);return[H.x,H.y,Number(V||0),B===void 0||B===""?void 0:Number(B)*Math.PI/180]},C=(i.guards||[]).map(D=>({faction:D.faction||"security",speed:D.speed,route:D.route.trim().split(/\s+/).map(P)})),U=i.reinforce?i.reinforce.map(D=>[a[D].x,a[D].y]):[[x.x,x.y]],z=i.hideWord||(i.theme==="lab"?"behind the plant":i.theme==="harbour"?"behind the crates":"behind the curtain");return{...i,hideWord:z,W:n,H:t,tiles:s,floor:r,items:o,doors:c,terminals:h,cameras:u,lasers:g,lamps:l,light:R,start:x,guards:C,reinforce:U,marks:a}}var Pt=[{id:"service-entrance",name:"Service Entrance",place:"Halvorsen Museum",area:"Loading dock",theme:"museum",seed:11,par:70,ambient:.32,goalName:"the courier parcel",brief:"A parcel is waiting in the museum mail room behind a red-keyed door. One guard walks the loading bay. Take the red keycard, collect the parcel and slip out of the side exit.",tip:"You sneak by default, which is silent. Run (Shift) only when nobody is near: footsteps carry. Move while the guard looks away. Curtains are places to hide (E).",map:["#########################","#..l....#...H.....r..l..#","#.S.....D...............#","#.......#..1t.....t2....#","#.......#...t..l..t.....#","#.......#...............#","#########4.............3#","        #####R###########","        #.......l...t...#","        #...........O...X","        #...,,,,........#","        #################"],guards:[{route:"1:2:270 2:1.5:0 3:2:90 4:2:180"}],lights:[[16,2,5]],optional:[{kind:"noalarm"}],solutions:[[{take:"key"},{take:"goal"},{exit:!0}]]},{id:"watchful-eyes",name:"Watchful Eyes",place:"Halvorsen Museum",area:"East corridor",theme:"museum",seed:12,par:90,ambient:.3,goalName:"the gala floor plans",brief:"The gala floor plans are in the curator's office at the end of a hall watched by a sweeping camera. A terminal in the security nook can loop the cameras for a while, or you can time your crossing between sweeps.",tip:"Camera cones turn yellow, then red, as they notice you. To hack a terminal, press E next to it and link the nodes in order: tap them, or press 1, 2, 3...",map:["##########################","#S.....#.....l.....#..l..#","#......D...........D...O.#","#......#...........#.....#","###D####C..........#..H..#","#.....#.#########D##.....#","#..T..#.#  #.....l.#.....#","#.l...D.#  #.......#####D#","#.....#.#  #..1....D....2#","#######.####.......#.....#","      #......K.....#..l..#","      ########X###########"],terminals:[{effect:{kind:"cams",time:75},label:"loop the cameras"}],cameras:[[-80,10,0,11]],guards:[{route:"1:3:180 2:3:0"}],optional:[{kind:"loopcams"}],solutions:[[{hack:0},{take:"goal"},{exit:!0}],[{take:"goal"},{exit:!0}]]},{id:"pocket-change",name:"Pocket Change",place:"Halvorsen Museum",area:"Cloakroom",theme:"museum",seed:13,par:100,ambient:.28,goalName:"the cloakroom ledger",coins:3,brief:"A guard stands watch at the cloakroom door and never leaves his post. A coin landing nearby will make him wander over to look. The ledger is on the counter inside, and a crawlspace behind the counter leads out.",tip:"Aim with the mouse and press Q to throw a coin (on touch, Throw tosses it the way you face). Guards walk to a noise, search for a few seconds, then go back. Vent ducts are safe: nobody can see you in them.",map:["##########################","#S......#4.......l......5#","#.......D................#","#..c....#......P....P....#","#.......#................#","#####D###########D########","#......,,,,,......#......#","#..l...,,,,,....1.D...O..#","#......,,,,,......#..l..V#","#..H...3.......2..#.....v#","##########D########vvvvvv#","#X.......................#","##########################"],guards:[{route:"1:999:0"},{route:"4:3:90 5:3:90",speed:.85}],optional:[{kind:"notakedown"}],lights:[[13,3,5]],solutions:[[{go:[9,6]},{throw:[9,6],at:[11,9]},{take:"goal"},{exit:!0}]]},{id:"black-tie",name:"Black Tie",place:"Halvorsen Museum",area:"Gala night",theme:"gala",seed:14,par:120,ambient:.36,goalName:"the donor list",uniform:"security",brief:"Gala night. The donor list is in the director's study, across a ballroom full of security. A spare security uniform hangs in the locker room. Dressed as one of them, you can cross the floor, as long as you do not get too close or start running.",tip:"A uniform makes that team ignore you at a distance. Running, carrying a body, hacking or brushing past them still draws a second look. Red floor is restricted: there, a uniform will not help.",map:["############################","#S....#.....l.....l.....#..#","#..U..D...,,,,,,,,,,....D.O#","#.....#...,,1,,,,2,,....#..#","#..K..#...,,,,,,,,,,....#ZZ#","###D###...,,,,,,,,,,....#ZZ#","#.....#...,,4,,,,3,,....D..#","#..l..D...,,,,,,,,,,....#.o#","#.....#.....l.....l..H..####","#######X####################"],guards:[{route:"1:3:90 2:3:90"},{route:"3:3:270 4:3:270"},{route:"2:2:0 3:2:0",speed:.9}],lights:[[26,3,4]],bonusName:"the guest book",bonusVerb:"Photograph",optional:[{kind:"item"}],solutions:[[{take:"uniform"},{take:"goal"},{take:"optional"},{exit:!0}]]},{id:"long-gallery",name:"The Long Gallery",place:"Halvorsen Museum",area:"Sculpture gallery",theme:"museum",seed:15,par:140,ambient:.26,goalName:"the jade seal",brief:"The jade seal sits in a vault room at the far end of the sculpture gallery. Two laser curtains cross the gallery and two cameras watch it. A terminal in the archive switches the lasers off, and an old air duct runs above the whole hall.",tip:"Touching a red beam sets off the alarm at once. Ducts are slow, but nothing can see you inside. The terminal is the other way through.",map:["##############################","#.S.Vvvvvvvvvvvvvvvvvvvvvv.V.#","#....#.l...|.....|....l..#...#","#....D....P|..P..|..P....D.O.#","#....#1.l..|.....|.....l2#..o#","#....#C....|.....|......C#...#","##D####D##############D#######","#...T...#.........#..........#","#.H.....D....3....D....4...K.#","#.......#.........#..........#","######X#######################"],terminals:[{effect:{kind:"lasers"},label:"switch off the laser curtains"}],cameras:[[-60,20,0,9],[160,260,0,9]],guards:[{route:"1:2:0 2:2:180",speed:.9},{route:"3:2:0 4:2:180"}],bonusName:"the sketchbook",optional:[{kind:"item"}],solutions:[[{take:"goal"},{take:"optional"},{exit:!0}],[{hack:0},{take:"goal"},{take:"optional"},{exit:!0}]]},{id:"clean-room",name:"Clean Room",place:"Veridian Labs",area:"Research wing",theme:"lab",seed:21,par:150,ambient:.34,goalName:"the prototype drive",uniform:"lab",brief:"The prototype drive is in the clean room behind a blue-keyed door, and a camera watches inside. The blue keycard is in the east lab. A lab coat in the changing room will get you past the lab staff, but not into the restricted clean room unseen.",tip:"Disguises fool people, not cameras. Loop the clean-room camera from the terminal in the west lab before you go in.",map:["############################","#S....#....l....#....l.....#","#.....D...a.....D..........#","#..U..#..t..T...#..t..t..b.#","#.....#....1....#.f..2.....#","###D###..t..t...#..t..t....#","#.....#.....d...#..........#","#.....####D###########D#####","#..l..#.........#.ZZZZZZZCZ#","#..K..D....3....B.ZZZZOZZZZ#","#.....#.....e...#.ZZZZZZZZZ#","#######X####################"],terminals:[{effect:{kind:"cams",time:80},label:"loop the clean-room camera"}],cameras:[[100,200,0,8]],guards:[{route:"1:2:90 a:2:0 d:2:180",faction:"lab"},{route:"2:2:270 f:3:180",faction:"lab"},{route:"3:2:0 e:2:180",faction:"lab"}],optional:[{kind:"disguise"}],lights:[[22,9,4]],solutions:[[{take:"uniform"},{take:"key"},{hack:0},{take:"goal"},{exit:!0}]]},{id:"cold-storage",name:"Cold Storage",place:"Veridian Labs",area:"Sample vaults",theme:"lab",seed:22,par:110,ambient:.22,goalName:"the frozen samples",brief:"One long, narrow corridor leads to the sample vault, and a guard paces it end to end. Hide in an alcove and let him pass, or take him down from behind and stash him in a cupboard before anyone sees.",tip:"Space takes down a guard from behind, quietly but not silently. Then press E to drag the body and E again at a cupboard to hide it. A body left in the open will be found.",map:["##########################","#S..#.................#..#","#...D.1...........2...D..#","#...#.H#####HK#########O.#","#...#..#   #...#      #..#","##D##..#   #...#      #r.#","#...#..#####...########R##","#.l......................X","##########################"],guards:[{route:"1:1.5:180 2:1.5:0"}],optional:[{kind:"notakedown"}],lights:[[12,2,4]],solutions:[[{take:"goal"},{take:"key"},{exit:!0}],[{ambush:0,at:[6,3],stash:[13,3]},{take:"goal"},{take:"key"},{exit:!0}]]},{id:"night-tide",name:"Night Tide",place:"Grey Harbour",area:"Warehouse 9",theme:"harbour",seed:31,par:160,ambient:.16,goalName:"the shipping manifest",uniform:"dock",brief:"A dark quay and a crate-filled warehouse. Searchlights sweep the quay; dockhands and a security guard walk among the crates. A dockhand jacket hangs in the locker room, and the manifest is in the foreman's cage.",tip:"Darkness shortens how far guards can see. Stay out of the lamplight, use the crates as cover, and wear the jacket around the dockhands.",map:["##################################","#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#","#~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~#","#.S......l....C......l........C..#","#......PP...PP.....PP...PP.......#","#..1...PP...PP..2..PP...PP...3...#","#................................#","####D###########D#################","#......#......t............#.....#","#..U...D...PP....PP...PP...D..O..#","#......#...PP..4.PP...PP.5.#.....#","#..H...#......t............#..K..#","########################X#########"],cameras:[[20,160,0,9],[20,160,0,9]],guards:[{route:"1:2:0 2:2:0 3:2:180 2:2:180",faction:"dock"},{route:"4:2:0 5:2:180",faction:"dock"},{route:"3:3:180 2:3:0",faction:"security",speed:.8}],lights:[[30,9,3.5]],optional:[{kind:"noalarm"}],solutions:[[{take:"uniform"},{take:"goal"},{exit:!0}]]},{id:"dockmaster",name:"Dockmaster",place:"Grey Harbour",area:"Harbour office",theme:"harbour",seed:32,par:150,ambient:.24,goalName:"the customs stamp",brief:"The customs stamp is in the dockmaster's safe room behind a yellow-keyed door. The yellow keycard is in the radio room upstairs, or you can crawl the old cable duct that comes up inside the safe room.",tip:"There is more than one way in. Plan your route before you move.",map:["##############################","#S...#.....l.....#.....l..y..#","#....D...........D...........#","#....#..t..t..1..#..t..2..t..#","#.V..#..d........#.........e.#","#.v###D###########D###########","#.v#.....,,,,,,.........#....#","#.v#.....,,3,,,.........Y..O.#","#.v#.....,,,,,,....4....#....#","#.vvvvvvvvvvvvvvvvvvvvvvvvvV##","#....X...H.......K...........#","##############################"],guards:[{route:"1:3:90 d:3:270"},{route:"2:2:180 e:2:0"},{route:"3:2:0 4:2:180"}],optional:[{kind:"noalarm"}],lights:[[27,7,3]],solutions:[[{go:[27,9]},{take:"goal"},{exit:!0}]]},{id:"glass-house",name:"Glass House",place:"Skyline Penthouse",area:"Rooftop party",theme:"penthouse",seed:41,par:170,ambient:.3,goalName:"the art dealer's ledger",uniform:"staff",hideWord:"behind the curtain",brief:"A rooftop party in a penthouse of glass. Glass walls let everyone see through but nobody walk through. Waiters move between the rooms; security watches the study. A waiter's jacket hangs in the service kitchen. The ledger is in the study, and the lasers there are switched off from the server cupboard.",tip:"Glass blocks movement but not sight. Curtains are the only real cover. Waiters ignore another waiter; security does not.",map:["##############################","#S..#.m.......l......n#......#","#...D.................D...C..#","#.U.#..H....gggg....H.#......#","#...#.......g..g......#..T...#","###D#..2....g..g..3...###D####","#...#.......gggg......#......#","#.l.#.................#..|.O.#","#...D....l.......l....D..|..o#","#.K.#.......4.........#..|...#","#####X########################"],terminals:[{effect:{kind:"lasers"},label:"switch off the study lasers"}],cameras:[[90,180,0,7]],guards:[{route:"2:2:0 3:2:180 4:2:270",faction:"staff"},{route:"m:3:90 n:3:90",faction:"security"},{route:"3:2:90 2:2:90",faction:"staff",speed:.9}],bonusName:"the guest list",bonusVerb:"Photograph",optional:[{kind:"item"}],lights:[[26,8,4]],solutions:[[{take:"uniform"},{hack:0},{take:"goal"},{take:"optional"},{exit:!0}]]}];var Rd="0123456789adefhijkmnpqswxz",Cd={office:(i,e,t,n)=>{for(let s=0;s<2+i.int(0,2);s++)n(i.int(1,e-2),i.int(1,t-2),"t");n(0,0,i.chance(.5)?"H":".")},gallery:(i,e,t,n)=>{for(let s=1;s<e-1;s+=3)n(s,Math.floor(t/2),"P");n(e-1,0,"H")},storage:(i,e,t,n)=>{for(let s=0;s<3;s++)n(i.int(1,e-2),i.int(1,t-2),i.chance(.5)?"t":"P");n(e-1,t-1,"K")},lounge:(i,e,t,n)=>{for(let s=1;s<t-1;s++)for(let r=1;r<e-1;r++)n(r,s,",");n(0,t-1,"H"),n(e-1,t-1,"H")},lab:(i,e,t,n)=>{for(let s=1;s<e-1;s+=2)n(s,1,"t");n(0,t-1,"K")}},Gx=["Annex","Wing","Vault","Archive","Depot","Tower","Exchange","Gallery","Institute","Bank"],Vx=["Cobalt","Ivory","Saffron","Onyx","Verdant","Garnet","Pewter","Amber","Slate","Coral"];function Yc(i,e=1){let t=Zi(i*2654435761+e*97),n=Math.min(1,(e-1)/8),s=3+(n>.4?1:0),r=2+(n>.2?1:0),a=7,o=5,c=s*(a+1)+1,h=r*(o+1)+1,u=[];for(let K=0;K<h;K++)u.push(Array(c).fill("#"));let g=(K,me)=>({x0:K*(a+1)+1,y0:me*(o+1)+1,cx:K,cy:me}),l=[];for(let K=0;K<r;K++)for(let me=0;me<s;me++)l.push(g(me,K));let x=(K,me)=>me*s+K,m=Object.keys(Cd);for(let K of l){K.kind=t.pick(m);for(let me=0;me<o;me++)for(let fe=0;fe<a;fe++)u[K.y0+me][K.x0+fe]="."}let S=new Set,p=new Set([0]),f=[0],M=K=>{let me=K%s,fe=K/s|0,Ae=[];return me>0&&Ae.push(x(me-1,fe)),me<s-1&&Ae.push(x(me+1,fe)),fe>0&&Ae.push(x(me,fe-1)),fe<r-1&&Ae.push(x(me,fe+1)),Ae};for(;f.length;){let K=f[f.length-1],me=M(K).filter(Ae=>!p.has(Ae));if(!me.length){f.pop();continue}let fe=t.pick(me);p.add(fe),f.push(fe),S.add(Math.min(K,fe)+":"+Math.max(K,fe))}for(let K=0;K<l.length;K++)for(let me of M(K))K<me&&t.chance(.3)&&S.add(K+":"+me);let A={};for(let K of S){let[me,fe]=K.split(":").map(Number),Ae=l[me],Xe=l[fe],d,I;Ae.cy===Xe.cy?(d=Math.max(Ae.x0,Xe.x0)-1,I=Ae.y0+t.int(1,o-2)):(I=Math.max(Ae.y0,Xe.y0)-1,d=Ae.x0+t.int(1,a-2)),u[I][d]="D",A[K]=[d,I]}let b=l.map(()=>[]);for(let K of S){let[me,fe]=K.split(":").map(Number);b[me].push(fe),b[fe].push(me)}let R=l.map(()=>-1),w=l.map(()=>-1);R[0]=0;let _=[0];for(let K=0;K<_.length;K++)for(let me of b[_[K]])R[me]<0&&(R[me]=R[_[K]]+1,w[me]=_[K],_.push(me));let E=0;for(let K=0;K<l.length;K++)R[K]>R[E]&&(E=K);let P=Math.min(E,w[E])+":"+Math.max(E,w[E]),[C,U]=A[P];u[U][C]="R";for(let K of S){if(K===P)continue;let[me,fe]=K.split(":").map(Number);if(me===E||fe===E){let[Ae,Xe]=A[K];u[Xe][Ae]="#"}}let z=new Set([0]),D=[0];for(let K=0;K<D.length;K++)for(let me of b[D[K]]){let fe=Math.min(D[K],me)+":"+Math.max(D[K],me);if(fe===P||z.has(me)||me===E)continue;let[Ae,Xe]=A[fe];u[Xe][Ae]!=="#"&&(z.add(me),D.push(me))}let y=[...z].filter(K=>K!==0),V=y.length?t.pick(y):0,B=K=>K==="."||K===",",H=K=>{for(let me=0;me<60;me++){let fe=K.x0+t.int(1,a-2),Ae=K.y0+t.int(1,o-2);if(B(u[Ae][fe]))return[fe,Ae]}for(let me=K.y0;me<K.y0+o;me++)for(let fe=K.x0;fe<K.x0+a;fe++)if(B(u[me][fe]))return[fe,me];return[K.x0+1,K.y0+1]};for(let K of l){let me=(fe,Ae,Xe)=>{let d=K.x0+fe,I=K.y0+Ae;if(u[I][d]==="."){for(let[Y,q]of[[1,0],[-1,0],[0,1],[0,-1]]){let se=u[I+q]?.[d+Y];if(se==="D"||se==="R")return}u[I][d]=Xe}};K!==l[0]&&Cd[K.kind](t,a,o,me)}let G=l[0];u[G.y0+1][G.x0+1]="S",u[G.y0+o-1][0]="X",u[G.y0+o-1][1]=u[G.y0+o-1][1]==="#"?".":u[G.y0+o-1][1];{let[K,me]=H(l[V]);u[me][K]="r"}{let K=l[E],me=K.x0+Math.floor(a/2),fe=K.y0+Math.floor(o/2);u[fe][me]="O";for(let[Ae,Xe]of[[1,0],[-1,0],[0,1],[0,-1]])"tPHK,".includes(u[fe+Xe][me+Ae])&&(u[fe+Xe][me+Ae]=".")}let X=[];for(let K of l)if(K===l[0]||K===l[E]||t.chance(.45)){let[me,fe]=H(K);u[fe][me]="l",X.push([me,fe])}for(let K of S){let[me,fe]=A[K];if(u[fe][me]!=="#")for(let[Ae,Xe]of t.chance(.5)?[[1,1],[-1,-1]]:[[1,-1],[-1,1]]){let d=me+Ae,I=fe+Xe;u[I]&&u[I][d]==="."&&t.chance(.7)&&(u[I][d]="H")}}let Q=[],te=[],oe=l[E===l.length-1?E-1:l.length-1];if(e>=2&&oe!==l[0]){let K=oe.x0,me=oe.y0;u[me][K]==="."&&(u[me][K]="C",Q.push([0,90,0,8]));let fe=y.length?t.pick(y):0,[Ae,Xe]=H(l[fe]);Q.length&&(u[Xe][Ae]="T",te.push({effect:{kind:"cams",time:80},label:"loop the cameras"}))}let he=[],Z=0,ce=Math.min(l.length-1,1+Math.round(n*3)),_e=new Set;for(let K=0;K<ce&&Z<Rd.length-3;K++){let me=1+(K*7+t.int(0,l.length))%(l.length-1);_e.has(me)&&(me=1+me%(l.length-1)),_e.add(me);let fe=[me],Ae=b[me].filter(d=>d!==0);Ae.length&&fe.push(t.pick(Ae));let Xe=[];for(let d of fe){let[I,Y]=H(l[d]);if(!B(u[Y][I]))continue;let q=Rd[Z++];u[Y][I]=q,Xe.push(`${q}:${(1+t()*1.5).toFixed(1)}:${t.int(0,3)*90}`)}Xe.length&&he.push({route:Xe.join(" "),faction:"security",speed:.85+t()*.25})}if(e>=3&&t.chance(.6)){let K=l[t.pick(y.length?y:[0])],[me,fe]=H(K);u[fe][me]="U"}let Re=u.map(K=>K.join("")),ye=`${t.pick(Vx)} ${t.pick(Gx)}`;return{id:`infiltration-${i}-${e}`,infiltration:!0,level:e,name:ye,place:"Infiltration",area:`Level ${e}`,theme:t.pick(["museum","lab","harbour","penthouse"]),seed:i*31+e,par:90+e*15,ambient:.16+t()*.08,goalName:"the target file",uniform:"security",coins:3,brief:`Seeded infiltration, level ${e}. Get the red keycard, take the target file from the far room and get back out the way you came in.`,tip:"",map:Re,guards:he,cameras:Q,terminals:te,optional:[{kind:"noalarm"}],solutions:[[{take:"key"},...te.length?[{hack:0}]:[],{take:"goal"},{exit:!0}]]}}var Hr=8;function Gr(i,e,t={}){let n=i.W,s=i.H,r=n*s,a=t.horizon??40,o=e.slice(),c=null,h=null,u=0,g=0,l=0,x=0,m="run",S=0,p=1e9,f=0,M=[],A=new Uint8Array(r),b=()=>{for(let G=0;G<r;G++)A[G]=i.walkP(G)&&i.tile[G]!==xe.CUPBOARD?1:0;for(let G of i.lasers)if(G.on)for(let X=0;X<=1;X+=.05){let Q=Math.floor(G.x0+(G.x1-G.x0)*X),te=Math.floor(G.y0+(G.y1-G.y0)*X),oe=i.at(Q,te);oe>=0&&(A[oe]=0)}};function R(G,X,Q,te,oe){let he=X-G.x,Z=Q-G.y,ce=Math.hypot(he,Z);if(!te&&ce<(t.bold?.9:1.15))return!0;let _e=(te?G.range:7.5)*(.5+.5*i.lightAt(X,Q))+(t.bold?.2:.9),Re=(te?G.fov:.72)+(t.bold?.05:.2);if(ce>_e&&ce>1.95)return!1;let ye=te?G.a:G.hd,K=Math.abs(Bn(Math.atan2(Z,he)-ye));return!(K<=Re&&ce<=_e)&&!(ce<=1.95&&K<=2)||!te&&oe&&oe===G.faction&&i.tile[i.at(Math.floor(X),Math.floor(Q))]!==xe.RESTRICT&&ce>2.6||te&&oe==="security"?!1:_(G.x,G.y,X,Q)}let w=null;function _(G,X,Q,te){let oe=Math.ceil(Math.hypot(Q-G,te-X)*3),he=i.at(Math.floor(Q),Math.floor(te));for(let Z=1;Z<oe;Z++){let ce=Z/oe,_e=i.at(Math.floor(G+(Q-G)*ce),Math.floor(X+(te-X)*ce));if(_e===he)break;let Re=i.tile[_e];if(Re===xe.WALL||Re===xe.VOID||Re===xe.DUCT||Re===xe.PILLAR||Re===xe.CUPBOARD||(Re===xe.DOOR||Re===xe.LOCK)&&!w.has(_e))return!1}return!0}function E(G,X){let Q=i.forecast(a+2,Hr),te=[],oe=X?null:i.player.disguise,he=[...i.doors.entries()];for(let ce=0;ce<=a+1;ce++){let _e=new Uint8Array(r),Re=Q[ce];w=new Set;for(let[K,me]of he)(ce<=3&&me.open>0||Re.g.some(fe=>Math.abs(fe.x-me.x-.5)<1.4&&Math.abs(fe.y-me.y-.5)<1.4))&&w.add(K);let ye=(K,me)=>{let fe=Math.max(0,Math.floor(K.x-9)),Ae=Math.min(n-1,Math.floor(K.x+9)),Xe=Math.max(0,Math.floor(K.y-9)),d=Math.min(s-1,Math.floor(K.y+9));for(let I=Xe;I<=d;I++)for(let Y=fe;Y<=Ae;Y++){let q=I*n+Y;_e[q]||!A[q]||i.tile[q]!==xe.DUCT&&R(K,Y+.5,I+.5,me,oe)&&(_e[q]=1)}};Re.g.forEach(K=>{G!==void 0&&K.id===G||ye(K,!1)});for(let K of Re.c)K.off||ye(K,!0);te.push(_e)}let Z=te.map(ce=>ce.slice());if(!t.bold)for(let ce=0;ce<=a;ce++)for(let _e=0;_e<r;_e++)(Z[ce+1][_e]||ce>0&&Z[ce-1][_e])&&(te[ce][_e]=1);return te}function P(G,X=0,Q,te){b();let oe=E(Q,te),he=i.player,Z=i.at(Math.floor(he.x),Math.floor(he.y)),ce=he.carry>=0,_e=new Set(G),Re=new Map,ye=[],K=(ve,pe)=>pe*r+ve,me=new Float32Array(r).fill(1e6),fe=[...G];for(let ve of G)me[ve]=0;for(let ve=0;ve<fe.length;ve++){let pe=fe[ve],Be=pe%n,Ge=pe/n|0;for(let N=-1;N<=1;N++)for(let ke=-1;ke<=1;ke++){if(!ke&&!N)continue;let ze=i.at(Be+ke,Ge+N);if(ze<0||!A[ze]||ke&&N&&(!A[i.at(Be+ke,Ge)]||!A[i.at(Be,Ge+N)]))continue;let Je=me[pe]+(ke&&N?1.5:1)+(i.tile[ze]===xe.DUCT?.5:0);Je<me[ze]-1e-6&&(me[ze]=Je,fe.push(ze))}}let Ae=ve=>me[ve]*2,Xe=(ve,pe,Be,Ge)=>{let N=K(ve,pe);if(Re.has(N)&&Re.get(N).g<=Be)return;let ke={c:ve,k:pe,g:Be,f:Be+Ae(ve),parent:Ge};Re.set(N,ke),ye.push(ke)};Xe(Z,0,0,null);let d=null,I=null,Y=null,q=0;for(;ye.length&&q++<6e4;){let ve=0;for(let ke=1;ke<ye.length;ke++)ye[ke].f<ye[ve].f&&(ve=ke);let pe=ye[ve];if(ye[ve]=ye[ye.length-1],ye.pop(),Re.get(K(pe.c,pe.k))!==pe)continue;if(_e.has(pe.c)){let ke=!0;for(let ze=0;ze<=X&&pe.k+ze<=a;ze++)if(oe[pe.k+ze][pe.c]){ke=!1;break}if(ke){d=pe;break}}if(pe.k>0&&(!Y||Ae(pe.c)<Ae(Y.c))&&(Y=pe),!I||Ae(pe.c)<Ae(I.c)||Ae(pe.c)===Ae(I.c)&&pe.k>I.k){let ke=i.tile[pe.c]===xe.HIDE;if(!ke){ke=!0;for(let ze=pe.k;ze<=a;ze++)if(oe[ze][pe.c]){ke=!1;break}}ke&&(I=pe)}if(pe.k>=a)continue;let Be=pe.c%n,Ge=pe.c/n|0;pe.k+1<=a&&(!oe[pe.k+1][pe.c]||i.tile[pe.c]===xe.HIDE&&(pe.parent&&pe.parent.c===pe.c||pe.c===Z&&i.player.hidden))&&Xe(pe.c,pe.k+1,pe.g+1.001,pe);let N=i.tile[pe.c]!==xe.HIDE||!(oe[pe.k+1][pe.c]||oe[Math.min(a,pe.k+2)][pe.c]);for(let ke=-1;ke<=1;ke++)for(let ze=-1;ze<=1;ze++){if(!ze&&!ke||!N)continue;let Je=i.at(Be+ze,Ge+ke);if(Je<0||!A[Je]||ze&&ke&&(!A[i.at(Be+ze,Ge)]||!A[i.at(Be,Ge+ke)]))continue;let Se=i.tile[Je]===xe.DUCT||i.tile[pe.c]===xe.DUCT,ht=(ze&&ke?ce?5:3:ce?3:2)+(Se?1:0),Oe=pe.k+ht;if(Oe>a)continue;let Qe=!0;for(let L=pe.k+1;L<=Oe;L++)if(oe[L][Je]){Qe=!1;break}Qe&&Xe(Je,Oe,pe.g+ht,pe)}}let se=d||I||Y;if(!se)return null;let Te=[];for(let ve=se;ve;ve=ve.parent)Te.push(ve);return Te.reverse(),{seq:Te,found:!!d,t0:i.t,danger0:oe[0][Z]}}function C(G){let X=[],Q=(oe,he)=>{let Z=i.at(oe,he);Z>=0&&A[Z]&&X.push(Z)},te=(oe,he,Z=1)=>{for(let ce=-Z;ce<=Z;ce++)for(let _e=-Z;_e<=Z;_e++)Math.hypot(_e,ce)<=1.01*Z+.42&&Q(oe+_e,he+ce)};if(b(),G.go)Q(G.go[0],G.go[1]);else if(G.take){let oe=U(G.take,G.name);oe&&(oe.kind==="key"||oe.kind==="coin"||oe.kind==="uniform"?Q(oe.x,oe.y):te(oe.x,oe.y))}else if(G.hack!==void 0){let oe=i.terminals[G.hack];te(oe.x,oe.y)}else if(G.exit)for(let oe=0;oe<r;oe++)i.tile[oe]===xe.EXIT&&X.push(oe);else G.throw?Q(G.throw[0],G.throw[1]):G.stashAt?te(G.stashAt[0],G.stashAt[1]):G.ambush!==void 0&&Q(G.at[0],G.at[1]);return X}function U(G,X){let Q=i.player,te=null,oe=1e9;for(let he of i.items){if(he.taken||he.kind!==G||X&&he.name!==X&&he.color!==X)continue;let Z=Math.hypot(he.x-Q.x,he.y-Q.y);Z<oe&&(oe=Z,te=he)}return te}function z(G,X){let Q=i.player,te=G-Q.x,oe=X-Q.y,he=Math.hypot(te,oe);if(he<.02)return{mx:0,my:0};let Z=Math.min(1,he/(2.2*dt));return{mx:te/he*Z,my:oe/he*Z}}function D(){if(!h)return{mx:0,my:0};let G=i.player,X=(i.t-h.t0)/(Hr*dt);for(;u<h.seq.length-1&&h.seq[u+1].k<=X+1e-6;)u++;let Q=h.seq[Math.min(u+1,h.seq.length-1)],te=h.seq[u],oe=Q&&Q.k-(Q.c===te.c?0:Q.k-te.k)<=X+.01?Q:te;return z(oe.c%n+.5,(oe.c/n|0)+.5)}function y(){let G=i.player,X=Math.floor(G.x),Q=Math.floor(G.y);if(G.hidden)return{};if(i.tile[i.at(X,Q)]===xe.HIDE){let he=i.prompt();if(he&&he.kind==="hide")return{act:!0}}let te=null,oe=-1;for(let he=-1;he<=1;he++)for(let Z=-1;Z<=1;Z++){let ce=i.at(X+Z,Q+he);if(ce<0||!A[ce])continue;let _e=1e9;for(let Re of i.guards)Re.ko||(_e=Math.min(_e,Math.hypot(Re.x-(X+Z+.5),Re.y-(Q+he+.5))));i.tile[ce]===xe.HIDE&&(_e+=5),_e>oe&&(oe=_e,te=[X+Z+.5,Q+he+.5])}return te?z(te[0],te[1]):{}}let V=G=>{let X=i.player;return Math.hypot(X.x-(G%n+.5),X.y-((G/n|0)+.5))<.07};function B(){c=o.shift()||null,h=null,u=0,g=0,x=0,f=0,S=0,p=1e9,c&&M.push(`${i.t.toFixed(1)} ${JSON.stringify(c)}`)}B();function H(){if(i.result||!c)return m=i.result||"done",{};let G=i.player;if(c.wait)return l||(l=i.t+c.wait),i.t>=l&&(l=0,B()),{};if(i.hack)return(x+=1)%5===0?{hack:i.hack.next}:{};if(c.ambush!==void 0&&c.phase==="strike"){let he=i.guards[c.ambush];if(he.ko)return c.phase="carry",c.stashAt=c.stash,h=null,{};if(i.takedownTarget()===he)return{takedown:!0};let Z=Math.abs(Bn(Math.atan2(G.y-he.y,G.x-he.x)-he.hd))>1.9&&Math.hypot(he.x-G.x,he.y-G.y)<3;if(!Z){if(!G.hidden&&i.tile[i.at(Math.floor(G.x),Math.floor(G.y))]===xe.HIDE){let ce=i.prompt();if(ce&&ce.kind==="hide")return{act:!0}}return{}}return++f>240?(c.phase=null,h=null,f=0,{}):Z?z(he.x-Math.cos(he.hd)*.7,he.y-Math.sin(he.hd)*.7):{}}if(c.ambush!==void 0&&c.phase==="carry"&&G.carry<0){let he=i.guards[c.ambush],Z=i.prompt();return Z&&(Z.kind==="drag"||Z.kind==="strip")&&Z.g===he?{act:!0}:z(he.x,he.y)}let X=Math.hypot(G.x-(Math.floor(G.x)+.5),G.y-(Math.floor(G.y)+.5))<.12;if(!h||i.step>=g&&X||i.step>=g+Hr*4){let he=C(c);if(!he.length)return M.push(`no goal cells for ${JSON.stringify(c)}`),B(),{};if(h=P(he,c.hack!==void 0?6:c.take==="goal"||c.take==="optional"||c.take==="uniform"?1:0,c.ambush!==void 0&&c.phase==="carry"?c.ambush:void 0,c.hack!==void 0||i.player.carry>=0),u=0,g=i.step+Hr*2,!h)return S++,y()}let Q=C(c),te=i.at(Math.floor(G.x),Math.floor(G.y));if(Q.includes(te)&&h.found&&h.seq[h.seq.length-1].c===te&&V(te)){let he=h.seq[h.seq.length-1];if((i.t-h.t0)/(Hr*dt)+.01>=he.k){if(c.go)return B(),{};if(c.exit)return{};if(c.take){let ce=i.prompt();if(c.take==="key"||c.take==="coin")return B(),{};if(ce&&(ce.kind==="take"||ce.kind==="strip")){let _e={act:!0};return B(),_e}return M.push(`take skipped: prompt ${ce&&ce.kind} at ${G.x.toFixed(2)},${G.y.toFixed(2)}`),B(),{}}if(c.hack!==void 0){let ce=i.prompt();if(ce&&ce.kind==="hack"){let _e={act:!0};return o.unshift({hackWait:!0}),B(),_e}}if(c.throw)return i.throwAt(c.at[0]+.5,c.at[1]+.5),B(),{};if(c.ambush!==void 0&&!c.phase)return c.phase="strike",f=0,{};if(c.stashAt){let ce=i.prompt();if(ce&&ce.kind==="stash")return B(),{act:!0}}}}if(c.hackWait)return i.hack||B(),{};let oe=D();if(!oe.mx&&!oe.my&&i.tile[te]===xe.HIDE&&!G.hidden){let he=i.prompt();if(he&&he.kind==="hide")return{act:!0}}return G.hidden&&(oe.mx||oe.my)?oe:G.hidden?{}:oe}return{input:H,get status(){return m},get step(){return c},get plan(){return h},log:M,steps:o,dangerMaps:E,refreshPass:b}}var il=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ct;e.deleteAttribute("uv");let t=new Nn({side:$t}),n=new Nn,s=new ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $e(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vn(e,n,6),o=new Ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new $e(e,Gs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new $e(e,Gs(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let u=new $e(e,Gs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let g=new $e(e,Gs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let l=new $e(e,Gs(20));l.position.set(3.235,11.486,-12.541),l.scale.set(2.5,2,.1),this.add(l);let x=new $e(e,Gs(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gs(i){return new hn({color:0,emissive:16777215,emissiveIntensity:i})}function Pd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=o;let h=0;for(let u=0;u<i.length;++u){let g=i[u],l=0,x=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in g.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(g.attributes[m]),l++}if(l!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in g.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(g.morphAttributes[m]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=g.index.count;else if(g.attributes.position!==void 0)m=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(t){let u=0,g=[];for(let l=0;l<i.length;++l){let x=i[l].index;for(let m=0;m<x.count;++m)g.push(x.getX(m)+u);u+=i[l].attributes.position.count}c.setIndex(g)}for(let u in r){let g=Id(r[u]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,g)}for(let u in a){let g=a[u][0].length;if(g!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let l=0;l<g;++l){let x=[];for(let S=0;S<a[u].length;++S)x.push(a[u][S][l]);let m=Id(x);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Id(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Nt(a,t,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let g=c/t;for(let l=0,x=u.count;l<x;l++)for(let m=0;m<t;m++){let S=u.getComponent(l,m);o.setComponent(l+g,m,S)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var sl=new Ye;function Vr(i,e){i.index&&(i=i.toNonIndexed()),i.attributes.uv&&i.deleteAttribute("uv"),sl.set(e);let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n[s*3]=sl.r,n[s*3+1]=sl.g,n[s*3+2]=sl.b;return i.setAttribute("color",new Nt(n,3)),i}var Fe=(i,e,t,n,s,r,a,o=0,c=0)=>{let h=new Ct(i,e,t);return c&&h.rotateX(c),o&&h.rotateY(o),h.translate(n,s,r),Vr(h,a)},_n=(i,e,t,n,s,r,a,o,c=0,h=0)=>{let u=new yr(i,e,t,n);return c&&u.rotateX(c),h&&u.rotateZ(h),u.translate(s,r,a),Vr(u,o)},Zc=(i,e,t,n,s,r=1,a=1,o=1,c=0)=>{let h=new vr(i,c);return h.scale(r,a,o),h.translate(e,t,n),Vr(h,s)},$c=(i,e,t,n,s,r=8,a=6)=>{let o=new Bi(i,r,a);return o.translate(e,t,n),Vr(o,s)},Mt=i=>{let e=Pd(i,!1);return e.computeBoundingSphere(),e},rl={agent:{jacket:2764602,trim:3134400,legs:1842983,hat:null,skin:14264190,hair:1709074},security:{jacket:2241630,trim:14267722,legs:1778486,hat:1779522,skin:13210219,hair:2759956},staff:{jacket:15921126,trim:1908002,legs:1908002,hat:null,skin:14726031,hair:5913122},lab:{jacket:15266034,trim:6272985,legs:4015702,hat:null,skin:12158563,hair:1314830},dock:{jacket:15759902,trim:15263818,legs:3095631,hat:3817286,skin:13738106,hair:3811870}};function Ld(i){let e=Mt([Fe(.26,.36,.38,0,.72,0,i.jacket),Fe(.27,.06,.39,0,.56,0,i.legs),Fe(.05,.3,.12,.13,.74,0,i.trim),Fe(.22,.08,.3,0,.92,0,i.jacket)]),t=Mt([$c(.13,0,1.06,0,i.skin),Fe(.2,.08,.24,-.02,1.15,0,i.hair),...i.hat?[_n(.15,.15,.07,10,0,1.18,0,i.hat),Fe(.12,.02,.2,.1,1.15,0,i.hat)]:[]]),n=Mt([Fe(.13,.48,.13,0,-.24,0,i.legs),Fe(.2,.06,.13,.04,-.47,0,1184278)]),s=Mt([Fe(.1,.4,.1,0,-.2,0,i.jacket),Fe(.08,.08,.08,0,-.42,0,i.skin)]);return{torso:e,head:t,leg:n,arm:s}}function Jc(i,e){let t=new Zt,n=new Zt,s=new $e(i.torso,e),r=new $e(i.head,e),a=new $e(i.leg,e),o=new $e(i.leg,e),c=new $e(i.arm,e),h=new $e(i.arm,e);a.position.set(0,.5,.08),o.position.set(0,.5,-.08),c.position.set(0,.9,.24),h.position.set(0,.9,-.24),n.add(s,r,a,o,c,h),t.add(n);for(let u of[s,r,a,o,c,h])u.castShadow=!0;return{root:t,body:n,torso:s,head:r,legL:a,legR:o,armL:c,armR:h}}function Dd(){let i={};return i.table=Mt([Fe(.9,.06,.8,0,.62,0,7031345),...[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].map(([e,t])=>Fe(.06,.6,.06,e,.3,t,4862754))]),i.desk=Mt([Fe(.92,.06,.8,0,.62,0,14147042),Fe(.86,.5,.06,0,.32,-.34,12174025),Fe(.06,.58,.74,.42,.3,0,12174025),Fe(.06,.58,.74,-.42,.3,0,12174025),Fe(.08,.3,.42,.1,.84,0,2237996),Fe(.16,.02,.2,.1,.66,0,2237996)]),i.crate=Mt([Fe(.86,.7,.86,0,.35,0,10122308),Fe(.88,.08,.88,0,.66,0,8215604),Fe(.88,.08,.88,0,.06,0,8215604),Fe(.06,.7,.88,0,.35,0,8215604,.78)]),i.pillar=Mt([_n(.36,.4,.14,12,0,.07,0,14275267),_n(.27,.3,1.55,12,0,.9,0,15130575),_n(.38,.3,.16,12,0,1.72,0,14275267),Fe(.8,.08,.8,0,1.82,0,13617077)]),i.statue=Mt([Fe(.62,.5,.62,0,.25,0,3025446),Fe(.66,.06,.66,0,.52,0,12098138),Zc(.22,0,.82,0,13222320,.8,1.4,.8,1),$c(.12,0,1.17,0,13222320,8,6)]),i.containerStack=Mt([Fe(.92,.9,.92,0,.45,0,3828618),Fe(.92,.04,.92,0,.9,0,2773096),Fe(.9,.7,.9,0,1.25,0,11029042),...[-.3,0,.3].map(e=>Fe(.03,.88,.94,e,.45,0,2773096))]),i.curtain=Mt(Array.from({length:5},(e,t)=>Fe(.18,1.7,.16,-.36+t*.18,.85,Math.sin(t*1.7)*.06,t%2?8003371:9316147)).concat([Fe(1,.08,.12,0,1.74,0,13214282)])),i.plant=Mt([_n(.2,.16,.36,8,0,.18,0,5913386),Zc(.34,0,.72,0,3107642,1,1.2,1,1),Zc(.22,.12,1.05,.06,4030536,1,1.1,1)]),i.crates=Mt([Fe(.62,.62,.62,-.14,.31,-.1,9071166),Fe(.5,.5,.5,.18,.25,.2,10123850),Fe(.44,.44,.44,0,.84,-.05,8215604,.3)]),i.cupboard=Mt([Fe(.9,1.7,.7,0,.85,0,5916214),Fe(.02,1.5,.3,.36,.85,-.17,7033922),Fe(.02,1.5,.3,.36,.85,.17,7033922),Fe(.04,.12,.04,.38,.9,-.04,13214282),Fe(.04,.12,.04,.38,.9,.04,13214282)]),i.locker=Mt([Fe(.9,1.7,.7,0,.85,0,8030873),...[-.22,.22].map(e=>Fe(.02,1.5,.4,.36,.85,e,9280682)),Fe(.03,.2,.4,.37,1.45,0,5595243)]),i.lampStand=Mt([_n(.18,.2,.05,10,0,.03,0,2761760),_n(.025,.025,1.35,6,0,.7,0,2761760)]),i.lampShade=Mt([_n(.16,.26,.24,10,0,1.42,0,16769448)]),i.terminal=Mt([Fe(.7,.75,.6,0,.38,0,2830392),Fe(.72,.05,.62,0,.77,0,3817804),Fe(.3,.06,.4,.15,.8,0,1711394)]),i.screen=(()=>{let e=new Dn(.5,.36);return e.rotateY(Math.PI/2),e.rotateZ(-.35),e.translate(.05,1,0),Vr(e,16777215)})(),i.stand=Mt([Fe(.5,.8,.5,0,.4,0,2762274),Fe(.56,.05,.56,0,.82,0,12098138)]),i.glassCase=Mt([Fe(.48,.42,.48,0,1.06,0,12575733)]),i.camera=Mt([Fe(.34,.16,.16,.12,0,0,14278114),Fe(.06,.12,.12,.3,0,0,2237996),Fe(.06,.24,.06,-.06,.12,0,9278620)]),i.keycard=Mt([Fe(.24,.02,.16,0,0,0,16777215),Fe(.06,.025,.16,-.07,0,0,2237996)]),i.coin=Mt([_n(.08,.08,.025,12,0,0,0,16765503)]),i.briefcase=Mt([Fe(.36,.26,.1,0,0,0,6961694),Fe(.14,.05,.04,0,.16,0,2759184),Fe(.37,.03,.11,0,.04,0,13214282)]),i.folder=Mt([Fe(.3,.04,.24,0,0,0,14272410),Fe(.2,.05,.03,0,.005,.06,12597547)]),i.uniform=Mt([Fe(.05,.6,.42,0,.9,0,16777215),Fe(.04,.04,.5,0,1.22,0,9278620),_n(.02,.02,1.25,5,0,.62,-.25,9278620),_n(.02,.02,1.25,5,0,.62,.25,9278620),Fe(.3,.03,.5,0,.02,0,9278620)]),i.grate=Mt([Fe(.96,.04,.96,0,.02,0,3817286),...[-.3,-.1,.1,.3].map(e=>Fe(.86,.05,.05,0,.04,e,5923436))]),i.duct=Mt([Fe(1,.05,1,0,.62,0,7041916),...[-.32,-.1,.12,.34].map(e=>Fe(.06,.07,1,e,.65,0,4870747)),Fe(1,.62,.06,0,.31,.47,4870747),Fe(1,.62,.06,0,.31,-.47,4870747)]),i.chandelier=Mt([_n(.02,.02,.5,4,0,.25,0,13214282),_n(.36,.2,.12,12,0,0,0,13214282),...Array.from({length:8},(e,t)=>$c(.05,Math.cos(t*.785)*.34,-.07,Math.sin(t*.785)*.34,16773576,6,4))]),i.rack=Mt([Fe(.8,1.6,.6,0,.8,0,2237996),...[.3,.55,.8,1.05,1.3].map(e=>Fe(.02,.18,.5,.41,e,0,3817804))]),i}var Nd={museum:{floorA:9071178,floorB:8019007,rug:8003371,wall:14208440,top:15722194,trim:12098138,restricted:9054754,amb:9075306},gala:{floorA:13222322,floorB:5919306,rug:8003371,wall:14866626,top:16051416,trim:13214282,restricted:9054754,amb:9075306},lab:{floorA:10727350,floorB:9674662,rug:4157318,wall:14673642,top:15922936,trim:6272985,restricted:10107442,amb:8030873},harbour:{floorA:6053472,floorB:5461335,rug:7035464,wall:7232586,top:8811358,trim:9071166,restricted:9054754,amb:4872810},penthouse:{floorA:2894642,floorB:2302505,rug:5909060,wall:3947334,top:5592170,trim:13214282,restricted:9054754,amb:5921402}},al=1.25,ol={calm:new Ye(.25,.62,1),sus:new Ye(1,.74,.05),alert:new Ye(1,.16,.1)};function Ud(i,e){let t=Dd(),n=new hn({vertexColors:!0}),r=new ks(e).fromScene(new il,.04).texture,a={};for(let P of Object.keys(rl))a[P]=Ld(rl[P]);let o=Wx(),c=Xx(),h=null,u=new mt,g=new Mn,l=new Sn,x=new $,m=new $,S=new Ye;function p(P){b();let C=P.L,{W:U,H:z}=P,D=Nd[C.theme]||Nd.museum,y=new Zt;i.add(y);let V=P.light,B=P.tile,H=F=>F!==xe.WALL&&F!==xe.VOID&&F!==xe.WATER&&F!==xe.DUCT,G=(F,k)=>{let ae=0,le=0;for(let[ne,ee]of[[0,0],[-1,0],[0,-1],[-1,-1]]){let ge=P.at(F+ne,k+ee);ge>=0&&B[ge]!==xe.VOID&&(ae+=V[ge],le++)}return le?ae/le:0},X=[],Q=[],te=[],oe=[],he=new Ye(D.floorA),Z=new Ye(D.floorB),ce=new Ye(D.rug),_e=new Ye(D.restricted),Re=new Ye(3111498);for(let F=0;F<z;F++)for(let k=0;k<U;k++){let ae=F*U+k,le=B[ae];if(!(H(le)||le===xe.DUCT))continue;let ee=((C.theme==="gala"||C.theme==="lab"?k+F&1:Yi(k,F,3)<.5?1:0)?he:Z).clone();(C.theme==="museum"||C.theme==="penthouse")&&ee.multiplyScalar(.92+Yi(k,F,5)*.16),(C.floor[ae]||le===xe.RUG)&&(ee=ce.clone().multiplyScalar(.9+Yi(k,F,7)*.1)),le===xe.RESTRICT&&ee.lerp(_e,.55),le===xe.EXIT&&(ee=Re.clone());let ge=X.length/3;for(let[O,de]of[[0,0],[1,0],[1,1],[0,1]])X.push(k+O,0,F+de),Q.push(ee.r,ee.g,ee.b),te.push(G(k+O,F+de));oe.push(ge,ge+2,ge+1,ge,ge+3,ge+2)}let ye=new Ft;ye.setAttribute("position",new vt(X,3)),ye.setAttribute("color",new vt(Q,3)),ye.setAttribute("aLight",new vt(te,1)),ye.setIndex(oe),ye.computeVertexNormals();let K=new Ye(C.theme==="lab"?10466500:C.theme==="harbour"?16763274:16767392),me=new Nn({vertexColors:!0,roughness:C.theme==="harbour"?.7:.22,metalness:.05,envMap:r,envMapIntensity:C.theme==="harbour"?.2:.55});me.onBeforeCompile=F=>{F.uniforms.uWarm={value:K},F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float aLight; varying float vLight;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLight = aLight;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying float vLight; uniform vec3 uWarm;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uWarm * (pow(vLight, 1.8) * 1.5);`)};let fe=new $e(ye,me);fe.receiveShadow=!0,y.add(fe);let Ae=null;if([...B].some(F=>F===xe.WATER)){let F=new Dn(U,z);F.rotateX(-Math.PI/2),F.translate(U/2,-.18,z/2),Ae=new $e(F,new Nn({color:993850,roughness:.08,metalness:.2,envMap:r,envMapIntensity:.9})),y.add(Ae)}let Xe=[];for(let F=0;F<z;F++)for(let k=0;k<U;k++)B[F*U+k]===xe.WALL&&Xe.push([k,F]);let d=new Vn(new Ct(1,al,1),new hn({color:16777215}),Math.max(1,Xe.length)),I=new Vn(new Ct(1.02,.08,1.02),new Ot({color:16777215}),Math.max(1,Xe.length));d.castShadow=!0,d.receiveShadow=!0;let Y=new Ye(D.wall),q=new Ye(D.top);Xe.forEach(([F,k],ae)=>{u.makeTranslation(F+.5,al/2,k+.5),d.setMatrixAt(ae,u),u.makeTranslation(F+.5,al+.04,k+.5),I.setMatrixAt(ae,u);let le=0;for(let[ne,ee]of[[0,1],[0,-1],[1,0],[-1,0]]){let ge=P.at(F+ne,k+ee);ge>=0&&(le=Math.max(le,V[ge]))}S.copy(Y).multiplyScalar(.55+.6*le),d.setColorAt(ae,S),S.copy(q).multiplyScalar(.45+.45*le),I.setColorAt(ae,S)}),y.add(d,I);let se=[],Te=[];for(let[F,k]of Xe){let ae=P.at(F,k+1);ae>=0&&H(B[ae])&&(se.push([F,k]),C.theme!=="harbour"&&C.theme!=="lab"&&Yi(F,k,11)<.32&&Te.push([F,k]))}if(se.length){let F=new Vn(new Ct(1,.1,.1),new hn({color:D.trim}),se.length);se.forEach(([ae,le],ne)=>{u.makeTranslation(ae+.5,al-.12,le+1.03),F.setMatrixAt(ne,u)}),y.add(F);let k=new Vn(new Ct(1,.12,.06),new hn({color:new Ye(D.trim).multiplyScalar(.6)}),se.length);se.forEach(([ae,le],ne)=>{u.makeTranslation(ae+.5,.06,le+1.02),k.setMatrixAt(ne,u)}),y.add(k)}for(let[F,k]of Te){let ae=new $e(new Ct(.66,.5,.04),new hn({color:12098138}));ae.position.set(F+.5,.95,k+1.02),y.add(ae);let le=new $e(new Dn(.56,.4),new Ot({map:c[Yi(F,k,13)*c.length|0],color:new Ye(1,1,1).multiplyScalar(.45+.6*V[P.at(F,k+1)])}));le.position.set(F+.5,.95,k+1.045),y.add(le)}let ve=(F,k,ae,le=0,ne=1,ee=n)=>{let ge=new $e(F,ee);return ge.position.set(k+.5,0,ae+.5),ge.rotation.y=le,ge.scale.setScalar(ne),ge.castShadow=!0,ge.receiveShadow=!0,y.add(ge),ge},pe=[],Be=[];for(let F=0;F<z;F++)for(let k=0;k<U;k++){let ae=F*U+k,le=B[ae],ne=Yi(k,F,17);if(le===xe.TABLE){if(P.items.some(ee=>ee.x===k&&ee.y===F)||P.terminals.some(ee=>ee.x===k&&ee.y===F))continue;if(C.theme==="lab"){ve(t.desk,k,F,ne<.5?0:Math.PI);let ee=new $e(new Dn(.34,.22),new Ot({color:6740479}));ee.position.set(k+.5+(ne<.5?.15:-.15),.86,F+.5),ee.rotation.y=ne<.5?Math.PI/2:-Math.PI/2,y.add(ee),Be.push(ee)}else C.theme==="harbour"?ve(t.crate,k,F,ne*.3):ve(t.table,k,F,ne<.5?0:Math.PI/2)}else if(le===xe.PILLAR)ve(C.theme==="harbour"?t.containerStack:C.theme==="museum"&&ne<.5?t.statue:t.pillar,k,F,C.theme==="harbour"?ne<.5?0:Math.PI/2:0);else if(le===xe.HIDE)ve(C.theme==="harbour"?t.crates:C.theme==="lab"?t.plant:t.curtain,k,F,Kc(P,k,F));else if(le===xe.CUPBOARD)ve(C.theme==="lab"||C.theme==="harbour"?t.locker:t.cupboard,k,F,Kc(P,k,F));else if(le===xe.LAMP){ve(t.lampStand,k,F);let ee=ve(t.lampShade,k,F,0,1,new Ot({color:16769704}));ee.castShadow=!1,pe.push([k+.5,F+.5])}else if(le===xe.GLASS){let ee=new $e(new Ct(1,1.4,1),new Nn({color:10474222,transparent:!0,opacity:.22,roughness:.05,metalness:.1,envMap:r,depthWrite:!1}));ee.position.set(k+.5,.7,F+.5),ee.renderOrder=2,y.add(ee)}else le===xe.GRATE?ve(t.grate,k,F):le===xe.DUCT&&ve(t.duct,k,F)}for(let F of C.lamps)if(B[P.at(Math.floor(F.x),Math.floor(F.y))]!==xe.LAMP){if(C.theme==="gala"||C.theme==="penthouse"){let k=new $e(t.chandelier,n);k.position.set(F.x,1.75,F.y),y.add(k)}pe.push([F.x,F.y])}let Ge=[];for(let F of P.doors.values()){let k=B[P.at(F.x,F.y-1)]===xe.WALL||B[P.at(F.x,F.y+1)]===xe.WALL,ae=new Zt;ae.position.set(F.x+(k?.5:.04),0,F.y+(k?.04:.5));let le=F.lock==="red"?14170154:F.lock==="blue"?3111935:F.lock==="yellow"?15909424:F.lock==="term"?10116351:null,ne=new $e(new Ct(k?.1:.92,1.38,k?.92:.1),new hn({color:C.theme==="lab"?12175055:C.theme==="harbour"?6976640:7031345}));ne.position.set(k?0:.46,.69,k?.46:0),ne.castShadow=!0,ae.add(ne);let ee=null;if(le){let ge=new $e(new Ct(k?.12:.92,.1,k?.92:.12),new Ot({color:le}));ge.position.set(k?0:.46,1.05,k?.46:0),ae.add(ge),ee=ge}y.add(ae),Ge.push({d:F,pivot:ae,vertical:k,led:ee,lockC:le,a:0})}let N=P.items.map(F=>{let k=new Zt;if(k.position.set(F.x+.5,0,F.y+.5),y.add(k),F.kind==="key"){let ae=new $e(t.keycard,new Ot({color:F.color==="red"?16730682:F.color==="blue"?4885503:16765503}));ae.position.y=.35,k.add(ae),k.userData.spin=ae}else if(F.kind==="coin")for(let ae=0;ae<2;ae++){let le=new $e(t.coin,new hn({color:16765503,emissive:5914624}));le.position.set(ae*.1-.05,.02+ae*.03,0),k.add(le)}else if(F.kind==="uniform"){let ae=new $e(t.uniform,new hn({color:rl[F.faction]?.jacket??16777215}));k.add(ae)}else{let ae=new $e(t.stand,n);ae.castShadow=!0,k.add(ae);let le=new $e(F.kind==="goal"?t.briefcase:t.folder,n);le.position.y=.98,k.add(le),k.userData.spin=le;let ne=new $e(t.glassCase,new Nn({color:12575733,transparent:!0,opacity:.18,roughness:.05,envMap:r,depthWrite:!1}));k.add(ne)}if(F.kind==="goal"||F.kind==="optional"){let ae=new $e(new yi(.5,.62,32).rotateX(-Math.PI/2),new Ot({color:F.kind==="goal"?16765503:8377599,transparent:!0,opacity:.7,depthWrite:!1}));ae.position.y=.02,k.add(ae),k.userData.ring=ae}return{it:F,g:k}}),ke=P.terminals.map(F=>{let k=new Zt;k.position.set(F.x+.5,0,F.y+.5),k.rotation.y=Kc(P,F.x,F.y),y.add(k);let ae=new $e(t.terminal,n);ae.castShadow=!0,k.add(ae);let le=new $e(t.screen,new Ot({color:4176127}));return k.add(le),{tm:F,g:k,sc:le}}),ze=P.cameras.map(F=>{let k=new Zt;k.position.set(F.x,1.35,F.y),y.add(k);let ae=new $e(t.camera,n);k.add(ae);let le=new $e(new Bi(.035,6,4),new Ot({color:16722474}));return le.position.set(.24,.07,0),k.add(le),{c:F,g:k,led:le,cone:M(y)}}),Je=P.lasers.map(F=>{let k=F.x1-F.x0,ae=F.y1-F.y0,le=Math.hypot(k,ae),ne=new Zt;ne.position.set((F.x0+F.x1)/2,0,(F.y0+F.y1)/2),ne.rotation.y=-Math.atan2(ae,k),y.add(ne);let ee=[];for(let ge of[.35,.75,1.15]){let O=new $e(new Ct(le,.025,.025),new Ot({color:16726570}));O.position.y=ge,ne.add(O);let de=new $e(new Ct(le,.11,.11),new Ot({color:16722458,transparent:!0,opacity:.22,blending:Rr,depthWrite:!1}));de.position.y=ge,ne.add(de),ee.push(de)}for(let ge of[-1,1]){let O=new $e(new Ct(.12,1.4,.12),new hn({color:2764342}));O.position.set(ge*le/2,.7,0),ne.add(O)}return{l:F,m:ne,beams:ee}}),Se=[];for(let F=0;F<P.N;F++)if(B[F]===xe.EXIT){let k=new $e(new yi(.28,.42,24).rotateX(-Math.PI/2),new Ot({color:6094746,transparent:!0,opacity:.8,depthWrite:!1}));k.position.set(F%U+.5,.03,(F/U|0)+.5),y.add(k),Se.push(k)}let ht=Jc(a.agent,n);y.add(ht.root);let Oe=new $e(new yi(.36,.46,28).rotateX(-Math.PI/2),new Ot({color:3134400,transparent:!0,opacity:.85,depthWrite:!1}));Oe.renderOrder=4,y.add(Oe);let Qe=[],L=Array.from({length:8},()=>{let F=new $e(new yi(.92,1,48).rotateX(-Math.PI/2),new Ot({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));return F.visible=!1,F.userData.t=9,y.add(F),F}),v=Array.from({length:4},()=>{let F=new $e(t.coin,new Ot({color:16765503}));return F.visible=!1,y.add(F),F}),J=new As(new Oi({map:o.hidden,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return J.scale.set(.05,.05,1),J.center.set(.5,0),J.renderOrder=9,J.visible=!1,y.add(J),h={sim:P,group:y,floor:fe,fmat:me,water:Ae,pring:Oe,doors:Ge,items:N,terms:ke,cams:ze,lasers:Je,exits:Se,player:ht,playerOutfit:"agent",guards:Qe,lamps:pe,monitors:Be,noiseRings:L,coins:v,hiddenMark:J,walk:0,theme:C.theme},f(),h}function f(){let P=h.sim;for(;h.guards.length<P.guards.length;){let C=P.guards[h.guards.length],U=Jc(a[C.faction]||a.security,n);h.group.add(U.root);let z=new As(new Oi({map:o.q,depthTest:!1,transparent:!0,sizeAttenuation:!1}));z.scale.set(.05,.05,1),z.center.set(.5,0),z.renderOrder=9,z.visible=!1,h.group.add(z),h.guards.push({p:U,icon:z,cone:M(h.group),walk:Math.random()*6,ko:0})}}function M(P){let U=new Ft;U.setAttribute("position",new Nt(new Float32Array(96),3)),U.setAttribute("aA",new Nt(new Float32Array(32),1));let z=[];for(let H=1;H<=30;H++)z.push(0,H,H+1);U.setIndex(z);let D=new bn({uniforms:{uColor:{value:new Ye(1,1,1)},uOpacity:{value:.3}},transparent:!0,depthWrite:!1,side:En,vertexShader:"attribute float aA; varying float vA; void main(){ vA = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uColor; uniform float uOpacity; varying float vA; void main(){ gl_FragColor = vec4(uColor, uOpacity * vA); }"}),y=new $e(U,D);y.frustumCulled=!1,y.renderOrder=3,P.add(y);let V=new Ft;V.setAttribute("position",new Nt(new Float32Array(99),3));let B=new mr(V,new Is({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}));return B.frustumCulled=!1,B.renderOrder=4,y.add(B),{m:y,geo:U,mat:D,RAYS:30,eg:V,edgeL:B}}function A(P,C,U,z,D,y,V,B,H){let G=h.sim,X=P.geo.attributes.position.array,Q=P.geo.attributes.aA.array,te=P.RAYS;X[0]=C,X[1]=.05,X[2]=U,Q[0]=1;for(let he=0;he<=te;he++){let Z=z-y+2*y*he/te,ce=Math.cos(Z),_e=Math.sin(Z),Re=0;for(let ye=.15;ye<=D;ye+=.15){let K=C+ce*ye,me=U+_e*ye,fe=G.at(Math.floor(K),Math.floor(me));if(fe<0)break;let Ae=G.tile[fe];if(Ae===xe.WALL||Ae===xe.VOID||Ae===xe.PILLAR||Ae===xe.CUPBOARD||Ae===xe.DUCT||(Ae===xe.DOOR||Ae===xe.LOCK)&&!(G.doors.get(fe)?.open>0)||ye>Math.max(V,D*(.5+.5*G.light[fe])))break;Re=ye}X[(he+1)*3]=C+ce*Re,X[(he+1)*3+1]=.05,X[(he+1)*3+2]=U+_e*Re,Q[he+1]=.35}P.geo.attributes.position.needsUpdate=!0,P.geo.attributes.aA.needsUpdate=!0,P.geo.computeBoundingSphere(),P.mat.uniforms.uColor.value.copy(B),P.mat.uniforms.uOpacity.value=H;let oe=P.eg.attributes.position.array;oe.set(X.subarray(0,3),0);for(let he=1;he<=te+1;he++)oe.set(X.subarray(he*3,he*3+3),he*3);oe.set(X.subarray(0,3),(te+2)*3);for(let he=0;he<oe.length;he+=3)oe[he+1]=.06;P.eg.attributes.position.needsUpdate=!0,P.edgeL.material.color.copy(B),P.edgeL.material.opacity=Math.min(.7,H*1.6)}function b(){h&&(i.remove(h.group),h.group.traverse(P=>{if(P.isMesh||P.isSprite){P.geometry&&!Object.values(t).includes(P.geometry)&&!Object.values(a).some(U=>Object.values(U).includes(P.geometry))&&P.geometry.dispose();let C=Array.isArray(P.material)?P.material:[P.material];for(let U of C)U&&U!==n&&!U.map?.isPainting&&U.dispose()}}),h=null)}function R(P,C,U,z,D,y,V,B=0){P.root.position.set(C,B,U),P.root.rotation.y=-z;let H=D?Math.sin(y)*.6*Math.min(1,D):0;P.legL.rotation.z=H,P.legR.rotation.z=-H,P.armL.rotation.z=-H*.8,P.armR.rotation.z=H*.8,P.body.scale.y=V?.62:1,P.body.position.y=D?Math.abs(Math.cos(y))*.03:0}function w(P,C){let U=a[C]||a.agent;P.torso.geometry=U.torso,P.head.geometry=U.head,P.legL.geometry=U.leg,P.legR.geometry=U.leg,P.armL.geometry=U.arm,P.armR.geometry=U.arm}function _(P,C,U){if(!h)return;let z=h.sim,D=z.player;f(),h.playerOutfit!==(D.disguise||"agent")&&(h.playerOutfit=D.disguise||"agent",w(h.player,h.playerOutfit)),h.walk+=P*(D.running?13:D.carry>=0?6:8)*(D.moving?1:0),R(h.player,D.x,D.y,D.hd,D.moving,h.walk,D.duct||!D.running&&D.moving>.05&&!1),h.player.root.visible=!D.hidden,D.duct?h.player.root.scale.set(1,.55,1):h.player.root.scale.set(1,1,1),h.hiddenMark.visible=D.hidden,h.hiddenMark.position.set(D.x,1.6,D.y),h.pring.position.set(D.x,.04,D.y),h.pring.material.opacity=D.hidden?.35:.85,h.pring.scale.setScalar(D.running?1.15+.1*Math.sin(C*14):1),z.guards.forEach((y,V)=>{let B=h.guards[V];if(B.walk+=P*(y.state==="alert"?12:y.state==="hunt"?10:7)*(y.moving?1:0),y.ko){B.ko=Math.min(1,B.ko+P*3),B.p.root.visible=!y.stashed,B.p.root.position.set(y.x,.12*B.ko,y.y),B.p.root.rotation.set(0,-y.hd,-Math.PI/2*B.ko,"YXZ"),B.cone.m.visible=!1,B.icon.visible=!y.stashed&&!y.found,B.icon.material.map=o.zz,B.icon.position.set(y.x,.6,y.y);return}R(B.p,y.x,y.y,y.hd,y.moving,B.walk,!1);let H=y.state==="alert"||y.state==="hunt"?"alert":y.state==="suspicious"||y.state==="investigate"||y.state==="search"||y.meter>.05?"sus":"calm",G=ol[H];B.cone.m.visible=!0,A(B.cone,y.x,y.y,y.hd,7.5,.72,1.7,G,H==="calm"?.26:H==="sus"?.36:.42),B.icon.visible=H!=="calm"||y.state==="distracted",B.icon.material.map=H==="alert"?o.bang:o.q;let X=1+Math.sin(C*10)*.08;B.icon.scale.set(.05*X,.05*X,1),B.icon.material.opacity=H==="alert"?1:sn(.4+y.meter*1.5,0,1),B.icon.position.set(y.x,1.5,y.y)});for(let y of h.cams){let V=y.c,B=z.t<V.offUntil;y.g.rotation.y=-V.a,y.led.material.color.setHex(B?3815994:V.meter>.05?16765503:Math.sin(C*6)>0?16722474:6950928),y.cone.m.visible=!B,B||A(y.cone,V.x,V.y,V.a,V.range,V.fov,0,V.meter>.5?ol.alert:V.meter>.02?ol.sus:ol.calm,.3)}for(let y of h.doors){let V=y.d.open>0?1:0;if(y.a+=(V-y.a)*Math.min(1,P*10),y.pivot.rotation.y=(y.vertical?-1:1)*y.a*1.45,y.led){let B=y.d.unlocked||y.d.lock&&z.player.keys.has(y.d.lock);y.led.material.color.setHex(B?6094746:y.lockC)}}for(let y of h.items)if(y.g.visible=!y.it.taken,y.g.userData.spin&&(y.g.userData.spin.rotation.y=C*1.5,y.it.kind==="key"&&(y.g.userData.spin.position.y=.35+Math.sin(C*3)*.06)),y.g.userData.ring){let V=1+.08*Math.sin(C*4);y.g.userData.ring.scale.set(V,1,V)}for(let y of h.terms)y.sc.material.color.setHex(y.tm.used?6094746:z.hack&&z.hack.tm===y.tm?Math.sin(C*20)>0?16777215:4176127:Math.sin(C*2+y.tm.x)>.9?10477823:4176127);for(let y of h.monitors)y.material.color.setHSL(.55,.8,.55+Math.sin(C*3+y.position.x)*.06);for(let y of h.lasers){y.m.visible=y.l.on;let V=.18+Math.random()*.1;for(let B of y.beams)B.material.opacity=V}for(let y of h.exits)y.visible=z.collected>=z.needed,y.scale.setScalar(1+.15*Math.sin(C*5));for(let y of E.events||[])if(y.type==="noise"){let V=h.noiseRings.find(B=>B.userData.t>1)||h.noiseRings[0];V.userData={t:0,R:y.r,kind:y.kind},V.position.set(y.x,.06,y.y),V.visible=!0,V.material.color.setHex(y.kind==="coin"?16765503:y.kind==="steps"?16777215:16747084)}for(let y of h.noiseRings){if(!y.visible)continue;y.userData.t+=P*1.6;let V=y.userData.t;if(V>1){y.visible=!1;continue}y.scale.setScalar(Math.max(.05,V*y.userData.R)),y.material.opacity=(1-V)*(y.userData.kind==="steps"?.25:.6)}h.coins.forEach((y,V)=>{let B=z.thrown[V];if(y.visible=!!B,B){let H=B.t/B.T;y.position.set(B.x0+(B.x1-B.x0)*H,.9+Math.sin(Math.PI*H)*1.2,B.y0+(B.y1-B.y0)*H),y.rotation.x=C*20}}),h.water&&(h.water.position.y=-.18+Math.sin(C)*.01)}let E={};return{build:p,dispose:b,get V(){return h},update(P,C,U,z){E=z||{},_(P,C,U)},lampsNear(P,C,U){return h?h.lamps.map(([z,D])=>[z,D,Math.hypot(z-P,D-C)]).sort((z,D)=>z[2]-D[2]).slice(0,U):[]}}}function Kc(i,e,t){for(let[n,s,r]of[[0,1,-Math.PI/2],[1,0,0],[0,-1,Math.PI/2],[-1,0,Math.PI]]){let a=i.at(e+n,t+s);if(a>=0&&i.walkP(a))return r}return 0}function Wx(){let i=n=>{let s=document.createElement("canvas");s.width=64,s.height=72;let r=s.getContext("2d");n(r);let a=new Ps(s);return a.colorSpace=Wt,a},e=(n,s)=>{n.fillStyle=s,n.strokeStyle="#111",n.lineWidth=4,n.beginPath(),n.moveTo(32,70),n.lineTo(24,56),n.lineTo(40,56),n.closePath(),n.fill(),n.beginPath(),n.arc(32,30,26,0,Math.PI*2),n.fill(),n.stroke()},t=(n,s,r)=>{n.fillStyle=r,n.font="bold 38px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(s,32,32)};return{q:i(n=>{e(n,"#ffd23f"),t(n,"?","#111")}),bang:i(n=>{e(n,"#ff3a2a"),t(n,"!","#fff")}),zz:i(n=>{n.fillStyle="rgba(255,255,255,0.9)",n.font="bold 30px sans-serif",n.textAlign="center",n.fillText("z z",32,40)}),hidden:i(n=>{e(n,"#2fd3c0"),n.strokeStyle="#111",n.lineWidth=5,n.beginPath(),n.arc(32,24,14,.2,Math.PI-.2),n.stroke()})}}function Xx(){let i=[],e=[["#1d3557","#e63946","#f1faee","#a8dadc"],["#2b2d42","#ef8354","#bfc0c0","#4f5d75"],["#264653","#e9c46a","#f4a261","#2a9d8f"],["#3d2c2e","#d4a373","#faedcd","#ccd5ae"],["#0b132b","#5bc0be","#fca311","#e5e5e5"],["#582f0e","#a68a64","#c2c5aa","#333d29"]];for(let t=0;t<6;t++){let n=document.createElement("canvas");n.width=96,n.height=72;let s=n.getContext("2d"),r=e[t];s.fillStyle=r[0],s.fillRect(0,0,96,72);for(let o=0;o<7;o++){s.fillStyle=r[1+o%3],s.globalAlpha=.85;let c=(t*37+o*53)%30+8;(t+o)%3?(s.beginPath(),s.arc((t*17+o*29)%96,(t*11+o*23)%72,c,0,Math.PI*2),s.fill()):s.fillRect((t*13+o*31)%80,(t*7+o*19)%60,c*1.4,c*.8)}s.globalAlpha=1;let a=new Ps(n);a.colorSpace=Wt,a.isPainting=!0,i.push(a)}return i}function Fd(i){let e=null,t=null,n=null,s=!!i.get("muted",!1),r=()=>!1,a={};function o(){if(e){e.state==="suspended"&&!r()&&e.resume().catch(()=>{});return}let p=window.AudioContext||window.webkitAudioContext;if(p)try{e=new p,t=e.createGain(),t.gain.value=s?0:.8,t.connect(e.destination),u()}catch{e=null}}addEventListener("pointerdown",o,!0),addEventListener("keydown",p=>{p.key!=="Escape"&&o()},!0);let c=null,h=()=>{if(!c){let p=e.sampleRate;c=e.createBuffer(1,p,p);let f=c.getChannelData(0);for(let M=0;M<p;M++)f[M]=Math.random()*2-1}return c};function u(){try{let p=e.createGain();p.gain.value=0,p.connect(t);let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=500,f.connect(p);let M=[55,82.4,110.5].map((w,_)=>{let E=e.createOscillator();E.type=_===1?"triangle":"sawtooth",E.frequency.value=w;let P=e.createGain();return P.gain.value=_===1?.5:.18,E.connect(P),P.connect(f),E.start(),E}),A=e.createOscillator();A.type="square",A.frequency.value=660;let b=e.createGain();b.gain.value=0;let R=e.createBiquadFilter();R.type="bandpass",R.frequency.value=900,A.connect(R),R.connect(b),b.connect(t),A.start(),n={g:p,f,oscs:M,siren:A,sg:b}}catch{n=null}}let g=(p,f)=>{if(!e||s||e.state!=="running")return!1;let M=e.currentTime;return f&&a[p]&&M-a[p]<f?!1:(a[p]=M,!0)};function l(p,f,M="sine",A=.1,b=0,R=0){try{let w=e.currentTime+b,_=e.createOscillator(),E=e.createGain();_.type=M,_.frequency.setValueAtTime(p,w),R&&_.frequency.exponentialRampToValueAtTime(R,w+f),E.gain.setValueAtTime(1e-4,w),E.gain.exponentialRampToValueAtTime(A,w+.01),E.gain.exponentialRampToValueAtTime(1e-4,w+f),_.connect(E),E.connect(t),_.start(w),_.stop(w+f+.03)}catch{}}function x(p,f,M,A,b="bandpass",R=0,w=1){try{let _=e.createBufferSource(),E=e.createBiquadFilter(),P=e.createGain(),C=e.currentTime+R;_.buffer=h(),E.type=b,E.Q.value=w,E.frequency.setValueAtTime(M,C),E.frequency.exponentialRampToValueAtTime(A,C+p),P.gain.setValueAtTime(f,C),P.gain.exponentialRampToValueAtTime(1e-4,C+p),_.connect(E),E.connect(P),P.connect(t),_.start(C,Math.random()*.5),_.stop(C+p+.02)}catch{}}let m={click(){g("click",.03)&&l(900,.04,"triangle",.04)},step(p){g("step",p?.2:.32)&&x(.05,p?.09:.025,p?1400:900,300,"bandpass",0,1.5)},door(){g("door",.3)&&(x(.25,.05,300,120,"lowpass"),l(180,.2,"triangle",.02,0,140))},coin(){g("coin",.1)&&(l(2400,.08,"square",.03),l(3100,.12,"triangle",.03,.06))},throw(){g("throw",.1)&&x(.15,.04,2e3,800,"bandpass",0,2)},takedown(){g("takedown",.2)&&(x(.2,.2,500,80,"lowpass"),l(110,.25,"sine",.15,0,50))},suspicious(){g("sus",.8)&&(l(520,.16,"triangle",.06),l(700,.22,"triangle",.06,.12))},spotted(){g("spot",.6)&&(l(880,.12,"square",.07),l(1320,.3,"square",.07,.1))},alarm(){g("alarm",1)&&l(440,.4,"sawtooth",.06,0,880)},hackNode(p){g("hn",.02)&&l(600+p*120,.08,"square",.04)},hackMiss(){g("hm",.1)&&l(160,.2,"sawtooth",.05,0,90)},hackDone(){g("hd",.3)&&[880,1100,1320].forEach((p,f)=>l(p,.12,"square",.04,f*.07))},pickup(){g("pk",.1)&&(l(1046,.1,"triangle",.06),l(1568,.14,"triangle",.05,.08))},hide(){g("hide",.2)&&x(.3,.05,800,200,"lowpass")},win(){g("win")&&[523,659,784,1047].forEach((p,f)=>l(p,.3,"triangle",.07,f*.12))},lose(){g("lose")&&[392,311,233].forEach((p,f)=>l(p,.4,"sawtooth",.05,f*.2))}};function S(p,f){if(!n||!e||s)return;let M=e.currentTime;n.g.gain.setTargetAtTime(.025+p*.05,M,.6),n.f.frequency.setTargetAtTime(380+p*900,M,.6),n.sg.gain.setTargetAtTime(f?.022:0,M,.1),f&&n.siren.frequency.setTargetAtTime(Math.floor(M*2)%2?660:880,M,.02)}return{sfx:m,mood:S,unlock:o,get muted(){return s},setMuted(p){s=p,i.set("muted",p),t&&(t.gain.value=p?0:.8)},setBlocked(p){r=p},suspend(){e&&e.state==="running"&&e.suspend().catch(()=>{})},resume(){e&&e.state==="suspended"&&!r()&&e.resume().catch(()=>{})},quiet(){n&&e&&(n.g.gain.setTargetAtTime(0,e.currentTime,.1),n.sg.gain.setTargetAtTime(0,e.currentTime,.05))}}}function Od(i){let e=window.SL,t=(b,R)=>(R||document).querySelector(b),n={get(b,R){try{let w=localStorage.getItem(i+":"+b);return w==null?R:JSON.parse(w)}catch{return R}},set(b,R){try{localStorage.setItem(i+":"+b,JSON.stringify(R))}catch{}},del(b){try{localStorage.removeItem(i+":"+b)}catch{}}},s=matchMedia("(prefers-reduced-motion: reduce)"),r=t("#live"),a=0;function o(b){r&&(clearTimeout(a),r.textContent="",a=setTimeout(()=>{r.textContent=b},60))}let c=new Set,h=[],u=[],g=()=>c.size>0;function l(b){let R=g();c.add(b),R||h.forEach(w=>w(b))}function x(b){!c.delete(b)||g()||u.forEach(R=>R())}if(e)try{e.onPause(()=>l("portal")),e.onResume(()=>x("portal"))}catch{}addEventListener("sl:pause",()=>l("portal")),addEventListener("sl:resume",()=>x("portal")),document.addEventListener("visibilitychange",()=>{document.hidden?l("hidden"):x("hidden")});let m=t("#help"),S=null;function p(){if(!m||m.open)return;S=document.activeElement,typeof m.showModal=="function"?m.showModal():m.setAttribute("open",""),m.scrollTop=0;let b=t("#helpTitle");b&&b.focus(),l("help")}m&&(t("#helpClose")?.addEventListener("click",()=>{m.close?m.close():(m.removeAttribute("open"),x("help"))}),m.addEventListener("close",()=>{x("help"),S&&S.focus&&S.focus({preventScroll:!0})}));function f(b,{mods:R=!1}={}){addEventListener("keydown",w=>{if(m&&m.open||!R&&(w.ctrlKey||w.metaKey||w.altKey))return;let _=w.target;_&&_.closest&&_.closest("button,select,input,a,textarea")&&(w.key===" "||w.key==="Enter")||b(w)})}let M=!1;function A(){if(!M){M=!0;try{e&&e.ready&&e.ready()}catch{}}}return{$:t,store:n,say:o,onKey:f,ready:A,openHelp:p,pause:l,resume:x,paused:g,onPause:b=>h.push(b),onResume:b=>u.push(b),get reduced(){return s.matches},reasons:c}}var qx="shadow-protocol",qt=Od(qx),Ee=qt.$,dl=new URLSearchParams(location.search),Yx=dl.has("debug"),Jr=matchMedia("(pointer: coarse)").matches,wi=Ee("#cv"),Jt;try{Jt=new Qo({canvas:wi,antialias:!Jr,powerPreference:"high-performance"})}catch{throw Ee("#nogl").hidden=!1,Ee("#title").hidden=!0,qt.ready(),new Error("WebGL is not available")}Jt.outputColorSpace=Wt;Jt.shadowMap.enabled=!0;Jt.shadowMap.type=zi;Jt.info.autoReset=!1;Jt.setClearColor(460813);var ci=new Fi;ci.fog=new hr(460813,20,60);var Zn=new tn(40,1,.3,200),nh=new Sr(10465496,2760728,.9),rn=new wr(14213375,.65);rn.castShadow=!0;rn.shadow.bias=-8e-4;rn.shadow.normalBias=.03;ci.add(nh,rn,rn.target);var Zx=new $(-.35,1,.55).normalize(),fl=[0,1,2,3].map(()=>{let i=new ki(16767392,0,7,1.6);return ci.add(i),i}),Zr=Ud(ci,Jt),hi=Fd(qt.store),It=hi.sfx,$x=[{pr:2,shadow:2048,lights:4},{pr:1.5,shadow:1024,lights:3},{pr:1,shadow:0,lights:2}],Vs=dl.has("q")?sn(Number(dl.get("q"))|0,0,2):Jr?1:0,Bd=dl.has("q"),kd=1;function ih(){let i=$x[Vs];kd=Math.min(devicePixelRatio||1,i.pr),Jt.setPixelRatio(kd),rn.castShadow=i.shadow>0,i.shadow&&rn.shadow.mapSize.x!==i.shadow&&(rn.shadow.mapSize.set(i.shadow,i.shadow),rn.shadow.map&&(rn.shadow.map.dispose(),rn.shadow.map=null)),fl.forEach((e,t)=>{e.visible=t<i.lights}),Xd()}function Xd(){Jt.setSize(innerWidth,innerHeight,!1),Zn.aspect=innerWidth/innerHeight,Zn.updateProjectionMatrix()}addEventListener("resize",()=>{Xd(),$r||Xs()});var Bt={best:qt.store.get("best",{}),inf:Object.assign({seed:0,level:1,top:0},qt.store.get("inf",{}))};Bt.inf.seed||(Bt.inf.seed=1+Math.floor(Math.random()*99999));var qd=()=>{qt.store.set("best",Bt.best),qt.store.set("inf",Bt.inf)},Yd=()=>{let i=1;return Pt.forEach((e,t)=>{Bt.best[e.id]&&(i=Math.max(i,t+2))}),Math.min(Pt.length,i)},ft="title",Me=null,_t=null,Qi=-1,Ti=0,gl=0,sh=0,ji=!1,pl=null,$r=!1,rh=0,Ws=0,bt={x:10,y:8,dist:15,tdist:15,ax:0,ay:0},gt={mx:0,my:0,run:!1,act:!1,takedown:!1,throwAt:null,hack:null,face:void 0},Kr=new Set,wn=null,An=Jr,zd={run:!1,prev:{}};function Zd(i,e){_t=i,Qi=e,Me=tl(nl(i)),Zr.build(Me),Ti=0,sh=0,gt.run=!1,wn=null,bt.x=Me.player.x,bt.y=Me.player.y,bt.dist=bt.tdist=Jr?13:15,Jx(),hl.replaceChildren(),qr.length=0}function Jx(){let i=_t.theme,e={museum:[9083080,.5],gala:[10132168,.6],lab:[11059424,.5],harbour:[5927088,.42],penthouse:[9076928,.5]}[i]||[9083080,.5];nh.color.set(e[0]),nh.intensity=e[1],rn.intensity=i==="harbour"?.35:.6;let t=i==="harbour"?329484:460813;ci.fog.color.set(t),Jt.setClearColor(t);for(let n of fl)n.color.set(i==="lab"?14676223:i==="harbour"?16760960:16767392)}function $d(){let i=Pt[Math.floor(Date.now()/1e7)%3===0,0];Zd(i,-1),pl=Gr(Me,i.solutions[0])}function Ai(i,e){ft="brief",Zd(i,e),Ri(),Ee("#briefEye").textContent=i.infiltration?`Infiltration \xB7 level ${i.level}`:`Mission ${e+1} of ${Pt.length} \xB7 ${i.place} \xB7 ${i.area}`,Ee("#briefTitle").textContent=i.name,Ee("#briefText").textContent=i.brief;let t=Ee("#briefGoals");t.replaceChildren();let n=(s,r)=>{let a=document.createElement("li");a.textContent=s,r&&(a.className="b"),t.append(a)};n(`Take ${i.goalName||"the objective"} and reach the exit`);for(let s of i.optional||[])n(ch(s,i)+" (bonus star)",!0);n("Raise no alarm (bonus star)",!0),Ee("#briefTip").textContent=i.tip||"Tip: watch the cones. Pale means calm, yellow means someone is curious, red means run.",Ee("#briefGo").focus({preventScroll:!0}),qt.say(`${i.name}. ${i.brief}`)}function ch(i,e){return i.kind==="item"?`${e.bonusVerb||"Take"} ${e.bonusName||"the bonus item"}`:i.kind==="notakedown"?"Take nobody down":i.kind==="noalarm"?"Leave without a single alarm":i.kind==="loopcams"?"Loop the cameras":i.kind==="nolaser"?"Trip no lasers":i.kind==="disguise"?"Go in disguise":i.kind}function ah(){ft==="brief"&&(ft="play",pl=null,Ri(),e_(),Me.say(`${_t.place}: ${_t.name}.`,"info"),wi.focus({preventScroll:!0}))}function Jd(){ft="over";let i=Me.rating,e=Me.result==="done";Ee("#overEye").textContent=_t.infiltration?`Infiltration \xB7 level ${_t.level} \xB7 Debrief`:`Mission ${Qi+1} \xB7 Debrief`,Ee("#overTitle").textContent=e?i.ghost?"Ghost":i.stars===3?"Clean job":"Job done":"Caught",Ee("#overReason").textContent=e?i.ghost?"In and out, and nobody ever got a proper look at you.":i.alarms?"You got the job done, but they know someone was here.":"Done without an alarm.":"Security has you. Try another route, or wait for a better moment.";let t=Ee("#overStars");t.replaceChildren();let n=e?i.stars:0;for(let c=0;c<3;c++)t.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z" fill="${c<n?"#2fd3c0":"rgba(255,255,255,.1)"}" stroke="${c<n?"#0c5c53":"rgba(255,255,255,.25)"}" stroke-width="1.2"/></svg>`);t.setAttribute("role","img"),t.setAttribute("aria-label",`${n} of 3 stars`);let s=i||{time:Me.t,alarms:Me.alarms,takedowns:Me.takedowns,bodies:Me.bodiesFound,ghost:!1,opt:[],par:_t.par||120};Ee("#overBadges").innerHTML=e?[["Ghost",s.ghost],["No alarm",s.alarms===0],["Pacifist",s.takedowns===0],["Under par",s.time<=s.par]].map(([c,h])=>`<span class="badge${h?" on":""}">${c}</span>`).join(""):"",Ee("#overStats").innerHTML=[["Time",oh(s.time)+(e?` (par ${oh(s.par)})`:"")],["Alarms",s.alarms],["Takedowns",s.takedowns],["Bodies found",s.bodies],["Seen",`${Math.round(Me.maxMeter*100)}%`],["Coins left",Me.player.coins]].map(([c,h])=>`<div><span>${c}</span><b>${h}</b></div>`).join("");let r=Ee("#overGoals");r.replaceChildren();let a=(c,h)=>{let u=document.createElement("li");u.className=h?"ok":"no",u.textContent=(h?"":"Missed: ")+c,r.append(u)};if(a(`Take ${_t.goalName||"the objective"} and get out`,e),(_t.optional||[]).forEach((c,h)=>a(ch(c,_t),e&&s.opt[h])),a("No alarm",e&&s.alarms===0),e){if(_t.infiltration)Bt.inf.top=Math.max(Bt.inf.top,_t.level),Bt.inf.level=_t.level+1;else{let c=Bt.best[_t.id]||{};Bt.best[_t.id]={stars:Math.max(c.stars||0,i.stars),ghost:!!(c.ghost||i.ghost),time:Math.min(c.time||1e9,Math.round(i.time))}}qd(),It.win()}else It.lose();let o=Ee("#overNext");o.hidden=!e||!_t.infiltration&&Qi>=Pt.length-1,o.textContent=_t.infiltration?"Next level":"Next mission",Ri(),(o.hidden?Ee("#overRetry"):o).focus({preventScroll:!0}),qt.say(e?`Mission complete. ${n} of 3 stars.${i.ghost?" Ghost.":""}`:"Caught. Mission failed.")}var oh=i=>(i=Math.max(0,Math.round(i)),`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`);function es(){ft="title",$d(),Ri(),Kd()}function Kd(){let i=Pt.filter(t=>Bt.best[t.id]).length,e=Pt.filter(t=>Bt.best[t.id]?.ghost).length;Ee("#titleSub").textContent=i?`${i} of ${Pt.length} missions done, ${e} as a ghost \xB7 Infiltration best: level ${Bt.inf.top||"\u2013"}`:`${Pt.length} missions and endless seeded infiltrations`,Ee("#play").textContent=i&&i<Pt.length?"Continue":"Play"}function Kx(){for(let i=0;i<Pt.length;i++)if(!Bt.best[Pt[i].id])return i;return 0}function xl(){let i=Ee("#mgrid");i.replaceChildren();let e=Yd();Pt.forEach((n,s)=>{let r=document.createElement("button");r.type="button",r.className="mcard",r.disabled=s>=e;let a=Bt.best[n.id];r.innerHTML=`<small>${s+1} \xB7 ${n.place}</small><b></b><span class="st"></span>${a?.ghost?'<span class="gh">GHOST</span>':""}`,r.querySelector("b").textContent=s>=e?"Locked":n.name;let o=a?a.stars:0;r.querySelector(".st").textContent="\u2605".repeat(o)+"\u2606".repeat(3-o),r.querySelector(".st").setAttribute("aria-label",`${o} of 3 stars`),r.addEventListener("click",()=>{Ee("#missions").hidden=!0,Ai(n,s),It.click()}),i.append(r)});let t=document.createElement("button");t.type="button",t.className="mcard inf",t.innerHTML=`<small>Endless \xB7 seeded</small><b>Infiltration: level ${Bt.inf.level}</b><span class="muted" style="font-size:.8rem">A new building of guarded rooms every level. Best: level ${Bt.inf.top||"\u2013"}</span>`,t.addEventListener("click",()=>{Ee("#missions").hidden=!0,hh(),It.click()}),i.append(t),Ee("#missions").hidden=!1,Ee("#title").hidden=!0,(i.querySelector(".mcard:not(:disabled)")||Ee("#missionsClose")).focus({preventScroll:!0})}function hh(){Ai(Yc(Bt.inf.seed,Bt.inf.level),-1)}var Qx=Ee("#hud"),hl=Ee("#msgs"),Qc=Ee("#prompt"),Hd=Ee("#edge"),Qd=Ee("#hack"),qr=[];function jx(i,e=6){let t=document.createElement("div");for(t.className=i.kind||"info",t.textContent=i.text,hl.prepend(t),qr.push({d:t,t:e});hl.children.length>3;)hl.lastChild.remove()}function Ri(){Ee("#title").hidden=ft!=="title",Ee("#brief").hidden=ft!=="brief",Ee("#over").hidden=ft!=="over",Qx.hidden=ft!=="play"&&ft!=="over",Ee("#menu").hidden=!ji,Qd.hidden=!(ft==="play"&&Me&&Me.hack),document.body.classList.toggle("touch",An),ft==="title"&&Kd()}function e_(){let i=Ee("#goalList");i.replaceChildren();let e=(t,n)=>{let s=document.createElement("li");return s.innerHTML="<i></i><span></span>",s.querySelector("span").textContent=t,n&&s.classList.add("bonus"),i.append(s),s};Xr={main:e(`Take ${_t.goalName||"the objective"}`),exit:e("Reach the exit"),opt:(_t.optional||[]).map(t=>e(ch(t,_t),!0))},Ee("#mPlace").textContent=_t.infiltration?`Infiltration \xB7 level ${_t.level}`:`${_t.place} \xB7 ${_t.area}`,Ee("#mName").textContent=_t.name}var Xr=null;function t_(){if(!Me||!Xr)return;Ee("#mTime").textContent=oh(Me.t);let i=Ee("#status"),e=Me.guards.some(o=>!o.ko&&(o.state==="suspicious"||o.state==="investigate"||o.meter>.25))||Me.cameras.some(o=>o.meter>.2);Me.alarm>0?(i.className="alarm",i.textContent=`Alarm ${Math.ceil(Me.alarm)}s`):e?(i.className="sus",i.textContent="Suspicion"):(i.className="",i.textContent=Me.player.hidden?"Hidden":Me.maxMeter<.5&&Me.alarms===0?"Unseen":"Quiet");let t=(o,c)=>{o.classList.toggle("ok",c),o.querySelector("i").textContent=c?"\u2713":""};t(Xr.main,Me.collected>=Me.needed),t(Xr.exit,Me.result==="done"),(_t.optional||[]).forEach((o,c)=>{let h=n_(o);t(Xr.opt[c],h)}),Ee("#goalsN").textContent=`${Me.collected}/${Me.needed}`;let n=Me.player,s=[];for(let o of n.keys)s.push(`<span><i class="key" style="background:${o==="red"?"#ff4a3a":o==="blue"?"#4a8bff":"#ffd23f"}"></i>${o}</span>`);s.push(`<span>\u25CF ${n.coins} coin${n.coins===1?"":"s"}</span>`),n.disguise&&s.push(`<span style="color:#2fd3c0">Disguised: ${Me.FACTION[n.disguise]}</span>`),n.running&&s.push('<span style="color:#ffd23f">Running</span>'),Ee("#inv").innerHTML=s.join(""),Ee("#coinN").textContent=`Throw ${n.coins}`,Ee("#tbThrow").disabled=n.coins<=0,Ee("#tbRun").classList.toggle("on",gt.run),Ee("#tbRun").setAttribute("aria-pressed",String(gt.run));let r=Me.takedownTarget();Ee("#tbTake").classList.toggle("hot",!!r);let a=Me.prompt();Qc.hidden=!a&&!r||!!Me.hack,r&&(!a||a.passive)?(Ee("#promptKey").textContent=An?"Takedown":"Space",Ee("#promptText").textContent="Take the guard down",Qc.className="glass"):a&&(Ee("#promptKey").textContent=An?"Use":"E",Ee("#promptText").textContent=a.text,Qc.className="glass"+(a.passive?" passive":"")),Ee("#tbAct").classList.toggle("hot",!!a&&!a.passive),Hd.style.opacity=Me.alarm>0?String(.55+.25*Math.sin(gl*8)):e?"0.35":"0",Hd.style.setProperty("--c",Me.alarm>0?"#ff3a2a":"#ffd23f")}function n_(i){return i.kind==="item"?Me.items.some(e=>e.kind==="optional"&&e.taken):i.kind==="notakedown"?Me.takedowns===0:i.kind==="noalarm"?Me.alarms===0:i.kind==="loopcams"?Me.terminals.some(e=>e.used&&e.effect.kind==="cams"):i.kind==="disguise"?!!Me.player.disguise:i.kind==="nolaser"?Me.lasersTripped===0:!1}var jc=null;function i_(){let i=Me&&Me.hack;if(Qd.hidden=!(ft==="play"&&i),!i){jc=null;return}let e=Ee("#hackBoard");if(jc!==i){jc=i;for(let n of e.querySelectorAll(".node"))n.remove();i.nodes.forEach((n,s)=>{let r=document.createElement("button");r.type="button",r.className="node",r.textContent=String(s+1),r.style.left=`${n.x*100}%`,r.style.top=`${n.y*100}%`,r.setAttribute("aria-label",`Node ${s+1}`),r.addEventListener("pointerdown",a=>{a.preventDefault(),gt.hack=s}),r.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),gt.hack=s)}),e.append(r)}),e.querySelector(".node").focus({preventScroll:!0})}e.querySelectorAll(".node").forEach((n,s)=>{n.classList.toggle("done",s<i.next),n.classList.toggle("next",s===i.next)});let t=[];for(let n=1;n<i.next;n++){let s=i.nodes[n-1],r=i.nodes[n];t.push(`<line x1="${s.x*100}" y1="${s.y*75}" x2="${r.x*100}" y2="${r.y*75}" stroke="#2fd3c0" stroke-width="1.2" stroke-linecap="round"/>`)}Ee("#hackLines").innerHTML=t.join("")}Ee("#play").addEventListener("click",()=>{let i=Kx();Ai(Pt[i],i),It.click()});Ee("#missionsBtn").addEventListener("click",()=>{xl(),It.click()});Ee("#infBtn").addEventListener("click",()=>{hh(),It.click()});Ee("#missionsClose").addEventListener("click",()=>{Ee("#missions").hidden=!0,ft==="title"?Ee("#title").hidden=!1:es()});Ee("#briefGo").addEventListener("click",()=>{ah(),It.click()});Ee("#briefBack").addEventListener("click",()=>{es(),Ee("#play").focus({preventScroll:!0})});Ee("#overRetry").addEventListener("click",()=>Ai(_t,Qi));Ee("#overNext").addEventListener("click",()=>{_t.infiltration?hh():Ai(Pt[Qi+1],Qi+1)});Ee("#overMenu").addEventListener("click",()=>{es(),xl()});Ee("#menuBtn").addEventListener("click",()=>uh());Ee("#resume").addEventListener("click",()=>_l());Ee("#restart").addEventListener("click",()=>{_l(),Ai(_t,Qi)});Ee("#quit").addEventListener("click",()=>{_l(),es(),xl()});Ee("#hackCancel").addEventListener("click",()=>{gt.act=!0});for(let i of["#helpBtn","#helpBtn2"])Ee(i).addEventListener("click",()=>qt.openHelp());Ee("#goalsToggle").addEventListener("click",()=>{let i=Ee("#goals").classList.toggle("closed");Ee("#goalsToggle").setAttribute("aria-expanded",String(!i))});innerHeight<460&&(Ee("#goals").classList.add("closed"),Ee("#goalsToggle").setAttribute("aria-expanded","false"));var jd=document.querySelectorAll("[data-mute]");function ef(){for(let i of jd)i.setAttribute("aria-pressed",String(hi.muted)),i.setAttribute("aria-label","Mute sound")}for(let i of jd)i.addEventListener("click",()=>{hi.setMuted(!hi.muted),ef()});ef();function uh(){ft!=="play"||ji||(ji=!0,Ri(),Ee("#resume").focus({preventScroll:!0}),Yr(),Xs(),hi.quiet())}function _l(){ji&&(ji=!1,Ri(),wi.focus({preventScroll:!0}),qt.paused()||Ml())}var tf={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};qt.onKey(i=>{if(!Ee("#missions").hidden&&i.key==="Escape"){Ee("#missions").hidden=!0,ft==="title"&&(Ee("#title").hidden=!1);return}if(ji){(i.key==="Escape"||i.key==="p"||i.key==="P")&&(i.preventDefault(),_l());return}if(ft==="brief"&&i.key==="Escape"){es();return}if(ft==="play"){if(tf[i.code]){Kr.add(i.code),i.preventDefault();return}if(Me.hack&&/^Digit[1-9]$/.test(i.code)){gt.hack=Number(i.code.slice(5))-1,i.preventDefault();return}if(!i.repeat){if(i.key==="Shift"){gt.run=!gt.run;return}if(i.code==="KeyE"||i.key==="Enter"){gt.act=!0,i.preventDefault();return}if(i.code==="Space"){gt.takedown=!0,i.preventDefault();return}if(i.code==="KeyQ"){yl();return}(i.key==="Escape"||i.code==="KeyP")&&(Me.hack?gt.act=!0:uh())}}});addEventListener("keyup",i=>{Kr.delete(i.code)});addEventListener("blur",()=>Kr.clear());var Gd=new Ar,Vd=new et,s_=new mn(new $(0,1,0),0),eh=new $;function nf(i,e){return Vd.set(i/innerWidth*2-1,-(e/innerHeight)*2+1),Gd.setFromCamera(Vd,Zn),Gd.ray.intersectPlane(s_,eh)?{x:eh.x,y:eh.z}:null}function yl(){let i=Me.player;wn&&!An?gt.throwAt=[wn.x,wn.y]:gt.throwAt=[i.x+Math.cos(i.hd)*5,i.y+Math.sin(i.hd)*5]}wi.addEventListener("pointermove",i=>{i.pointerType==="mouse"&&ft==="play"&&(wn=nf(i.clientX,i.clientY),An&&(An=!1,Ri()))});wi.addEventListener("pointerdown",i=>{ft==="play"&&(wi.focus({preventScroll:!0}),i.pointerType==="mouse"?(wn=nf(i.clientX,i.clientY),i.button===0&&i.shiftKey&&yl()):An||(An=!0,Ri()))});wi.addEventListener("contextmenu",i=>i.preventDefault());wi.addEventListener("wheel",i=>{ft==="play"&&(i.preventDefault(),bt.tdist=sn(bt.tdist*Math.exp(sn(i.deltaY,-100,100)*.002),9,24))},{passive:!1});var Ki=Ee("#stick"),sf=Ee("#knob"),un={id:-1,x:0,y:0,cx:0,cy:0};Ki.addEventListener("pointerdown",i=>{i.preventDefault(),An=!0,un.id=i.pointerId;let e=Ki.getBoundingClientRect();un.cx=e.left+e.width/2,un.cy=e.top+e.height/2,Ki.setPointerCapture(i.pointerId),af(i)});Ki.addEventListener("pointermove",i=>{i.pointerId===un.id&&af(i)});var rf=i=>{i.pointerId===un.id&&(un.id=-1,un.x=un.y=0,sf.style.transform="")};Ki.addEventListener("pointerup",rf);Ki.addEventListener("pointercancel",rf);function af(i){let e=Ki.clientWidth/2-10,t=i.clientX-un.cx,n=i.clientY-un.cy,s=Math.hypot(t,n),r=s>e?e/s:1;un.x=t*r/e,un.y=n*r/e,sf.style.transform=`translate(${t*r}px,${n*r}px)`}var vl=(i,e)=>i.addEventListener("pointerdown",t=>{t.preventDefault(),An=!0,e()});vl(Ee("#tbAct"),()=>{gt.act=!0});vl(Ee("#tbTake"),()=>{gt.takedown=!0});vl(Ee("#tbThrow"),()=>yl());vl(Ee("#tbRun"),()=>{gt.run=!gt.run});for(let i of["#tbAct","#tbTake","#tbThrow","#tbRun"])Ee(i).addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),Ee(i).dispatchEvent(new PointerEvent("pointerdown")))});function r_(){let i=navigator.getGamepads?[...navigator.getGamepads()].find(Boolean):null;if(!i)return null;let e=r=>!!(i.buttons[r]&&i.buttons[r].pressed),t=r=>{let a=e(r),o=zd.prev[r];return zd.prev[r]=a,a&&!o};t(0)&&(gt.act=!0),t(2)&&(gt.takedown=!0),t(3)&&yl(),t(5)&&(gt.run=!gt.run),t(9)&&uh();let n=i.axes[0]||0,s=i.axes[1]||0;return Math.hypot(n,s)>.2?[n,s]:null}var a_=[];function o_(){let i=0,e=0;for(let n of Kr){let s=tf[n];s&&(i+=s[0],e+=s[1])}un.id>=0&&(i=un.x,e=un.y);let t=r_();t&&(i=t[0],e=t[1]),gt.mx=i,gt.my=e,!An&&wn&&Math.hypot(i,e)<.1?gt.face=Math.atan2(wn.y-Me.player.y,wn.x-Me.player.x):gt.face=void 0}function of(i){if(!Me)return;if(ft==="title"&&pl){Ti+=i;let t=0;for(;Ti>=dt&&t<6;)Me.stepOnce(pl.input()),Ti-=dt,t++;(Me.result||Me.t>120)&&$d();return}if(ft!=="play"||Me.result)return;Ti+=i;let e=0;for(;Ti>=dt&&e<8;){o_();let t={...gt};gt.act=!1,gt.takedown=!1,gt.throwAt=null,gt.hack=null,Me.stepOnce(t),Ti-=dt,e++}e>=8&&(Ti=0)}var Wd=0;function ml(i){if(!Me)return;let e=Me.events.splice(0);for(let m of e)ft!=="play"&&ft!=="over"||(m.type==="msg"?jx(m,m.kind==="alert"?7:5):m.type==="suspicious"?It.suspicious():m.type==="spotted"?(It.spotted(),qt.say("Spotted!")):m.type==="alarm"?(It.alarm(),qt.say("Alarm!")):m.type==="door"?It.door():m.type==="throw"?It.throw():m.type==="noise"&&m.kind==="coin"?It.coin():m.type==="noise"&&m.kind==="steps"?It.step(!0):m.type==="takedown"?It.takedown():m.type==="hackNode"?It.hackNode(m.k):m.type==="hackMiss"?It.hackMiss():m.type==="hackEnd"&&m.ok?It.hackDone():m.type==="take"?It.pickup():(m.type==="hide"||m.type==="stash")&&It.hide());ft==="play"&&Me.player.moving&&!Me.player.running&&It.step(!1),ft==="play"&&Me.result&&Ee("#over").hidden&&(sh+=i,sh>(Me.result==="caught"?1.6:1)&&Jd());let t=Me.player,n=0,s=0;ft==="play"&&wn&&!An?(n=sn((wn.x-t.x)*.25,-2.5,2.5),s=sn((wn.y-t.y)*.25,-2,2)):(n=Math.cos(t.hd)*(t.moving?1.2:0),s=Math.sin(t.hd)*(t.moving?1.2:0)),bt.ax=Hs(bt.ax,n,3,i),bt.ay=Hs(bt.ay,s,3,i);let r=sn(t.x+bt.ax,2,Me.W-2),a=sn(t.y+bt.ay,2,Me.H-2);bt.x=Hs(bt.x,r,6,i),bt.y=Hs(bt.y,a,6,i),bt.dist=Hs(bt.dist,bt.tdist,6,i);let o=Zn.aspect<.85,c=bt.dist*(o?1.6:1)*(ft==="title"?1.05:1),h=ft==="title"?.9:1.12;Zn.position.set(bt.x,Math.sin(h)*c,bt.y+Math.cos(h)*c),Zn.lookAt(bt.x,0,bt.y-(o?0:.5)),Zn.updateMatrixWorld(),rn.target.position.set(bt.x,0,bt.y),rn.position.copy(rn.target.position).addScaledVector(Zx,30);let u=rn.shadow.camera,g=c*.8;Math.abs(u.right-g)>.5&&(u.left=-g,u.right=g,u.top=g,u.bottom=-g,u.near=1,u.far=70,u.updateProjectionMatrix()),ci.fog.near=c*1.2,ci.fog.far=c*3.2;let l=Zr.lampsNear(bt.x,bt.y,fl.length);fl.forEach((m,S)=>{let p=l[S];if(!p){m.intensity=0;return}m.position.set(p[0],1.8,p[1]),m.intensity=4.5}),Zr.update(i,gl,Zn,{events:e});for(let m=qr.length-1;m>=0;m--){let S=qr[m];S.t-=i,S.t<.6&&S.d.classList.add("fade"),S.t<=0&&(S.d.remove(),qr.splice(m,1))}ft==="play"&&((Wd-=i)<=0&&(Wd=.1,t_()),i_());let x=Me.alarm>0?1:Math.max(0,...Me.guards.map(m=>m.ko?0:m.meter),...Me.cameras.map(m=>m.meter));hi.mood(ft==="play"?x:0,ft==="play"&&Me.alarm>0)}function Xs(){Jt.info.reset(),Jt.render(ci,Zn)}var th=0,ll=0,Wr=0,cl=0,lh=0,ul=0;function lf(i){if(Ws=0,!$r)return;let e=i-(rh||i);rh=i;let t=Math.min(.05,e/1e3);gl+=t,of(t),ml(t),Xs(),++th===2&&qt.ready(),!Bd&&Vs<2&&th>3&&(cl=e>100?cl+1:0,cl>=3&&(Vs++,ih(),cl=0,ll=0,Wr=0)),!Bd&&Vs<2&&th>60&&(ll+=e/1e3,Wr++,Wr>=120&&(ll/Wr>1/45&&(Vs++,ih()),ll=0,Wr=0)),lh+=e/1e3,ul++,Ws=requestAnimationFrame(lf)}function Ml(){$r||($r=!0,rh=0,Ws=requestAnimationFrame(lf))}function Yr(){$r=!1,Ws&&cancelAnimationFrame(Ws),Ws=0}qt.onPause(()=>{Yr(),hi.suspend(),Kr.clear()});qt.onResume(()=>{hi.resume(),ji||Ml()});hi.setBlocked(()=>qt.paused());Jr&&(Ee("#keys").textContent="Stick to move \xB7 Use, Takedown, Throw and Run buttons on the right");ih();es();ml(.016);Jt.compile(ci,Zn);Ml();if(Yx){let i=()=>({state:ft,mission:_t&&_t.id,t:Me?+Me.t.toFixed(2):0,result:Me&&Me.result,alarms:Me&&Me.alarms,alarm:Me&&Me.alarm,maxMeter:Me&&+Me.maxMeter.toFixed(3),takedowns:Me&&Me.takedowns,player:Me&&{x:+Me.player.x.toFixed(2),y:+Me.player.y.toFixed(2),hidden:Me.player.hidden,disguise:Me.player.disguise,keys:[...Me.player.keys],coins:Me.player.coins},guards:Me&&Me.guards.map(e=>({x:+e.x.toFixed(2),y:+e.y.toFixed(2),state:e.state,meter:+e.meter.toFixed(2),ko:e.ko})),rating:Me&&Me.rating,nan:Me&&Me.check(),hash:Me&&Me.hash(),quality:Vs,info:Jt.info.render.calls,guardsView:Zr.V?Zr.V.guards.length:0});window.__sp={MISSIONS:Pt,infiltration:Yc,parseLevel:nl,createSim:tl,createBot:Gr,snap:i,save:Bt,persist:qd,unlocked:Yd,get sim(){return Me},get state(){return ft},start(e){let t=typeof e=="number"?e:Pt.findIndex(s=>s.id===e),n=typeof e=="object"?e:Pt[t];return Ai(n,typeof e=="object"?-1:t),ah(),i()},brief(e){typeof e!="number"&&(e=Pt.findIndex(t=>t.id===e)),Ai(Pt[e],e)},start2:ah,toTitle:es,openMissions:xl,finish:Jd,step(e,t,n){Yr();let s=t?Gr(Me,t,n):null,r=Math.round(e/dt);for(let a=0;a<r&&!Me.result;a++)Me.stepOnce(s?s.input():{});return ml(.016),Xs(),i()},headless(e,t,n={}){let s=tl(nl(e)),r=Gr(s,t,n),a=n.limit??420;for(;!s.result&&s.t<a;)s.stepOnce(r.input());return{result:s.result,t:+s.t.toFixed(1),alarms:s.alarms,maxMeter:+s.maxMeter.toFixed(3),takedowns:s.takedowns,rating:s.rating,nan:s.check(),hash:s.hash(),step:r.step,log:r.log.slice(-6)}},frames(e=10,t=1/30){Yr();for(let n=0;n<e;n++)gl+=t,of(t),ml(t),Xs();return i()},input:gt,render:Xs,resume(){Ml()},halt:Yr,cam:bt,fps(){let e=ul?ul/lh:0;return lh=0,ul=0,e},info(){let e=Jt.info.render;return{calls:e.calls,triangles:e.triangles,geometries:Jt.info.memory.geometries,textures:Jt.info.memory.textures}}}}})();
