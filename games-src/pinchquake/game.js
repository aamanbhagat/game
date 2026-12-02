"use strict";(()=>{var lu=0,hc=1,cu=2;var ms=1,hu=2,Qs=3,$i=0,pn=1,hi=2,gs=0,js=1,uc=2,fc=3,dc=4,uu=5;var xs=100,fu=101,du=102,pu=103,mu=104,gu=200,xu=201,_u=202,vu=203,pc=204,mc=205,yu=206,Mu=207,Su=208,bu=209,wu=210,Eu=211,Tu=212,Au=213,Ru=214,Ha=0,Ga=1,Va=2,Ws=3,Wa=4,Xa=5,qa=6,Ya=7,vo=0,Cu=1,Iu=2,kn=0,gc=1,xc=2,_c=3,vc=4,yc=5,Mc=6,Sc=7;var bc=300,_s=301,tr=302,yo=303,Mo=304,Za=1e3,ai=1001,Ja=1002,Ge=1003,Pu=1004;var kr=1005;var Je=1006,So=1007;var Jn=1008;var rn=1009,wc=1010,Ec=1011,er=1012,bo=1013,$n=1014,Hn=1015,Kn=1016,wo=1017,Eo=1018,vs=1020,Tc=35902,Ac=35899,Rc=1021,Cc=1022,Ln=1023,wi=1026,Ti=1027,To=1028,Ao=1029,Ki=1030,Ro=1031;var Co=1033,Hr=33776,Gr=33777,Vr=33778,Wr=33779,Io=35840,Po=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Oo=37488,Bo=37489,Xr=37490,zo=37491,ko=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,Jo=37817,$o=37818,Ko=37819,Qo=37820,jo=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,qr=36285,rl=36286;var br=2300,$a=2301,za=2302,nc=2303,ic=2400,sc=2401,rc=2402;var Lu=3200;var al=0,Du=1,Ai="",We="srgb",wr="srgb-linear",Er="linear",ye="srgb";var ka=7680;var Nu=519,Uu=512,Fu=513,Ou=514,Ic=515,Bu=516,zu=517,Pc=518,Lc=519,ku=35044,nr=35048;var Dc="300 es",zn=2e3,Xs=2001;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=Tr("canvas");return i.style.display="block",i}var Uh={},qs=null;function Nc(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function Gu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Gu(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Gu(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Sr(...i){let t=i.join(" ");t in Uh||(Uh[t]=!0,$t(...i))}function Vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wu={[Ha]:Ha,[Va]:qa,[Wa]:Wa,[Ws]:Xa,[Ga]:Ga,[qa]:Va,[Ya]:Ya,[Xa]:Ws},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,Ka=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Md(i,t){return(i%t+t)%t}function Ul(i,t,e){return(1-e)*i+e*t}function Xu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(i,t){if(t.constructor===Float32Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bd(i,t){if(t.constructor===Float32Array)return i;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kc=class kc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kc.prototype.isVector2=!0;var ie=kc,yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||l!==h||c!==u||f!==x){let m=l*h+c*u+f*x+d*M;m<0&&(h=-h,u=-u,x=-x,M=-M,m=-m);let g=1-o;if(m<.9995){let T=Math.acos(m),F=Math.sin(T);g=Math.sin(g*T)/F,o=Math.sin(o*T)/F,l=l*g+h*o,c=c*g+u*o,f=f*g+x*o,d=d*g+M*o}else{l=l*g+h*o,c=c*g+u*o,f=f*g+x*o,d=d*g+M*o;let T=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=T,c*=T,f*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],x=r[a+3];return t[e]=o*x+f*d+l*u-c*h,t[e+1]=l*x+f*h+c*d-o*u,t[e+2]=c*x+f*u+o*h-l*d,t[e+3]=f*x-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d-h*u*x;break;case"YXZ":this._x=h*f*d+c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d+h*u*x;break;case"ZXY":this._x=h*f*d-c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d-h*u*x;break;case"ZYX":this._x=h*f*d-c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d+h*u*x;break;case"YZX":this._x=h*f*d+c*u*x,this._y=c*u*d+h*f*x,this._z=c*f*x-h*u*d,this._w=c*f*d-h*u*x;break;case"XZY":this._x=h*f*d-c*u*x,this._y=c*u*d-h*f*x,this._z=c*f*x+h*u*d,this._w=c*f*d+h*u*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hc=class Hc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hc.prototype.isVector3=!0;var nt=Hc,Fl=new nt,Fh=new yn,Gc=class Gc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],x=n[8],M=s[0],m=s[3],g=s[6],T=s[1],F=s[4],w=s[7],P=s[2],_=s[5],p=s[8];return r[0]=a*M+o*T+l*P,r[3]=a*m+o*F+l*_,r[6]=a*g+o*w+l*p,r[1]=c*M+f*T+d*P,r[4]=c*m+f*F+d*_,r[7]=c*g+f*w+d*p,r[2]=h*M+u*T+x*P,r[5]=h*m+u*F+x*_,r[8]=h*g+u*w+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,x=e*d+n*h+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(s*c-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(f*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gc.prototype.isMatrix3=!0;var Qt=Gc,Ol=new Qt,Oh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wd(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Oh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var he=wd();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Tr("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Td=0,zl=new nt,Mn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=Je,a=Jn,o=Ln,l=rn,c=i.DEFAULT_ANISOTROPY,f=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Yr(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Za:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Za:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=bc;Mn.DEFAULT_ANISOTROPY=1;var Vc=class Vc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],x=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,w=(u+1)/2,P=(g+1)/2,_=(f+h)/4,p=(d+M)/4,y=(x+m)/4;return F>w&&F>P?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=_/n,r=p/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=y/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-x)*(m-x)+(d-M)*(d-M)+(h-f)*(h-f));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(d-M)/T,this.z=(h-f)/T,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vc.prototype.isVector4=!0;var Ie=Vc,ja=class extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _o=class _o{constructor(t,e,n,s,r,a,o,l,c,f,d,h,u,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,h,u,x,M,m)}set(t,e,n,s,r,a,o,l,c,f,d,h,u,x,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=d,g[14]=h,g[3]=u,g[7]=x,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,x=o*f,M=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+x*c,e[5]=h-M*c,e[9]=-o*l,e[2]=M-h*c,e[6]=x+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,x=c*f,M=c*d;e[0]=h+M*o,e[4]=x*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-x,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,x=c*f,M=c*d;e[0]=h-M*o,e[4]=-a*d,e[8]=x+u*o,e[1]=u+x*o,e[5]=a*f,e[9]=M-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,u=a*d,x=o*f,M=o*d;e[0]=l*f,e[4]=x*c-u,e[8]=h*c+M,e[1]=l*d,e[5]=M*c+h,e[9]=u*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,x=o*l,M=o*c;e[0]=l*f,e[4]=M-h*d,e[8]=x*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*d+x,e[10]=h-M*d}else if(t.order==="XZY"){let h=a*l,u=a*c,x=o*l,M=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+M,e[5]=a*f,e[9]=u*d-x,e[2]=x*d-u,e[6]=o*f,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ui.crossVectors(n,Tn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ui.crossVectors(n,Tn)),Ui.normalize(),_a.crossVectors(Tn,Ui),s[0]=Ui.x,s[4]=_a.x,s[8]=Tn.x,s[1]=Ui.y,s[5]=_a.y,s[9]=Tn.y,s[2]=Ui.z,s[6]=_a.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],x=n[2],M=n[6],m=n[10],g=n[14],T=n[3],F=n[7],w=n[11],P=n[15],_=s[0],p=s[4],y=s[8],O=s[12],E=s[1],R=s[5],N=s[9],b=s[13],C=s[2],z=s[6],G=s[10],q=s[14],rt=s[3],X=s[7],tt=s[11],it=s[15];return r[0]=a*_+o*E+l*C+c*rt,r[4]=a*p+o*R+l*z+c*X,r[8]=a*y+o*N+l*G+c*tt,r[12]=a*O+o*b+l*q+c*it,r[1]=f*_+d*E+h*C+u*rt,r[5]=f*p+d*R+h*z+u*X,r[9]=f*y+d*N+h*G+u*tt,r[13]=f*O+d*b+h*q+u*it,r[2]=x*_+M*E+m*C+g*rt,r[6]=x*p+M*R+m*z+g*X,r[10]=x*y+M*N+m*G+g*tt,r[14]=x*O+M*b+m*q+g*it,r[3]=T*_+F*E+w*C+P*rt,r[7]=T*p+F*R+w*z+P*X,r[11]=T*y+F*N+w*G+P*tt,r[15]=T*O+F*b+w*q+P*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],x=t[3],M=t[7],m=t[11],g=t[15],T=l*u-c*h,F=o*u-c*d,w=o*h-l*d,P=a*u-c*f,_=a*h-l*f,p=a*d-o*f;return e*(M*T-m*F+g*w)-n*(x*T-m*P+g*_)+s*(x*F-M*P+g*p)-r*(x*w-M*_+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],x=t[12],M=t[13],m=t[14],g=t[15],T=e*o-n*a,F=e*l-s*a,w=e*c-r*a,P=n*l-s*o,_=n*c-r*o,p=s*c-r*l,y=f*M-d*x,O=f*m-h*x,E=f*g-u*x,R=d*m-h*M,N=d*g-u*M,b=h*g-u*m,C=T*b-F*N+w*R+P*E-_*O+p*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*b-l*N+c*R)*z,t[1]=(s*N-n*b-r*R)*z,t[2]=(M*p-m*_+g*P)*z,t[3]=(h*_-d*p-u*P)*z,t[4]=(l*E-a*b-c*O)*z,t[5]=(e*b-s*E+r*O)*z,t[6]=(m*w-x*p-g*F)*z,t[7]=(f*p-h*w+u*F)*z,t[8]=(a*N-o*E+c*y)*z,t[9]=(n*E-e*N-r*y)*z,t[10]=(x*_-M*w+g*T)*z,t[11]=(d*w-f*_-u*T)*z,t[12]=(o*O-a*R-l*y)*z,t[13]=(e*R-n*O+s*y)*z,t[14]=(M*F-x*P-m*T)*z,t[15]=(f*P-d*F+h*T)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,x=r*d,M=a*f,m=a*d,g=o*d,T=l*c,F=l*f,w=l*d,P=n.x,_=n.y,p=n.z;return s[0]=(1-(M+g))*P,s[1]=(u+w)*P,s[2]=(x-F)*P,s[3]=0,s[4]=(u-w)*_,s[5]=(1-(h+g))*_,s[6]=(m+T)*_,s[7]=0,s[8]=(x+F)*p,s[9]=(m-T)*p,s[10]=(1-(h+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,f=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===zn)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Xs)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===zn)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Xs)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_o.prototype.isMatrix4=!0;var xe=_o,Is=new nt,qn=new xe,Ad=new nt(0,0,0),Rd=new nt(1,1,1),Ui=new nt,_a=new nt,Tn=new nt,zh=new xe,kh=new yn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cd=0,Hh=new nt,Ps=new yn,_i=new xe,va=new nt,gr=new nt,Id=new nt,Pd=new yn,Gh=new nt(1,0,0),Vh=new nt(0,1,0),Wh=new nt(0,0,1),Xh={type:"added"},Ld={type:"removed"},Ls={type:"childadded",child:null},kl={type:"childremoved",child:null},sn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new In,n=new yn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Wh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(gr,va,this.up):_i.lookAt(va,gr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(_i),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ld),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new nt(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,x=.005;c.inputState.pinching&&h>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Md(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return he.workingToColorSpace(nn.copy(this),t),Math.round(de(nn.r*255,0,255))*65536+Math.round(de(nn.g*255,0,255))*256+Math.round(de(nn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=We){he.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ya);let n=Ul(Fi.h,ya.h,e),s=Ul(Fi.s,ya.s,e),r=Ul(Fi.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new jt;jt.NAMES=qu;var Rr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new nt,vi=new nt,Gl=new nt,yi=new nt,Ds=new nt,Ns=new nt,qh=new nt,Vl=new nt,Wl=new nt,Xl=new nt,ql=new Ie,Yl=new Ie,Zl=new Ie,ki=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),vi.subVectors(n,e),Gl.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(vi),l=Yn.dot(Gl),c=vi.dot(vi),f=vi.dot(Gl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,x=(a*f-o*l)*h;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Zl,r.z),a}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),vi.subVectors(t,e),Yn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Ns.subVectors(r,n),Vl.subVectors(t,n);let l=Ds.dot(Vl),c=Ns.dot(Vl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let f=Ds.dot(Wl),d=Ns.dot(Wl);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ds,a);Xl.subVectors(t,r);let u=Ds.dot(Xl),x=Ns.dot(Xl);if(x>=0&&u<=x)return e.copy(r);let M=u*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ns,o);let m=f*x-u*d;if(m<=0&&d-f>=0&&u-x>=0)return qh.subVectors(r,s),o=(d-f)/(d-f+(u-x)),e.copy(s).addScaledVector(qh,o);let g=1/(m+M+h);return a=M*g,o=h*g,e.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},li=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),Sa.subVectors(this.max,xr),Us.subVectors(t.a,xr),Fs.subVectors(t.b,xr),Os.subVectors(t.c,xr),Oi.subVectors(Fs,Us),Bi.subVectors(Os,Fs),rs.subVectors(Us,Os);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-rs.z,rs.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,rs.z,0,-rs.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-rs.y,rs.x,0];return!Jl(e,Us,Fs,Os,Sa)||(e=[1,0,0,0,1,0,0,0,1],!Jl(e,Us,Fs,Os,Sa))?!1:(ba.crossVectors(Oi,Bi),e=[ba.x,ba.y,ba.z],Jl(e,Us,Fs,Os,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Zn=new nt,Ma=new li,Us=new nt,Fs=new nt,Os=new nt,Oi=new nt,Bi=new nt,rs=new nt,xr=new nt,Sa=new nt,ba=new nt,as=new nt;function Jl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let o=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),f=n.dot(as);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var He=new nt,wa=new ie,Nd=0,vn=class extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bd(t,this.array)}};var hs=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var us=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ud=new li,_r=new nt,$l=new nt,Hi=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add($l)),this.expandByPoint(_r.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fd=0,Bn=new xe,Kl=new sn,Bs=new nt,An=new li,vr=new li,Ze=new nt,fn=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?us:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Kl.lookAt(t),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(An.min,vr.min),An.expandByPoint(Ze),Ze.addVectors(An.max,vr.max),An.expandByPoint(Ze)):(An.expandByPoint(vr.min),An.expandByPoint(vr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ze.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),Ze.add(Bs)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new nt,l[O]=new nt;let f=new nt,d=new nt,h=new nt,u=new ie,x=new ie,M=new ie,m=new nt,g=new nt;function T(O,E,R){c[O]=c[E]=c[R]=1,f.fromBufferAttribute(n,O),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,R),u.fromBufferAttribute(r,O),x.fromBufferAttribute(r,E),M.fromBufferAttribute(r,R),d.sub(f),h.sub(f),x.sub(u),M.sub(u);let N=1/(x.x*M.y-M.x*x.y);isFinite(N)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(N),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(N),o[O].add(m),o[E].add(m),o[R].add(m),l[O].add(g),l[E].add(g),l[R].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let O=0,E=F.length;O<E;++O){let R=F[O],N=R.start,b=R.count;for(let C=N,z=N+b;C<z;C+=3)T(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new nt,P=new nt,_=new nt,p=new nt;function y(O){_.fromBufferAttribute(s,O),p.copy(_);let E=o[O];w.copy(E),w.sub(_.multiplyScalar(_.dot(E))).normalize(),P.crossVectors(p,E);let N=P.dot(l[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,N)}for(let O=0,E=n.count;O<E;++O)c[O]&&y(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,l=new nt,c=new nt,f=new nt,d=new nt;if(t)for(let h=0,u=t.count;h<u;h+=3){let x=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,x=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*f;for(let g=0;g<f;g++)h[x++]=c[u++]}return new vn(h,f,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ql=new nt,Od=new nt,Bd=new Qt,Rn=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ql.subVectors(n,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ql),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bd.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zd=0,Gi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=js,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new nt,jl=new nt,Ea=new nt,Ta=new nt,Cr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),f=Math.abs(1-a*a),d,h,u,x;if(f>0)if(d=a*l-o,h=a*o-l,x=r*f,d>=0)if(h>=-x)if(h<=x){let M=1/f;d*=M,h*=M,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jl).addScaledVector(Ea,h),u}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-a.x,h=t.y-a.y,u=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=n.x-a.x,T=n.y-a.y,F=n.z-a.z,w=Math.abs(l),P=Math.abs(c),_=Math.abs(f),p,y,O,E,R,N,b,C,z,G,q,rt;if(w>=P&&w>=_?(O=l,N=d,z=x,rt=g,l>=0?(p=c,y=f,E=h,R=u,b=M,C=m,G=T,q=F):(p=f,y=c,E=u,R=h,b=m,C=M,G=F,q=T)):P>=_?(O=c,N=h,z=M,rt=T,c>=0?(p=f,y=l,E=u,R=d,b=m,C=x,G=F,q=g):(p=l,y=f,E=d,R=u,b=x,C=m,G=g,q=F)):(O=f,N=u,z=m,rt=F,f>=0?(p=l,y=c,E=d,R=h,b=x,C=M,G=g,q=T):(p=c,y=l,E=h,R=d,b=M,C=x,G=T,q=g)),O===0)return null;let X=p/O,tt=y/O,it=1/O,ft=E-X*N,yt=R-tt*N,$=b-X*z,dt=C-tt*z,wt=G-X*rt,Ot=q-tt*rt,xt=wt*dt-Ot*$,Xt=ft*Ot-yt*wt,Ee=$*yt-dt*ft;if(s){if(xt<0||Xt<0||Ee<0)return null}else if((xt<0||Xt<0||Ee<0)&&(xt>0||Xt>0||Ee>0))return null;let Pt=xt+Xt+Ee;if(Pt===0)return null;let ne=it*(xt*N+Xt*z+Ee*rt);return(Pt>0?ne<0:ne>0)?null:this.at(ne/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$s=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yh=new xe,os=new Cr,Aa=new Hi,Zh=new nt,Ra=new nt,Ca=new nt,Ia=new nt,tc=new nt,Pa=new nt,Jh=new nt,La=new nt,Oe=class extends sn{constructor(t=new fn,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(tc.fromBufferAttribute(d,t),a?Pa.addScaledVector(tc,f):Pa.addScaledVector(tc.sub(e),f))}e.add(Pa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Aa.containsPoint(os.origin)===!1&&(os.intersectSphere(Aa,Zh)===null||os.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),os.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],g=a[m.materialIndex],T=Math.max(m.start,u.start),F=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let w=T,P=F;w<P;w+=3){let _=o.getX(w),p=o.getX(w+1),y=o.getX(w+2);s=Da(this,g,t,n,c,f,d,_,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let m=x,g=M;m<g;m+=3){let T=o.getX(m),F=o.getX(m+1),w=o.getX(m+2);s=Da(this,a,t,n,c,f,d,T,F,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let m=h[x],g=a[m.materialIndex],T=Math.max(m.start,u.start),F=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let w=T,P=F;w<P;w+=3){let _=w,p=w+1,y=w+2;s=Da(this,g,t,n,c,f,d,_,p,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let m=x,g=M;m<g;m+=3){let T=m,F=m+1,w=m+2;s=Da(this,a,t,n,c,f,d,T,F,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kd(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$i,o),l===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ra),i.getVertexPosition(l,Ca),i.getVertexPosition(c,Ia);let f=kd(i,t,e,n,Ra,Ca,Ia,Jh);if(f){let d=new nt;ki.getBarycoord(Jh,Ra,Ca,Ia,d),s&&(f.uv=ki.getInterpolatedAttribute(s,o,l,c,d,new ie)),r&&(f.uv1=ki.getInterpolatedAttribute(r,o,l,c,d,new ie)),a&&(f.normal=ki.getInterpolatedAttribute(a,o,l,c,d,new nt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new nt,materialIndex:0};ki.getNormal(Ra,Ca,Ia,h.normal),f.face=h,f.barycoord=d}return f}var fs=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ge,f=Ge,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new xe,$h=new xe,Na=[],Kh=new li,Hd=new xe,yr=new Oe,Mr=new Hi,Vi=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Kh.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Mr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),$h.multiplyMatrices(n,zs),yr.matrixWorld=$h,yr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,To,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ls=new Hi,Gd=new ie(.5,.5),Ua=new nt,Wi=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],x=r[8],M=r[9],m=r[10],g=r[11],T=r[12],F=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-a,u-f,g-x,P-T).normalize(),s[1].setComponents(c+a,u+f,g+x,P+T).normalize(),s[2].setComponents(c+o,u+d,g+M,P+F).normalize(),s[3].setComponents(c-o,u-d,g-M,P-F).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,u-h,g-m,P-w).normalize();else if(s[4].setComponents(c-l,u-h,g-m,P-w).normalize(),e===zn)s[5].setComponents(c+l,u+h,g+m,P+w).normalize();else if(e===Xs)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Gd.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new xe,eo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ir=class extends Mn{constructor(t=[],e=_s,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ei=class extends Mn{constructor(t,e,n=$n,s,r,a,o=Ge,l=Ge,c,f=wi,d=1){if(f!==wi&&f!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends Ei{constructor(t,e=$n,n=_s,s,r,a=Ge,o=Ge,l,c=wi){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function x(M,m,g,T,F,w,P,_,p,y,O){let E=w/p,R=P/y,N=w/2,b=P/2,C=_/2,z=p+1,G=y+1,q=0,rt=0,X=new nt;for(let tt=0;tt<G;tt++){let it=tt*R-b;for(let ft=0;ft<z;ft++){let yt=ft*E-N;X[M]=yt*T,X[m]=it*F,X[g]=C,c.push(X.x,X.y,X.z),X[M]=0,X[m]=0,X[g]=_>0?1:-1,f.push(X.x,X.y,X.z),d.push(ft/p),d.push(1-tt/y),q+=1}}for(let tt=0;tt<y;tt++)for(let it=0;it<p;it++){let ft=h+it+z*tt,yt=h+it+z*(tt+1),$=h+(it+1)+z*(tt+1),dt=h+(it+1)+z*tt;l.push(ft,yt,dt),l.push(yt,$,dt),rt+=6}o.addGroup(u,rt,O),u+=rt,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qi=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,u=[],x=[],M=[],m=[];for(let g=0;g<f;g++){let T=g*h-a;for(let F=0;F<c;F++){let w=F*d-r;x.push(w,-T,0),M.push(0,0,1),m.push(F/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let F=T+c*g,w=T+c*(g+1),P=T+1+c*(g+1),_=T+1+c*g;u.push(F,w,_),u.push(w,P,_)}this.setIndex(u),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(M,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Dr=class i extends fn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=t,h=(e-t)/s,u=new nt,x=new ie;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let g=r+m/n*a;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,f.push(x.x,x.y)}d+=h}for(let M=0;M<s;M++){let m=M*(n+1);for(let g=0;g<n;g++){let T=g+m,F=T,w=T+n+1,P=T+n+2,_=T+1;o.push(F,w,_),o.push(w,P,_)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Yu={clone:ys,merge:an},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},no=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ci=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},io=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},so=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ro=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=t,o=2*e-n;break;case rc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:a=t,l=2*n-e;break;case rc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,g=-h*m+2*h*M-h*x,T=(1+h)*m+(-1.5-2*h)*M+(-.5+h)*x+1,F=(-1-u)*m+(1.5+u)*M+.5*x,w=u*m-u*M;for(let P=0;P!==o;++P)r[P]=g*a[f+P]+T*a[c+P]+F*a[l+P]+w*a[d+P];return r}},ao=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},oo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},lo=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*x;return r}let h=o*2,u=t-1;for(let x=0;x!==o;++x){let M=a[c+x],m=a[l+x],g=u*h+x*2,T=d[g],F=d[g+1],w=t*h+x*2,P=f[w],_=f[w+1],p=Yd(n,e,T,P,s);r[x]=Zu(p,M,F,_,m)}return r}};function Zu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Zu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fa(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new lo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fa(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fa(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let x=0;x!==n;++x){let M=e[d+x];if(M!==e[h+x]||M!==e[u+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=$a;var Zi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=br;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="color";var ho=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="number";var uo=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=br;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],x=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new po,mo=class{constructor(t){this.manager=t!==void 0?t:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ec=new xe,nu=new nt,iu=new nt,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(nu),iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ec,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new nt,Ba=new yn,ri=new nt,Or=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ba,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oa,Ba,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new nt,su=new ie,ru=new ie,hn=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ps=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ac=class extends go{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Gs=1,Ks=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new hn(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new hn(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new hn(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},xo=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Zd=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",Jd="[^"+Oc.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Kd=/(WCOD+)?/.source.replace("WCOD",Jd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),tp=new RegExp("^"+$d+Kd+Qd+jd+"$"),ep=["material","materials","bones","map"],oc=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(t){let e=tp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ep.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=oc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var au=new xe,zr=class{constructor(t,e,n=0,s=1/0){this.ray=new Cr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(t,e=!0,n=[]){return lc(t,this,n,e),n.sort(ou),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,n,e);return n.sort(ou),n}};function ou(i,t){return i.distance-t.distance}function lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],t,e,!0)}}var Wc=class Wc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wc.prototype.isMatrix2=!0;var cc=Wc;function zc(i,t,e,n){let s=np(n);switch(e){case Rc:return i*t;case To:return i*t/s.components*s.byteLength;case Ao:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Ro:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Co:return i*t*4/s.components*s.byteLength;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Io:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case No:case Uo:case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Xr:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tl:case el:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qr:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function np(i){switch(i){case rn:case wc:return{byteLength:1,components:1};case er:case Ec:case Kn:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case $n:case bo:case Hn:return{byteLength:4,components:1};case Tc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _f(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sp(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let f=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,f);else{d.sort((u,x)=>u.start-x.start);let h=0;for(let u=1;u<d.length;u++){let x=d[h],M=d[u];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,d[h]=M)}d.length=h+1;for(let u=0,x=d.length;u<x;u++){let M=d[u];i.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform float backgroundBlurriness;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,T0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,P0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:wp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:$p,envmap_vertex:kp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Qp,lights_phong_fragment:jp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:wm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:u0,distance_vert:f0,distance_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:b0,meshnormal_vert:w0,meshnormal_frag:E0,meshphong_vert:T0,meshphong_frag:A0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:I0,meshtoon_frag:P0,points_vert:L0,points_frag:D0,shadow_vert:N0,shadow_frag:U0,sprite_vert:F0,sprite_frag:O0},At={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},fi={basic:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:an([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:an([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:an([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:an([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:an([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:an([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:an([At.common,At.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:an([At.lights,At.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};fi.physical={uniforms:an([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var ol={r:0,b:0,g:0},B0=new xe,vf=new Qt;vf.set(-1,0,0,0,1,0,0,0,1);function z0(i,t,e,n,s,r){let a=new jt(0),o=s===!0?0:1,l,c,f=null,d=0,h=null;function u(T){let F=T.isScene===!0?T.background:null;if(F&&F.isTexture){let w=T.backgroundBlurriness>0;F=t.get(F,w)}return F}function x(T){let F=!1,w=u(T);w===null?m(a,o):w&&w.isColor&&(m(w,1),F=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||F)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,F){let w=u(F);w&&w.isCubeTexture?(c===void 0&&(c=new Oe(new Xi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ys(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,_,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=F.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(F.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vf),c.material.toneMapped=he.getTransfer(w.colorSpace)!==ye,(f!==w||d!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Oe(new qi(2,2),new dn({name:"BackgroundMaterial",uniforms:ys(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=F.backgroundIntensity,l.material.toneMapped=he.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=w,d=w.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function m(T,F){T.getRGB(ol,Fc(i)),e.buffers.color.setClear(ol.r,ol.g,ol.b,F,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,F=1){a.set(T),o=F,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(a,o)},render:x,addToRenderList:M,dispose:g}}function k0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(R,N,b,C,z){let G=!1,q=d(R,C,b,N);r!==q&&(r=q,c(r.object)),G=u(R,C,b,z),G&&x(R,C,b,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,w(R,N,b,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function f(R){return i.deleteVertexArray(R)}function d(R,N,b,C){let z=C.wireframe===!0,G=n[N.id];G===void 0&&(G={},n[N.id]=G);let q=R.isInstancedMesh===!0?R.id:0,rt=G[q];rt===void 0&&(rt={},G[q]=rt);let X=rt[b.id];X===void 0&&(X={},rt[b.id]=X);let tt=X[z];return tt===void 0&&(tt=h(l()),X[z]=tt),tt}function h(R){let N=[],b=[],C=[];for(let z=0;z<e;z++)N[z]=0,b[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:b,attributeDivisors:C,object:R,attributes:{},index:null}}function u(R,N,b,C){let z=r.attributes,G=N.attributes,q=0,rt=b.getAttributes();for(let X in rt)if(rt[X].location>=0){let it=z[X],ft=G[X];if(ft===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),it===void 0||it.attribute!==ft||ft&&it.data!==ft.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function x(R,N,b,C){let z={},G=N.attributes,q=0,rt=b.getAttributes();for(let X in rt)if(rt[X].location>=0){let it=G[X];it===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(it=R.instanceColor));let ft={};ft.attribute=it,it&&it.data&&(ft.data=it.data),z[X]=ft,q++}r.attributes=z,r.attributesNum=q,r.index=C}function M(){let R=r.newAttributes;for(let N=0,b=R.length;N<b;N++)R[N]=0}function m(R){g(R,0)}function g(R,N){let b=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;b[R]=1,C[R]===0&&(i.enableVertexAttribArray(R),C[R]=1),z[R]!==N&&(i.vertexAttribDivisor(R,N),z[R]=N)}function T(){let R=r.newAttributes,N=r.enabledAttributes;for(let b=0,C=N.length;b<C;b++)N[b]!==R[b]&&(i.disableVertexAttribArray(b),N[b]=0)}function F(R,N,b,C,z,G,q){q===!0?i.vertexAttribIPointer(R,N,b,z,G):i.vertexAttribPointer(R,N,b,C,z,G)}function w(R,N,b,C){M();let z=C.attributes,G=b.getAttributes(),q=N.defaultAttributeValues;for(let rt in G){let X=G[rt];if(X.location>=0){let tt=z[rt];if(tt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){let it=tt.normalized,ft=tt.itemSize,yt=t.get(tt);if(yt===void 0)continue;let $=yt.buffer,dt=yt.type,wt=yt.bytesPerElement,Ot=dt===i.INT||dt===i.UNSIGNED_INT||tt.gpuType===bo;if(tt.isInterleavedBufferAttribute){let xt=tt.data,Xt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ee=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)g(X.location+Pt,xt.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pt=0;Pt<X.locationSize;Pt++)F(X.location+Pt,ft/X.locationSize,dt,it,Xt*wt,(Ee+ft/X.locationSize*Pt)*wt,Ot)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)g(X.location+xt,tt.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let xt=0;xt<X.locationSize;xt++)F(X.location+xt,ft/X.locationSize,dt,it,ft*wt,ft/X.locationSize*xt*wt,Ot)}}else if(q!==void 0){let it=q[rt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(X.location,it);break;case 3:i.vertexAttrib3fv(X.location,it);break;case 4:i.vertexAttrib4fv(X.location,it);break;default:i.vertexAttrib1fv(X.location,it)}}}}T()}function P(){O();for(let R in n){let N=n[R];for(let b in N){let C=N[b];for(let z in C){let G=C[z];for(let q in G)f(G[q].object),delete G[q];delete C[z]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let b in N){let C=N[b];for(let z in C){let G=C[z];for(let q in G)f(G[q].object),delete G[q];delete C[z]}}delete n[R.id]}function p(R){for(let N in n){let b=n[N];for(let C in b){let z=b[C];if(z[R.id]===void 0)continue;let G=z[R.id];for(let q in G)f(G[q].object),delete G[q];delete z[R.id]}}}function y(R){for(let N in n){let b=n[N],C=R.isInstancedMesh===!0?R.id:0,z=b[C];if(z!==void 0){for(let G in z){let q=z[G];for(let rt in q)f(q[rt].object),delete q[rt];delete z[G]}delete b[C],Object.keys(b).length===0&&delete n[N]}}}function O(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:T}}function H0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Ln&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==rn&&p!==Hn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&($t("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:F,maxFragmentUniforms:w,maxSamples:P,samples:_}}function V0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let x=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?f(null):c();else{let T=r?0:n,F=T*4,w=g.clippingState||null;l.value=w,w=f(x,h,F,u);for(let P=0;P!==F;++P)w[P]=e[P];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,x){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let g=u+M*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,w=u;F!==M;++F,w+=4)a.copy(d[F]).applyMatrix4(T,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var $r=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:gs});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Je),new Ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$u=256,W0=3,X0=20,yf=256,Mf=16,q0=3,Y0=new nt,Z0=new jt,cl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Oe(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Z0));let m=new Ks(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=x,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($u,Xu(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===tr?this._setSize(t.image.length===0?$u:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ku(t,!1,!1),n=Math.log2(t)-W0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ku(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_s||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=$0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-q0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ku(i,t,e){return new $r(i,{minFilter:Jn,generateMipmaps:t,type:Kn,colorSpace:wr,depthBuffer:e})}function Kr(i,t,e){return new dn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:pn,blending:gs,depthTest:!1,depthWrite:!1})}function J0(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function $0(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mf}},`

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
	`)}function K0(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function Qu(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===yo||u===Mo)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let M=new $r(x.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,x=u===yo||u===Mo,M=u===_s||u===tr;if(x||M){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new cl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let T=h.image;return x&&T&&T.height>0||M&&T&&l(T)?(n===null&&(n=new cl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,u){return u===yo?h.mapping=_s:u===Mo&&(h.mapping=tr),h}function l(h){let u=0,x=6;for(let M=0;M<x;M++)h[M]!==void 0&&u++;return u===x}function c(h){let u=h.target;u.removeEventListener("dispose",c);let x=t.get(u);x!==void 0&&(t.delete(u),x.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let x=e.get(u);x!==void 0&&(e.delete(u),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function j0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Sr("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(x){let M=x.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(x){let M=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let T=M!==null?M.array.length:m.array.length/3-1,F=m.count>=65535?us:hs,w=new F(Math.ceil(T/3)*6,1),P=w.array;if(M!==null){let p=M.array;g=M.version;for(let y=0,O=0;y<T;y+=3){let E=p[y+0],R=p[y+1],N=p[y+2];P[O++]=E,P[O++]=R,P[O++]=R,P[O++]=N,P[O++]=N,P[O++]=E}}else{g=m.version;for(let p=0,y=0;p<T;p+=3){let O=p+0,E=p+1,R=p+2;P[y++]=O,P[y++]=E,P[y++]=E,P[y++]=R,P[y++]=R,P[y++]=O}}w.version=g;let _=r.get(x);_&&t.remove(_),r.set(x,w)}function h(x){let M=r.get(x);if(M){let m=x.index;m!==null&&M.version<m.version&&d(x)}else d(x);return r.get(x)}function u(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function eg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,d*a,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let M=0;for(let m=0;m<u;m++)M+=h[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let O=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",O)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],F=0;u===!0&&(F=1),x===!0&&(F=2),M===!0&&(F=3);let w=o.attributes.position.count*F,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*P*4*d),p=new Ar(_,w,P,d);p.type=Hn,p.needsUpdate=!0;let y=F*4;for(let E=0;E<d;E++){let R=m[E],N=g[E],b=T[E],C=w*P*4*E;for(let z=0;z<R.count;z++){let G=z*y;u===!0&&(s.fromBufferAttribute(R,z),_[C+G+0]=s.x,_[C+G+1]=s.y,_[C+G+2]=s.z,_[C+G+3]=0),x===!0&&(s.fromBufferAttribute(N,z),_[C+G+4]=s.x,_[C+G+5]=s.y,_[C+G+6]=s.z,_[C+G+7]=0),M===!0&&(s.fromBufferAttribute(b,z),_[C+G+8]=s.x,_[C+G+9]=s.y,_[C+G+10]=s.z,_[C+G+11]=b.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new ie(w,P)},n.set(o,h),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let M=0;M<c.length;M++)u+=c[M];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function sg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var rg={[gc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[Mc]:"AGX_TONE_MAPPING",[Sc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function ag(i,t,e,n,s,r){let a=new un(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new fn;f.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let d=new no({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(f,d),u=new ps(-1,1,1,-1,0,1),x=null,M=null,m=!1,g,T=null,F=[],w=!1;this.setSize=function(P,_){a.setSize(P,_),o!==null&&o.setSize(P,_),l!==null&&l.setSize(P,_);for(let p=0;p<F.length;p++){let y=F[p];y.setSize&&y.setSize(P,_)}},this.setEffects=function(P){F=P,w=F.length>0&&F[0].isRenderPass===!0;let _=a.width,p=a.height;F.length>0&&o===null&&(o=new un(_,p,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new un(_,p,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&F.some(O=>O.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ei(_,p),r===!0&&(c.format=Ti,c.type=vs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let O=0;O<F.length;O++){let E=F[O];E.setSize&&E.setSize(_,p),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(P,_){if(m||P.toneMapping===kn&&F.length===0)return!1;if(T=_,_!==null){let p=_.width,y=_.height;(a.width!==p||a.height!==y)&&this.setSize(p,y)}return w===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=kn,!0},this.hasRenderPass=function(){return w},this.end=function(P,_){P.toneMapping=g,m=!0;let p=a,y=o;for(let O=0;O<F.length;O++){let E=F[O];E.enabled!==!1&&(E.render(P,y,p,_),E.needsSwap!==!1&&(p=y,y=y===o?l:o))}if(x!==P.outputColorSpace||M!==P.toneMapping){x=P.outputColorSpace,M=P.toneMapping,d.defines={},he.getTransfer(x)===ye&&(d.defines.SRGB_TRANSFER="");let O=rg[M];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=p.texture,P.setRenderTarget(T),P.render(h,u),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}var Sf=new Mn,bf=new Ei(1,1),wf=new Pr(1),Ef=new Ar,Tf=new to,Af=new Ir,tf=[],ef=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=ef[t];e===void 0&&(e=new Int32Array(t),ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),qe(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),qe(e,n)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),qe(e,n)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function fl(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(bf):r=Sf,e.setTexture2D(t||r,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tf,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(wf):r=Af,e.setTextureCube(t||r,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ef,s)}function Tg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Ag(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lg(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ng(i,t){i.uniform1iv(this.addr,t)}function Ug(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Bg(i,t){i.uniform1uiv(this.addr,t)}function zg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Hg(i,t){i.uniform4uiv(this.addr,t)}function Gg(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(bf):a=Sf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,r[a])}function Wg(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(wf):a=Af;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Xg(i,t,e){let n=this.cache,s=t.length,r=ul(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ef,r[a])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tg(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function af(i,t){i.seq.push(t),i.map[t.id]=t}function Yg(i,t,e){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),a=Xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){af(e,c===void 0?new Yc(o,i,t):new Zc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Jc(o),af(e,d)),e=d}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zg=37297,Jg=0;function $g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var lf=new Qt;function Kg(i){he._getMatrix(lf,he.workingColorSpace,i);let t=`mat3( ${lf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),o)}else return r}function Qg(i,t){let e=Kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jg={[gc]:"Linear",[xc]:"Reinhard",[_c]:"Cineon",[vc]:"ACESFilmic",[Mc]:"AgX",[Sc]:"Neutral",[yc]:"Custom"};function tx(i,t){let e=jg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new nt;function ex(){he.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Jr(i){return i!==""}function hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(rx,ax)}function ax(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(ox,lx)}function lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cx={[ms]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function hx(i){return cx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[tr]:"ENVMAP_MODE_REFRACTION"};function fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dx={[vo]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dx[i.combine]||"ENVMAP_BLENDING_NONE"}function mx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=fx(e),d=px(e),h=nx(e),u=ix(r),x=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(M=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?se.tonemapping_pars_fragment:"",e.toneMapping!==kn?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=$c(a),a=hf(a,e),a=uf(a,e),o=$c(o),o=hf(o,e),o=uf(o,e),a=ff(a),o=ff(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=g+M+a,F=g+m+o,w=of(s,s.VERTEX_SHADER,T),P=of(s,s.FRAGMENT_SHADER,F);s.attachShader(x,w),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(E){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(w)||"",b=s.getShaderInfoLog(P)||"",C=R.trim(),z=N.trim(),G=b.trim(),q=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,P);else{let X=cf(s,w,"vertex"),tt=cf(s,P,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+X+`
`+tt)}else C!==""?$t("WebGLProgram: Program Info Log:",C):(z===""||G==="")&&(rt=!1);rt&&(E.diagnostics={runnable:q,programLog:C,vertexShader:{log:z,prefix:M},fragmentShader:{log:G,prefix:m}})}s.deleteShader(w),s.deleteShader(P),p=new ir(s,x),y=sx(s,x)}let p;this.getUniforms=function(){return p===void 0&&_(this),p};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Zg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=P,this}var gx=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qc(t),e.set(t,n)),n}},Qc=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(i){return i===Ki||i===Xr||i===qr}function _x(i,t,e,n,s,r){let a=new Zs,o=new Kc,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,y,O,E,R,N){let b=E.fog,C=R.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=t.get(p.envMap||z,G),rt=h[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&$t("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=tt!==void 0?tt.length:0,ft=0;C.morphAttributes.position!==void 0&&(ft=1),C.morphAttributes.normal!==void 0&&(ft=2),C.morphAttributes.color!==void 0&&(ft=3);let yt,$,dt,wt;if(rt){let _t=fi[rt];yt=_t.vertexShader,$=_t.fragmentShader}else{yt=p.vertexShader,$=p.fragmentShader;let _t=o.getVertexShaderStage(p),ge=o.getFragmentShaderStage(p);o.update(p,_t,ge),dt=_t.id,wt=ge.id}let Ot=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Xt=R.isInstancedMesh===!0,Ee=R.isBatchedMesh===!0,Pt=!!p.map,ne=!!p.matcap,fe=!!q,Yt=fe&&q.isPMREMTexture===!0,Se=!!p.aoMap,Te=!!p.lightMap,ze=!!p.bumpMap&&p.wireframe===!1,J=!!p.normalMap,et=!!p.displacementMap,lt=!!p.emissiveMap,Ht=!!p.metalnessMap,W=!!p.roughnessMap,Jt=p.anisotropy>0,B=p.clearcoat>0,ae=p.diffuseRoughness>0,Ut=p.dispersion>0,ee=p.retroreflectivity>0,pt=p.iridescence>0,Lt=p.sheen>0,Rt=p.transmission>0,Dt=Jt&&!!p.anisotropyMap,A=B&&!!p.clearcoatMap,v=B&&!!p.clearcoatNormalMap,K=B&&!!p.clearcoatRoughnessMap,mt=ae&&!!p.diffuseRoughnessMap,ht=pt&&!!p.iridescenceMap,gt=pt&&!!p.iridescenceThicknessMap,Mt=Lt&&!!p.sheenColorMap,at=Lt&&!!p.sheenRoughnessMap,ot=!!p.specularMap,vt=!!p.specularColorMap,H=!!p.specularIntensityMap,k=Rt&&!!p.transmissionMap,U=Rt&&!!p.thicknessMap,L=!!p.gradientMap,D=!!p.alphaMap,Z=p.alphaTest>0,ut=!!p.alphaHash,Et=!!p.extensions,ct=kn;p.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ct=i.toneMapping);let It=Yt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,qt={shaderID:rt,shaderType:p.type,shaderName:p.name,vertexShader:yt,fragmentShader:$,defines:p.defines,customVertexShaderID:dt,customFragmentShaderID:wt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&R._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&R.instanceColor!==null,instancingMorph:Xt&&R.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:ne,envMap:fe,envMapMode:fe&&q.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?It.length-1:null,envMapSize:Yt?It[0].width:null,aoMap:Se,lightMap:Te,bumpMap:ze,normalMap:J,displacementMap:et,emissiveMap:lt,normalMapObjectSpace:J&&p.normalMapType===Du,normalMapTangentSpace:J&&p.normalMapType===al,packedNormalMap:J&&p.normalMapType===al&&xx(p.normalMap.format),metalnessMap:Ht,roughnessMap:W,anisotropy:Jt,anisotropyMap:Dt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:K,diffuseRoughness:ae,diffuseRoughnessMap:mt,dispersion:Ut,retroreflection:ee,iridescence:pt,iridescenceMap:ht,iridescenceThicknessMap:gt,sheen:Lt,sheenColorMap:Mt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:vt,specularIntensityMap:H,transmission:Rt,transmissionMap:k,thicknessMap:U,gradientMap:L,opaque:p.transparent===!1&&p.blending===js&&p.alphaToCoverage===!1,alphaMap:D,alphaTest:Z,alphaHash:ut,combine:p.combine,mapUv:Pt&&u(p.map.channel),aoMapUv:Se&&u(p.aoMap.channel),lightMapUv:Te&&u(p.lightMap.channel),bumpMapUv:ze&&u(p.bumpMap.channel),normalMapUv:J&&u(p.normalMap.channel),displacementMapUv:et&&u(p.displacementMap.channel),emissiveMapUv:lt&&u(p.emissiveMap.channel),metalnessMapUv:Ht&&u(p.metalnessMap.channel),roughnessMapUv:W&&u(p.roughnessMap.channel),anisotropyMapUv:Dt&&u(p.anisotropyMap.channel),clearcoatMapUv:A&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(p.sheenRoughnessMap.channel),specularMapUv:ot&&u(p.specularMap.channel),specularColorMapUv:vt&&u(p.specularColorMap.channel),specularIntensityMapUv:H&&u(p.specularIntensityMap.channel),transmissionMapUv:k&&u(p.transmissionMap.channel),thicknessMapUv:U&&u(p.thicknessMap.channel),alphaMapUv:D&&u(p.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(J||Jt),vertexNormals:!!C.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(Pt||D),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||C.attributes.normal===void 0&&J===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ft,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&he.getTransfer(p.map.colorSpace)===ye,decodeVideoTextureEmissive:lt&&p.emissiveMap.isVideoTexture===!0&&he.getTransfer(p.emissiveMap.colorSpace)===ye,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===hi,flipSided:p.side===pn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Et&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function M(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let O in p.defines)y.push(O),y.push(p.defines[O]);return p.isRawShaderMaterial===!1&&(m(y,p),g(y,p),y.push(i.outputColorSpace)),y.push(p.customProgramCacheKey),y.join()}function m(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbes),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let y=h[p.type],O;if(y){let E=fi[y];O=Yu.clone(E.uniforms)}else O=p.uniforms;return O}function F(p,y){let O=f.get(y);return O!==void 0?++O.usedTimes:(O=new mx(i,y,p,s),c.push(O),f.set(y,O)),O}function w(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function _(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:T,acquireProgram:F,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:_}}function vx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,x,M,m,g){let T=i[t];return T===void 0?(T={id:h.id,object:h,geometry:u,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:g},i[t]=T):(T.id=h.id,T.object=h,T.geometry=u,T.material=x,T.materialVariant=a(h),T.groupOrder=M,T.renderOrder=h.renderOrder,T.z=m,T.group=g),t++,T}function l(h,u,x,M,m,g,T){T.reversedDepth===!0&&(m=-m);let F=o(h,u,x,M,m,g);x.transmission>0?n.push(F):x.transparent===!0?s.push(F):e.push(F)}function c(h,u,x,M,m,g){let T=o(h,u,x,M,m,g);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):e.unshift(T)}function f(h,u){e.length>1&&e.sort(h||yx),n.length>1&&n.sort(u||pf),s.length>1&&s.sort(u||pf)}function d(){for(let h=t,u=i.length;h<u;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new mf,i.set(n,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new jt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wx=0;function Ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tx(i){let t=new Sx,e=bx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let s=new nt,r=new xe,a=new xe;function o(c){let f=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,x=0,M=0,m=0,g=0,T=0,F=0,w=0,P=0,_=0,p=0,y=0,O=0,E=0;c.sort(Ex);for(let N=0,b=c.length;N<b;N++){let C=c[N],z=C.color,G=C.intensity,q=C.distance,rt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ki?rt=C.shadow.map.texture:rt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=z.r*G,d+=z.g*G,h+=z.b*G;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],G);E++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,it=e.get(C);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[x]=it,n.sunShadowMap[x]=rt;let ft=tt.getViewportCount();for(let yt=0;yt<ft;yt++)n.sunShadowMatrix[M+yt]=tt.getMatrix(yt),n.sunShadowCascade[M+yt]=tt._cascadeData[yt];M+=ft,x++}n.sun[u]=X,u++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,it=e.get(C);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=C.shadow.matrix,P++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(z).multiplyScalar(G),X.distance=q,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[T]=X;let tt=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,tt.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[T]=tt.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,n.spotShadow[T]=it,n.spotShadowMap[T]=rt,p++}T++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(z).multiplyScalar(G),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[F]=X,F++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let tt=C.shadow,it=e.get(C);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(G),X.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[w]=X,w++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==T||R.rectAreaLength!==F||R.hemiLength!==w||R.numSunShadows!==x||R.numDirectionalShadows!==P||R.numPointShadows!==_||R.numSpotShadows!==p||R.numSpotMaps!==y||R.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=m,n.spot.length=T,n.rectArea.length=F,n.point.length=g,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-O,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=E,R.sunLength=u,R.directionalLength=m,R.pointLength=g,R.spotLength=T,R.rectAreaLength=F,R.hemiLength=w,R.numSunShadows=x,R.numDirectionalShadows=P,R.numPointShadows=_,R.numSpotShadows=p,R.numSpotMaps=y,R.numLightProbes=E,n.version=wx++)}function l(c,f){let d=0,h=0,u=0,x=0,M=0,m=0,g=f.matrixWorldInverse;for(let T=0,F=c.length;T<F;T++){let w=c[T];if(w.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),h++}else if(w.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let P=n.point[u];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),u++}else if(w.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function gf(i){let t=new Tx(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gf(i),t.set(s,[o])):r>=a.length?(o=new gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`,Ix=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],Px=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],xf=new xe,Zr=new nt,qc=new nt;function Lx(i,t,e){let n=new Wi,s=new ie,r=new ie,a=new Ie,o=new io,l=new so,c={},f=e.maxTextureSize,d={[$i]:pn,[pn]:$i,[hi]:hi},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let x=new fn;x.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Oe(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(_,p,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===hu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let O=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let b=g!==this.type;b&&p.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=_.length;C<z;C++){let G=_[C],q=G.shadow;if(q===void 0){$t("WebGLShadowMap:",G,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let rt=q.getFrameExtents();s.multiply(rt),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/rt.x),s.x=r.x*rt.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/rt.y),s.y=r.y*rt.y,q.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||b===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Qs){if(G.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new un(s.x,s.y,{format:Ki,type:Kn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),q.map.texture.name=G.name+".shadowMap",q.map.depthTexture=new Ei(s.x,s.y,Hn),q.map.depthTexture.name=G.name+".shadowMapDepth",q.map.depthTexture.format=wi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge}else G.isPointLight?(q.map=new $r(s.x),q.map.depthTexture=new Pr(s.x,$n)):(q.map=new un(s.x,s.y),q.map.depthTexture=new Ei(s.x,s.y,$n)),q.map.depthTexture.name=G.name+".shadowMap",q.map.depthTexture.format=wi,this.type===ms?(q.map.depthTexture.compareFunction=X?Pc:Ic,q.map.depthTexture.minFilter=Je,q.map.depthTexture.magFilter=Je):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ge,q.map.depthTexture.magFilter=Ge);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let tt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();G.isPointLight!==!0&&q.updateMatrices(G,y);let it=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let ft=0;ft<tt;ft++){let yt=q.getCamera(ft);if(G.isPointLight){let $=q.camera,dt=q.matrix,wt=G.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Zr.setFromMatrixPosition(G.matrixWorld),$.position.copy(Zr),qc.copy($.position),qc.add(Ix[ft]),$.up.copy(Px[ft]),$.lookAt(qc),$.updateMatrixWorld(),dt.makeTranslation(-Zr.x,-Zr.y,-Zr.z),xf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(xf,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(q.map),i.clear());let $=q.getViewport(ft);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=q.getFrustum(ft),w(p,y,yt,G,it,this.type)}q.isPointLightShadow!==!0&&this.type===Qs&&T(q,y),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(O,E,R)};function T(_,p){let y=t.update(M);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null?_.mapPass=new un(s.x,s.y,{format:Ki,type:Kn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,M,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(p,null,y,u,M,null)}function F(_,p,y,O){let E=null,R=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)E=R;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let N=E.uuid,b=p.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let z=C[b];z===void 0&&(z=E.clone(),C[b]=z,p.addEventListener("dispose",P)),E=z}if(E.visible=p.visible,E.wireframe=p.wireframe,O===Qs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:d[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=y}return E}function w(_,p,y,O,E,R){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===Qs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let C=t.update(_),z=_.material;if(Array.isArray(z)){let G=C.groups;for(let q=0,rt=G.length;q<rt;q++){let X=G[q],tt=z[X.materialIndex];if(tt&&tt.visible){let it=F(_,tt,O,R);_.onBeforeShadow(i,_,p,y,C,it,X),i.renderBufferDirect(y,null,C,it,_,X),_.onAfterShadow(i,_,p,y,C,it,X)}}}else if(z.visible){let G=F(_,z,O,R);_.onBeforeShadow(i,_,p,y,C,G,null),i.renderBufferDirect(y,null,C,G,_,null),_.onAfterShadow(i,_,p,y,C,G,null)}}let b=_.children;for(let C=0,z=b.length;C<z;C++)w(b[C],p,y,O,E,R)}function P(_){_.target.removeEventListener("dispose",P);for(let y in c){let O=c[y],E=_.target.uuid;E in O&&(O[E].dispose(),delete O[E])}}}function Dx(i,t){function e(){let H=!1,k=new Ie,U=null,L=new Ie(0,0,0,0);return{setMask:function(D){U!==D&&!H&&(i.colorMask(D,D,D,D),U=D)},setLocked:function(D){H=D},setClear:function(D,Z,ut,Et,ct){ct===!0&&(D*=Et,Z*=Et,ut*=Et),k.set(D,Z,ut,Et),L.equals(k)===!1&&(i.clearColor(D,Z,ut,Et),L.copy(k))},reset:function(){H=!1,U=null,L.set(-1,0,0,0)}}}function n(){let H=!1,k=!1,U=null,L=null,D=null;return{setReversed:function(Z){if(k!==Z){let ut=t.get("EXT_clip_control");Z?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),k=Z;let Et=D;D=null,this.setClear(Et)}},getReversed:function(){return k},setTest:function(Z){Z?xt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Z){U!==Z&&!H&&(i.depthMask(Z),U=Z)},setFunc:function(Z){if(k&&(Z=Wu[Z]),L!==Z){switch(Z){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}L=Z}},setLocked:function(Z){H=Z},setClear:function(Z){D!==Z&&(D=Z,k&&(Z=1-Z),i.clearDepth(Z))},reset:function(){H=!1,U=null,L=null,D=null,k=!1}}}function s(){let H=!1,k=null,U=null,L=null,D=null,Z=null,ut=null,Et=null,ct=null;return{setTest:function(It){H||(It?xt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(It){k!==It&&!H&&(i.stencilMask(It),k=It)},setFunc:function(It,qt,_t){(U!==It||L!==qt||D!==_t)&&(i.stencilFunc(It,qt,_t),U=It,L=qt,D=_t)},setOp:function(It,qt,_t){(Z!==It||ut!==qt||Et!==_t)&&(i.stencilOp(It,qt,_t),Z=It,ut=qt,Et=_t)},setLocked:function(It){H=It},setClear:function(It){ct!==It&&(i.clearStencil(It),ct=It)},reset:function(){H=!1,k=null,U=null,L=null,D=null,Z=null,ut=null,Et=null,ct=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,x=[],M=null,m=!1,g=null,T=null,F=null,w=null,P=null,_=null,p=null,y=new jt(0,0,0),O=0,E=!1,R=null,N=null,b=null,C=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,rt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=rt>=1):X.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=rt>=2);let tt=null,it={},ft=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),$=new Ie().fromArray(ft),dt=new Ie().fromArray(yt);function wt(H,k,U,L){let D=new Uint8Array(4),Z=i.createTexture();i.bindTexture(H,Z),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ut=0;ut<U;ut++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,L,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(k+ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return Z}let Ot={};Ot[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Ws),ze(!1),J(hc),xt(i.CULL_FACE),Se(gs);function xt(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Xt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Ee(H,k){return h[H]!==k?(i.bindFramebuffer(H,k),h[H]=k,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=k),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=k),!0):!1}function Pt(H,k){let U=x,L=!1;if(H){U=u.get(k),U===void 0&&(U=[],u.set(k,U));let D=H.textures;if(U.length!==D.length||U[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ut=D.length;Z<ut;Z++)U[Z]=i.COLOR_ATTACHMENT0+Z;U.length=D.length,L=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,L=!0);L&&i.drawBuffers(U)}function ne(H){return M!==H?(i.useProgram(H),M=H,!0):!1}let fe={[xs]:i.FUNC_ADD,[fu]:i.FUNC_SUBTRACT,[du]:i.FUNC_REVERSE_SUBTRACT};fe[pu]=i.MIN,fe[mu]=i.MAX;let Yt={[gu]:i.ZERO,[xu]:i.ONE,[_u]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[yu]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Au]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(H,k,U,L,D,Z,ut,Et,ct,It){if(H===gs){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(xt(i.BLEND),m=!0),H!==uu){if(H!==g||It!==E){if((T!==xs||P!==xs)&&(i.blendEquation(i.FUNC_ADD),T=xs,P=xs),It)switch(H){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",H);break}else switch(H){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",H);break}F=null,w=null,_=null,p=null,y.set(0,0,0),O=0,g=H,E=It}return}D=D||k,Z=Z||U,ut=ut||L,(k!==T||D!==P)&&(i.blendEquationSeparate(fe[k],fe[D]),T=k,P=D),(U!==F||L!==w||Z!==_||ut!==p)&&(i.blendFuncSeparate(Yt[U],Yt[L],Yt[Z],Yt[ut]),F=U,w=L,_=Z,p=ut),(Et.equals(y)===!1||ct!==O)&&(i.blendColor(Et.r,Et.g,Et.b,ct),y.copy(Et),O=ct),g=H,E=!1}function Te(H,k){H.side===hi?Xt(i.CULL_FACE):xt(i.CULL_FACE);let U=H.side===pn;k&&(U=!U),ze(U),H.blending===js&&H.transparent===!1?Se(gs):Se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let L=H.stencilWrite;o.setTest(L),L&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),lt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(H){R!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),R=H)}function J(H){H!==lu?(xt(i.CULL_FACE),H!==N&&(H===hc?i.cullFace(i.BACK):H===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),N=H}function et(H){H!==b&&(q&&i.lineWidth(H),b=H)}function lt(H,k,U){H?(xt(i.POLYGON_OFFSET_FILL),(C!==k||z!==U)&&(C=k,z=U,a.getReversed()&&(k=-k,U=-U),i.polygonOffset(k,U))):Xt(i.POLYGON_OFFSET_FILL)}function Ht(H){H?xt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function W(H){H===void 0&&(H=i.TEXTURE0+G-1),tt!==H&&(i.activeTexture(H),tt=H)}function Jt(H,k,U){U===void 0&&(tt===null?U=i.TEXTURE0+G-1:U=tt);let L=it[U];L===void 0&&(L={type:void 0,texture:void 0},it[U]=L),(L.type!==H||L.texture!==k)&&(tt!==U&&(i.activeTexture(U),tt=U),i.bindTexture(H,k||Ot[H]),L.type=H,L.texture=k)}function B(){let H=it[tt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function ee(){try{i.texSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function pt(){try{i.texSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function Dt(){try{i.texStorage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function A(){try{i.texStorage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function v(){try{i.texImage2D(...arguments)}catch(H){Kt("WebGLState:",H)}}function K(){try{i.texImage3D(...arguments)}catch(H){Kt("WebGLState:",H)}}function mt(H){return d[H]!==void 0?d[H]:i.getParameter(H)}function ht(H,k){d[H]!==k&&(i.pixelStorei(H,k),d[H]=k)}function gt(H){$.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),$.copy(H))}function Mt(H){dt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),dt.copy(H))}function at(H,k){let U=c.get(k);U===void 0&&(U=new WeakMap,c.set(k,U));let L=U.get(H);L===void 0&&(L=i.getUniformBlockIndex(k,H.name),i.uniformBlockBinding(k,L,L),U.set(H,L))}function ot(H,k,U){let D=c.get(k).get(H);l[D]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,D,U),l[D]=U)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},tt=null,it={},h={},l={},u=new WeakMap,x=[],M=null,m=!1,g=null,T=null,F=null,w=null,P=null,_=null,p=null,y=new jt(0,0,0),O=0,E=!1,R=null,N=null,b=null,C=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Xt,bindFramebuffer:Ee,drawBuffers:Pt,useProgram:ne,setBlending:Se,setMaterial:Te,setFlipSided:ze,setCullFace:J,setLineWidth:et,setPolygonOffset:lt,setScissorTest:Ht,activeTexture:W,bindTexture:Jt,unbindTexture:B,compressedTexImage2D:ae,compressedTexImage3D:Ut,texImage2D:v,texImage3D:K,pixelStorei:ht,getParameter:mt,updateUBOMapping:at,uniformBlockBinding:ot,texStorage2D:Dt,texStorage3D:A,texSubImage2D:ee,texSubImage3D:pt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Rt,scissor:gt,viewport:Mt,reset:vt}}function Nx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,f=new WeakMap,d=new Set,h,u=new WeakMap,x=new Set,M=new FinalizationRegistry(A=>x.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return m?new OffscreenCanvas(A,v):Tr("canvas")}function T(A,v,K){let mt=1,ht=Dt(A);if((ht.width>K||ht.height>K)&&(mt=K/Math.max(ht.width,ht.height)),mt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(mt*ht.width),Mt=Math.floor(mt*ht.height);h===void 0&&(h=g(gt,Mt));let at=v?g(gt,Mt):h;return at.width=gt,at.height=Mt,at.getContext("2d").drawImage(A,0,0,gt,Mt),$t("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+gt+"x"+Mt+")."),at}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),A;return A}function F(A){return A.generateMipmaps}function w(A){i.generateMipmap(A)}function P(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,v,K,mt,ht,gt=!1){if(A!==null){if(i[A]!==void 0)return i[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;mt&&(Mt=t.get("EXT_texture_norm16"),Mt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=v;if(v===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8),K===i.UNSIGNED_SHORT&&Mt&&(at=Mt.R16_EXT),K===i.SHORT&&Mt&&(at=Mt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),v===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8),K===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RG16_EXT),K===i.SHORT&&Mt&&(at=Mt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RGB16_EXT),K===i.SHORT&&Mt&&(at=Mt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),v===i.RGBA){let ot=gt?Er:he.getTransfer(ht);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=ot===ye?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Mt&&(at=Mt.RGBA16_EXT),K===i.SHORT&&Mt&&(at=Mt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function p(A,v){let K;return A?v===null||v===$n||v===vs?K=i.DEPTH24_STENCIL8:v===Hn?K=i.DEPTH32F_STENCIL8:v===er&&(K=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$n||v===vs?K=i.DEPTH_COMPONENT24:v===Hn?K=i.DEPTH_COMPONENT32F:v===er&&(K=i.DEPTH_COMPONENT16),K}function y(A,v){return F(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ge&&A.minFilter!==Je?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function O(A){let v=new WeakRef(A);n.get(A).__ref=v,x.add(v),M.register(A,v,v)}function E(A){let v=n.get(A).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function R(A){b(A.target)}function N(A){C(A.target)}function b(A){A.removeEventListener("dispose",R),E(A),G(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&d.delete(A)}function C(A){A.removeEventListener("dispose",N),E(A),rt(A)}function z(){for(let A of x){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):b(v))}x.clear(),d.clear()}function G(A){let v=n.get(A);if(v.__webglInit===void 0)return;let K=A.source,mt=u.get(K);if(mt){let ht=mt[v.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&q(A),Object.keys(mt).length===0&&u.delete(K)}n.remove(A)}function q(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let K=A.source,mt=u.get(K);delete mt[v.__cacheKey],a.memory.textures--}function rt(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let K=A.depthTexture;if(K&&K.renderTarget===A&&b(K),A.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(v.__webglFramebuffer[ht]))for(let gt=0;gt<v.__webglFramebuffer[ht].length;gt++)i.deleteFramebuffer(v.__webglFramebuffer[ht][gt]);else i.deleteFramebuffer(v.__webglFramebuffer[ht]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ht])}else{if(Array.isArray(v.__webglFramebuffer))for(let ht=0;ht<v.__webglFramebuffer.length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[ht]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ht=0;ht<v.__webglColorRenderbuffer.length;ht++)v.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ht]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let mt=A.textures;for(let ht=0,gt=mt.length;ht<gt;ht++){let Mt=n.get(mt[ht]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(mt[ht])}n.remove(A)}let X=0;function tt(){X=0}function it(){return X}function ft(A){X=A}function yt(){let A=X;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function dt(A,v){let K=n.get(A);if(A.isVideoTexture&&Lt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&K.__version!==A.version){let mt=A.image;if(mt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(K,A,v);return}}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function wt(A,v){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Te(K,A,v);return}else A.isExternalTexture&&(K.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function Ot(A,v){let K=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&K.__version!==A.version){Te(K,A,v);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function xt(A,v){let K=n.get(A);if(A.version>0&&K.__version!==A.version){ze(K,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let Xt={[Za]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},Ee={[Ge]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Pt={[Uu]:i.NEVER,[Lc]:i.ALWAYS,[Fu]:i.LESS,[Ic]:i.LEQUAL,[Ou]:i.EQUAL,[Pc]:i.GEQUAL,[Bu]:i.GREATER,[zu]:i.NOTEQUAL};function ne(A,v){if(v.type===Hn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Je||v.magFilter===So||v.magFilter===kr||v.magFilter===Jn||v.minFilter===Je||v.minFilter===So||v.minFilter===kr||v.minFilter===Jn)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Xt[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Xt[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Xt[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ee[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ee[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ge||v.minFilter!==kr&&v.minFilter!==Jn||v.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function fe(A,v){let K=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",R),O(v));let mt=v.source,ht=u.get(mt);ht===void 0&&(ht={},u.set(mt,ht));let gt=$(v);if(gt!==A.__cacheKey){ht[gt]===void 0&&(ht[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ht[gt].usedTimes++;let Mt=ht[A.__cacheKey];Mt!==void 0&&(ht[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&q(v)),A.__cacheKey=gt,A.__webglTexture=ht[gt].texture}return K}function Yt(A,v,K){return Math.floor(Math.floor(A/K)/v)}function Se(A,v,K,mt){let gt=A.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,mt,v.data);else{gt.sort((H,k)=>H.start-k.start);let Mt=0;for(let H=1;H<gt.length;H++){let k=gt[Mt],U=gt[H],L=k.start+k.count,D=Yt(U.start,v.width,4),Z=Yt(k.start,v.width,4);U.start<=L+1&&D===Z&&Yt(U.start+U.count-1,v.width,4)===D?k.count=Math.max(k.count,U.start+U.count-k.start):(++Mt,gt[Mt]=U)}gt.length=Mt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let H=0,k=gt.length;H<k;H++){let U=gt[H],L=Math.floor(U.start/4),D=Math.ceil(U.count/4),Z=L%v.width,ut=Math.floor(L/v.width),Et=D,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,Z,ut,Et,ct,K,mt,v.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Te(A,v,K){let mt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(mt=i.TEXTURE_3D);let ht=fe(A,v),gt=v.source;e.bindTexture(mt,A.__webglTexture,i.TEXTURE0+K);let Mt=n.get(gt);if(gt.version!==Mt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ct=he.getPrimaries(he.workingColorSpace),It=v.colorSpace===Ai?null:he.getPrimaries(v.colorSpace),qt=v.colorSpace===Ai||ct===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ot=T(v.image,!1,s.maxTextureSize);ot=Rt(v,ot);let vt=r.convert(v.format,v.colorSpace),H=r.convert(v.type),k=_(v.internalFormat,vt,H,v.normalized,v.colorSpace,v.isVideoTexture);ne(mt,v);let U,L=v.mipmaps,D=v.isVideoTexture!==!0,Z=Mt.__version===void 0||ht===!0,ut=gt.dataReady,Et=y(v,ot);if(v.isDepthTexture)k=p(v.format===Ti,v.type),Z&&(D?e.texStorage2D(i.TEXTURE_2D,1,k,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,k,ot.width,ot.height,0,vt,H,null));else if(v.isDataTexture)if(L.length>0){D&&Z&&e.texStorage2D(i.TEXTURE_2D,Et,k,L[0].width,L[0].height);for(let ct=0,It=L.length;ct<It;ct++)U=L[ct],D?ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,U.width,U.height,vt,H,U.data):e.texImage2D(i.TEXTURE_2D,ct,k,U.width,U.height,0,vt,H,U.data);v.generateMipmaps=!1}else D?(Z&&e.texStorage2D(i.TEXTURE_2D,Et,k,ot.width,ot.height),ut&&Se(v,ot,vt,H)):e.texImage2D(i.TEXTURE_2D,0,k,ot.width,ot.height,0,vt,H,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,k,L[0].width,L[0].height,ot.depth);for(let ct=0,It=L.length;ct<It;ct++)if(U=L[ct],v.format!==Ln)if(vt!==null)if(D){if(ut)if(v.layerUpdates.size>0){let qt=zc(U.width,U.height,v.format,v.type);for(let _t of v.layerUpdates){let ge=U.data.subarray(_t*qt/U.data.BYTES_PER_ELEMENT,(_t+1)*qt/U.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,_t,U.width,U.height,1,vt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,U.width,U.height,ot.depth,vt,U.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,k,U.width,U.height,ot.depth,0,U.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,U.width,U.height,ot.depth,vt,H,U.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,k,U.width,U.height,ot.depth,0,vt,H,U.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{D&&Z&&e.texStorage2D(i.TEXTURE_2D,Et,k,L[0].width,L[0].height);for(let ct=0,It=L.length;ct<It;ct++)U=L[ct],v.format!==Ln?vt!==null?D?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,U.width,U.height,vt,U.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,k,U.width,U.height,0,U.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,U.width,U.height,vt,H,U.data):e.texImage2D(i.TEXTURE_2D,ct,k,U.width,U.height,0,vt,H,U.data)}else if(v.isDataArrayTexture)if(D){if(Z&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,k,ot.width,ot.height,ot.depth),ut)if(v.layerUpdates.size>0){let ct=zc(ot.width,ot.height,v.format,v.type);for(let It of v.layerUpdates){let qt=ot.data.subarray(It*ct/ot.data.BYTES_PER_ELEMENT,(It+1)*ct/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,ot.width,ot.height,1,vt,H,qt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,H,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ot.width,ot.height,ot.depth,0,vt,H,ot.data);else if(v.isData3DTexture)D?(Z&&e.texStorage3D(i.TEXTURE_3D,Et,k,ot.width,ot.height,ot.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,H,ot.data)):e.texImage3D(i.TEXTURE_3D,0,k,ot.width,ot.height,ot.depth,0,vt,H,ot.data);else if(v.isFramebufferTexture){if(Z)if(D)e.texStorage2D(i.TEXTURE_2D,Et,k,ot.width,ot.height);else{let ct=ot.width,It=ot.height;for(let qt=0;qt<Et;qt++)e.texImage2D(i.TEXTURE_2D,qt,k,ct,It,0,vt,H,null),ct>>=1,It>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),ot.parentNode!==ct){ct.appendChild(ot),d.add(v),ct.onpaint=It=>{let qt=It.changedElements;for(let _t of d)qt.includes(_t.image)&&(_t.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let qt=i.RGBA,_t=i.RGBA,ge=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,_t,ge,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(L.length>0){if(D&&Z){let ct=Dt(L[0]);e.texStorage2D(i.TEXTURE_2D,Et,k,ct.width,ct.height)}for(let ct=0,It=L.length;ct<It;ct++)U=L[ct],D?ut&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,H,U):e.texImage2D(i.TEXTURE_2D,ct,k,vt,H,U);v.generateMipmaps=!1}else if(D){if(Z){let ct=Dt(ot);e.texStorage2D(i.TEXTURE_2D,Et,k,ct.width,ct.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,H,ot)}else e.texImage2D(i.TEXTURE_2D,0,k,vt,H,ot);F(v)&&v.mipmapsAutoUpdate===!0&&w(mt),Mt.__version=gt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ze(A,v,K){if(v.image.length!==6)return;let mt=fe(A,v),ht=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+K);let gt=n.get(ht);if(ht.version!==gt.__version||mt===!0){e.activeTexture(i.TEXTURE0+K);let Mt=he.getPrimaries(he.workingColorSpace),at=v.colorSpace===Ai?null:he.getPrimaries(v.colorSpace),ot=v.colorSpace===Ai||Mt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,H=v.image[0]&&v.image[0].isDataTexture,k=[];for(let _t=0;_t<6;_t++)!vt&&!H?k[_t]=T(v.image[_t],!0,s.maxCubemapSize):k[_t]=H?v.image[_t].image:v.image[_t],k[_t]=Rt(v,k[_t]);let U=k[0],L=r.convert(v.format,v.colorSpace),D=r.convert(v.type),Z=_(v.internalFormat,L,D,v.normalized,v.colorSpace),ut=v.isVideoTexture!==!0,Et=gt.__version===void 0||mt===!0,ct=ht.dataReady,It=y(v,U);ne(i.TEXTURE_CUBE_MAP,v);let qt;if(v.isDepthTexture){if(Z=p(v.format===Ti,v.type),Et)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,U.width,U.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Z,U.width,U.height,0,L,D,null)}else if(vt){ut&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Z,U.width,U.height);for(let _t=0;_t<6;_t++){qt=k[_t].mipmaps;for(let ge=0;ge<qt.length;ge++){let Pe=qt[ge];v.format!==Ln?L!==null?ut?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,Pe.width,Pe.height,L,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,Z,Pe.width,Pe.height,0,Pe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,Pe.width,Pe.height,L,D,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,Z,Pe.width,Pe.height,0,L,D,Pe.data)}}}else{if(qt=v.mipmaps,ut&&Et){qt.length>0&&It++;let _t=Dt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Z,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(H){ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,k[_t].width,k[_t].height,L,D,k[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Z,k[_t].width,k[_t].height,0,L,D,k[_t].data);for(let ge=0;ge<qt.length;ge++){let ni=qt[ge].image[_t].image;ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,ni.width,ni.height,L,D,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,Z,ni.width,ni.height,0,L,D,ni.data)}}else{ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,L,D,k[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Z,L,D,k[_t]);for(let ge=0;ge<qt.length;ge++){let Pe=qt[ge];ut?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,L,D,Pe.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,Z,L,D,Pe.image[_t])}}}F(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),gt.__version=ht.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function J(A,v,K,mt,ht,gt){let Mt=r.convert(K.format,K.colorSpace),at=r.convert(K.type),ot=_(K.internalFormat,Mt,at,K.normalized,K.colorSpace),vt=n.get(v),H=n.get(K);if(H.__renderTarget=v,!vt.__hasExternalTextures){let k=Math.max(1,v.width>>gt),U=Math.max(1,v.height>>gt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,gt,ot,k,U,v.depth,0,Mt,at,null):e.texImage2D(ht,gt,ot,k,U,0,Mt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ht,H.__webglTexture,0,ee(v)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ht,H.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(A,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let mt=v.depthTexture,ht=mt&&mt.isDepthTexture?mt.type:null,gt=p(v.stencilBuffer,ht),Mt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(v),gt,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(v),gt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,gt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{let mt=v.textures;for(let ht=0;ht<mt.length;ht++){let gt=mt[ht],Mt=r.convert(gt.format,gt.colorSpace),at=r.convert(gt.type),ot=_(gt.internalFormat,Mt,at,gt.normalized,gt.colorSpace);pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(v),ot,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(A,v,K){let mt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(v.depthTexture);ht.__renderTarget=v;let gt=mt?v.depthTexture.image[0]:v.depthTexture.image;(!ht.__webglTexture||gt.width!==v.width||gt.height!==v.height)&&(gt.width=v.width,gt.height=v.height,v.depthTexture.needsUpdate=!0),mt?xt(v.depthTexture,0):dt(v.depthTexture,0);let Mt=ht.__webglTexture,at=ee(v),ot=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,vt=v.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===wi)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ot,Mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ot,Mt,0);else if(v.depthTexture.format===Ti)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ot,Mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,vt,ot,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(A){let v=n.get(A),K=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let mt=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),mt){let ht=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,mt.removeEventListener("dispose",ht)};mt.addEventListener("dispose",ht),v.__depthDisposeCallback=ht}v.__boundDepthTexture=mt}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(K)for(let mt=0;mt<6;mt++)lt(v.__webglFramebuffer[mt],A,mt);else A.texture.mipmaps.length>0?lt(v.__webglFramebuffer[0],A,0):lt(v.__webglFramebuffer,A,0);else if(K){v.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[mt]),v.__webglDepthbuffer[mt]===void 0)v.__webglDepthbuffer[mt]=i.createRenderbuffer(),et(v.__webglDepthbuffer[mt],A,!1);else{let ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,gt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),et(v.__webglDepthbuffer,A,!1);else{let ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(A,v,K){let mt=n.get(A);v!==void 0&&J(mt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ht(A)}function Jt(A){let v=A.texture,K=n.get(A),mt=n.get(v);A.addEventListener("dispose",N),O(A);let ht=A.textures,gt=A.isWebGLCubeRenderTarget===!0,Mt=ht.length>1;if(Mt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=v.version,a.memory.textures++),gt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ot=0;ot<v.mipmaps.length;ot++)K.__webglFramebuffer[at][ot]=i.createFramebuffer()}else K.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)K.__webglFramebuffer[at]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let at=0,ot=ht.length;at<ot;at++){let vt=n.get(ht[at]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let ot=ht[at];K.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let vt=r.convert(ot.format,ot.colorSpace),H=r.convert(ot.type),k=_(ot.internalFormat,vt,H,ot.normalized,ot.colorSpace,A.isXRRenderTarget===!0),U=ee(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,k,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),et(K.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ne(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)J(K.__webglFramebuffer[at][ot],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else J(K.__webglFramebuffer[at],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);F(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let at=0,ot=ht.length;at<ot;at++){let vt=ht[at],H=n.get(vt),k=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(k=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,H.__webglTexture),ne(k,vt),J(K.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+at,k,0),F(vt)&&w(k)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),ne(at,v),v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)J(K.__webglFramebuffer[ot],A,v,i.COLOR_ATTACHMENT0,at,ot);else J(K.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,at,0);F(v)?w(at):v.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ht(A)}function B(A){let v=A.textures;for(let K=0,mt=v.length;K<mt;K++){let ht=v[K];if(F(ht)&&ht.mipmapsAutoUpdate===!0){let gt=P(A),Mt=n.get(ht).__webglTexture;e.bindTexture(gt,Mt),w(gt),e.unbindTexture()}}}let ae=[];function Ut(A){if(A.samples>0){if(pt(A)===!1){let v=A.textures,K=A.width,mt=A.height,ht=i.COLOR_BUFFER_BIT,gt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),at=v.length>1;if(at)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let H=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,K,mt,0,0,K,mt,ht,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ae.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let H=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,H,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ee(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Lt(A){let v=a.render.frame;f.get(A)!==v&&(f.set(A,v),A.update())}function Rt(A,v){let K=A.colorSpace,mt=A.format,ht=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||K!==wr&&K!==Ai&&(he.getTransfer(K)===ye?(mt!==Ln||ht!==rn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",K)),v}function Dt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=ft,this.setTexture2D=dt,this.setTexture2DArray=wt,this.setTexture3D=Ot,this.setTextureCube=xt,this.rebindTextures=W,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=J,this.useMultisampledRTT=pt,this.dispose=z}function Ux(i,t){function e(n,s=Ai){let r,a=he.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===Ln)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===Hr||n===Gr||n===Vr||n===Wr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Po||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===Xr||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oo)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$o)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===qr||n===rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,x=null,M=typeof XRWebGLBinding<"u",m=new jc,g={},T=e.getContextAttributes(),F=null,w=null,P=[],_=[],p=new ie,y=null,O=null,E=new hn;E.viewport=new Ie;let R=new hn;R.viewport=new Ie;let N=[E,R],b=new xo,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let dt=P[$];return dt===void 0&&(dt=new Js,P[$]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function($){let dt=P[$];return dt===void 0&&(dt=new Js,P[$]=dt),dt.getGripSpace()},this.getHand=function($){let dt=P[$];return dt===void 0&&(dt=new Js,P[$]=dt),dt.getHandSpace()};function G($){let dt=_.indexOf($.inputSource);if(dt===-1)return;let wt=P[dt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",rt);for(let $=0;$<P.length;$++){let dt=_[$];dt!==null&&(_[$]=null,P[$].disconnect(dt))}C=null,z=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(F),u=null,h=null,d=null,s=null,w=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",rt),T.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ot=null,xt=null;T.depth&&(xt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=T.stencil?Ti:wi,Ot=T.stencil?vs:$n);let Xt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new un(h.textureWidth,h.textureHeight,{format:Ln,type:rn,depthTexture:new Ei(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new un(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt($){for(let dt=0;dt<$.removed.length;dt++){let wt=$.removed[dt],Ot=_.indexOf(wt);Ot>=0&&(_[Ot]=null,P[Ot].disconnect(wt))}for(let dt=0;dt<$.added.length;dt++){let wt=$.added[dt],Ot=_.indexOf(wt);if(Ot===-1){for(let Xt=0;Xt<P.length;Xt++)if(Xt>=_.length){_.push(wt),Ot=Xt;break}else if(_[Xt]===null){_[Xt]=wt,Ot=Xt;break}if(Ot===-1)break}let xt=P[Ot];xt&&xt.connect(wt)}}function X($,dt){dt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(dt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let dt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),b.near=R.near=E.near=dt,b.far=R.far=E.far=wt,(C!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,z=b.far),b.layers.mask=$.layers.mask|6,E.layers.mask=b.layers.mask&-5,R.layers.mask=b.layers.mask&-3;let Ot=$.parent,xt=b.cameras;X(b,Ot);for(let Xt=0;Xt<xt.length;Xt++)X(xt[Xt],Ot);b.projectionMatrix.copy(E.projectionMatrix),b.projectionMatrixInverse.copy(E.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),tt($,b,Ot)};function tt($,dt,wt){wt===null?$.matrix.copy(dt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(dt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(dt.projectionMatrix),$.projectionMatrixInverse.copy(dt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ka*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(b)},this.getCameraTexture=function($){return g[$]};let it=null;function ft($,dt){if(f=dt.getViewerPose(c||a),x=dt,f!==null){let wt=f.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let Ot=!1;wt.length!==b.cameras.length&&(b.cameras.length=0,Ot=!0);for(let Pt=0;Pt<wt.length;Pt++){let ne=wt[Pt],fe=null;if(u!==null)fe=u.getViewport(ne);else{let Se=d.getViewSubImage(h,ne);fe=Se.viewport,Pt===0&&(t.setRenderTargetTextures(w,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(w))}let Yt=N[Pt];Yt===void 0&&(Yt=new hn,Yt.layers.enable(Pt),Yt.viewport=new Ie,N[Pt]=Yt),Yt.matrix.fromArray(ne.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ne.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ot===!0&&b.cameras.push(Yt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Pt=d.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(xt&&xt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let ne=wt[Pt].camera;if(ne){let fe=g[ne];fe||(fe=new Lr,g[ne]=fe);let Yt=d.getCameraImage(ne);fe.sourceTexture=Yt}}}}for(let wt=0;wt<P.length;wt++){let Ot=_[wt],xt=P[wt];Ot!==null&&xt!==void 0&&xt.update(Ot,dt,c||a)}it&&it($,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let yt=new _f;yt.setAnimationLoop(ft),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},Bx=new xe,Rf=new Qt;Rf.set(-1,0,0,0,1,0,0,0,1);function zx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,F,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,T,F):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=t.get(g),F=T.envMap,w=T.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(w)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,T,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=F*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,T){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let T=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,t,e,n){let s={},r={};function a(T,F){let w=F.program;n.uniformBlockBinding(T,w,s[T.id])}function o(T,F){let w=s[T.id];w===void 0&&(x(T),w=l(T),s[T.id]=w,T.addEventListener("dispose",m));let P=F.program;n.updateUBOMapping(T,P);let _=t.render.frame;r[T.id]!==_&&(c(T),r[T.id]=_)}function l(T){let F=i.createBuffer(),w=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function c(T){let F=s[T.id],w=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let _=0,p=w.length;_<p;_++){let y=w[_];if(Array.isArray(y))for(let O=0,E=y.length;O<E;O++)f(y[O],_,O,P);else f(y,_,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,F,w,P){if(h(T,F,w,P)===!0){let _=T.__offset,p=T.value;if(Array.isArray(p)){let y=0;for(let O=0;O<p.length;O++){let E=p[O],R=M(E,!0);d(E,T.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,T.__data)}}function d(T,F,w){typeof T=="number"||typeof T=="boolean"?F[w]=T:T.isMatrix3?(F[w]=T.elements[0],F[w+1]=T.elements[1],F[w+2]=T.elements[2],F[w+3]=0,F[w+4]=T.elements[3],F[w+5]=T.elements[4],F[w+6]=T.elements[5],F[w+7]=0,F[w+8]=T.elements[6],F[w+9]=T.elements[7],F[w+10]=T.elements[8],F[w+11]=0):ArrayBuffer.isView(T)?F.set(T.subarray(0,F.length-w),w):T.toArray(F,w)}function h(T,F,w,P){let _=T.value,p=F+"_"+w;if(Array.isArray(_)){P[p]===void 0&&(P[p]=[]);let y=P[p],O=!1;for(let E=0;E<_.length;E++)u(_[E],y,E)===!0&&(O=!0);return O}return u(_,P,p)}function u(T,F,w){if(F[w]===void 0)return typeof T=="number"||typeof T=="boolean"?F[w]=T:ArrayBuffer.isView(T)?F[w]=T.slice():F[w]=T.clone(),!0;{let P=F[w];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return F[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function x(T){let F=T.uniforms,w=0,P=16;for(let p=0,y=F.length;p<y;p++){let O=Array.isArray(F[p])?F[p]:[F[p]];for(let E=0,R=O.length;E<R;E++){let N=O[E],b=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(F[p])||Array.isArray(N.value),z=w;for(let q=0,rt=b.length;q<rt;q++){let X=b[q],tt=M(X,C),it=w%P,ft=it%tt.boundary,yt=it+ft;w+=ft,yt!==0&&P-yt<tt.storage&&(w+=P-yt),q===0&&(z=w),w+=tt.storage}let G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((w-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let _=w%P;return _>0&&(w+=P-_),T.__size=w,T.__cache={},this}function M(T,F){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",T),F===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(T){let F=T.target;F.removeEventListener("dispose",m),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Gx(){return ui===null&&(ui=new fs(Hx,16,16,Ki,Kn),ui.name="DFG_LUT",ui.minFilter=Je,ui.magFilter=Je,ui.wrapS=ai,ui.wrapT=ai,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var hl=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=rn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=u,m=new Set([Co,Ro,Ao]),g=new Set([rn,$n,er,vs,wo,Eo]),T=new Uint32Array(4),F=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},P=null,_=null,p=[],y=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,N=null,b=null,C=null,z=null;this._outputColorSpace=We;let G=0,q=0,rt=null,X=-1,tt=null,it=new Ie,ft=new Ie,yt=null,$=new jt(0),dt=0,wt=e.width,Ot=e.height,xt=1,Xt=null,Ee=null,Pt=new Ie(0,0,wt,Ot),ne=new Ie(0,0,wt,Ot),fe=!1,Yt=new Wi,Se=new eo,Te=!1,ze=!1,J=new xe,et=new nt,lt=new Ie,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function Jt(){return rt===null?xt:1}let B=n;function ae(S,V){return e.getContext(S,V)}let Ut,ee,pt,Lt,Rt,Dt,A,v,K,mt,ht,gt,Mt,at,ot,vt,H,k,U,L,D,Z,ut;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),B===null){let V="webgl2";if(B=ae(V,S),B===null)throw ae(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(S){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Kt("WebGLRenderer: "+S.message),S}function Et(){Ut=new j0(B),Ut.init(),D=new Ux(B,Ut),ee=new G0(B,Ut,t,D),pt=new Dx(B,Ut),ee.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),b=B.createFramebuffer(),C=B.createFramebuffer(),z=B.createFramebuffer(),Lt=new ng(B),Rt=new vx,Dt=new Nx(B,Ut,pt,Rt,ee,D,Lt),A=new Q0(E),v=new sp(B),Z=new k0(B,v),K=new tg(B,v,Lt,Z),mt=new sg(B,K,v,Z,Lt),k=new ig(B,ee,Dt),ot=new V0(Rt),ht=new _x(E,A,Ut,ee,Z,ot),gt=new zx(E,Rt),Mt=new Mx,at=new Ax(Ut),H=new z0(E,A,pt,mt,x,l),vt=new Lx(E,mt,ee),ut=new kx(B,Lt,ee,pt),U=new H0(B,Ut,Lt),L=new eg(B,Ut,Lt),Lt.programs=ht.programs,E.capabilities=ee,E.extensions=Ut,E.properties=Rt,E.renderLists=Mt,E.shadowMap=vt,E.state=pt,E.info=Lt}M!==rn&&(O=new ag(M,e.width,e.height,o,s,r));let ct=new th(E,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Ut.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ut.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(S){S!==void 0&&(xt=S,this.setSize(wt,Ot,!1))},this.getSize=function(S){return S.set(wt,Ot)},this.setSize=function(S,V,st=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=S,Ot=V,e.width=Math.floor(S*xt),e.height=Math.floor(V*xt),st===!0&&(e.style.width=S+"px",e.style.height=V+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,S,V)},this.getDrawingBufferSize=function(S){return S.set(wt*xt,Ot*xt).floor()},this.setDrawingBufferSize=function(S,V,st){wt=S,Ot=V,xt=st,e.width=Math.floor(S*st),e.height=Math.floor(V*st),this.setViewport(0,0,S,V)},this.setEffects=function(S){if(M===rn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let V=0;V<S.length;V++)if(S[V].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,V,st,Q){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,V,st,Q),pt.viewport(it.copy(Pt).multiplyScalar(Jt()).round())},this.getScissor=function(S){return S.copy(ne)},this.setScissor=function(S,V,st,Q){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,V,st,Q),pt.scissor(ft.copy(ne).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(S){pt.setScissorTest(fe=S)},this.setOpaqueSort=function(S){Xt=S},this.setTransparentSort=function(S){Ee=S},this.getClearColor=function(S){return S.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(S=!0,V=!0,st=!0){let Q=0;if(S){let j=!1;if(rt!==null){let bt=rt.texture.format;j=m.has(bt)}if(j){let bt=rt.texture.type,Ft=g.has(bt),St=H.getClearColor(),Ct=H.getClearAlpha(),kt=St.r,te=St.g,le=St.b;Ft?(T[0]=kt,T[1]=te,T[2]=le,T[3]=Ct,B.clearBufferuiv(B.COLOR,0,T)):(F[0]=kt,F[1]=te,F[2]=le,F[3]=Ct,B.clearBufferiv(B.COLOR,0,F))}else Q|=B.COLOR_BUFFER_BIT}V&&(Q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),H.dispose(),Mt.dispose(),at.dispose(),Dt.dispose(),Rt.dispose(),A.dispose(),mt.dispose(),K.dispose(),Z.dispose(),ut.dispose(),ht.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",ga),ct.removeEventListener("sessionend",Di),gi.stop()};function It(S){S.preventDefault(),Nc("WebGLRenderer: Context Lost."),R=!0}function qt(){Nc("WebGLRenderer: Context Restored."),R=!1;let S=Lt.autoReset,V=vt.enabled,st=vt.autoUpdate,Q=vt.needsUpdate,j=vt.type;Et(),Lt.autoReset=S,vt.enabled=V,vt.autoUpdate=st,vt.needsUpdate=Q,vt.type=j}function _t(S){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ge(S){let V=S.target;V.removeEventListener("dispose",ge),Pe(V)}function Pe(S){ni(S),Rt.remove(S)}function ni(S){let V=Rt.get(S).programs;V!==void 0&&(V.forEach(function(st){ht.releaseProgram(st)}),S.isShaderMaterial&&ht.releaseShaderCache(S))}this.renderBufferDirect=function(S,V,st,Q,j,bt){V===null&&(V=Ht);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=gd(S,V,st,Q,j);pt.setMaterial(Q,Ft);let Ct=st.index,kt=1;if(Q.wireframe===!0){if(Ct=K.getWireframeAttribute(st),Ct===void 0)return;kt=2}let te=st.drawRange,le=st.attributes.position,Bt=te.start*kt,ce=(te.start+te.count)*kt;bt!==null&&(Bt=Math.max(Bt,bt.start*kt),ce=Math.min(ce,(bt.start+bt.count)*kt)),Ct!==null?(Bt=Math.max(Bt,0),ce=Math.min(ce,Ct.count)):le!=null&&(Bt=Math.max(Bt,0),ce=Math.min(ce,le.count));let ke=ce-Bt;if(ke<0||ke===1/0)return;Z.setup(j,Q,St,st,Ct);let Ae,we=U;if(Ct!==null&&(Ae=v.get(Ct),we=L,we.setIndex(Ae)),j.isMesh)Q.wireframe===!0?(pt.setLineWidth(Q.wireframeLinewidth*Jt()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(j.isLine){let je=Q.linewidth;je===void 0&&(je=1),pt.setLineWidth(je*Jt()),j.isLineSegments?we.setMode(B.LINES):j.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else j.isPoints?we.setMode(B.POINTS):j.isSprite&&we.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))we.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let je=j._multiDrawStarts,zt=j._multiDrawCounts,cn=j._multiDrawCount,ve=Ct?v.get(Ct).bytesPerElement:1,is=Rt.get(Q).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)is.setValue(B,"_gl_DrawID",tn),we.render(je[tn]/ve,zt[tn])}else if(j.isInstancedMesh)we.renderInstances(Bt,ke,j.count);else if(st.isInstancedBufferGeometry){let je=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,zt=Math.min(st.instanceCount,je);we.renderInstances(Bt,ke,zt)}else we.render(Bt,ke)};function Li(S,V,st,Q){N!==null&&S.isNodeMaterial&&N.setObject(Q,S),Te===!0&&ot.setState(S,st,!1),S.transparent===!0&&S.side===hi&&S.forceSinglePass===!1?(S.side=pn,S.needsUpdate=!0,si(S,V,Q),S.side=$i,S.needsUpdate=!0,si(S,V,Q),S.side=hi):si(S,V,Q)}this.compile=function(S,V,st=null){st===null&&(st=S),N!==null&&N.renderStart(S,V,st),_=at.get(st),_.init(V),y.push(_),st.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),S!==st&&S.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),ze=this.localClippingEnabled,Te=ot.init(this.clippingPlanes,ze),Te===!0&&ot.setGlobalState(this.clippingPlanes,V),N!==null&&vt.render(_.state.shadowsArray,st,V);let Q=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let bt=j.material;if(bt)if(Array.isArray(bt))for(let Ft=0;Ft<bt.length;Ft++){let St=bt[Ft];Li(St,st,V,j),Q.add(St)}else Li(bt,st,V,j),Q.add(bt)}),_=y.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(S,V,st=null){let Q=this.compile(S,V,st);return new Promise(j=>{function bt(){if(Q.forEach(function(Ft){let Ct=Rt.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&Q.delete(Ft)}),Q.size===0){j(S);return}setTimeout(bt,10)}Ut.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let mi=null;function ma(S){mi&&mi(S)}function ga(){gi.stop()}function Di(){gi.start()}let gi=new _f;gi.setAnimationLoop(ma),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(S){mi=S,ct.setAnimationLoop(S),S===null?gi.stop():gi.start()},ct.addEventListener("sessionstart",ga),ct.addEventListener("sessionend",Di),this.render=function(S,V){if(V!==void 0&&V.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(S,V);let st=ct.enabled===!0&&ct.isPresenting===!0,Q=O!==null&&(rt===null||st)&&O.begin(E,rt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,V,rt),_=at.get(S,y.length),_.init(V),_.state.textureUnits=Dt.getTextureUnits(),y.push(_),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Se.setFromArrayCamera(V):Yt.setFromProjectionMatrix(J,zn,V.reversedDepth),ze=this.localClippingEnabled,Te=ot.init(this.clippingPlanes,ze),P=Mt.get(S,p.length),P.init(),p.push(P),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ft=E.xr.getDepthSensingMesh();Ft!==null&&Rs(Ft,V,-1/0,E.sortObjects)}Rs(S,V,0,E.sortObjects),P.finish(),N!==null&&N.updateLights(_.state.lightsArray),E.sortObjects===!0&&P.sort(Xt,Ee),W=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,W&&H.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ot.beginShadows();let j=_.state.shadowsArray;if(vt.render(j,S,V),Te===!0&&ot.endShadows(),(Q&&O.hasRenderPass())===!1){let Ft=P.opaque,St=P.transmissive;if(_.setupLights(),V.isArrayCamera){let Ct=V.cameras;if(St.length>0)for(let kt=0,te=Ct.length;kt<te;kt++){let le=Ct[kt];ln(Ft,St,S,le)}W&&H.render(S);for(let kt=0,te=Ct.length;kt<te;kt++){let le=Ct[kt];oe(P,S,le,le.viewport)}}else St.length>0&&ln(Ft,St,S,V),W&&H.render(S),oe(P,S,V)}rt!==null&&q===0&&(Dt.updateMultisampleRenderTarget(rt),Dt.updateRenderTargetMipmap(rt)),Q&&O.end(E),S.isScene===!0&&S.onAfterRender(E,S,V),Z.resetDefaultState(),X=-1,tt=null,y.pop(),y.length>0?(_=y[y.length-1],Dt.setTextureUnits(_.state.textureUnits),Te===!0&&ot.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,N!==null&&N.renderEnd()};function Rs(S,V,st,Q){if(S.visible===!1)return;if(S.layers.test(V.layers)){if(S.isGroup)st=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(V);else if(S.isLight)_.pushLight(S),S.castShadow&&_.pushShadow(S);else if(S.isSprite){let Ft=V.isArrayCamera?Se:Yt;if(!S.frustumCulled||S.intersectsFrustum(Ft)){Q&&lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(J);let St=mt.update(S),Ct=S.material;Ct.visible&&P.push(S,St,Ct,st,lt.z,null,V)}}else if(S.isMesh||S.isLine||S.isPoints){let Ft=V.isArrayCamera?Se:Yt;if(!S.frustumCulled||S.intersectsFrustum(Ft)){let St=mt.update(S),Ct=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),lt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),lt.copy(St.boundingSphere.center)),lt.applyMatrix4(S.matrixWorld).applyMatrix4(J)),Array.isArray(Ct)){let kt=St.groups;for(let te=0,le=kt.length;te<le;te++){let Bt=kt[te],ce=Ct[Bt.materialIndex];ce&&ce.visible&&P.push(S,St,ce,st,lt.z,Bt,V)}}else Ct.visible&&P.push(S,St,Ct,st,lt.z,null,V)}}}let bt=S.children;for(let Ft=0,St=bt.length;Ft<St;Ft++)Rs(bt[Ft],V,st,Q)}function oe(S,V,st,Q){let{opaque:j,transmissive:bt,transparent:Ft}=S;_.setupLightsView(st),Te===!0&&ot.setGlobalState(E.clippingPlanes,st),Q&&pt.viewport(it.copy(Q)),j.length>0&&On(j,V,st),bt.length>0&&On(bt,V,st),Ft.length>0&&On(Ft,V,st),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function ln(S,V,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Q.id]===void 0){let Bt=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Q.id]=new un(1,1,{generateMipmaps:!0,type:Bt?Kn:rn,minFilter:Jn,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let bt=_.state.transmissionRenderTarget[Q.id],Ft=Q.viewport||it;bt.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);let St=E.getRenderTarget(),Ct=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor($),dt=E.getClearAlpha(),dt<1&&E.setClearColor(16777215,.5),E.clear(),W&&H.render(st);let te=E.toneMapping;E.toneMapping=kn;let le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),_.setupLightsView(Q),Te===!0&&ot.setGlobalState(E.clippingPlanes,Q),On(S,st,Q),Dt.updateMultisampleRenderTarget(bt),Dt.updateRenderTargetMipmap(bt),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ce=0,ke=V.length;ce<ke;ce++){let Ae=V[ce],{object:we,geometry:je,material:zt,group:cn}=Ae;if(zt.side===hi&&we.layers.test(Q.layers)){let ve=zt.side;zt.side=pn,zt.needsUpdate=!0,ii(we,st,Q,je,zt,cn),zt.side=ve,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Dt.updateMultisampleRenderTarget(bt),Dt.updateRenderTargetMipmap(bt))}E.setRenderTarget(St,Ct,kt),E.setClearColor($,dt),le!==void 0&&(Q.viewport=le),E.toneMapping=te}function On(S,V,st){let Q=V.isScene===!0?V.overrideMaterial:null;for(let j=0,bt=S.length;j<bt;j++){let Ft=S[j],{object:St,geometry:Ct,group:kt}=Ft,te=Ft.material;te.allowOverride===!0&&Q!==null&&(te=Q),St.layers.test(st.layers)&&ii(St,V,st,Ct,te,kt)}}function ii(S,V,st,Q,j,bt){N!==null&&j.isNodeMaterial&&N.setObject(S,j),S.onBeforeRender(E,V,st,Q,j,bt),S.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(E,V,st,Q,S,bt),j.transparent===!0&&j.side===hi&&j.forceSinglePass===!1?(j.side=pn,j.needsUpdate=!0,E.renderBufferDirect(st,V,Q,j,S,bt),j.side=$i,j.needsUpdate=!0,E.renderBufferDirect(st,V,Q,j,S,bt),j.side=hi):E.renderBufferDirect(st,V,Q,j,S,bt),S.onAfterRender(E,V,st,Q,j,bt)}function ns(S){let V=0;for(let st of S)st.texture!==null&&V++;return V}function si(S,V,st){V.isScene!==!0&&(V=Ht);let Q=Rt.get(S),j=_.state.lights,bt=_.state.shadowsArray,Ft=j.state.version,St=ht.getParameters(S,j.state,bt,V,st,_.state.lightProbeGridArray),Ct=ht.getProgramCacheKey(St),kt=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let te=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=A.get(S.envMap||Q.environment,te),Q.envMapRotation=Q.environment!==null&&S.envMap===null?V.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",ge),kt=new Map,Q.programs=kt,Q.programVariants=new Map);let le=kt.get(Ct);if(le!==void 0){if(Q.currentProgram===le&&Q.lightsStateVersion===Ft)return Lh(S,St),le}else St.uniforms=ht.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,st,St),S.onBeforeCompile(St,E),le=ht.acquireProgram(St,Ct),kt.set(Ct,le),Q.uniforms=St.uniforms;let Bt=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=ot.uniform),Lh(S,St),Q.needsLights=_d(S),Q.lightsStateVersion=Ft,Q.needsLights&&(Bt.ambientLightColor.value=j.state.ambient,Bt.lightProbe.value=j.state.probe,Bt.sunLights.value=j.state.sun,Bt.sunLightShadows.value=j.state.sunShadow,Bt.directionalLights.value=j.state.directional,Bt.directionalLightShadows.value=j.state.directionalShadow,Bt.spotLights.value=j.state.spot,Bt.spotLightShadows.value=j.state.spotShadow,Bt.rectAreaLights.value=j.state.rectArea,Bt.ltc_1.value=j.state.rectAreaLTC1,Bt.ltc_2.value=j.state.rectAreaLTC2,Bt.pointLights.value=j.state.point,Bt.pointLightShadows.value=j.state.pointShadow,Bt.hemisphereLights.value=j.state.hemi,Bt.sunShadowMatrix.value=j.state.sunShadowMatrix,Bt.sunShadowCascade.value=j.state.sunShadowCascade,Bt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Bt.spotLightMatrix.value=j.state.spotLightMatrix,Bt.spotLightMap.value=j.state.spotLightMap,Bt.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=ns(_.state.lightProbeGridArray),Q.currentProgram=le,Q.uniformsList=null,le}function Dl(S,V,st,Q,j){let bt=Rt.get(S),Ft=bt.currentProgram.id+","+Q+","+j,St=bt.programVariants.get(Ft);return St===void 0?(St=si(S,V,st),bt.programVariants.set(Ft,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=Q,bt.toneMapping=j),St}function Ph(S){if(S.uniformsList===null){let V=S.currentProgram.getUniforms();S.uniformsList=ir.seqWithValue(V.seq,S.uniforms)}return S.uniformsList}function Lh(S,V){let st=Rt.get(S);st.outputColorSpace=V.outputColorSpace,st.batching=V.batching,st.batchingColor=V.batchingColor,st.instancing=V.instancing,st.instancingColor=V.instancingColor,st.instancingMorph=V.instancingMorph,st.skinning=V.skinning,st.morphTargets=V.morphTargets,st.morphNormals=V.morphNormals,st.morphColors=V.morphColors,st.morphTargetsCount=V.morphTargetsCount,st.numClippingPlanes=V.numClippingPlanes,st.numIntersection=V.numClipIntersection,st.vertexAlphas=V.vertexAlphas,st.vertexTangents=V.vertexTangents,st.toneMapping=V.toneMapping}function gd(S,V,st,Q,j){V.isScene!==!0&&(V=Ht),Dt.resetTextureUnits();let bt=V.fog,Ft=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,St=rt===null?E.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:he.workingColorSpace,Ct=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,kt=A.get(Q.envMap||Ft,Ct),te=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,le=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Bt=!!st.morphAttributes.position,ce=!!st.morphAttributes.normal,ke=!!st.morphAttributes.color,Ae=kn;Q.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ae=E.toneMapping);let we=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,je=we!==void 0?we.length:0,zt=Rt.get(Q),cn=_.state.lights;if(Te===!0&&(ze===!0||S!==tt)){let Le=S===tt&&Q.id===X;ot.setState(Q,S,Le)}let ve=!1,is=!1;Q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==cn.state.version||j.isBatchedMesh&&zt.batching===!1||!j.isBatchedMesh&&zt.batching===!0||j.isBatchedMesh&&zt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&zt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&zt.instancing===!1||!j.isInstancedMesh&&zt.instancing===!0||j.isSkinnedMesh&&zt.skinning===!1||!j.isSkinnedMesh&&zt.skinning===!0||j.isInstancedMesh&&zt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&zt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&zt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&zt.instancingMorph===!1&&j.morphTexture!==null||zt.envMap!==kt||Q.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ot.numPlanes||zt.numIntersection!==ot.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==le||zt.morphTargets!==Bt||zt.morphNormals!==ce||zt.morphColors!==ke||zt.morphTargetsCount!==je||zt.numLightProbeGrids!==ns(_.state.lightProbeGridArray)?ve=!0:(zt.outputColorSpace!==St||zt.toneMapping!==Ae)&&(is=!0):(ve=!0,zt.__version=Q.version);let tn=zt.currentProgram;(ve===!0||is===!0)&&(tn=is===!0?Dl(Q,V,j,St,Ae):si(Q,V,j),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,tn,zt));let xa=!1,Ni=!1,ss=!1,pe=tn.getUniforms(),Ke=zt.uniforms;if(pt.useProgram(tn.program)&&(xa=!0,Ni=!0,ss=!0),Q.id!==X&&(X=Q.id,Ni=!0),xa||tt!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(B,"projectionMatrix",S.projectionMatrix),pe.setValue(B,"viewMatrix",S.matrixWorldInverse);let Ye=pe.map.cameraPosition;Ye!==void 0&&Ye.setValue(B,et.setFromMatrixPosition(S.matrixWorld)),ee.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&pe.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Ni=!0,ss=!0)}if(zt.needsLights&&(cn.state.sunShadowMap.length>0&&pe.setValue(B,"sunShadowMap",cn.state.sunShadowMap,Dt),cn.state.directionalShadowMap.length>0&&pe.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,Dt),cn.state.spotShadowMap.length>0&&pe.setValue(B,"spotShadowMap",cn.state.spotShadowMap,Dt),cn.state.pointShadowMap.length>0&&pe.setValue(B,"pointShadowMap",cn.state.pointShadowMap,Dt)),j.isSkinnedMesh){pe.setOptional(B,j,"bindMatrix"),pe.setOptional(B,j,"bindMatrixInverse");let Le=j.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),pe.setValue(B,"boneTexture",Le.boneTexture,Dt))}j.isBatchedMesh&&(pe.setOptional(B,j,"batchingTexture"),pe.setValue(B,"batchingTexture",j._matricesTexture,Dt),pe.setOptional(B,j,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",j._indirectTexture,Dt),pe.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",j._colorsTexture,Dt));let Xn=st.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&k.update(j,st,tn),(Ni||zt.receiveShadow!==j.receiveShadow)&&(zt.receiveShadow=j.receiveShadow,pe.setValue(B,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(Ke.envMapIntensity.value=V.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Gx()),Ni){if(pe.setValue(B,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&xd(Ke,ss),bt&&Q.fog===!0&&gt.refreshFogUniforms(Ke,bt),gt.refreshMaterialUniforms(Ke,Q,xt,Ot,_.state.transmissionRenderTarget[S.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Le=w,Ye=0;for(let xi of _.state.lightProbeGridArray)xi.texture!==null&&(Le.textures[Ye]=xi.texture,Le.min[Ye]=xi.boundingBox.min,Le.max[Ye]=xi.boundingBox.max,Le.resolution[Ye]=xi.resolution,Ye++);for(let xi in Le)Le[xi].length=Ye;Ke.probesSH.value=Le.textures,Ke.probesMin.value=Le.min,Ke.probesMax.value=Le.max,Ke.probesResolution.value=Le.resolution}ir.upload(B,Ph(zt),Ke,Dt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ir.upload(B,Ph(zt),Ke,Dt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&pe.setValue(B,"center",j.center),pe.setValue(B,"modelViewMatrix",j.modelViewMatrix),pe.setValue(B,"normalMatrix",j.normalMatrix),pe.setValue(B,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){let Le=Q.uniformsGroups;for(let Ye=0,xi=Le.length;Ye<xi;Ye++){let Nh=Le[Ye];ut.update(Nh,tn),ut.bind(Nh,tn)}}return tn}function xd(S,V){S.ambientLightColor.needsUpdate=V,S.lightProbe.needsUpdate=V,S.sunLights.needsUpdate=V,S.sunLightShadows.needsUpdate=V,S.directionalLights.needsUpdate=V,S.directionalLightShadows.needsUpdate=V,S.pointLights.needsUpdate=V,S.pointLightShadows.needsUpdate=V,S.spotLights.needsUpdate=V,S.spotLightShadows.needsUpdate=V,S.rectAreaLights.needsUpdate=V,S.hemisphereLights.needsUpdate=V}function _d(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(S,V,st){let Q=Rt.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Rt.get(S.texture).__webglTexture=V,Rt.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,V){let st=Rt.get(S);st.__webglFramebuffer=V,st.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(S,V=0,st=0){rt=S,G=V,q=st;let Q=null,j=!1,bt=!1;if(S){let St=Rt.get(S);if(St.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,St.__webglFramebuffer),it.copy(S.viewport),ft.copy(S.scissor),yt=S.scissorTest,pt.viewport(it),pt.scissor(ft),pt.setScissorTest(yt),X=-1;return}else if(St.__webglFramebuffer===void 0)Dt.setupRenderTarget(S);else if(St.__hasExternalTextures)Dt.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let te=S.depthTexture;if(St.__boundDepthTexture!==te){if(te!==null&&Rt.has(te)&&(S.width!==te.image.width||S.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(S)}}let Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let kt=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[V])?Q=kt[V][st]:Q=kt[V],j=!0):S.samples>0&&Dt.useMultisampledRTT(S)===!1?Q=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?Q=kt[st]:Q=kt,it.copy(S.viewport),ft.copy(S.scissor),yt=S.scissorTest}else it.copy(Pt).multiplyScalar(xt).floor(),ft.copy(ne).multiplyScalar(xt).floor(),yt=fe;if(st!==0&&(Q=b),pt.bindFramebuffer(B.FRAMEBUFFER,Q)&&pt.drawBuffers(S,Q),pt.viewport(it),pt.scissor(ft),pt.setScissorTest(yt),j){let St=Rt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,St.__webglTexture,st)}else if(bt){let St=V;for(let Ct=0;Ct<S.textures.length;Ct++){let kt=Rt.get(S.textures[Ct]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ct,kt.__webglTexture,st,St)}}else if(S!==null&&st!==0){let St=Rt.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,st)}X=-1};function Dh(S){let V=Rt.get(S);return(V.__readFormat!==S.format||V.__readType!==S.type)&&(V.__readFormat=S.format,V.__readType=S.type,V.__formatReadable=ee.textureFormatReadable(S.format),V.__typeReadable=ee.textureTypeReadable(S.type)),V}this.readRenderTargetPixels=function(S,V,st,Q,j,bt,Ft,St=0){if(!(S&&S.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){pt.bindFramebuffer(B.FRAMEBUFFER,Ct);try{let kt=S.textures[St],te=kt.format,le=kt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let Bt=Dh(kt);if(Bt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=S.width-Q&&st>=0&&st<=S.height-j&&B.readPixels(V,st,Q,j,D.convert(te),D.convert(le),bt)}finally{let kt=rt!==null?Rt.get(rt).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(S,V,st,Q,j,bt,Ft,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(V>=0&&V<=S.width-Q&&st>=0&&st<=S.height-j){pt.bindFramebuffer(B.FRAMEBUFFER,Ct);let kt=S.textures[St],te=kt.format,le=kt.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+St);let Bt=Dh(kt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(V,st,Q,j,D.convert(te),D.convert(le),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ke=rt!==null?Rt.get(rt).__webglFramebuffer:null;pt.bindFramebuffer(B.FRAMEBUFFER,ke);let Ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vu(B,Ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ce),B.deleteSync(Ae),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,V=null,st=0){let Q=Math.pow(2,-st),j=Math.floor(S.image.width*Q),bt=Math.floor(S.image.height*Q),Ft=V!==null?V.x:0,St=V!==null?V.y:0;Dt.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,Ft,St,j,bt),pt.unbindTexture()},this.copyTextureToTexture=function(S,V,st=null,Q=null,j=0,bt=0){let Ft,St,Ct,kt,te,le,Bt,ce,ke,Ae=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(st!==null)Ft=st.max.x-st.min.x,St=st.max.y-st.min.y,Ct=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,te=st.min.y,le=st.isBox3?st.min.z:0;else{let pe=Math.pow(2,-j);Ft=Math.floor(Ae.width*pe),St=Math.floor(Ae.height*pe),S.isDataArrayTexture?Ct=Ae.depth:S.isData3DTexture?Ct=Math.floor(Ae.depth*pe):Ct=1,kt=0,te=0,le=0}Q!==null?(Bt=Q.x,ce=Q.y,ke=Q.z):(Bt=0,ce=0,ke=0);let we=D.convert(V.format),je=D.convert(V.type),zt;V.isData3DTexture?(Dt.setTexture3D(V,0),zt=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Dt.setTexture2DArray(V,0),zt=B.TEXTURE_2D_ARRAY):(Dt.setTexture2D(V,0),zt=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let cn=pt.getParameter(B.UNPACK_ROW_LENGTH),ve=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),is=pt.getParameter(B.UNPACK_SKIP_PIXELS),tn=pt.getParameter(B.UNPACK_SKIP_ROWS),xa=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),pt.pixelStorei(B.UNPACK_SKIP_ROWS,te),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,le);let Ni=S.isDataArrayTexture||S.isData3DTexture,ss=V.isDataArrayTexture||V.isData3DTexture;if(S.isDepthTexture){let pe=Rt.get(S),Ke=Rt.get(V),Xn=Rt.get(pe.__renderTarget),Le=Rt.get(Ke.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ye=0;Ye<Ct;Ye++)Ni&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,j,le+Ye),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.get(V).__webglTexture,bt,ke+Ye)),B.blitFramebuffer(kt,te,kt+Ft,te+St,Bt,ce,Bt+Ft,ce+St,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||Rt.has(S)){let pe=Rt.get(S),Ke=Rt.get(V);pt.bindFramebuffer(B.READ_FRAMEBUFFER,C),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Xn=0;Xn<Ct;Xn++)Ni?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.__webglTexture,j,le+Xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,j),ss?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,bt,ke+Xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ke.__webglTexture,bt),j!==0?B.blitFramebuffer(kt,te,kt+Ft,te+St,Bt,ce,Bt+Ft,ce+St,B.COLOR_BUFFER_BIT,B.NEAREST):ss?B.copyTexSubImage3D(zt,bt,Bt,ce,ke+Xn,kt,te,Ft,St):B.copyTexSubImage2D(zt,bt,Bt,ce,kt,te,Ft,St);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ss?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(zt,bt,Bt,ce,ke,Ft,St,Ct,we,je,Ae.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,bt,Bt,ce,ke,Ft,St,Ct,we,Ae.data):B.texSubImage3D(zt,bt,Bt,ce,ke,Ft,St,Ct,we,je,Ae):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,Bt,ce,Ft,St,we,je,Ae.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,Bt,ce,Ae.width,Ae.height,we,Ae.data):B.texSubImage2D(B.TEXTURE_2D,bt,Bt,ce,Ft,St,we,je,Ae);pt.pixelStorei(B.UNPACK_ROW_LENGTH,cn),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,is),pt.pixelStorei(B.UNPACK_SKIP_ROWS,tn),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,xa),bt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(zt),pt.unbindTexture()},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&Dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Dt.setTextureCube(S,0):S.isData3DTexture?Dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Dt.setTexture2DArray(S,0):Dt.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){G=0,q=0,rt=null,pt.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var on=(i,t,e)=>i<t?t:i>e?e:i,Vx=(i,t,e)=>i+(t-i)*e,Ri=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Q1=Math.PI*2;function Ue(i,t=0,e=0,n=0){let s=Math.imul(i|0,668265261)^Math.imul(t|0,374761393)^Math.imul(e|0,2654435761)^Math.imul(n|0,2246822519);return s^=s>>>15,s=Math.imul(s,739982445),s^=s>>>12,s=Math.imul(s,695872825),s^=s>>>15,s>>>0}function dl(i){let t=i>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,s)=>n+(s-n)*e(),e.int=(n,s)=>n+Math.floor(e()*(s-n+1)),e.pick=n=>n[Math.floor(e()*n.length)],e.chance=n=>e()<n,e}var Tt=dl(1592594996^Date.now()&65535);var Vt=class{constructor(t,e,n){this.w=t,this.h=e,this.d=n,this.c=new Int32Array(t*e*n).fill(-1)}i(t,e,n){return t+this.w*(n+this.d*e)}in(t,e,n){return t>=0&&e>=0&&n>=0&&t<this.w&&e<this.h&&n<this.d}set(t,e,n,s){return t|=0,e|=0,n|=0,this.in(t,e,n)&&(this.c[this.i(t,e,n)]=s),this}get(t,e,n){return this.in(t,e,n)?this.c[this.i(t,e,n)]:-1}box(t,e,n,s,r,a,o){for(let l=Math.max(0,e|0);l<Math.min(this.h,r);l++)for(let c=Math.max(0,n|0);c<Math.min(this.d,a);c++)for(let f=Math.max(0,t|0);f<Math.min(this.w,s);f++){let d=typeof o=="function"?o(f,l,c):o;d!=null&&(this.c[this.i(f,l,c)]=d)}return this}walls(t,e,n,s,r,a,o){return this.box(t,e,n,s,r,a,(l,c,f)=>l===t||l===s-1||f===n||f===a-1?typeof o=="function"?o(l,c,f):o:void 0)}ellipsoid(t,e,n,s,r,a,o){for(let l=Math.floor(e-r);l<=e+r;l++)for(let c=Math.floor(n-a);c<=n+a;c++)for(let f=Math.floor(t-s);f<=t+s;f++){let d=(f+.5-t)/s,h=(l+.5-e)/r,u=(c+.5-n)/a;if(d*d+h*h+u*u<=1&&this.in(f,l,c)){let x=typeof o=="function"?o(f,l,c):o;x!=null&&(this.c[this.i(f,l,c)]=x)}}return this}cyl(t,e,n,s,r,a,o="y"){if(o==="y")for(let l=s;l<r;l++)for(let c=Math.floor(e-n);c<=e+n;c++)for(let f=Math.floor(t-n);f<=t+n;f++){let d=f+.5-t,h=c+.5-e;d*d+h*h<=n*n&&this.set(f,l,c,typeof a=="function"?a(f,l,c):a)}return this}},Wx=[.52,.7,.86,1],pl=new jt;function ml(i,t,e={}){let{w:n,h:s,d:r,c:a}=i,o=e.rows??!0,l=e.noise??(o?0:.06),c=e.ground!==!1,f=e.cx??n/2,d=e.cz??r/2,h=e.cy??0,u=[n,s,r],x=(N,b,C)=>b<0?c:i.get(N,b,C)>=0,M=[],m=[],g=[],T=[],F=new Map;for(let N=0;N<a.length;N++)a[N]>=0&&F.set(a[N],(F.get(a[N])||0)+1);let w=new Map,P=N=>{let b=w.get(N);return b||(pl.setHex(N),b=[pl.r,pl.g,pl.b],w.set(N,b)),b},_=[0,0,0],p=[0,0,0],y=[0,0,0],O=0;for(let N=0;N<3;N++){let b=(N+1)%3,C=(N+2)%3,z=u[b],G=u[C],q=new Int32Array(z*G),rt=new Int32Array(z*G);for(let X=-1;X<=1;X+=2)for(let tt=0;tt<u[N];tt++){q.fill(0);for(let it=0;it<G;it++)for(let ft=0;ft<z;ft++){_[N]=tt,_[b]=ft,_[C]=it;let yt=i.get(_[0],_[1],_[2]);if(yt<0||(y[0]=_[0],y[1]=_[1],y[2]=_[2],y[N]+=X,x(y[0],y[1],y[2])))continue;let $=0;for(let Pt=0;Pt<4;Pt++){let ne=Pt===1||Pt===2?1:0,fe=Pt>=2?1:0;p[0]=y[0],p[1]=y[1],p[2]=y[2];let Yt=ne?1:-1,Se=fe?1:-1;p[b]+=Yt;let Te=x(p[0],p[1],p[2])?1:0;p[C]+=Se;let ze=x(p[0],p[1],p[2])?1:0;p[b]-=Yt;let J=x(p[0],p[1],p[2])?1:0;$|=(Te&&J?0:3-(Te+J+ze))<<Pt*2}let wt=1+(((o?Ue(_[1],yt,3):Ue(_[0],_[1],_[2],yt))&255)/255-.5)*2*l,Ot=P(yt),xt=Math.min(255,Math.round(Ot[0]*wt*255)),Xt=Math.min(255,Math.round(Ot[1]*wt*255)),Ee=Math.min(255,Math.round(Ot[2]*wt*255));q[ft+it*z]=(xt<<16|Xt<<8|Ee)+1,rt[ft+it*z]=$}for(let it=0;it<G;it++)for(let ft=0;ft<z;){let yt=q[ft+it*z];if(!yt){ft++;continue}let $=rt[ft+it*z],dt=$&3,wt=$>>2&3,Ot=$>>4&3,xt=$>>6&3,Xt=dt===wt&&xt===Ot,Ee=dt===xt&&wt===Ot,Pt=1,ne=1;if(Xt)for(;ft+Pt<z&&q[ft+Pt+it*z]===yt&&rt[ft+Pt+it*z]===$;)Pt++;if(Ee)t:for(;it+ne<G;){for(let lt=0;lt<Pt;lt++)if(q[ft+lt+(it+ne)*z]!==yt||rt[ft+lt+(it+ne)*z]!==$)break t;ne++}for(let lt=0;lt<ne;lt++)for(let Ht=0;Ht<Pt;Ht++)q[ft+Ht+(it+lt)*z]=0;let fe=yt-1,Yt=[$&3,$>>2&3,$>>4&3,$>>6&3],Se=X>0?[0,1,2,3]:[0,3,2,1];for(let lt of Se){let Ht=lt===1||lt===2?Pt:0,W=lt>=2?ne:0;_[N]=tt+(X>0?1:0),_[b]=ft+Ht,_[C]=it+W;let Jt=Wx[Yt[lt]];M.push((_[0]-f)*t,(_[1]-h)*t,(_[2]-d)*t),m.push(N===0?X*127:0,N===1?X*127:0,N===2?X*127:0),g.push((fe>>16&255)*Jt,(fe>>8&255)*Jt,(fe&255)*Jt)}let Te=Yt[Se[0]],ze=Yt[Se[1]],J=Yt[Se[2]],et=Yt[Se[3]];Te+J<ze+et?T.push(O+1,O+2,O+3,O+1,O+3,O):T.push(O,O+1,O+2,O,O+2,O+3),O+=4,ft+=Pt}}}let E=new fn;E.setAttribute("position",new Ce(M,3)),E.setAttribute("normal",new vn(new Int8Array(m),3,!0)),E.setAttribute("color",new vn(new Uint8Array(g),3,!0)),E.setIndex(O>65535?new us(T,1):new hs(T,1)),E.computeBoundingSphere(),E.computeBoundingBox();let R=[...F.entries()].sort((N,b)=>b[1]-N[1]).slice(0,6).map(N=>N[0]);return E.userData={palette:R,w:n*t,h:s*t,d:r*t,voxels:[...F.values()].reduce((N,b)=>N+b,0)},E}function _e(i,t){let e=Math.min(255,Math.round((i>>16&255)*t)),n=Math.min(255,Math.round((i>>8&255)*t)),s=Math.min(255,Math.round((i&255)*t));return e<<16|n<<8|s}var ue=16249834,Ve=3817291,Nn=9425132,or=7320537,Qn=12618325,Dn=10250812,Ms=[5221962,6274898,4168257],gl=9199416,If=(i,t,e)=>Ue(i,t,e,77)&255;function Xx(i,t){let e=new Vt(11,12,11);e.box(5,0,5,6,10,6,ue);for(let n=7;n<=10;n++){let s=[5.6,4.6,3.3,1.8][n-7],r=n===7?3.8:-1;for(let a=0;a<11;a++)for(let o=0;o<11;o++){let l=o-5,c=a-5,f=Math.hypot(l,c);if(f<=s&&f>=r){let d=Math.floor((Math.atan2(c,l)+Math.PI)/(Math.PI*2)*8+.5)%2;e.set(o,n,a,d?i:t)}}}return e.set(5,11,5,i),{v:e,s:.12}}function qx(i){let t=new Vt(6,5,11);t.box(0,0,1,1,2,2,Qn),t.box(5,0,1,6,2,2,Qn),t.box(0,0,8,1,2,9,Qn),t.box(5,0,8,6,2,9,Qn);for(let e=0;e<11;e++){let n=e<6?1:Math.min(4,1+(e-5)*.7|0);t.box(0,n,e,6,n+1,e+1,s=>s===0||s===5?Qn:s%2?i:ue)}return{v:t,s:.12}}function Yx(){let e=new Vt(9,7,9);e.box(1,0,1,8,3,8,(n,s,r)=>(n+r+s)%3?15321468:14464872);for(let[n,s]of[[0,0],[6,0],[0,6],[6,6]])e.box(n,0,s,n+3,5,s+3,15321468),e.set(n,5,s,14464872),e.set(n+2,5,s+2,14464872),e.set(n+2,5,s,14464872),e.set(n,5,s+2,14464872);return e.box(4,3,4,5,6,5,ue),e.box(5,5,4,7,7,5,15222076),e.box(3,0,8,6,2,9,-1),e.box(4,0,8,5,2,9,11569224),{v:e,s:.12}}function Pf(i,t){let e=new Vt(12,15,7);e.box(1,2,0,11,7,7,(n,s)=>s===6?t:s===2?_e(i,.85):n%3===0?ue:i),e.box(0,0,1,2,2,3,Ve),e.box(0,0,4,2,2,6,Ve),e.box(10,0,1,12,2,3,Ve),e.box(10,0,4,12,2,6,Ve),e.box(6,7,3,7,12,4,ue);for(let n=11;n<=13;n++){let s=[5.2,3.8,2][n-11];for(let r=0;r<7;r++)for(let a=0;a<12;a++){let o=Math.hypot(a-6,(r-3)*1.6);o<=s&&(n>11||o>3.2)&&e.set(a,n,r,Math.floor(Math.atan2(r-3,a-6)*2.5+9)%2?t:ue)}}return e.box(3,7,2,4,9,3,14263387),e.set(3,9,2,16168905),e.box(8,7,2,9,9,3,14263387),e.set(8,9,2,10477764),{v:e,s:.12}}function Zx(i){let t=new Vt(17,26,17),e=(i&1?1:-1)*.12,n=8,s=8;for(let a=0;a<20;a++)n=8+Math.round(a*a*e*.05),t.box(n-1,a,s-1,n+1,a+1,s+1,a%3===0?11566670:gl);let r=20;t.box(n-1,r,s-1,n+1,r+1,s+1,8016432),t.set(n-1,r-1,s,7029798),t.set(n,r-1,s-1,7029798);for(let a=0;a<6;a++){let o=a*(Math.PI/3)+i*.3,l=Math.cos(o),c=Math.sin(o);for(let f=0;f<8;f++){let d=Math.round(n-.5+l*f),h=Math.round(s-.5+c*f),u=r+1+Math.round(1.6-(f-2.5)*(f-2.5)*.18),x=f%2?Ms[0]:Ms[1];t.set(d,u,h,x),f>1&&f<7&&(t.set(d+Math.round(-c),u-1,h+Math.round(l),Ms[2]),t.set(d-Math.round(-c),u-1,h-Math.round(l),Ms[2]))}}return t.set(n,r+2,s,Ms[1]),t.set(n-1,r+2,s-1,Ms[0]),{v:t,s:.15}}function Jx(i){let t=new Vt(8,4,17);for(let e=0;e<17;e++){let n=e<3?[1,2,3][e]:e>13?3.6-(e-13)*.4:4;for(let s=0;s<8;s++){let r=Math.abs(s+.5-4);if(r<=n)for(let a=0;a<4;a++)r>n-1||a===0?t.set(s,a,e,a===3?ue:a===2?i:15921128):a===1&&t.set(s,a,e,Qn)}}return t.box(1,2,7,7,3,8,Dn),t.box(1,2,12,7,3,13,Dn),{v:t,s:.15}}function $x(){let t=new Vt(12,23,12);for(let[e,n]of[[1,1],[9,1],[1,9],[9,9]])t.box(e,0,n,e+2,12,n+2,ue);t.box(1,5,1,11,6,2,ue),t.box(1,5,10,11,6,11,ue),t.box(0,12,0,12,13,12,Qn),t.walls(1,13,1,11,19,11,(e,n,s)=>n>=15&&n<=17&&(s===10&&e>2&&e<9||e===1&&s>3&&s<8||e===10&&s>3&&s<8)?Nn:14829114),t.box(0,19,0,12,20,12,ue),t.box(2,20,2,10,21,10,ue),t.box(5,21,5,6,23,6,Ve),t.box(6,22,5,8,23,6,16765503);for(let e=1;e<12;e+=2)t.box(4,e,11,8,e+1,12,Dn);return{v:t,s:.15}}function Kx(i){let t=new Vt(12,17,11);t.box(0,0,0,12,1,11,Dn),t.walls(1,1,1,11,11,10,(e,n,s)=>s===9&&e>=4&&e<=7&&n<8?e===4||e===7?ue:_e(i,.75):(e+(s===1||s===9?0:s))%2?ue:i);for(let e=0;e<7;e++)t.box(e,11+e,0,12-e,12+e,11,e%2?16447214:_e(i,.8));return t.box(5,9,10,7,10,11,16765503),{v:t,s:.15}}function Qx(){let e=new Vt(17,74,17);e.cyl(8.5,8.5,8.4,0,4,(n,s,r)=>If(n,s,r)%3?10132117:8816255);for(let n=4;n<56;n++){let s=6.6-(n-4)*.035;e.cyl(8.5,8.5,s,n,n+1,Math.floor((n-4)/9)%2?14697274:16315628)}e.cyl(8.5,8.5,2,6,10,4930092);for(let n=0;n<4;n++)e.box(7,18+n*10,2,10,21+n*10,3,or);e.cyl(8.5,8.5,6.2,56,58,Ve),e.cyl(8.5,8.5,6.4,58,59,(n,s,r)=>(n+r)%2?Ve:-1),e.cyl(8.5,8.5,3.6,58,65,(n,s,r)=>{let a=Math.atan2(r-8,n-8);return Math.floor(a*2.6+9)%3===0?Ve:16773536}),e.cyl(8.5,8.5,2,59,64,16769626);for(let n=65;n<72;n++)e.cyl(8.5,8.5,4.4-(n-65)*.62,n,n+1,14697274);return e.box(8,72,8,9,74,9,Ve),{v:e,s:.3}}function jx(i){let t=new Vt(8,5,7);return t.ellipsoid(4,1,3.5,4,4,3.5,(e,n,s)=>{let r=Ue(e,n,s,i)&255;return r<20?-1:r<120?10197910:r<200?9079428:11447975}),{v:t,s:.3}}function t_(){let i=new Vt(13,7,5);for(let t of[1,11])i.box(t,0,1,t+1,3,4,Ve),i.box(t,3,3,t+1,6,4,Ve);return i.box(0,3,0,13,4,4,(t,e,n)=>n%2?Qn:13802337),i.box(0,5,4,13,6,5,Qn),i.box(0,6,4,13,7,5,13802337),{v:i,s:.12}}function e_(){let t=new Vt(5,22,5);return t.box(1,0,1,4,2,4,3108723),t.box(2,2,2,3,18,3,3108723),t.box(1,18,1,4,19,4,3108723),t.box(1,19,1,4,21,4,16773288),t.box(1,21,1,4,22,4,3108723),{v:t,s:.12}}function Lf(i){let t=new Vt(5,8,5);return t.box(0,0,0,5,6,5,(e,n,s)=>(e+s)%2&&n<5?_e(i,.88):i),t.box(1,6,1,4,7,4,_e(i,.8)),t.set(2,7,2,Ve),{v:t,s:.12}}function Df(i,t){let e=new Vt(14,17,10);e.box(0,0,0,14,6,10,(n,s,r)=>s===5?Qn:(n+r)%4===0?_e(t,.9):t),e.box(1,6,1,3,12,3,Dn),e.box(11,6,1,13,12,3,Dn),e.box(1,6,7,3,12,9,Dn),e.box(11,6,7,13,12,9,Dn);for(let n=0;n<4;n++)e.box(-1+n,12+n,-1+n,15-n,13+n,11-n,s=>s%4<2?i:ue);return e.box(3,6,2,5,8,4,16765503),e.box(7,6,3,9,9,5,15887242),e.box(10,6,2,11,7,4,7328744),e.box(4,9,9,10,11,10,ue),{v:e,s:.15}}function Nf(i){let t=new Vt(17,7,1);t.box(0,1,0,17,4,1,(e,n)=>n===3?_e(i,.92):i);for(let e=0;e<17;e+=3)t.box(e,0,0,e+1,1,1,_e(i,.85)),t.box(e,4,0,e+1,6,1,i),t.set(e,6,0,_e(i,.95));return{v:t,s:.12}}function n_(i){let t=new Vt(14,6,5);return t.box(0,0,0,14,6,5,(e,n,s)=>{let r=Ue(e>>1,n,s>>1,i)&255;return n===5&&(e===0||e===13||s===0||s===4)&&r<160?-1:n>=4?r<90?6077525:5025611:r<60?3970111:4497221}),{v:t,s:.15}}function i_(i){let t=new Vt(8,6,8);return t.ellipsoid(4,1.5,4,4,4.5,4,(e,n,s)=>{let r=Ue(e>>1,n>>1,s>>1,i)&255;return r<14?[16023460,16767311,16777215][i%3]:r<120?4761927:5814354}),{v:t,s:.15}}function eh(i,t){let e=new Vt(14,22,14);if(e.box(6,0,6,8,9,8,gl),e.set(5,0,6,gl),e.set(8,0,7,gl),i==="pine")for(let n=5;n<21;n++){let s=6.4-(n-5)%5*.9-(n-5)*.22;e.cyl(7,7,Math.max(.8,s),n,n+1,(r,a,o)=>(a-5)%5===0?2782016:If(r>>2,a>>1,o>>2)<90?3112261:3641423)}else{let n=i==="blossom"?[16164288,16367828,15305390]:Ms;e.ellipsoid(7,13,7,6.2,5.6,6.2,(s,r,a)=>{let o=Ue(s>>1,r>>1,a>>1,t)&255;return r>14?o<120?n[1]:n[0]:o<90?n[2]:n[0]}),e.ellipsoid(4,11,9,3,3,3,n[0])}return{v:e,s:.15}}function s_(i){let t=new Vt(12,3,8);t.box(0,0,0,12,1,8,(n,s,r)=>n===0||r===0||n===11||r===7?12160346:8016948);let e=[15881326,16765503,16777215,11697376,16748351];for(let n=1;n<7;n++)for(let s=1;s<11;s++){let r=Ue(s,n,i);r%3===0&&(t.set(s,1,n,5025611),r%2&&t.set(s,2,n,e[r%5]))}return{v:t,s:.12}}function Uf(i){let t=new Vt(4,10,6);return t.box(1,0,2,3,6,4,Dn),t.box(0,6,0,4,9,6,i),t.box(1,9,0,3,10,6,i),t.box(4,7,4,4,10,5,15222076),{v:t,s:.12}}function nh(i,t){let e=new Vt(9,9,19),n=t==="police"?ue:t==="taxi"?i:_e(i,1.08);e.box(0,1,0,9,4,19,(s,r,a)=>r===1?_e(i,.8):t==="police"&&r===3&&a>4&&a<15?3104708:i),e.box(1,4,5,8,7,14,(s,r,a)=>r===6?n:(a===5||a===13||s===1||s===7)&&r>=4?a===5||a===13?Nn:s===1||s===7?a===9?n:or:n:n),e.box(1,7,6,8,8,13,n);for(let s of[3,14])e.box(0,0,s,1,2,s+3,2764085),e.box(8,0,s,9,2,s+3,2764085);return e.set(1,3,18,16774064),e.set(7,3,18,16774064),e.set(1,3,0,15222076),e.set(7,3,0,15222076),e.box(2,2,18,7,3,19,13620184),e.box(2,2,0,7,3,1,13620184),t==="police"&&(e.box(2,8,9,4,9,11,16726843),e.box(5,8,9,7,9,11,3898367),e.box(4,8,9,5,9,11,ue)),t==="taxi"&&e.box(3,8,9,6,9,10,16777215),{v:e,s:.15}}function r_(i){let t=new Vt(9,12,22);t.box(0,1,0,9,10,22,(e,n,s)=>n===1?_e(i,.8):n===5&&s<17?ue:s>=18&&n>=6&&(s===21||e===0||e===8)?Nn:i),t.box(0,6,18,9,10,22,(e,n,s)=>n===9?i:s===21?Nn:e===0||e===8?or:i),t.box(1,10,1,8,11,17,_e(i,.9));for(let e of[3,16])t.box(0,0,e,1,2,e+3,2764085),t.box(8,0,e,9,2,e+3,2764085);return t.set(1,3,21,16774064),t.set(7,3,21,16774064),{v:t,s:.15}}function a_(i,t){let e=new Vt(16,15,13);e.box(0,0,0,16,1,13,10132114),e.walls(1,1,1,15,9,12,(n,s,r)=>r===11&&n>=6&&n<=9&&s<8?_e(i,.7):n===1&&s>3&&s<7&&r>4&&r<8?Nn:n%2?i:_e(i,.9));for(let n=0;n<6;n++)e.box(0,9+n,n,16,10+n,13-n,n%2?t:_e(t,.88));return e.set(10,4,12,16765503),{v:e,s:.15}}function o_(){let i=new Vt(14,2,22);return i.box(0,0,0,14,1,22,(t,e,n)=>t===0||n===0||t===13||n===21?15658212:t===1||n===1||t===12||n===20?8377830:5817565),i.box(11,1,2,12,2,3,12568012),i.box(11,1,4,12,2,5,12568012),{v:i,s:.25}}function l_(i,t,e){let n=new Vt(22,18,18),s=ue,r=_e(t,.75);n.box(1,0,1,21,1,17,_e(i,.85)),n.walls(2,1,2,20,10,16,(o,l,c)=>{let f=c===15,d=c===2,h=o===2||o===19;if(f&&o>=10&&o<=11&&l<=4)return r;if(f&&(o===9||o===12)&&l<=5)return s;let u=l>=2&&l<=3||l>=6&&l<=7;return(f||d)&&u&&(o%5===3||o%5===4)&&!(f&&o>=9&&o<=12&&l<6)||h&&u&&(c%5===3||c%5===4)?Nn:l===5?_e(i,.93):i}),n.box(3,9,3,19,10,15,_e(i,.9));for(let o=0;o<8;o++)n.box(0,10+o,o,22,11+o,18-o,l=>l===0||l===21?_e(t,.7):o%2?t:_e(t,.88));n.box(2,10,8,20,17,10,(o,l,c)=>o===2||o===19?i:void 0);for(let o=10;o<17;o++)for(let l=1;l<17;l++)o-10<Math.min(l,17-l)&&(n.set(2,o,l,i),n.set(19,o,l,i));let a=e&1?5:15;return n.box(a,13,5,a+2,18,7,10771010),n.box(9,4,16,13,5,18,s),n.box(9,0,16,10,4,17,s),n.box(12,0,16,13,4,17,s),{v:n,s:.3}}function c_(i){let t=new Vt(13,10,15);return t.walls(0,0,0,13,8,15,(e,n,s)=>s===14&&e>=2&&e<=10&&n<6?n%2?15263456:13947595:i),t.box(0,8,0,13,9,15,7107196),t.box(0,9,0,13,10,1,7107196),{v:t,s:.3}}function h_(i,t){let e=new Vt(26,22,20);e.box(0,0,0,26,1,20,14275783),e.walls(1,1,1,25,16,19,(n,s,r)=>{let a=s>=2&&s<=5||s>=9&&s<=12;return(r===18||r===1)&&a&&n%4!==0&&n>2&&n<23?s>8?or:Nn:(n===1||n===24)&&a&&r%4!==0&&r>2&&r<17?Nn:s===8?t:i}),e.box(1,15,1,25,16,19,_e(i,.9)),e.box(0,16,0,26,17,20,(n,s,r)=>n===0||r===0||n===25||r===19?ue:13219994),e.box(3,17,3,12,21,11,i),e.box(2,21,2,13,22,12,t),e.box(14,17,4,15,20,5,Dn),e.box(14,19,4,22,20,9,(n,s,r)=>n%3?15881326:ue),e.box(3,8,19,23,9,20,t);for(let n=3;n<23;n+=2)e.set(n,9,19,ue);return{v:e,s:.3}}function u_(i,t,e,n){let s=new Vt(22,17,17);s.box(0,0,0,22,14,16,(r,a,o)=>r>0&&r<21&&o>0&&o<15&&a<13?-1:o===15&&a<7&&a>0?r===10||r===11?a<6?5913130:i:r%7===0?i:Nn:o===15&&a>=9&&a<=11&&r>2&&r<19?e:(o===15||o===0)&&a>=13&&a<14?_e(i,.8):a>8&&a<12&&o===0&&r%4===1?or:i),s.box(1,13,1,21,14,15,8291470),s.box(0,14,0,22,15,16,(r,a,o)=>r===0||o===0||r===21||o===15?_e(i,.8):void 0),s.box(0,7,15,22,8,17,r=>r%4<2?t:ue),s.box(0,8,15,22,9,16,r=>r%4<2?t:ue),s.box(3+n%10,14,4,6+n%10,16,8,12172998);for(let r=4;r<19;r+=3)s.set(r,10,15,(n+r)%2?ue:16769126);return{v:s,s:.3}}function f_(i,t){let e=new Vt(24,40,20);e.box(0,0,0,24,38,20,(n,s,r)=>{if(n>0&&n<23&&r>0&&r<19)return-1;let a=s%7;if(!(n===0||n===23||r===0||r===19))return i;if(a===0)return _e(i,.86);let l=n===0||n===23?r:n;return a>=2&&a<=4&&l%4!==0&&l%4!==3?s<7&&r===19&&n>9&&n<14?5913130:Nn:i});for(let n=7;n<36;n+=7)for(let s=2;s<22;s+=8)e.box(s,n,19,s+4,n+1,20,t);return e.box(0,38,0,24,39,20,9080728),e.box(3,39,3,8,40,7,12172998),e.box(15,39,10,19,40,16,12172998),{v:e,s:.3}}function d_(i,t){let e=new Vt(20,66,20);return e.box(0,0,0,20,62,20,(n,s,r)=>{if(n>0&&n<19&&r>0&&r<19)return-1;let a=n===0||n===19?r:n;return s<4?s===3||a%5===0?t:6131632:a%5===0||a===19?t:s%4===0?_e(t,.92):(s>>2)%2?i:_e(i,1.1)}),e.box(0,62,0,20,63,20,_e(t,.8)),e.box(4,63,4,16,64,16,9080728),e.box(7,64,7,13,65,13,14209870),e.box(9,64,9,11,66,11,16777215),{v:e,s:.5}}function Ff(i,t){let e=new Vt(30,52,18);e.box(0,0,0,30,48,18,(n,s,r)=>{if(n>0&&n<29&&r>0&&r<17)return-1;let a=s%6,o=n===0||n===29?r:n;return s<5?s===4?t:o%6===0?i:or:a===0?ue:a>=2&&a<=4&&o%3!==0?Nn:i});for(let n=6;n<48;n+=6)e.box(0,n,17,30,n+1,18,t);return e.box(0,48,0,30,49,18,t),e.box(6,49,6,24,52,12,(n,s)=>s===51?15222076:ue),{v:e,s:.4}}function p_(){let i=new Vt(14,30,14);for(let[t,e]of[[1,1],[11,1],[1,11],[11,11]])i.box(t,0,e,t+2,18,e+2,8219227);i.box(2,8,2,12,9,3,8219227),i.box(2,8,11,12,9,12,8219227),i.cyl(7,7,6.6,18,27,(t,e)=>e===22?16777215:4961240);for(let t=27;t<30;t++)i.cyl(7,7,6-(t-27)*2,t,t+1,3114672);return{v:i,s:.3}}function m_(){let i=new Vt(21,20,21);i.cyl(10.5,10.5,10.4,0,2,(e,n)=>n?16049345:12601420),i.cyl(10.5,10.5,1.5,2,14,16765503);let t=[16777215,15887242,7328744,16765503,11697376,9428090];for(let e=0;e<6;e++){let n=e/6*Math.PI*2,s=Math.round(10+Math.cos(n)*7),r=Math.round(10+Math.sin(n)*7);i.box(s,2,r,s+1,13,r+1,15255386),i.box(s-1,5,r,s+2,7,r+1,t[e]),i.set(s+1,7,r,t[e])}for(let e=13;e<20;e++)i.cyl(10.5,10.5,10.8-(e-13)*1.5,e,e+1,(n,s,r)=>Math.floor((Math.atan2(r-10,n-10)+4)*2.6)%2?15222076:ue);return{v:i,s:.25}}function g_(){let i=new Vt(31,33,7),t=15,e=17,n=13;for(let r=0;r<33;r++)for(let a=0;a<31;a++){let o=a-t,l=r-e,c=Math.hypot(o,l);Math.abs(c-n)<.6&&(i.set(a,r,2,15222076),i.set(a,r,4,15222076));let f=Math.atan2(l,o);c<n&&Math.abs(f*8/Math.PI%2)<.12*(12/Math.max(c,1))&&i.set(a,r,3,16049345)}i.box(t-1,e-1,1,t+2,e+2,6,16765503);for(let r=0;r<e;r++){let a=Math.round((e-r)*.45);i.set(t-a,r,0,12172998),i.set(t+a,r,0,12172998),i.set(t-a,r,6,12172998),i.set(t+a,r,6,12172998)}let s=[7328744,16765503,15887242,9428090,11697376,16748351,7328744,15887242];for(let r=0;r<8;r++){let a=r/8*Math.PI*2,o=Math.round(t+Math.cos(a)*n),l=Math.round(e+Math.sin(a)*n);i.box(o-1,l-3,1,o+2,l,6,s[r])}return{v:i,s:.4}}function x_(i){let t=new Vt(17,17,17);for(let e=0;e<15;e++){let n=e<6?8.2:8.2-(e-6)*.9;t.cyl(8.5,8.5,Math.max(.6,n),e,e+1,(s,r,a)=>{let o=Math.atan2(a-8,s-8);return r<6&&a>13&&Math.abs(s-8.5)<2?-1:Math.floor((o+4)*2.2)%2?i:ue})}t.box(8,15,8,9,17,9,Ve),t.box(9,16,8,11,17,9,16765503);for(let e=1;e<6;e++)for(let n=1;n<16;n++)for(let s=1;s<16;s++)Math.hypot(s-8,n-8)<7.2&&t.set(s,e,n,-1);return{v:t,s:.2}}function __(){let i=new Vt(14,5,14);for(let t of[1,12])for(let e of[1,12])i.box(t,0,e,t+1,4,e+1,Dn);return i.box(0,3,0,14,4,14,(t,e,n)=>n%2?Qn:13605475),i.box(0,4,0,1,5,14,(t,e,n)=>n%3===0?Dn:void 0),i.box(13,4,0,14,5,14,(t,e,n)=>n%3===0?Dn:void 0),{v:i,s:.3}}function xl(i,t){let e=new Vt(i,4,i),n=[14274753,13484720,15261647,12875599,14858104,12173512];for(let s=0;s<i;s++)for(let r=0;r<i;r++){let a=Math.hypot(r-i/2+.5,s-i/2+.5)/(i/2),o=Ue(r>>1,s>>1,t),l=Math.round((1-a*a)*3.2+((o&3)-1.5)*.35);for(let c=0;c<Math.min(4,l);c++)e.set(r,c,s,c===l-1?n[(o>>>3)%6]:n[(o>>>6)%3])}return{v:e,s:.3}}function v_(i,t,e,n,s){let r=new Vt(5,11,3);return r.box(1,0,1,2,4,2,n),r.box(3,0,1,4,4,2,n),r.box(1,4,0,4,7,3,i),r.box(1,7,0,4,10,3,t),r.box(1,9,0,4,10,3,e),r.box(1,8,0,4,9,1,a=>a===2?t:-1),r.set(1,8,2,e),r.set(3,8,2,e),r.set(2,10,1,e),r.set(1,8,0,2764085),r.set(3,8,0,2764085),s?(r.box(0,6,1,1,11,2,t),r.box(4,6,1,5,11,2,t),r.set(0,6,1,i),r.set(4,6,1,i)):(r.box(0,3,1,1,7,2,t),r.box(4,3,1,5,7,2,t),r.set(0,6,1,i),r.set(4,6,1,i)),{v:r,s:.1}}function y_(){let e=new Vt(11,10,16);e.box(1,2,1,10,4,15,(n,s,r)=>s===2?_e(16763176,.82):16763176),e.box(2,4,5,9,5,11,3817291),e.box(1,4,5,2,9,6,15222076),e.box(9,4,5,10,9,6,15222076),e.box(1,8,5,10,9,11,15222076),e.box(1,4,10,2,9,11,15222076),e.box(9,4,10,10,9,11,15222076),e.box(3,9,7,5,10,9,16726843),e.box(6,9,7,8,10,9,16753211);for(let n of[1,12])e.box(0,0,n,2,3,n+3,2369068),e.box(9,0,n,11,3,n+3,2369068);return e.box(4,3,15,7,4,16,ue),e.set(2,3,15,16774064),e.set(8,3,15,16774064),{v:e,s:.15}}function M_(){let i=new Vt(9,9,24);return i.ellipsoid(4.5,4.5,8,4.4,3.6,7,(t,e,n)=>n>11&&e>3?Nn:e<3?ue:15222076),i.box(4,4,14,5,6,23,15222076),i.box(4,6,21,5,8,23,ue),i.box(1,0,3,2,1,14,Ve),i.box(7,0,3,8,1,14,Ve),i.box(1,1,5,2,2,6,Ve),i.box(7,1,5,8,2,6,Ve),i.box(1,1,11,2,2,12,Ve),i.box(7,1,11,8,2,12,Ve),i.box(4,8,7,5,9,9,Ve),{v:i,s:.15}}function S_(){let i=new Vt(31,1,31);for(let t=0;t<31;t++)i.set(t,0,15,3159100),i.set(15,0,t,3159100);return{v:i,s:.15,cy:0}}function b_(){let i=new Vt(6,7,6);return i.ellipsoid(3,3,3,3,3.4,3,(t,e,n)=>t+e<3?12579071:5224703),i.set(3,6,3,3049160),{v:i,s:.14}}function w_(){let i=new Vt(15,8,15);i.ellipsoid(7.5,0,7.5,7.5,8,7.5,(t,e,n)=>(t+e)%3===0||(n+e)%3===0?15853519:-1);for(let t=0;t<8;t++)for(let e=1;e<14;e++)for(let n=1;n<14;n++){let s=(n+.5-7.5)/6.4,r=(t+.5)/6.9,a=(e+.5-7.5)/6.4;s*s+r*r+a*a<1&&i.set(n,t,e,-1)}return{v:i,s:.16}}var Of=[15983555,12573166,15906976,12575688,16114074,15324400],E_=[14243643,6253434,9132604,3116938,3895222,12731983],T_=[15222076,3898329,16763176,5621664,15895608,11697376],ar={},Wt=(i,t,e)=>{ar[i]={key:i,build:t,tier:1,hp:1,value:3,tag:null,solid:!0,...e}};[[15222076,ue],[3117016,ue],[16763176,2599334]].forEach(([i,t],e)=>Wt("umbrella"+e,()=>Xx(i,t),{tier:1,value:4,tag:"umbrella",solid:!1}));[3117016,15222076,2599334].forEach((i,t)=>Wt("chair"+t,()=>qx(i),{tier:1,value:3,tag:"chair",solid:!1}));Wt("castle",Yx,{tier:1,value:4,tag:"castle",solid:!1,dust:15321468});Wt("cart0",()=>Pf(16164288,7328708),{tier:2,value:14,tag:"cart",heal:18});Wt("cart1",()=>Pf(10477764,15887242),{tier:2,value:14,tag:"cart",heal:18});[0,1,2].forEach(i=>Wt("palm"+i,()=>Zx(i+3),{tier:2,value:10,tag:"tree",fall:!0}));[3117016,15222076].forEach((i,t)=>Wt("boat"+t,()=>Jx(i),{tier:2,value:10,tag:"boat",solid:!1}));Wt("lifeguard",$x,{tier:3,hp:2,value:34,tag:"tower"});[15222076,3117016,2601082,16757279].forEach((i,t)=>Wt("hut"+t,()=>Kx(i),{tier:3,hp:2,value:28,tag:"hut"}));Wt("lighthouse",Qx,{tier:6,hp:3,value:900,tag:"landmark"});[0,1].forEach(i=>Wt("rock"+i,()=>jx(i+9),{tier:4,hp:2,value:30,dust:10197910}));Wt("bench",t_,{tier:1,value:3,tag:"bench",solid:!1});Wt("lamp",e_,{tier:1,value:3,tag:"lamp"});Wt("bin0",()=>Lf(4168282),{tier:1,value:2,solid:!1});Wt("bin1",()=>Lf(3898329),{tier:1,value:2,solid:!1});Wt("stall0",()=>Df(15222076,16049345),{tier:3,hp:2,value:30,tag:"stall"});Wt("stall1",()=>Df(2599334,16771504),{tier:3,hp:2,value:30,tag:"stall"});Wt("fence0",()=>Nf(ue),{tier:1,value:2,tag:"fence"});Wt("fence1",()=>Nf(11895374),{tier:1,value:2,tag:"fence"});[0,1].forEach(i=>Wt("hedge"+i,()=>n_(i+5),{tier:1,value:3,tag:"hedge",dust:5025611}));[0,1,2].forEach(i=>Wt("bush"+i,()=>i_(i),{tier:1,value:2,tag:"hedge",solid:!1,dust:5025611}));Wt("tree0",()=>eh("round",1),{tier:2,value:9,tag:"tree",fall:!0});Wt("tree1",()=>eh("pine",2),{tier:2,value:9,tag:"tree",fall:!0});Wt("tree2",()=>eh("blossom",3),{tier:2,value:11,tag:"tree",fall:!0});[0,1].forEach(i=>Wt("flowers"+i,()=>s_(i+1),{tier:1,value:2,solid:!1,noShadow:!0}));Wt("mailbox0",()=>Uf(3898329),{tier:1,value:2,tag:"mailbox"});Wt("mailbox1",()=>Uf(15222076),{tier:1,value:2,tag:"mailbox"});T_.forEach((i,t)=>Wt("car"+t,()=>nh(i),{tier:2,hp:2,value:14,tag:"car"}));Wt("taxi",()=>nh(16763176,"taxi"),{tier:2,hp:2,value:16,tag:"car"});[16052974,2599334,15895608].forEach((i,t)=>Wt("van"+t,()=>r_(i),{tier:3,hp:2,value:26,tag:"car"}));[[11895374,3116938],[14208440,14243643],[8038082,6253434]].forEach(([i,t],e)=>Wt("shed"+e,()=>a_(i,t),{tier:3,hp:2,value:30,tag:"shed"}));Wt("pool",o_,{tier:3,hp:1,value:32,tag:"pool",solid:!1,splash:!0,dust:8377830});Of.forEach((i,t)=>Wt("house"+t,()=>l_(i,E_[t],t),{tier:4,hp:3,value:110,tag:"house",rubble:"rubble1"}));[0,1].forEach(i=>Wt("garage"+i,()=>c_(Of[i*2+1]),{tier:4,hp:2,value:70,tag:"house",rubble:"rubble0"}));[[16183782,3117016],[15913395,2599334],[15002866,15222076]].forEach(([i,t],e)=>Wt("villa"+e,()=>h_(i,t),{tier:5,hp:3,value:260,tag:"house",rubble:"rubble2"}));[[15983555,15222076,3117016],[12575688,2599334,15222076],[15906976,3895222,16763176],[15130866,15895608,2599334]].forEach(([i,t,e],n)=>Wt("shop"+n,()=>u_(i,t,e,n*3),{tier:4,hp:3,value:120,tag:"shop",rubble:"rubble1"}));[[15321512,3116938],[14147046,15222076],[15981728,3895222]].forEach(([i,t],e)=>Wt("apart"+e,()=>f_(i,t),{tier:5,hp:3,value:320,tag:"block",rubble:"rubble2"}));[[6269139,15330802],[7324352,16052196],[8361417,14673390]].forEach(([i,t],e)=>Wt("office"+e,()=>d_(i,t),{tier:6,hp:3,value:700,tag:"tower",rubble:"rubble3"}));Wt("hotel0",()=>Ff(16176324,2599334),{tier:6,hp:3,value:650,tag:"tower",rubble:"rubble3"});Wt("hotel1",()=>Ff(16379599,15222076),{tier:6,hp:3,value:650,tag:"tower",rubble:"rubble3"});Wt("watertower",p_,{tier:5,hp:2,value:200,tag:"landmark",splash:!0});Wt("carousel",m_,{tier:4,hp:2,value:150,tag:"ride"});Wt("ferris",g_,{tier:6,hp:3,value:600,tag:"ride"});[15222076,3117016,11697376].forEach((i,t)=>Wt("tent"+t,()=>x_(i),{tier:3,hp:2,value:36,tag:"ride"}));Wt("pier",__,{tier:4,hp:1,value:40,tag:"pier",solid:!1});Wt("rubble0",()=>xl(10,1),{tier:99,solid:!1,deco:!0});Wt("rubble1",()=>xl(16,2),{tier:99,solid:!1,deco:!0});Wt("rubble2",()=>xl(22,3),{tier:99,solid:!1,deco:!0});Wt("rubble3",()=>xl(30,4),{tier:99,solid:!1,deco:!0});var A_=[15222076,3117016,16763176,2601082,15887242,16777215],R_=[15911328,13012318,9263675,16111544],C_=[3811872,14725194,2038295,10506797],I_=[3100543,15325360,3817291,2599334],ih=6;for(let i=0;i<ih;i++)for(let t of[0,1])Wt(`person${i}_${t}`,()=>v_(A_[i],R_[i%4],C_[i*3%4],I_[(i+1)%4],t),{actor:!0});Wt("buggy",y_,{actor:!0,tier:3,value:40,dust:16763176});Wt("police",()=>nh(3104708,"police"),{actor:!0,tier:3,value:50});Wt("heli",M_,{actor:!0,tier:5,value:120});Wt("rotor",S_,{actor:!0});Wt("balloon",b_,{actor:!0});Wt("net",w_,{actor:!0});var Cf=new Map;function Sn(i){let t=Cf.get(i);if(t)return t;let e=ar[i],n=e.build(),s=ml(n.v,n.s,{cy:n.cy??0,ground:!e.actor&&!e.deco}),r=s.userData;return t={...e,geo:s,s:n.s,hx:r.w/2,hz:r.d/2,h:r.h,palette:r.palette,voxels:r.voxels},Cf.set(i,t),t}var rS=Object.keys(ar).filter(i=>!ar[i].actor);var Nt=40,$e=80,bn=6,Gn=i=>34+Math.sin(i*.15)*.9+Math.sin(i*.047+1)*1.4,P_=4e3,Fe=i=>[i>>16&255,i>>8&255,i&255],Me={grass:Fe(8176207),lawnA:Fe(8965208),lawnB:Fe(8043851),sand:Fe(15980955),wet:Fe(14467210),plank:Fe(13208922),plank2:Fe(12287823),gap:Fe(9396024),road:Fe(6120306),line:Fe(15921126),yellow:Fe(16109386),walk:Fe(14472904),walkLine:Fe(13090993),drive:Fe(12433322),plaza:Fe(15128251),plaza2:Fe(14206116),dirt:Fe(15191960),dirt2:Fe(14270084),path:Fe(14733222),soil:Fe(9071176),park:Fe(7584586)},Bf=[[15222076,16777215],[3117016,16765503],[2601082,16777215],[15887242,16773572],[11697376,16777215]].map(i=>i.map(Fe));function zf(i,t={}){let e=t.seed??1,n=new ci({vertexColors:!0}),s={time:{value:0}},r=new Map,a=new xe,o=new yn,l=new In,c=new nt,f=new nt;function d(J){let et=r.get(J);if(et)return et;let lt=Sn(J);return et={key:J,m:lt,n:0,cap:0,owners:[],mesh:null},h(et,16),r.set(J,et),et}function h(J,et){let lt=new Vi(J.m.geo,n,et);lt.instanceMatrix.setUsage(nr),lt.frustumCulled=!1,lt.receiveShadow=!0,lt.count=J.n,J.mesh&&(lt.instanceMatrix.array.set(J.mesh.instanceMatrix.array.subarray(0,J.n*16)),i.remove(J.mesh),J.mesh.dispose()),J.mesh=lt,J.cap=et,i.add(lt),lt.castShadow=Se(J)}let u=!0;function x(J,et){l.set(et.tx||0,et.rot,et.tz||0),o.setFromEuler(l);let lt=et.wob>0?1+Math.sin(et.wob*40)*.08*et.wob:1;c.set(et.x,et.y||0,et.z),f.set(lt*(et.sx||1),(2-lt)*(et.sy||1),lt*(et.sx||1)),a.compose(c,o,f),a.toArray(J.mesh.instanceMatrix.array,et.slot*16),J.mesh.instanceMatrix.needsUpdate=!0}function M(J){let et=d(J.key);et.n>=et.cap&&h(et,et.cap*2),J.slot=et.n,et.owners[et.n]=J,et.n++,et.mesh.count=et.n,x(et,J)}function m(J){if(J.slot<0)return;let et=r.get(J.key),lt=et.n-1,Ht=et.mesh.instanceMatrix.array;if(J.slot!==lt){Ht.copyWithin(J.slot*16,lt*16,lt*16+16);let W=et.owners[lt];et.owners[J.slot]=W,W.slot=J.slot}et.owners[lt]=null,et.n--,et.mesh.count=et.n,J.slot=-1,et.mesh.instanceMatrix.needsUpdate=!0}let g=J=>{J.slot>=0&&x(r.get(J.key),J)},T=`
    uniform float uTime;
    float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`,F=new dn({uniforms:{uTime:s.time,uShallow:{value:new jt(6480854)},uMid:{value:new jt(2533078)},uDeep:{value:new jt(1602237)}},vertexShader:`${T}
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix * vec4(position, 1.0);
        w.y += sin(w.x * 0.31 + uTime * 1.3) * 0.07 + sin(w.z * 0.47 - uTime * 1.05) * 0.06;
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${T}
      uniform vec3 uShallow, uMid, uDeep; varying vec3 vW;
      float shore(float x){ return 34.0 + sin(x * 0.15) * 0.9 + sin(x * 0.047 + 1.0) * 1.4; }
      void main(){
        float d = vW.z - shore(vW.x);
        vec3 c = mix(uShallow, uMid, smoothstep(0.0, 14.0, d));
        c = mix(c, uDeep, smoothstep(14.0, 90.0, d));
        // drifting light bands and glints
        float band = sin(vW.z * 0.8 + sin(vW.x * 0.13 + uTime * 0.4) * 2.2 - uTime * 1.2);
        c += vec3(0.10, 0.13, 0.12) * smoothstep(0.92, 1.0, band) * (1.0 - smoothstep(8.0, 60.0, d));
        vec2 cell = floor(vW.xz * 5.0); float g = hsh(cell + floor(uTime * 3.0));
        c += vec3(0.35) * step(0.996, g) * smoothstep(2.0, 10.0, d);
        // shore foam: a white line that washes in and out
        float wash = sin(uTime * 0.9 + vW.x * 0.05) * 0.6;
        float foam = smoothstep(1.3, 0.2, abs(d - 0.6 - wash)) + smoothstep(0.5, 0.0, d - wash * 0.5);
        float lace = step(0.5, hsh(floor(vW.xz * 4.0)));
        c = mix(c, vec3(0.96, 0.98, 1.0), clamp(foam * (0.75 + lace * 0.25), 0.0, 1.0) * step(-1.5, d));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),w=new qi(1,1,90,90);w.rotateX(-Math.PI/2),w.translate(.5,0,.5);let P=new Oe(w,F);P.position.y=-.18,P.frustumCulled=!1,P.renderOrder=-1,i.add(P);let _=new dn({uniforms:{uTime:s.time},vertexShader:`varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${T}
      varying vec2 vUv; varying vec3 vW;
      void main(){
        vec3 c = mix(vec3(0.2, 0.72, 0.86), vec3(0.42, 0.86, 0.93), vUv.y);
        float r = sin(vW.x * 5.0 + sin(vW.z * 4.0 + uTime * 2.0) * 1.5 + uTime * 1.6) * sin(vW.z * 4.5 - uTime * 1.3);
        c += vec3(0.5) * smoothstep(0.72, 0.95, r);
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        c = mix(c, vec3(0.12, 0.55, 0.72), smoothstep(0.08, 0.0, edge) * 0.5);
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),p=new qi(3,5);p.rotateX(-Math.PI/2);let y={n:0,cap:0,owners:[],mesh:null,m:{geo:p}};function O(J){let et=new Vi(p,_,J);et.frustumCulled=!1,et.count=y.n,et.receiveShadow=!1,y.mesh&&(et.instanceMatrix.array.set(y.mesh.instanceMatrix.array.subarray(0,y.n*16)),i.remove(y.mesh),y.mesh.dispose()),y.mesh=et,y.cap=J,i.add(et)}O(16);function E(J){y.n>=y.cap&&O(y.cap*2);let et={x:J.x,z:J.z,y:.43,rot:J.rot,slot:y.n,key:"_pw"};y.owners[y.n]=et,y.n++,y.mesh.count=y.n,J.water=et,l.set(0,J.rot,0),o.setFromEuler(l),c.set(et.x,et.y,et.z),f.set(1,1,1),a.compose(c,o,f),a.toArray(y.mesh.instanceMatrix.array,et.slot*16),y.mesh.instanceMatrix.needsUpdate=!0}function R(J){let et=J.water;if(!et||et.slot<0)return;let lt=y.n-1,Ht=y.mesh.instanceMatrix.array;if(et.slot!==lt){Ht.copyWithin(et.slot*16,lt*16,lt*16+16);let W=y.owners[lt];y.owners[et.slot]=W,W.slot=et.slot}y.owners[lt]=null,y.n--,y.mesh.count=y.n,et.slot=-1,J.water=null,y.mesh.instanceMatrix.needsUpdate=!0}let N=new fn;N.setAttribute("position",new Ce([0,0,0,1,0,0,1,0,1,0,0,1],3)),N.setAttribute("normal",new Ce([0,1,0,0,1,0,0,1,0,0,1,0],3)),N.setAttribute("uv",new Ce([0,0,1,0,1,1,0,1],2)),N.setIndex([0,3,2,0,2,1]);let b=[];function C(){let J=b.pop();if(!J){let et=new Uint8Array($e*$e*4),lt=new fs(et,$e,$e,Ln);lt.magFilter=Ge,lt.minFilter=Jn,lt.generateMipmaps=!0,lt.colorSpace=We,lt.anisotropy=4;let Ht=new ci({map:lt,alphaTest:.5}),W=new Oe(N,Ht);W.scale.set(Nt,1,Nt),W.receiveShadow=!0,W.matrixAutoUpdate=!0,J={mesh:W,tex:lt,data:et}}return J}function z(J,et){let lt=J*Nt,Ht=et*Nt,W=dl(Ue(e,J,et,81)),Jt=new Uint8Array($e*$e*4),B=[],ae=[],Ut=[],ee=(k,U,L,D)=>Ut.every(Z=>k>=Z[2]||L<=Z[0]||U>=Z[3]||D<=Z[1]),pt=(k,U,L,D=0,Z=!0)=>{if(!ar[k])return!1;let Et=Sn(k),ct=Math.abs(Math.sin(D))>.5,It=ct?Et.hz:Et.hx,qt=ct?Et.hx:Et.hz;return Z&&Ut.push([U-It,L-qt,U+It,L+qt]),B.push({key:k,x:lt+U,z:Ht+L,rot:D}),!0},Lt=(k,U,L,D=0,Z=.2)=>{let ut=Sn(k),Et=Math.abs(Math.sin(D))>.5,ct=(Et?ut.hz:ut.hx)+Z,It=(Et?ut.hx:ut.hz)+Z;return U-ct<0||L-It<0||U+ct>Nt||L+It>Nt||!ee(U-ct,L-It,U+ct,L+It)?!1:pt(k,U,L,D)},Rt=(k,U)=>(Ue(J*$e+k,et*$e+U,e,7)&255)/255,Dt=(k,U,L,D=1)=>{if(k<0||U<0||k>=$e||U>=$e)return;let Z=(U*$e+k)*4;Jt[Z]=Math.min(255,L[0]*D),Jt[Z+1]=Math.min(255,L[1]*D),Jt[Z+2]=Math.min(255,L[2]*D),Jt[Z+3]=255},A=(k,U,L,D,Z)=>{for(let ut=Math.max(0,Math.round(U*2));ut<Math.min($e,Math.round(D*2));ut++)for(let Et=Math.max(0,Math.round(k*2));Et<Math.min($e,Math.round(L*2));Et++)Z(Et,ut)},v=(k,U,L,D,Z,ut=.04)=>A(k,U,L,D,(Et,ct)=>Dt(Et,ct,Z,1+(Rt(Et,ct)-.5)*2*ut)),K=(k,U,L,D)=>A(k,U,L,D,(Z,ut)=>Dt(Z,ut,Me.grass,(Z+J*$e>>1)+(ut+et*$e>>1)&1?1.04:.97+(Rt(Z,ut)-.5)*.05)),mt=(k,U,L,D,Z)=>A(k,U,L,D,(ut,Et)=>Dt(ut,Et,(Z?ut:Et)>>2&1?Me.lawnA:Me.lawnB,1+(Rt(ut,Et)-.5)*.05)),ht=(k,U,L,D)=>A(k,U,L,D,(Z,ut)=>Dt(Z,ut,Z%4===0||ut%4===0?Me.walkLine:Me.walk,1+(Rt(Z,ut)-.5)*.04)),gt=et>=1?"sea":et===0?"beach":q(J,et);if(gt==="sea")J%6===0&&et===1&&G(B,pt,J);else if(gt==="beach"){for(let L=0;L<$e;L++)for(let D=0;D<$e;D++){let Z=D/2+.25,ut=L/2+.25,Et=Gn(lt+Z);ut<5?Dt(D,L,L%2?Me.plank:Me.plank2,(D+(L>>1)*5)%9===0?.8:1+(Rt(D,L)-.5)*.06):ut<5.5?Dt(D,L,Me.gap):ut<Et-2.2?Dt(D,L,Me.sand,1+(Rt(D,L)-.5)*.035-(Rt(L,D)>.985?.06:0)):ut<Et&&Dt(D,L,Me.wet,1+(Rt(D,L)-.5)*.05-(ut-Et+2.2)*.04)}for(let L=3+W()*2;L<Nt-2;L+=8+W()*2)pt("lamp",L,.7),ae.push([L+2,2.5]);for(let L=7;L<Nt-3;L+=9+W()*5)W()<.75&&pt("bench",L,1,0);if(W()<.6){let L=6+W()*26;Lt(W()<.5?"cart0":"cart1",L,7.2,Math.PI/2)}let k=(J%9+9)%9===4;if(k){pt("lighthouse",22,22);for(let[L,D,Z]of[[-5,2,0],[5,3,1],[-3,6,1],[4,-4,0],[0,6.5,0]])pt("rock"+Z,22+L,22+D,(W()*4|0)*Math.PI/2)}if(J%6===0&&Ut.push([16,27,24,Nt]),!k&&W()<.5){let L=3+(W()*3|0),D=4+W()*(Nt-8-L*2.2);for(let Z=0;Z<L;Z++)pt("hut"+(Z+J&3),D+Z*2.2,7.6,0)}for(let L=2+W()*4;L<Nt-2;L+=7+W()*6)Lt("palm"+(W()*3|0),L,6.3+W()*1.5);!k&&W()<.45&&Lt("lifeguard",8+W()*24,20+W()*4,0);let U=k?3:7+(W()*6|0);for(let L=0,D=0;L<U&&D<60;D++){let Z=2+W()*(Nt-4),ut=11+W()*17;if(!Lt("umbrella"+(W()*3|0),Z,ut,0,.6))continue;L++;let Et=Bf[W()*Bf.length|0],ct=Z+(W()<.5?-1.6:.9),It=ut+.3;A(ct,It-.9,ct+1,It+1.1,(qt,_t)=>Dt(qt,_t,_t%2?Et[0]:Et[1])),W()<.7&&Lt("chair"+(W()*3|0),Z+(W()<.5?1.2:-1.2),ut+1.2,Math.PI),ae.push([Z+1.5,ut+1.5])}for(let L=0;L<2+W()*3;L++)Lt("castle",3+W()*(Nt-6),Gn(lt+20)-4.5+W()*2,0);W()<.35&&Lt("boat"+(W()*2|0),4+W()*30,28+W()*2,Math.PI/2+W()*.4),J%6===0&&G(B,pt,J);for(let L=0;L<4;L++)ae.push([3+W()*34,9+W()*20])}else{v(0,34,Nt,Nt,Me.road,.025),v(0,0,bn,Nt,Me.road,.025),A(bn+2,37,Nt,37.5,D=>{(D>>2)%3!==0&&Dt(D,74,Me.line)}),A(0,0,bn,32,(D,Z)=>{D===6&&(Z>>2)%3!==0&&Dt(D,Z,Me.line)});for(let D=0;D<6;D++)A(bn+.3,34.4+D,bn+1.8,34.9+D,(Z,ut)=>Dt(Z,ut,Me.line,.98)),A(.4+D,32.6,.9+D,33.8,(Z,ut)=>Dt(Z,ut,Me.line,.98));A(0,34,bn,Nt,(D,Z)=>Dt(D,Z,Me.road,.96)),ht(bn,0,bn+1.5,34),ht(bn,32.5,Nt,34),ht(bn,0,Nt,1.5),ht(Nt-1.5,0,Nt,34),Ut.push([0,32.5,Nt,Nt],[0,0,bn+1.5,Nt],[0,0,Nt,1.5],[Nt-1.5,0,Nt,34]);for(let D=10+W()*3;D<Nt-3;D+=9+W()*3)pt("lamp",D,33.2,0,!1),ae.push([D+1.5,33.3]);for(let D=4+W()*3;D<31;D+=10+W()*3)pt("lamp",bn+.75,D,0,!1),ae.push([bn+.8,D+2]);for(let D=9+W()*4;D<Nt-4;D+=4+W()*6)W()<(gt==="down"?.25:.45)&&pt(W()<.12?"taxi":"car"+(W()*6|0),D,34.8,W()<.5?Math.PI/2:-Math.PI/2,!1);let k=bn+1.5,U=1.5,L=Nt-1.5-k;if(gt==="park")vt(k,U,L);else if(gt==="fair")H(k,U,L);else if(gt==="town")at(k,U,L);else if(gt==="down")ot(k,U,L);else for(let D=0;D<2;D++)for(let Z=0;Z<2;Z++)Mt(k+Z*L/2,U+D*L/2,L/2,D===1,gt==="sub2")}function Mt(k,U,L,D,Z){let ut=(oe,ln)=>D?[k+oe,U+ln]:[k+L-oe,U+L-ln],Et=oe=>D?oe:oe+Math.PI,ct=(oe,ln,On,ii=0,ns)=>{let[si,Dl]=ut(ln,On);return Lt(oe,si,Dl,Et(ii),ns)},[It,qt]=ut(0,0),[_t,ge]=ut(L,L);mt(Math.min(It,_t),Math.min(qt,ge),Math.max(It,_t),Math.max(qt,ge),W()<.5);let Pe=Z&&W()<.55,ni=3+W()*1.5+(Pe?1:0),Li=Pe?7.4:8.2,mi=ni<5?L-2.2:1.6;{let[oe,ln]=ut(mi-1,Li-1),[On,ii]=ut(mi+1,L);v(Math.min(oe,On),Math.min(ln,ii),Math.max(oe,On),Math.max(ln,ii),Me.drive,.03)}let ma=Pe?"villa"+(W()*3|0):"house"+(W()*6|0),ga=Sn(ma),Di=Pe?8.2:6.6,gi=Li-ga.hz;ct(ma,Di,gi,0,.1);{let[oe,ln]=ut(Di-.5,Li),[On,ii]=ut(Di+.5,L);A(Math.min(oe,On),Math.min(ln,ii),Math.max(oe,On),Math.max(ln,ii),(ns,si)=>Dt(ns,si,(ns+si)%3?Me.path:Me.walkLine))}W()<.7&&ct(W()<.12?"van"+(W()*3|0):"car"+(W()*6|0),mi,Li+2.2,0,.05);let Rs=W()<.45;for(let oe=1.05;oe<L-.5;oe+=2.08)Math.abs(oe-Di)<1.4||Math.abs(oe-mi)<1.8||ct(Rs?"hedge"+(W()*2|0):"fence"+(W()<.7?0:1),oe,L-.35,0,0);for(let oe=1.2;oe<L-1.5;oe+=2.1)W()<.85&&ct(Rs?"fence1":"hedge"+(W()*2|0),.4,oe,Math.PI/2,0);ct("mailbox"+(W()*2|0),Di+1.1,L-.9,0,0),W()<(Z?.75:.4)&&ct("pool",5+W()*5,3.2,Math.PI/2,.4),W()<.55&&ct("shed"+(W()*3|0),L-2.3,2,0,.3);for(let oe=0;oe<3;oe++)ct("tree"+(W()*3|0),1.6+W()*(L-3.2),1.4+W()*1.8,0,.1);for(let oe=0;oe<2;oe++)ct("flowers"+(W()*2|0),1.5+W()*(L-3),Li+1+W()*3,0,.1);for(let oe=0;oe<3;oe++)ct("bush"+(W()*3|0),1+W()*(L-2),1+W()*(L-2),0,.05);if(W()<.4){let[oe,ln]=ut(mi+1.6,L-2);ae.push([oe,ln])}}function at(k,U,L){v(k,U,k+L,U+L,Me.walk,.03);for(let D of[!0,!1]){let Z=.3;for(;Z<L-6;){let ut="shop"+(W()*4|0),Et=Sn(ut);if(Z+Et.hx*2>L)break;let ct=D?U+L-Et.hz-.4:U+Et.hz+.4;pt(ut,k+Z+Et.hx,ct,D?0:Math.PI),ae.push([k+Z+Et.hx,D?U+L+.6:U-.3]),Z+=Et.hx*2+.4}}if(W()<.6)for(let D=0;D<2;D++){let Z="apart"+(W()*3|0);Lt(Z,k+8+D*15,U+L/2,W()<.5?0:Math.PI/2,.1)}else{v(k+1,U+7,k+L-1,U+L-7,Me.road,.03);for(let D=k+2;D<k+L-2;D+=1.8)A(D,U+8,D+.15,U+12,(Z,ut)=>Dt(Z,ut,Me.line));for(let D=k+2.9;D<k+L-2;D+=1.8)W()<.7&&Lt(W()<.2?"van"+(W()*3|0):"car"+(W()*6|0),D,U+10,W()<.5?0:Math.PI,0);for(let D=k+2;D<k+L-2;D+=1.8)A(D,U+L-12,D+.15,U+L-8,(Z,ut)=>Dt(Z,ut,Me.line));for(let D=k+2.9;D<k+L-2;D+=1.8)W()<.6&&Lt("car"+(W()*6|0),D,U+L-10,0,0);W()<.6&&Lt("watertower",k+L/2,U+L/2,0,.1)}for(let D=0;D<4;D++)Lt("tree"+(W()*2|0),k+2+W()*(L-4),U+7+W()*(L-14),0,.2);for(let D=0;D<3;D++)Lt("bench",k+2+W()*(L-4),U+7+W()*(L-14),0,.2);for(let D=0;D<2;D++)Lt("bin"+(D&1),k+2+W()*(L-4),U+7+W()*(L-14),0,.2);for(let D=0;D<3;D++)ae.push([k+3+W()*(L-6),U+L/2+(W()-.5)*8])}function ot(k,U,L){A(k,U,k+L,U+L,(Z,ut)=>Dt(Z,ut,(Z>>2)+(ut>>2)&1?Me.plaza:Me.plaza2,1+(Rt(Z,ut)-.5)*.04));let D=W();if(D<.45)for(let[Z,ut]of[[.28,.28],[.72,.28],[.28,.72],[.72,.72]])W()<.8&&Lt("office"+(W()*3|0),k+Z*L,U+ut*L,0,.2);else D<.75?(Lt("hotel"+(W()*2|0),k+L/2,U+L-5,0,.2),Lt("office"+(W()*3|0),k+8,U+8,0,.2),Lt("apart"+(W()*3|0),k+L-8,U+7,0,.2)):(Lt("office"+(W()*3|0),k+7.5,U+L/2,0,.2),Lt("apart"+(W()*3|0),k+L-7,U+8,Math.PI/2,.2),Lt("hotel"+(W()*2|0),k+L-8,U+L-5,0,.2));Lt("pool",k+L/2,U+L/2,Math.PI/2,.5);for(let Z=0;Z<10;Z++)Lt(Z<5?"tree"+(W()*3|0):Z<8?"bench":"lamp",k+1.5+W()*(L-3),U+1.5+W()*(L-3),0,.2);for(let Z=0;Z<4;Z++)ae.push([k+3+W()*(L-6),U+3+W()*(L-6)])}function vt(k,U,L){K(k,U,k+L,U+L),A(k,U+L/2-1,k+L,U+L/2+1,(D,Z)=>Dt(D,Z,Me.path,1+(Rt(D,Z)-.5)*.06)),A(k+L/2-1,U,k+L/2+1,U+L,(D,Z)=>Dt(D,Z,Me.path,1+(Rt(D,Z)-.5)*.06)),Ut.push([k,U+L/2-1,k+L,U+L/2+1],[k+L/2-1,U,k+L/2+1,U+L]),Lt("pool",k+L*.75,U+L*.25,Math.PI/2,.5);for(let D=0;D<16;D++)Lt("tree"+(W()*3|0),k+1+W()*(L-2),U+1+W()*(L-2),0,.3);for(let D=0;D<6;D++)Lt("flowers"+(W()*2|0),k+1+W()*(L-2),U+1+W()*(L-2),0,.2);for(let D=0;D<4;D++)Lt("bench",k+L/2+(W()<.5?-2.4:2.4),U+2+W()*(L-4),Math.PI/2,.1);for(let D=0;D<6;D++)Lt("bush"+(W()*3|0),k+1+W()*(L-2),U+1+W()*(L-2),0,.1);W()<.6&&Lt(W()<.5?"cart0":"cart1",k+L/2+2,U+L/2+2.5,0,.1);for(let D=0;D<6;D++)ae.push([k+L/2+(W()-.5)*2,U+2+W()*(L-4)])}function H(k,U,L){A(k,U,k+L,U+L,(D,Z)=>Dt(D,Z,D+Z>>3&1?Me.dirt:Me.dirt2,1+(Rt(D,Z)-.5)*.06)),Lt("ferris",k+L/2,U+5,0,.4),Lt("carousel",k+8,U+L-9,0,.4);for(let D=0;D<3;D++)Lt("tent"+D,k+4+W()*(L-8),U+10+W()*(L-14),0,.4);for(let D=0;D<3;D++)Lt("stall"+(D&1),k+3+W()*(L-6),U+9+W()*(L-12),0,.3);for(let D=0;D<2;D++)Lt("cart"+D,k+3+W()*(L-6),U+9+W()*(L-12),0,.3);for(let D=0;D<8;D++)Lt(D<4?"lamp":"bin"+(D&1),k+1+W()*(L-2),U+1+W()*(L-2),0,.3);for(let D=0;D<10;D++)ae.push([k+3+W()*(L-6),U+9+W()*(L-12)])}for(let k of B){let U=Sn(k.key);if(U.deco||U.h<.5||!U.solid||U.tag==="tree"||U.tag==="lamp"||U.tag==="landmark")continue;let L=Math.abs(Math.sin(k.rot))>.5,D=L?U.hz:U.hx,Z=L?U.hx:U.hz,ut=k.x-lt,Et=k.z-Ht,ct=.45;A(ut-D-ct,Et-Z-ct,ut+D+ct,Et+Z+ct,(It,qt)=>{let _t=(qt*$e+It)*4;Jt[_t+3]&&(Jt[_t]*=.84,Jt[_t+1]*=.84,Jt[_t+2]*=.86)})}return{objs:B,tex:Jt,spots:ae,kind:gt}}function G(J,et,lt){for(let W=0;W<9;W++){let Jt=32+W*4.2,B=Math.floor(Jt/Nt);J.__cz,J.push({key:"pier",x:lt*Nt+20,z:Jt,rot:0,own:B}),W===8&&(J.push({key:"bench",x:lt*Nt+20-1,z:Jt+.5,rot:Math.PI,y:1.2,own:B}),J.push({key:"lamp",x:lt*Nt+20+1.6,z:Jt,rot:0,y:1.2,own:B}))}}function q(J,et){let lt=-et,Ht=Ue(e,J,et,209)/4294967296;if(Ht<.07)return"park";if(lt>=3&&Ht<.17)return"fair";let W=Ue(e,J,et,210)/4294967296;return lt<=3?"sub1":lt<=7?W<.15?"town":"sub2":lt<=12?W<.25?"sub2":"town":W<.25?"town":"down"}let rt=new Map,X=new Map,tt=(J,et)=>J+","+et;function it(J,et){let lt=z(J,et),Ht=tt(J,et),W=X.get(Ht),Jt={cx:J,cz:et,key:Ht,objs:[],spots:lt.spots,kind:lt.kind,ground:null};if(lt.kind!=="sea"){let B=C();B.data.set(lt.tex),B.tex.needsUpdate=!0,B.mesh.position.set(J*Nt,0,et*Nt),i.add(B.mesh),Jt.ground=B}return lt.objs.forEach((B,ae)=>{if(B.own!==void 0&&B.own!==et)return;let Ut=Sn(B.key),ee=Math.abs(Math.sin(B.rot))>.5,pt=ee?Ut.hz:Ut.hx,Lt=ee?Ut.hx:Ut.hz,Rt={key:B.key,m:Ut,x:B.x,z:B.z,y:B.y||0,rot:B.rot,idx:ae,ch:Jt,hp:Ut.hp,alive:!0,slot:-1,wob:0,minx:B.x-pt,maxx:B.x+pt,minz:B.z-Lt,maxz:B.z+Lt,r:Math.max(pt,Lt)};if(W&&W.has(ae)){Rt.alive=!1,Ut.rubble?ft(Jt,Rt):Ut.splash&&B.key==="pool"&&(Rt.dry=!0,M(Rt),Jt.objs.push(Rt));return}M(Rt),Jt.objs.push(Rt),B.key==="pool"&&E(Rt)}),rt.set(Ht,Jt),Jt}function ft(J,et){let lt=et.m.rubble,Ht=Sn(lt),W={key:lt,m:Ht,x:et.x,z:et.z,y:0,rot:et.rot,ch:J,alive:!1,deco:!0,slot:-1,minx:et.x,maxx:et.x,minz:et.z,maxz:et.z,r:0,sx:Math.min(1.25,Math.max(et.maxx-et.minx,et.maxz-et.minz)/(Ht.hx*2))};M(W),J.objs.push(W)}function yt(J){for(let et of J.objs)et.water&&R(et),m(et);J.objs.length=0,J.ground&&(i.remove(J.ground.mesh),b.push(J.ground),J.ground=null),rt.delete(J.key)}let $=[0,0,-1,-1];function dt(J,et,lt,Ht,W=99){$=[J,et,lt,Ht];for(let Ut of[...rt.values()])(Ut.cx<J-1||Ut.cx>lt+1||Ut.cz<et-1||Ut.cz>Ht+1)&&yt(Ut);let Jt=(J+lt)/2,B=(et+Ht)/2,ae=[];for(let Ut=et;Ut<=Ht;Ut++)for(let ee=J;ee<=lt;ee++)!rt.has(tt(ee,Ut))&&Ut<=2&&ae.push([ee,Ut,(ee-Jt)**2+(Ut-B)**2]);ae.sort((Ut,ee)=>Ut[2]-ee[2]);for(let Ut=0;Ut<ae.length&&Ut<W;Ut++)it(ae[Ut][0],ae[Ut][1]);return ae.length-Math.min(ae.length,W)}function wt(J,et,lt,Ht){let W=Math.floor((J-lt-2)/Nt),Jt=Math.floor((J+lt+2)/Nt),B=Math.floor((et-lt-2)/Nt),ae=Math.floor((et+lt+2)/Nt);for(let Ut=B;Ut<=ae;Ut++)for(let ee=W;ee<=Jt;ee++){let pt=rt.get(tt(ee,Ut));if(pt)for(let Lt of pt.objs)Lt.alive&&Lt.maxx>J-lt&&Lt.minx<J+lt&&Lt.maxz>et-lt&&Lt.minz<et+lt&&Ht(Lt)}}function Ot(J){if(!J.alive)return;J.alive=!1;let et=J.ch,lt=X.get(et.key);if(lt||(lt=new Set,X.set(et.key,lt),X.size>P_&&X.delete(X.keys().next().value)),lt.add(J.idx),J.key==="pool"){R(J),J.dry=!0;return}m(J);let Ht=et.objs.indexOf(J);Ht>=0&&et.objs.splice(Ht,1),J.m.rubble&&ft(et,J)}let xt=new Set;function Xt(J){J.wob=1,xt.add(J),g(J)}function Ee(J,et,lt){s.time.value=et;for(let W of xt)W.wob=Math.max(0,W.wob-J*3),g(W),W.wob<=0&&xt.delete(W);let Ht=700;P.position.set(Math.round(lt.x/4)*4-Ht/2,-.18,20),P.scale.set(Ht,1,Math.max(120,lt.z+360))}function Pt(J){for(let et of[...rt.values()])yt(et);X.clear(),xt.clear(),J!==void 0&&(e=J>>>0)}function ne(){let J=0,et=0,lt=0;for(let Ht of r.values())J+=Ht.n,et+=Ht.cap;for(let Ht of rt.values())lt+=Ht.objs.length;return{chunks:rt.size,instances:J+y.n,capacity:et+y.cap,objects:lt,pools:r.size,remembered:X.size,groundPool:b.length}}function fe(){return[...r.values()].map(J=>[J.key,J.n,J.n*J.m.geo.index.count/3]).sort((J,et)=>et[2]-J[2])}let Yt=!0,Se=J=>u&&!J.m.deco&&!J.m.noShadow&&(Yt||J.m.actor||J.m.tier>1);function Te(J,et=Yt){u=J,Yt=et;for(let lt of r.values())lt.mesh.castShadow=Se(lt)}function ze(J,et,lt=e){let Ht=e;e=lt>>>0;let W=z(J,et);e=Ht;let Jt=W.objs.length;for(let B of W.objs)Jt=Ue(Jt,Math.round(B.x*100),Math.round(B.z*100),B.key.length*131+B.key.charCodeAt(B.key.length-1));for(let B=0;B<W.tex.length;B+=97)Jt=Ue(Jt,W.tex[B]);return{hash:Jt>>>0,objs:W.objs.length,kind:W.kind}}return{get seed(){return e},chunks:rt,breakdown:fe,get smallShadows(){return Yt},stream:dt,forEachNear:wt,smash:Ot,wobble:Xt,update:Ee,reset:Pt,stats:ne,setShadows:Te,fingerprint:ze,updateInst:g,addInst:M,removeInst:m,get range(){return $},district:q,kindAt:(J,et)=>{let lt=Math.floor(et/Nt);return lt>=1?"sea":lt===0?et>Gn(J)?"sea":"beach":q(Math.floor(J/Nt),lt)},chunkAt:(J,et)=>rt.get(tt(Math.floor(J/Nt),Math.floor(et/Nt))),ck:tt,clampZ:J=>on(J,-1e9,60)}}var di=14964526,Qr=13124394,sh=15894602,L_=16171146,rh=9382426,Hf=16507848,Qi=.1;function D_(){let i=new Vt(14,8,11);return i.ellipsoid(7,1.2,5.5,6.6,5.2,5.2,(t,e,n)=>{let s=Ue(t,e,n,3)&255;return e<=1?L_:e>=4&&s<40?sh:e===2?Qr:di}),i.box(5,2,10,9,3,11,10235678),i.set(6,3,10,15905402),i.set(7,3,10,15905402),i}function N_(i){let t=new Vt(8,7,2),e=(n,s,r)=>t.set(i?7-n:n,s,0,r)&&t.set(i?7-n:n,s,1,r);for(let n=0;n<5;n++)e(n,5+(n>2?1:0),n===2?sh:di);return e(5,6,di),e(5,5,Qr),e(6,4,di),e(6,3,di),e(6,2,Qr),e(7,1,di),e(7,0,rh),t}function U_(i,t){let e=i?9:6,n=i?5:3,s=i?5:3,r=new Vt(s+2,n+3,e+6),a=o=>t?s+1-o:o;for(let o=0;o<4;o++)r.box(a(2)-0,1,o,a(2)+1,3,o+1,o%2?di:Qr);for(let o=4;o<e+2;o++)for(let l=0;l<n;l++)for(let c=0;c<s;c++){let f=Ue(c,l,o,9)&255;r.set(a(c+1),l,o,l===n-1&&f<70?sh:l===0?Qr:di)}for(let o=e+2;o<e+6;o++)for(let l=1;l<s;l++)r.set(a(l+1),0,o,o===e+5?Hf:rh);return r}function F_(i,t){let e=i?5:3,n=new Vt(e+2,2,6);for(let s=0;s<6;s++)for(let r=1;r<e;r++)n.set(t?e+1-(r+1):r+1,s>3?0:1,s,s===5?Hf:s>3?rh:di);return n}function O_(){let i=new Vt(3,7,3);return i.box(1,0,1,2,4,2,di),i.box(0,4,0,3,7,3,16645109),i.box(1,5,2,2,7,3,1842210),i.set(0,6,2,16777215),i}function B_(){let i=new Vt(15,15,14),t=3908576,e=3114692;for(let n=0;n<14;n++){let s=6.2-n*.12;for(let r=0;r<15;r++)for(let a=0;a<15;a++){let o=Math.hypot(a-7,r-7);o<=s&&(o>s-1.4||n===0)&&i.set(a,r,n,n===13?16765503:n===6||n===7?16777215:(a+r)%5?t:e)}}for(let n=0;n<=12;n++){let s=n/12*Math.PI;i.set(Math.round(7+Math.cos(s)*7),Math.round(7+Math.sin(s)*7.2),8,14278373)}return i.set(7,11,6,15222076),i.set(6,10,6,15222076),i.set(8,10,6,15222076),{v:i,s:Qi,pos:[0,.32,-.62],sc:1}}function kf(i,t,e,n){let s=new Vt(14,15,15);return s.ellipsoid(7,7.5,7.5,6.6,7.2,7.4,(r,a,o)=>{let l=a+.5-7.5,c=o+.5-7.5,f=Math.atan2(l,c),d=Math.hypot(l,c),h=((f/(Math.PI*2)+1)*1+d/2.3)%2;return n&&(Ue(r,a,o,5)&255)<10&&d>5.5?n:h<.18?e:h<1?i:t}),{v:s,s:Qi,pos:[0,.34,-.55],sc:1.05}}function z_(){let i=new Vt(14,14,17),t=15967834,e=16507840,n=16032692;for(let s=0;s<17;s++){let r=6.4-Math.abs(s-9)*(s>9?.55:.6);for(let a=0;a<14;a++)for(let o=0;o<14;o++)Math.hypot(o-7,(a-7)*1.1)<=r&&i.set(o,a,s,s>13?n:(s+Math.round(Math.atan2(a-7,o-7)*2))%4<2?t:e)}for(let s=0;s<6;s++){let r=s/6*Math.PI*2;i.set(Math.round(7+Math.cos(r)*7),Math.round(7+Math.sin(r)*6.5),8,e),i.set(Math.round(7+Math.cos(r)*6),Math.round(7+Math.sin(r)*5.5),4,e)}return i.box(6,6,0,8,8,2,14256709),{v:i,s:Qi,pos:[0,.3,-.7],sc:1.05}}function k_(){let i=new Vt(14,15,13),t=15222076,e=16447214;i.box(1,0,1,13,8,12,(n,s,r)=>r===1&&n>4&&n<9&&s<6?3117016:r===1&&s>2&&s<5&&(n===2||n===11)?9425132:n%2?t:e);for(let n=0;n<7;n++)i.box(n,8+n,0,14-n,9+n,13,n%2?3117016:2455480);return i.box(6,13,6,8,15,8,16765503),{v:i,s:Qi,pos:[0,.38,-.6],sc:1.1}}function H_(){let i=new Vt(14,20,14);for(let t=0;t<12;t++)i.cyl(7,7,6.6-t*.12,t,t+1,Math.floor(t/3)%2?14697274:16315628);i.cyl(7,7,6.4,12,13,3817291),i.cyl(7,7,4,13,17,(t,e,n)=>t===7||n===7?3817291:16766842),i.cyl(7,7,2.2,13,17,16769626);for(let t=17;t<19;t++)i.cyl(7,7,3.6-(t-17)*1.5,t,t+1,14697274);return i.cyl(7,7,.8,19,20,3817291),{v:i,s:Qi,pos:[0,.3,-.55],sc:1.05,glow:!0}}var G_=[B_,()=>kf(16179908,15309736,11563098),z_,k_,H_,()=>kf(15909198,14260779,9394708,4182217)];function Gf(){let i=new ci({vertexColors:!0}),t=new Cn,e=new Cn;t.add(e);let n=(d,h={})=>{let u=new Oe(ml(d,Qi,{ground:!1,rows:!1,noise:.05,...h}),i);return u.castShadow=!0,u.receiveShadow=!0,u},s=n(D_());s.position.set(0,.12,.05),e.add(s);let r=[];for(let d of[-1,1])for(let h=0;h<3;h++){let u=new Cn,x=n(N_(d<0),{cx:d<0?8:0,cy:5.5,cz:1});u.add(x),u.position.set(d*.48,.55,.28-h*.26),u.rotation.y=d*(.25-h*.25)*(d<0?-1:1),e.add(u),r.push({g:u,side:d,i:h,base:u.rotation.y})}let a=[];for(let d of[-1,1]){let h=d>0,u=h?5:3,x=h?9:6,M=new Cn,m=n(U_(h,d<0),{cx:(u+2)/2,cy:1.5,cz:0});M.add(m);let g=new Cn;g.position.set(0,(h?4:2.5)*Qi-.15+.05,(x+1)*Qi);let T=n(F_(h,d<0),{cx:(u+2)/2,cy:0,cz:0});g.add(T),M.add(g),M.position.set(d*(h?.5:.46),.5,.42),M.rotation.y=-d*.35,M.rotation.x=-.15,e.add(M),a.push({arm:M,fg:g,side:d,big:h,swipe:0})}let o=[];for(let d of[-1,1]){let h=n(O_(),{cx:1.5,cy:0,cz:1.5});h.position.set(d*.18,.75,.48),e.add(h),o.push(h)}let l=G_.map(d=>{let h=d(),u=n(h.v,{cx:h.v.w/2,cy:0,cz:h.v.d/2});return u.position.set(...h.pos),u.scale.setScalar(h.sc),u.visible=!1,e.add(u),u}),c=-1,f={walk:0,t:0,slam:0,squash:0,flash:0};return{root:t,body:e,mat:i,setTier(d){d!==c&&(c=d,l.forEach((h,u)=>{h.visible=u===d}))},swipe(d){let h=a[d>0?1:0];h.swipe<=0&&(h.swipe=1)},flash(){f.flash=1},update(d,h,u,x){f.t+=d,f.walk+=d*(4+h*14);let M=f.walk;for(let m of r){let g=M+m.i*2.1+(m.side>0?Math.PI:0);m.g.rotation.z=m.side*(Math.max(0,Math.sin(g))*.55*h+Math.sin(f.t*2+m.i)*.04),m.g.rotation.y=m.base+Math.cos(g)*.35*h}e.position.y=Math.abs(Math.sin(M*1))*.05*h+Math.sin(f.t*2.2)*.012,e.rotation.z=Math.sin(M)*.05*h;for(let m of a){let g=.18+Math.sin(f.t*1.7+m.side)*.12,T=0;m.swipe>0&&(m.swipe=Math.max(0,m.swipe-d*4.5),T=Math.sin((1-m.swipe)*Math.PI),g=m.swipe>.5?.6:-.05),m.arm.rotation.x=-.15-T*.5+Math.sin(M*.5)*.06*h,m.arm.rotation.y=-m.side*(.35-T*.55),m.fg.rotation.x=-g}if(o.forEach((m,g)=>{m.rotation.z=Math.sin(f.t*1.3+g*2)*.12,m.rotation.x=Math.sin(f.t*.9+g)*.08-h*.15}),u>=0){let m=u<.2?-u/.2*.12:u<.85?Math.sin((u-.2)/.65*Math.PI)*.9:0;e.position.y+=m;let g=u<.2?1-u*.8:u>.85?1-(1-(u-.85)/.15)*.25:1.08;e.scale.set(1/Math.sqrt(g),g,1/Math.sqrt(g));for(let T of a)T.arm.rotation.x=-.15-(u>.2&&u<.85?.9:0)}else e.scale.set(1,1,1);f.flash>0?(f.flash=Math.max(0,f.flash-d*4),i.emissive.setRGB(f.flash*.6,f.flash*.55,f.flash*.5)):i.emissive.r&&i.emissive.setRGB(0,0,0)}}}function Vf(i){let e=1200,n=new Xi(1,1,1),s=new ci,r=new Vi(n,s,1600);r.instanceMatrix.setUsage(nr),r.instanceColor=new ds(new Float32Array(1600*3),3),r.instanceColor.setUsage(nr),r.count=0,r.frustumCulled=!1,r.castShadow=!0,r.receiveShadow=!0,i.add(r);let a=14,o=new Float32Array(1600*a),l=new Float32Array(1600),c=new Uint8Array(1600),f=0,d=0,h=new jt,u=new xe,x=new yn,M=new In,m=new nt,g=new nt;function T(b,C,z,G,q,rt,X,tt,it,ft=0){let yt;f<e?yt=f++:(yt=d,d=(d+1)%f);let $=yt*a;o[$]=b,o[$+1]=C,o[$+2]=z,o[$+3]=G,o[$+4]=q,o[$+5]=rt,o[$+6]=Tt()*6,o[$+7]=Tt()*6,o[$+8]=Tt()*6,o[$+9]=(Tt()-.5)*14,o[$+10]=(Tt()-.5)*14,o[$+11]=(Tt()-.5)*14,o[$+12]=X,o[$+13]=tt,l[yt]=tt,c[yt]=ft,h.setHex(it);let dt=1+(Tt()-.5)*.16;r.instanceColor.setXYZ(yt,h.r*dt,h.g*dt,h.b*dt)}function F(b){let C=f-1;b!==C&&(o.copyWithin(b*a,C*a,C*a+a),l[b]=l[C],c[b]=c[C],r.instanceColor.setXYZ(b,r.instanceColor.getX(C),r.instanceColor.getY(C),r.instanceColor.getZ(C))),f--,d>=f&&(d=0)}function w(b,C,z,G,q,rt,X,tt,it=1,ft){X=Math.max(2,Math.round(X*(e/1200)));for(let yt=0;yt<X;yt++){let $=b+(Tt()*2-1)*z,dt=C+(Tt()*2-1)*G,wt=Tt()*q,Ot=($-b)*1.6+(Tt()-.5)*3,xt=(dt-C)*1.6+(Tt()-.5)*3;ft&&(Ot+=ft.x*4,xt+=ft.z*4);let Xt=tt*(.6+Tt()*.8);T($,wt+Xt/2,dt,Ot*it,(3+Tt()*5+q*.6)*it,xt*it,Xt,1.6+Tt()*1.4,rt[Tt()*rt.length|0])}}function P(b,C,z,G,q=15985368,rt=.4){G=Math.max(2,Math.round(G*(e/1200)));for(let X=0;X<G;X++){let tt=Tt()*Math.PI*2,it=z*(.3+Tt()*.7);T(b+Math.cos(tt)*it,.2,C+Math.sin(tt)*it,Math.cos(tt)*2*z,.6+Tt(),Math.sin(tt)*2*z,rt*(.6+Tt()*.8),.6+Tt()*.5,q,1)}}function _(b,C,z,G,q,rt=1){q=Math.max(3,Math.round(q*(e/1200)));for(let X=0;X<q;X++){let tt=Tt()*Math.PI*2,it=G*Tt();T(b+Math.cos(tt)*it,C+.2,z+Math.sin(tt)*it,Math.cos(tt)*2.5*rt,(4+Tt()*5)*rt,Math.sin(tt)*2.5*rt,.14+Tt()*.2*rt,.7+Tt()*.5,Tt()<.35?16777215:Tt()<.5?10479349:5224678,2)}}function p(b,C,z,G,q,rt){let X=G-b,tt=q-C,it=rt-z,ft=Math.hypot(X,tt,it)||1,yt=14;for(let $=0;$<3;$++)T(b,C,z,X/ft*yt+(Tt()-.5),tt/ft*yt+3+Tt(),it/ft*yt+(Tt()-.5),.12+Tt()*.08,.5,Tt()<.5?12579071:5224703,2)}let y=[],O=new Dr(.82,1,48,1);O.rotateX(-Math.PI/2);function E(b,C,z,G=16777215,q=.55,rt=.12){let X=y.find(tt=>tt.t>=tt.life);X||(y.length>8?X=y[0]:(X={mesh:new Oe(O,new $s({transparent:!0,depthWrite:!1}))},i.add(X.mesh),y.push(X))),X.mesh.visible=!0,X.mesh.position.set(b,rt,C),X.mesh.material.color.setHex(G),X.t=0,X.life=q,X.R=z}function R(b){for(let z=f-1;z>=0;z--){let G=z*a;if(o[G+13]-=b,o[G+13]<=0){F(z);continue}let q=c[z],rt=o[G+12];q===1?(o[G+3]*=1-b*3,o[G+5]*=1-b*3,o[G+4]+=b*1.5):o[G+4]-=22*b,o[G]+=o[G+3]*b,o[G+1]+=o[G+4]*b,o[G+2]+=o[G+5]*b;let X=rt*.5;q!==1&&o[G+1]<X&&(q===2&&(o[G+13]=Math.min(o[G+13],.12),o[G+1]=X),o[G+1]=X,o[G+4]<-1.5?(o[G+4]*=-.32,o[G+3]*=.6,o[G+5]*=.6,o[G+9]*=.5,o[G+11]*=.5):(o[G+4]=0,o[G+3]*=1-b*6,o[G+5]*=1-b*6,o[G+9]*=1-b*8,o[G+10]*=1-b*8,o[G+11]*=1-b*8)),o[G+6]+=o[G+9]*b,o[G+7]+=o[G+10]*b,o[G+8]+=o[G+11]*b}for(let z of y)if(z.t<z.life){z.t+=b;let G=Math.min(1,z.t/z.life),q=1-(1-G)*(1-G);z.mesh.scale.setScalar(Math.max(.01,z.R*q)),z.mesh.material.opacity=(1-G)*.85,z.t>=z.life&&(z.mesh.visible=!1)}}function N(){let b=r.instanceMatrix.array;for(let C=0;C<f;C++){let z=C*a,G=o[z+13],q=l[C],X=c[C]===1?Math.min(1,G/q*1.6):Math.min(1,G/.45),tt=o[z+12]*X;M.set(o[z+6],o[z+7],o[z+8]),x.setFromEuler(M),m.set(o[z],o[z+1],o[z+2]),g.set(tt,tt,tt),u.compose(m,x,g),u.toArray(b,C*16)}r.count=f,r.instanceMatrix.needsUpdate=!0,r.instanceColor.needsUpdate=!0}return{burst:w,dust:P,splash:_,jet:p,ring:E,update:R,sync:N,get count(){return f},get limit(){return e},set limit(b){e=Math.max(50,Math.min(1600,b)),f>e&&(f=e)},clear(){f=0,d=0;for(let b of y)b.t=b.life=1,b.mesh.visible=!1},mesh:r}}function lr(i,t,e,n){let s=!1;return i.forEachNear(t.x,t.z,e,r=>{if(!r.m.solid||n&&!n(r))return;let a=on(t.x,r.minx,r.maxx),o=on(t.z,r.minz,r.maxz),l=t.x-a,c=t.z-o,f=l*l+c*c;if(!(f>=e*e))if(s=!0,f<1e-8){let d=t.x-r.minx,h=r.maxx-t.x,u=t.z-r.minz,x=r.maxz-t.z,M=Math.min(d,h,u,x);M===d?t.x=r.minx-e:M===h?t.x=r.maxx+e:M===u?t.z=r.minz-e:t.z=r.maxz+e}else{let d=Math.sqrt(f);t.x=a+l/d*e,t.z=o+c/d*e}}),s}var V_={buggy:{key:"buggy",speed:7.5,keep:3.2,cd:1.6,tier:2,value:40,hp:2},police:{key:"police",speed:9,keep:6.5,cd:3.4,tier:3,value:55,hp:2},heli:{key:"heli",speed:8,keep:0,cd:2.5,tier:5,value:140,hp:2,air:!0}};function Wf(i,t,e){let n=[],s=[],r=[],a=[],o=28,l=8,c=(_,p)=>{_.key!==p&&(i.removeInst(_),_.key=p,i.addInst(_))},f=_=>{let p=Sn(_.key),y=Math.abs(Math.sin(_.rot))>.5,O=_.sx||1,E=(y?p.hz:p.hx)*O,R=(y?p.hx:p.hz)*O;_.minx=_.x-E,_.maxx=_.x+E,_.minz=_.z-R,_.maxz=_.z+R,_.r=Math.max(E,R)},d=(_,p)=>p<Gn(_)-.8,h=(_,p,y,O=0)=>p>_.x0-O&&p<_.x1+O&&y>_.z0-O&&y<_.z1+O;function u(_,p){let y=[];for(let z of i.chunks.values())z.spots.length&&z.cx*Nt<_.x1+4&&z.cx*Nt+Nt>_.x0-4&&z.cz*Nt<_.z1+4&&z.cz*Nt+Nt>_.z0-4&&y.push(z);if(!y.length)return;let O=y[Tt()*y.length|0],E=O.spots[Tt()*O.spots.length|0],R=O.cx*Nt+E[0]+(Tt()-.5),N=O.cz*Nt+E[1]+(Tt()-.5);if(Math.hypot(R-p.x,N-p.z)<5+p.r*2||!d(R,N))return;let b=Tt()*ih|0,C={key:`person${b}_0`,look:b,x:R,z:N,y:0,rot:Tt()*6.28,slot:-1,dir:Tt()*6.28,sp:.8+Tt()*.6,t:Tt()*3,flee:0,ph:Tt()*6,yelled:0};i.addInst(C),n.push(C)}function x(_,p,y){n.length<o&&Tt()<.5&&u(y,p);let O=4+p.r*3;for(let E=n.length-1;E>=0;E--){let R=n[E],N=R.x-p.x,b=R.z-p.z,C=Math.hypot(N,b)||.01;if(!h(y,R.x,R.z,14+p.r*2)||!i.chunkAt(R.x,R.z)){i.removeInst(R),n.splice(E,1);continue}C<O&&(R.flee<=0&&R.yelled<=0&&Tt()<.35&&(e.eek(),R.yelled=3),R.flee=2.5),R.yelled-=_;let z;if(R.flee>0){R.flee-=_;let G=Math.atan2(b,N)+Math.sin(R.ph*.7)*.5;R.dir=G,z=3.4,R.ph+=_*16}else R.t-=_,R.t<=0&&(R.t=2+Tt()*3,R.dir+=(Tt()-.5)*2.2,R.sp=Tt()<.25?0:.8+Tt()*.6),z=R.sp,R.ph+=_*9*(z>0?1:0);R.x+=Math.cos(R.dir)*z*_,R.z+=Math.sin(R.dir)*z*_,C<p.r+.5&&(R.x=p.x+N/C*(p.r+.5),R.z=p.z+b/C*(p.r+.5)),lr(i,R,.3)&&(R.dir+=1.4+Tt()),d(R.x,R.z)||(R.z=Gn(R.x)-.8,R.dir=-Math.PI/2),R.rot=-R.dir+Math.PI/2,R.y=R.flee>0?Math.abs(Math.sin(R.ph))*.22:z>0?Math.abs(Math.sin(R.ph))*.06:0,c(R,`person${R.look}_${R.flee>0&&Math.sin(R.ph*.5)>-.6?1:0}`),i.updateInst(R)}}function M(_){let p=Tt()<.6,y,O,E;if(p){let b=Math.floor(_.z0/Nt),C=Math.min(-1,Math.floor(_.z1/Nt));if(C<b)return;let z=b+(Tt()*(C-b+1)|0),G=Tt()<.5;O=z*Nt+(G?38.6:36),E=G?0:Math.PI,y=G?_.x0-6:_.x1+6}else{let b=Math.floor(_.x0/Nt),C=Math.floor(_.x1/Nt),z=b+(Tt()*(C-b+1)|0),G=Tt()<.5;if(y=z*Nt+(G?1.6:4.4),E=G?Math.PI/2:-Math.PI/2,O=G?_.z0-6:Math.min(-6,_.z1+6),O>-4)return}let R=Tt()<.1?"taxi":Tt()<.15?"van"+(Tt()*3|0):"car"+(Tt()*6|0),N={key:R,x:y,z:O,y:0,rot:0,dir:E,sp:5+Tt()*3,cur:0,slot:-1,honk:0,traffic:!0,m:Sn(R),alive:!0};N.rot=Math.PI/2-E,N.cur=N.sp,f(N),i.addInst(N),s.push(N)}function m(_,p,y){s.length<l&&Tt()<.03&&M(y);for(let O=s.length-1;O>=0;O--){let E=s[O];if(!E.alive||!h(y,E.x,E.z,30)){i.removeInst(E),s.splice(O,1);continue}let R=Math.cos(E.dir),N=Math.sin(E.dir),b=p.x-E.x,C=p.z-E.z,z=b*R+C*N,G=Math.abs(-b*N+C*R),q=z>0&&z<3+p.r*1.5&&G<1.2+p.r,rt=!1;for(let tt of s)if(tt!==E){let it=tt.x-E.x,ft=tt.z-E.z,yt=it*R+ft*N;if(yt>0&&yt<4&&Math.abs(-it*N+ft*R)<1){rt=!0;break}}let X=q||rt?0:E.sp;E.cur+=(X-E.cur)*Math.min(1,_*(X<E.cur?6:1.5)),q&&E.honk<=0&&(e.honk(),E.honk=2.5+Tt()*2),E.honk-=_,E.x+=R*E.cur*_,E.z+=N*E.cur*_,Math.abs(N)>.5&&N>0&&E.z>-1.4&&(E.z=-1.4,E.dir=0,E.rot=Math.PI/2),f(E),i.updateInst(E)}}function g(_,p,y){let O=V_[_];for(let E=0;E<8;E++){let R=Tt()*Math.PI*2,N=Math.max(p.x1-p.x0,p.z1-p.z0)*.55+4,b=y.x+Math.cos(R)*N,C=y.z+Math.sin(R)*N*.8;if(!O.air&&(!d(b,C)||!i.chunkAt(b,C)))continue;let z=Math.max(1,Math.pow(y.scale,.6)*.75),G={type:_,key:O.key,D:O,x:b,z:C,sx:z,sy:z,y:O.air?9+y.r*2:0,rot:0,slot:-1,cd:O.cd*(.5+Tt()),hp:O.hp,stun:0,turn:0,turnDir:1,alive:!0,m:Sn(O.key),tier:O.tier,value:O.value,def:!0,ang:Tt()*6.28};if(lr(i,{x:b,z:C},1.2)){let q={x:b,z:C};lr(i,q,1.2),G.x=q.x,G.z=q.z}return f(G),i.addInst(G),O.air&&(G.rotor={key:"rotor",x:b,z:C,y:G.y+1.3*z,rot:0,slot:-1,sx:z,sy:z},i.addInst(G.rotor)),r.push(G),G}return null}function T(_){i.removeInst(_),_.rotor&&i.removeInst(_.rotor),_.alive=!1;let p=r.indexOf(_);p>=0&&r.splice(p,1)}let F=_=>({buggy:_>=1?Math.min(3,_):0,police:_>=2?Math.min(2,_-1):0,heli:_>=3?_-2:0}),w=0;function P(_,p,y,O,E){let R=F(O);if(w-=_,w<=0){let N=null,b=0;for(let C of["buggy","police","heli"]){let z=R[C]-r.filter(G=>G.type===C).length;z>0&&z>=b&&(b=z,N=C)}N&&g(N,y,p)&&(E.announce(N),w=1.6)}for(let N=r.length-1;N>=0;N--){let b=r[N],C=b.D,z=p.x-b.x,G=p.z-b.z,q=Math.hypot(z,G)||.01;if(q>160+p.r*10||R[b.type]===0&&!h(y,b.x,b.z,4)){T(b);continue}if(b.stun>0){b.stun-=_,b.tz=Math.sin(b.stun*20)*.3*Math.min(1,b.stun),i.updateInst(b);continue}b.tz=0;let rt=C.speed*(1+p.r*.12);if(C.air){b.ang+=_*.6;let X=p.x+Math.cos(b.ang)*(2+p.r),tt=p.z+Math.sin(b.ang)*(2+p.r)+1,it=X-b.x,ft=tt-b.z,yt=Math.hypot(it,ft)||1,$=Math.min(rt,yt*2);if(b.x+=it/yt*$*_,b.z+=ft/yt*$*_,b.y+=(9+p.r*2.2-b.y)*_,b.rot=Math.atan2(it,ft),b.tx=Math.min(.35,$*.03),b.rotor.x=b.x,b.rotor.z=b.z,b.rotor.y=b.y+1.3*b.sx,b.rotor.rot+=_*30,i.updateInst(b.rotor),b.cd-=_,b.cd<=0&&yt<4+p.r){b.cd=C.cd;let dt={key:"balloon",x:b.x,y:b.y-.4,z:b.z,vx:(p.x-b.x)*.6+p.vx*.5,vy:0,vz:(p.z-b.z)*.6+p.vz*.5,rot:0,slot:-1,kind:"balloon"};i.addInst(dt),a.push(dt),e.drop()}}else{let X=Math.atan2(G,z),tt=C.keep+p.r,it=q>tt?1:q<tt*.7?-.6:0;b.type==="buggy"&&it===0&&(X+=Math.PI/2,it=.6),b.turn>0&&(b.turn-=_,X+=b.turnDir*1.3,it=Math.max(it,.7));let ft=b.x,yt=b.z;b.x+=Math.cos(X)*rt*it*_,b.z+=Math.sin(X)*rt*it*_,lr(i,b,.9,dt=>dt.m.tier>p.tier||dt.m.tier>=3),d(b.x,b.z)||(b.z=Gn(b.x)-.8),it>.3&&Math.hypot(b.x-ft,b.z-yt)<rt*it*_*.3&&b.turn<=0&&(b.turn=.7,b.turnDir=Tt()<.5?-1:1);let $=Math.atan2(b.x-ft,b.z-yt);if(Math.hypot(b.x-ft,b.z-yt)>1e-4?b.rot=$:b.rot=Math.atan2(z,G),b.cd-=_,b.type==="buggy"&&q<tt+2.5)b.cd<.5&&t.jet(b.x,.9,b.z,p.x,p.r*.6,p.z),b.cd<=0&&(b.cd=C.cd,e.squirt(),E.hurt(2,"squirt"));else if(b.type==="police"&&b.cd<=0&&q<tt+6){b.cd=C.cd;let dt=.9,wt={key:"net",x:b.x,y:1,z:b.z,vx:(p.x+p.vx*dt-b.x)/dt,vy:11*dt/2*1,vz:(p.z+p.vz*dt-b.z)/dt,rot:0,slot:-1,kind:"net",sx:.5};wt.vy=22*dt/2,i.addInst(wt),a.push(wt),e.toss()}}f(b),i.updateInst(b)}for(let N=a.length-1;N>=0;N--){let b=a[N];if(b.vy-=22*_,b.x+=b.vx*_,b.y+=b.vy*_,b.z+=b.vz*_,b.rot+=_*5,b.y<=.2){let C=Math.hypot(b.x-p.x,b.z-p.z);b.kind==="balloon"?(t.splash(b.x,0,b.z,.6,26,1.2),t.ring(b.x,b.z,2+p.r*.5,10479349,.45),e.splash(),C<1.6+p.r*.8&&E.hurt(6,"balloon")):C<1.4+p.r?E.net():t.dust(b.x,b.z,.5,6),i.removeInst(b),a.splice(N,1)}else i.updateInst(b)}}return{people:n,traffic:s,defenders:r,shots:a,update(_,p,y,O,E){if(x(_,p,y),m(_,p,y),E.rampage)P(_,p,y,O,E);else if(r.length)for(let R of[...r])T(R)},forEachVehicle(_,p,y,O){for(let E of s)E.alive&&E.maxx>_-y&&E.minx<_+y&&E.maxz>p-y&&E.minz<p+y&&O(E);for(let E of r)E.alive&&!E.D.air&&E.maxx>_-y&&E.minx<_+y&&E.maxz>p-y&&E.minz<p+y&&O(E)},removeVehicle(_){if(_.def)T(_);else{_.alive=!1,i.removeInst(_);let p=s.indexOf(_);p>=0&&s.splice(p,1)}},stun(_,p,y,O,E){for(let R of[...r]){if(!R.alive)continue;Math.hypot(R.x-_,R.z-p)<y+(R.D.air,0)&&(!R.D.air||O>=4)&&(R.tier<=O+1?E(R):R.stun=2)}for(let R of n){let N=R.x-_,b=R.z-p;Math.hypot(N,b)<y*1.6&&(R.flee=3)}},setLimits(_,p){o=_,l=p},clear(){for(let _ of n)i.removeInst(_);for(let _ of s)i.removeInst(_);for(let _ of a)i.removeInst(_);for(let _ of[...r])T(_);n.length=s.length=a.length=0,w=0},get counts(){return{people:n.length,traffic:s.length,defenders:r.length,shots:a.length,buggy:r.filter(_=>_.type==="buggy").length,police:r.filter(_=>_.type==="police").length,heli:r.filter(_=>_.type==="heli").length}}}}function Xf(i){let t=null,e=!0,n=4,s=12,r={tDiffuse:{value:null},uRes:{value:new ie(1,1)},uFocus:{value:.45},uBand:{value:.16},uMax:{value:6},uSat:{value:1.12},uVig:{value:.55}},a=M=>new dn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus, uBand, uMax, uSat, uVig; varying vec2 vUv;
      void main(){
        float d = abs(vUv.y - uFocus);
        float rad = smoothstep(uBand, uBand + 0.34, d) * uMax;
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        if (rad > 0.35) {
          vec3 acc = c;
          for (int i = 0; i < ${M}; i++) {
            float fi = float(i);
            float a = fi * 2.39996, r = sqrt((fi + 0.5) / ${M}.0) * rad;
            acc += texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * r / uRes).rgb;
          }
          c = acc / ${M+1}.0;
        }
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = max(mix(vec3(l), c, uSat), 0.0);
        vec2 q = vUv - 0.5; c *= 1.0 - dot(q, q) * uVig;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),o=a(s),l=new fn;l.setAttribute("position",new Ce([-1,-1,0,3,-1,0,-1,3,0],3)),l.setAttribute("uv",new Ce([0,0,2,0,0,2],2));let c=new Oe(l,o);c.frustumCulled=!1;let f=new cs;f.add(c);let d=new ps(-1,1,1,-1,0,1),h=1,u=1;function x(){t&&t.dispose(),t=new un(h,u,{samples:n,colorSpace:We,type:rn,minFilter:Je,magFilter:Je,depthBuffer:!0}),r.tDiffuse.value=t.texture}return{uniforms:r,setSize(M,m){h=Math.max(1,Math.round(M)),u=Math.max(1,Math.round(m)),r.uRes.value.set(h,u),e&&(t?t.setSize(h,u):x())},configure(M,m,g){e=M,g!==s&&(s=g,o.dispose(),o=a(s),c.material=o),M&&(!t||n!==m)&&(n=m,x()),!M&&t&&(t.dispose(),t=null)},get enabled(){return e},render(M,m){if(!e){i.setRenderTarget(null),i.render(M,m);return}i.setRenderTarget(t),i.render(M,m),i.setRenderTarget(null),i.render(f,d)}}}var W_={A:".###.|#...#|#...#|#####|#...#|#...#|#...#",B:"####.|#...#|#...#|####.|#...#|#...#|####.",C:".###.|#...#|#....|#....|#....|#...#|.###.",D:"####.|#...#|#...#|#...#|#...#|#...#|####.",E:"#####|#....|#....|####.|#....|#....|#####",F:"#####|#....|#....|####.|#....|#....|#....",G:".###.|#...#|#....|#.###|#...#|#...#|.####",H:"#...#|#...#|#...#|#####|#...#|#...#|#...#",I:"###|.#.|.#.|.#.|.#.|.#.|###",J:"..###|...#.|...#.|...#.|#..#.|#..#.|.##..",K:"#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#",L:"#....|#....|#....|#....|#....|#....|#####",M:"#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#",N:"#...#|#...#|##..#|#.#.#|#..##|#...#|#...#",O:".###.|#...#|#...#|#...#|#...#|#...#|.###.",P:"####.|#...#|#...#|####.|#....|#....|#....",Q:".###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#",R:"####.|#...#|#...#|####.|#.#..|#..#.|#...#",S:".####|#....|#....|.###.|....#|....#|####.",T:"#####|..#..|..#..|..#..|..#..|..#..|..#..",U:"#...#|#...#|#...#|#...#|#...#|#...#|.###.",V:"#...#|#...#|#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#...#|#.#.#|#.#.#|#.#.#|.#.#.",X:"#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#",Y:"#...#|#...#|.#.#.|..#..|..#..|..#..|..#..",Z:"#####|....#|...#.|..#..|.#...|#....|#####",0:".###.|#...#|#..##|#.#.#|##..#|#...#|.###.",1:"..#..|.##..|..#..|..#..|..#..|..#..|.###.",2:".###.|#...#|....#|...#.|..#..|.#...|#####",3:"####.|....#|....#|.###.|....#|....#|####.",4:"...#.|..##.|.#.#.|#..#.|#####|...#.|...#.",5:"#####|#....|####.|....#|....#|#...#|.###.",6:".###.|#....|#....|####.|#...#|#...#|.###.",7:"#####|....#|...#.|..#..|.#...|.#...|.#...",8:".###.|#...#|#...#|.###.|#...#|#...#|.###.",9:".###.|#...#|#...#|.####|....#|....#|.###.",".":".|.|.|.|.|#|#",",":"..|..|..|..|.#|.#|#.","!":"#|#|#|#|#|.|#","?":".###.|#...#|....#|..##.|..#..|.....|..#..",":":".|#|#|.|#|#|.","-":"....|....|....|####|....|....|....","+":".....|..#..|..#..|#####|..#..|..#..|.....","/":"....#|....#|...#.|..#..|.#...|#....|#....","%":"##..#|##..#|...#.|..#..|.#...|#..##|#..##","'":"#|#|.|.|.|.|.","(":"..#|.#.|#..|#..|#..|.#.|..#",")":"#..|.#.|..#|..#|..#|.#.|#..","*":".....|.....|#...#|.#.#.|..#..|.#.#.|#...#",">":"#...|.#..|..#.|...#|..#.|.#..|#...","<":"...#|..#.|.#..|#...|.#..|..#.|...#","=":"....|....|####|....|####|....|...."},cr={};for(let[i,t]of Object.entries(W_)){let e=t.split("|");cr[i]={w:e[0].length,rows:e.map(n=>[...n].map(s=>s==="#"))}}cr[" "]={w:3,rows:Array.from({length:7},()=>[!1,!1,!1])};var ah=/[0-9]/;function _l(i){let t=0;for(let e of String(i).toUpperCase()){let n=cr[e]||cr["?"];t+=(ah.test(e)?5:n.w)+1}return Math.max(0,t-1)}var jr=new Map;function Yf(i,t="#fff",e="#1b1d2b",n=!0){i=String(i).toUpperCase();let s=i+"|"+t+"|"+e+"|"+n,r=jr.get(s);if(r)return r;let a=_l(i)+2,o=9+(n?1:0);r=document.createElement("canvas"),r.width=Math.max(1,a),r.height=o;let l=r.getContext("2d"),c=new Uint8Array(a*o),f=1;for(let d of i){let h=cr[d]||cr["?"],u=ah.test(d)?5:h.w,x=ah.test(d)?Math.floor((5-h.w)/2):0;for(let M=0;M<7;M++)for(let m=0;m<h.w;m++)h.rows[M][m]&&(c[(M+1)*a+f+m+x]=1);f+=u+1}if(e){if(n){l.fillStyle="rgba(0,0,0,0.45)";for(let d=0;d<o-1;d++)for(let h=0;h<a;h++)c[d*a+h]&&l.fillRect(h,d+2,1,1)}l.fillStyle=e;for(let d=0;d<o;d++)for(let h=0;h<a;h++)c[d*a+h]&&l.fillRect(h-1,d-1,3,3)}for(let d=0;d<o;d++)for(let h=0;h<a;h++)c[d*a+h]&&(l.fillStyle=Array.isArray(t)?d<=4?t[0]:t[1]:t,l.fillRect(h,d,1,1));return jr.size>400&&jr.delete(jr.keys().next().value),jr.set(s,r),r}function Un(i,t,e,n,s,r,a=0,o,l=1){let c=Yf(t,r,o===void 0?"#1b1d2b":o),f=c.width*s;return l<1&&(i.globalAlpha=l),i.drawImage(c,Math.round(e-f*a),Math.round(n),f,c.height*s),l<1&&(i.globalAlpha=1),f}var X_={crab:["..o...o..","..o...o..","rr.rrr.rr","r.rRRRr.r",".rRRRRRr.",".l.rrr.l.","l..l.l..l"],dollar:["..ccc..",".cdcdc.","cdcccdc","ccdddcc","cdcccdc",".cdcdc.","..ccc.."],heart:[".rr.rr.","rRRrRRr","rRRRRRr","rRRRRRr",".rRRRr.","..rRr..","...r..."],siren:["..bbb..",".bBwBb.",".bBBBb.",".bBBBb.","ggggggg","g.....g","ggggggg"],glass:["ggggg",".sss.","..s..","..s..",".s.s.","s...s","ggggg"],star:["...y...","..yYy..","yyyYyyy",".yYYYy.","..yYy..",".yy.yy.","y.....y"],slam:["...w...","..www..",".w.w.w.","...w...","w..w..w",".w...w.","w.w.w.w"],dash:[".......","ww..w..","..ww.w.","wwww.ww","..ww.w.","ww..w..","......."]},q_={o:"#ffffff",r:"#e4572e",R:"#ff8a4c",l:"#c8432a",c:"#f3e2b6",d:"#c9a96a",b:"#2f5fc4",B:"#ff3b3b",w:"#ffffff",g:"#3a3f4b",s:"#f3d99b",y:"#ffb21f",Y:"#fff2a8"},qf=new Map;function Y_(i,t){let e=i+(t||""),n=qf.get(e);if(n)return n;let s=X_[i],r=s.length,a=s[0].length;n=document.createElement("canvas"),n.width=a+2,n.height=r+2;let o=n.getContext("2d");o.fillStyle="#1b1d2b";for(let l=0;l<r;l++)for(let c=0;c<a;c++)s[l][c]!=="."&&o.fillRect(c,l,3,3);for(let l=0;l<r;l++)for(let c=0;c<a;c++){let f=s[l][c];f!=="."&&(o.fillStyle=t&&f==="w"?t:q_[f],o.fillRect(c+1,l+1,1,1))}return qf.set(e,n),n}function Ss(i,t,e,n,s,r){let a=Y_(t,r);return i.drawImage(a,Math.round(e),Math.round(n),a.width*s,a.height*s),a.width*s}function ta(i,t,e="#1b1d2b"){let n=Yf(i,t,e),s=document.createElement("canvas");return s.width=n.width,s.height=n.height,s.getContext("2d").drawImage(n,0,0),s.style.width=n.width+"em",s.style.height=n.height+"em",s.style.imageRendering="pixelated",s.setAttribute("aria-hidden","true"),s}var vl="#1b1d2b";function Zf(i){let t=i.getContext("2d"),e=1,n=1,s=3,r=1;function a(u,x,M){r=M,e=Math.round(u*r),n=Math.round(x*r),i.width=e,i.height=n;let m=Math.min(3.2,Math.max(1.3,Math.min(u/330,x/200)));s=Math.max(1,Math.round(m*r)),t.imageSmoothingEnabled=!1}function o(u,x,M,m,g=.5){t.fillStyle=`rgba(20,22,40,${g})`,t.fillRect(u+s,x,M-2*s,m),t.fillRect(u,x+s,M,m-2*s)}function l(u,x,M,m,g,T,F,w="rgba(0,0,0,0.45)",P=0){t.fillStyle=vl,t.fillRect(u-s,x-s,M+2*s,m+2*s),t.fillStyle=w,t.fillRect(u,x,M,m);let _=Math.round(M*Math.max(0,Math.min(1,g)));if(t.fillStyle=T,t.fillRect(u,x,_,m),t.fillStyle=F,t.fillRect(u,x,_,s),P){t.fillStyle="rgba(0,0,0,0.25)";for(let p=u+P;p<u+M;p+=P)t.fillRect(p,x,Math.max(1,s>>1),m)}}let c=u=>Math.floor(u).toLocaleString("en"),f=u=>(u=Math.max(0,Math.ceil(u)),Math.floor(u/60)+":"+String(u%60).padStart(2,"0"));function d(u){if(t.clearRect(0,0,e,n),!u.show){h(u);return}let x=3*s,M=Math.max(92*s,(16+_l(u.tierName)+30)*s),m=36*s;o(x,x,M,m),Ss(t,"crab",x+3*s,x+3*s,s),Un(t,u.tierName,x+16*s,x+3*s,s,["#fff4d6","#ffd27a"]);for(let E=0;E<6;E++)t.fillStyle=vl,t.fillRect(x+M-5*s-(5-E)*4*s,x+4*s,3*s,3*s),t.fillStyle=E<=u.tier?"#ffb347":"rgba(255,255,255,0.18)",t.fillRect(x+M-5*s-(5-E)*4*s+Math.ceil(s/2),x+4*s+Math.ceil(s/2),2*s,2*s);let g=62*s;l(x+4*s,x+16*s,g,5*s,u.tierProg,"#7ee06d","#c8ffb5",void 0,8*s),Un(t,u.tier>=5?"MAX":Math.floor(u.tierProg*100)+"%",x+4*s+g+4*s,x+15*s,s,"#c8ffb5"),Ss(t,"heart",x+3*s,x+25*s,s);let T=u.health/u.maxHealth;l(x+13*s,x+27*s,53*s,5*s,T,T<.3&&Math.floor(u.time*5)%2?"#ffffff":"#ff5f6a","#ffb3b8",void 0,0),Un(t,String(Math.ceil(u.health)),x+70*s,x+26*s,s,"#ffd0d3");let F=e/2-46*s<x+M+2*s,w=F?x+m+4*s:x;if(Un(t,c(u.score),e/2,w,2*s,["#ffffff","#fff0c2"],.5),u.chain>=2){let E=["#ffd23f","#ff8a4c","#ff5f9e","#7ee0ff"],R=E[Math.floor(u.time*8)%4],N=w+22*s;Un(t,"CHAIN *"+u.chain,e/2,N,u.chain>=10?2*s:s+Math.ceil(s/2),R,.5);let b=40*s;t.fillStyle=vl,t.fillRect(e/2-b/2-s,N+(u.chain>=10?22:15)*s-s,b+2*s,3*s),t.fillStyle=R,t.fillRect(e/2-b/2,N+(u.chain>=10?22:15)*s,b*Math.max(0,u.chainK),s)}let P=60*s,_=e-x-P,p=u.topRight,y=u.rampage?40*s:16*s;o(_,p,P,y);let O=p+3*s;if(u.rampage){Ss(t,"glass",_+3*s,O,s);let E=u.timeLeft<15;Un(t,f(u.timeLeft),_+12*s,O,s+(E?Math.ceil(s/3):0),E&&Math.floor(u.time*4)%2?"#ff6b6b":"#ffffff"),O+=12*s}if(Ss(t,"dollar",_+3*s,O,s),Un(t,c(u.money),_+12*s,O,s,"#f6e3a8"),O+=12*s,u.rampage){Ss(t,"siren",_+3*s,O,s,void 0);let E=["#7ee06d","#ffd23f","#ff9a3c","#ff4d4d"];for(let R=0;R<4;R++){let N=_+12*s+R*11*s,b=Math.max(0,Math.min(1,(u.heat-[0,20,45,70][R])/[20,25,25,22][R]));t.fillStyle=vl,t.fillRect(N-s,O+s,10*s+s,7*s),t.fillStyle="rgba(0,0,0,0.4)",t.fillRect(N,O+2*s,9*s,5*s),t.fillStyle=E[R],t.fillRect(N,O+2*s,Math.round(9*s*b),5*s)}}if(u.alarmLabel&&Un(t,u.alarmLabel,_+P,p+y+2*s,s,u.alarmColor,1,void 0,u.alarmA),u.bonus){let E=u.bonus,R=`${E.text}  ${Math.min(E.have,E.n)}/${E.n}`,N=_l(R)*s+16*s,b=Math.round(e/2-N/2),C=n-x-20*s-u.bottomPad;o(b,C,N,18*s,.6),Ss(t,"star",b+3*s,C+3*s,s),Un(t,R,b+13*s,C+3*s,s,E.done?"#7ee06d":"#ffffff"),t.fillStyle="rgba(255,255,255,0.18)",t.fillRect(b+3*s,C+13*s,N-6*s,2*s),t.fillStyle=E.left<8?"#ff6b6b":"#ffd23f",t.fillRect(b+3*s,C+13*s,(N-6*s)*Math.max(0,E.left/E.time),2*s)}for(let E of u.popups)Un(t,E.text,E.x,E.y,E.big?2*s:s+(s>2?1:0),E.color,.5,void 0,E.a);for(let E of u.banners){let R=n*.24+E.row*26*s-(1-Math.min(1,E.t*4))*8*s;Un(t,E.text,e/2,R,E.small?s+Math.ceil(s/2):2*s,E.color,.5,void 0,Math.min(1,E.life*2.5,E.t*6)),E.sub&&Un(t,E.sub,e/2,R+(E.small?14:24)*s,s,"#ffffff",.5,void 0,Math.min(1,E.life*2.5,E.t*6))}h(u)}function h(u){let x=u.stick;if(!x)return;let M=44*r,m=20*r;t.lineWidth=3*r,t.strokeStyle="rgba(255,255,255,0.55)",t.fillStyle="rgba(20,22,40,0.25)",t.beginPath(),t.arc(x.bx*r,x.by*r,M,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=x.active?"rgba(255,255,255,0.85)":"rgba(255,255,255,0.35)",t.beginPath(),t.arc(x.kx*r,x.ky*r,m,0,Math.PI*2),t.fill()}return{resize:a,draw:d,get u(){return s},get W(){return e},get H(){return n}}}function Jf(i){let t=null,e=null,n=!!i.get("muted",!1),s=!1,r=0,a=0,o=0,l=!1,c=()=>!1,f={};function d(){if(t){t.state==="suspended"&&!c()&&t.resume().catch(()=>{});return}let w=window.AudioContext||window.webkitAudioContext;if(w)try{t=new w,e=t.createGain(),e.gain.value=n?0:.9,e.connect(t.destination)}catch{t=null}}addEventListener("pointerdown",d,!0),addEventListener("keydown",w=>{w.key!=="Escape"&&d()},!0);let h=(w,P)=>{if(!t||n||t.state!=="running")return!1;let _=t.currentTime;return P&&f[w]&&_-f[w]<P?!1:(f[w]=_,!0)};function u(w,P,_="sine",p=.1,y=0,O=0){try{let E=t.currentTime+y,R=t.createOscillator(),N=t.createGain();R.type=_,R.frequency.setValueAtTime(w,E),O&&R.frequency.exponentialRampToValueAtTime(O,E+P),N.gain.setValueAtTime(1e-4,E),N.gain.exponentialRampToValueAtTime(p,E+.01),N.gain.exponentialRampToValueAtTime(1e-4,E+P),R.connect(N),N.connect(e),R.start(E),R.stop(E+P+.03)}catch{}}let x=null;function M(w,P,_,p,y="bandpass",O=0,E=1){try{if(!x){let z=t.sampleRate;x=t.createBuffer(1,z,z);let G=x.getChannelData(0);for(let q=0;q<z;q++)G[q]=Math.random()*2-1}let R=t.createBufferSource(),N=t.createBiquadFilter(),b=t.createGain(),C=t.currentTime+O;R.buffer=x,N.type=y,N.Q.value=E,N.frequency.setValueAtTime(_,C),N.frequency.exponentialRampToValueAtTime(p,C+w),b.gain.setValueAtTime(P,C),b.gain.exponentialRampToValueAtTime(1e-4,C+w),R.connect(N),N.connect(b),b.connect(e),R.start(C,Math.random()*.5),R.stop(C+w+.02)}catch{}}let m={crunch(w=1){if(!h("crunch",.035))return;let P=Math.min(3,w);M(.12+P*.08,.22,2600/(1+P),300/(1+P*.5)),u(180/(1+P*.4),.12+P*.05,"triangle",.12,0,60),P>1.5&&M(.4,.18,400,70,"lowpass")},snip(){h("snip",.06)&&u(1900,.05,"square",.03,0,900)},chain(w){if(!h("chain",.05))return;u(520*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,24][Math.min(w,10)]/12),.1,"triangle",.06)},slam(){h("slam")&&(u(140,.5,"sine",.35,0,38),M(.55,.3,900,60,"lowpass"),u(70,.3,"square",.05,0,40))},hop(){h("hop")&&u(240,.18,"sine",.1,0,520)},dash(){h("dash")&&M(.28,.2,500,3500,"bandpass",0,2)},eek(){if(!h("eek",.12))return;let w=800+Math.random()*500;u(w,.13,"sine",.05,0,w*1.8),u(w*1.25,.1,"triangle",.025,.11,w*2)},honk(){h("honk",.3)&&(u(392,.16,"square",.035),u(494,.16,"square",.03))},siren(){h("siren",.5)&&(u(660,.32,"triangle",.04,0,720),u(880,.32,"triangle",.04,.33,960))},chop(w){h("chop",.07)&&M(.05,.05*w,300,120,"lowpass")},squirt(){h("squirt",.2)&&M(.22,.1,3e3,1200,"highpass")},splash(){h("splash",.08)&&(M(.35,.22,2400,500,"bandpass",0,.7),u(520,.12,"sine",.04,0,1100))},toss(){h("toss",.2)&&u(500,.25,"sine",.04,0,1100)},drop(){h("drop",.2)&&u(1400,.5,"sine",.035,0,500)},hurt(){h("hurt",.2)&&u(330,.2,"square",.06,0,150)},bump(){h("bump",.25)&&(u(110,.15,"sine",.2,0,70),M(.08,.1,400,200))},net(){h("net")&&(M(.3,.15,1500,600),u(300,.3,"sawtooth",.04,0,200))},yum(){h("yum")&&[660,880,1100].forEach((w,P)=>u(w,.12,"sine",.06,P*.06))},bonus(){h("bonus")&&[523,659,784,1046,1318].forEach((w,P)=>u(w,.18,"triangle",.08,P*.07))},grow(){h("grow")&&([392,523,659,784,1046].forEach((w,P)=>u(w,.28,"square",.05,P*.09)),u(130,.8,"sine",.2,0,65))},alarm(){h("alarm",1)&&(u(880,.12,"square",.04),u(880,.12,"square",.04,.18))},over(){h("over")&&[523,440,392,330].forEach((w,P)=>u(w,.3,"triangle",.08,P*.16))},buy(){h("buy")&&(u(988,.08,"square",.05),u(1318,.18,"square",.05,.08))},click(){h("click",.05)&&u(700,.04,"square",.03)}},g=[0,0,7,0,5,5,7,4],T=[12,16,19,16,14,17,21,17,12,16,19,24,21,19,16,14];function F(){if(!(!t||n||!s||t.state!=="running"))for(;o<t.currentTime+.25;){let w=60/(l?92:116)/2,P=Math.max(0,o-t.currentTime),_=[196,174.6,220,164.8][Math.floor(a/16)%4];a%2===0&&u(_/2*Math.pow(2,g[a/2%8]/12),.3,"triangle",l?.05:.07,P),(a%4!==3||!l)&&u(_*Math.pow(2,T[a%16]/12),.16,"sine",l?.03:.035,P),!l&&a%4===2&&M(.04,.03,7e3,5e3,"highpass",P),o+=w,a++}}return{sfx:m,unlock:d,get ctx(){return t},get muted(){return n},setMuted(w){n=w,i.set("muted",w),e&&(e.gain.value=w?0:.9)},setBlocked(w){c=w},startMusic(w){l=w,s=!0,t&&(o=t.currentTime+.05),clearInterval(r),r=setInterval(F,90)},stopMusic(){s=!1,clearInterval(r),r=0},suspend(){t&&t.state==="running"&&t.suspend().catch(()=>{})},resume(){t&&t.state==="suspended"&&t.resume().catch(()=>{}),t&&(o=t.currentTime+.05)}}}var $f="pinchquake",ei=window.SL,Zt=i=>document.querySelector(i),sa=new URLSearchParams(location.search),Z_=sa.has("debug"),jn={get(i,t){try{let e=localStorage.getItem($f+":"+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem($f+":"+i,JSON.stringify(t))}catch{}}},Kf=Zt("#live"),Qf=0,ha=i=>{clearTimeout(Qf),Kf.textContent="",Qf=setTimeout(()=>{Kf.textContent=i},60)},J_=matchMedia("(prefers-reduced-motion: reduce)").matches,_h=matchMedia("(pointer: coarse)").matches,Ts=["NIPPER","PINCHER","SCUTTLER","SHELLBACK","HARBOUR HULK","TIDE TITAN"],vh=[1,1.7,2.8,4.6,7.5,12],As=[60,320,1300,4800,16e3],$_=[20,45,70,92],wl=[null,["LIFEGUARDS!","#ffd23f"],["POLICE!","#7fb2ff"],["CHOPPERS!","#ff8a4c"],["EVERYONE!","#ff4d4d"]],id={shell:{name:"Tougher shell",desc:"+25 health each level"},claw:{name:"Sharper claws",desc:"Swipes hit 35% harder"},appetite:{name:"Big appetite",desc:"Grow 20% faster"},slam:{name:"Bigger slam",desc:"Wider shockwave, faster recharge"}},uh=[100,250,500,900,1500],K_=[{tag:"umbrella",n:8,t:30,min:0,text:"FLATTEN {n} BEACH UMBRELLAS"},{tag:"chair",n:5,t:30,min:0,text:"FOLD {n} DECK CHAIRS"},{tag:"fence",n:12,t:30,min:0,text:"SNAP {n} FENCES"},{tag:"hedge",n:8,t:30,min:0,text:"TRIM {n} HEDGES"},{tag:"car",n:5,t:35,min:1,text:"CRUNCH {n} CARS"},{tag:"tree",n:6,t:30,min:1,text:"UPROOT {n} TREES"},{tag:"cart",n:2,t:40,min:1,text:"RAID {n} ICE CREAM CARTS"},{tag:"shed",n:3,t:40,min:2,text:"SQUASH {n} SHEDS"},{tag:"pool",n:3,t:45,min:2,text:"SPLASH {n} POOLS"},{tag:"hut",n:3,t:35,min:2,text:"POP {n} BEACH HUTS"},{tag:"house",n:4,t:45,min:3,text:"FLATTEN {n} HOUSES"},{tag:"shop",n:3,t:45,min:3,text:"CLOSE {n} SHOPS EARLY"},{tag:"block",n:3,t:50,min:4,text:"LEVEL {n} APARTMENT BLOCKS"},{tag:"tower",n:2,t:50,min:5,text:"BRING DOWN {n} TOWERS"},{tag:"chain",n:20,t:30,min:0,text:"BUILD A *{n} CHAIN"}],Ci=Zt("#cv"),_n;try{_n=new hl({canvas:Ci,antialias:!1,powerPreference:"high-performance"})}catch{throw Zt("#nogl").hidden=!1,Zt("#title").hidden=!0,ei&&ei.ready&&ei.ready(),new Error("WebGL is not available")}_n.outputColorSpace=We;_n.toneMapping=kn;_n.info.autoReset=!1;_n.shadowMap.enabled=!0;_n.shadowMap.type=ms;var sd=12575727;_n.setClearColor(sd);var Wn=new cs;Wn.fog=new Rr(sd,60,200);var be=new hn(34,1,1,2e3),Q_=new Fr(14216447,15913888,1.45);Wn.add(Q_);var mn=new Br(16773596,2.35);mn.castShadow=!0;mn.shadow.bias=-4e-4;mn.shadow.mapSize.set(2048,2048);Wn.add(mn,mn.target);var j_=new nt(-.42,1,.5).normalize(),En=Jf(jn),Ne=En.sfx,De=zf(Wn,{seed:Number(sa.get("seed"))||20261202}),ti=Gf();Wn.add(ti.root);var Be=Vf(Wn),gn=Wf(De,Be,Ne),bs=Xf(_n),El=Zf(Zt("#hud")),Fn={key:"net",x:0,y:0,z:0,rot:0,slot:-1,sx:1,sy:1},tv=[{pr:2,shadow:2048,msaa:4,taps:12,post:!0,debris:1200,people:30,cars:8},{pr:1.5,shadow:1024,msaa:2,taps:8,post:!0,debris:700,people:22,cars:6},{pr:1,shadow:1024,msaa:0,taps:6,post:!1,debris:380,people:14,cars:4}],ji=sa.has("q")?on(Number(sa.get("q"))|0,0,2):_h?1:0,jf=sa.has("q"),ra=1;function fh(){let i=tv[ji];ra=Math.min(devicePixelRatio||1,i.pr),_n.setPixelRatio(ra),mn.shadow.mapSize.x!==i.shadow&&(mn.shadow.mapSize.set(i.shadow,i.shadow),mn.shadow.map&&(mn.shadow.map.dispose(),mn.shadow.map=null)),bs.configure(i.post,i.msaa,i.taps),Be.limit=i.debris,gn.setLimits(i.people,i.cars),rd()}function rd(){let i=innerWidth,t=innerHeight;_n.setSize(i,t,!1),bs.setSize(i*ra,t*ra),be.aspect=i/t,be.updateProjectionMatrix(),El.resize(i,t,Math.min(devicePixelRatio||1,3))}addEventListener("resize",()=>{rd(),la||Rl()});var re={bank:jn.get("bank",0)|0,up:Object.assign({shell:0,claw:0,appetite:0,slam:0},jn.get("up",{})),best:Object.assign({rampage:0,calm:0},jn.get("best",{})),mode:jn.get("mode","rampage")==="calm"?"calm":"rampage",runs:jn.get("runs",0)|0};function ua(){jn.set("bank",re.bank),jn.set("up",re.up),jn.set("best",re.best),jn.set("mode",re.mode),jn.set("runs",re.runs)}var Gt="title",ws=0,wn=0,pi=1,yh=De.seed,Y={x:24,z:10.2,vx:0,vz:0,yaw:-.35,scale:1.35,r:1,tier:0,sink:0,moving:0},I=null;function ev(i){let t=100+re.up.shell*25;return{mode:i,rampage:i==="rampage",t:0,timeLeft:150,health:t,maxHealth:t,score:0,money:0,xp:0,tier:0,chain:0,chainT:0,bestChain:0,heat:0,heatLvl:0,quietT:0,slamCd:0,slamT:-1,dashCd:0,dashT:0,swipeCd:0,netT:0,hurtT:9,iframe:0,smashed:0,endT:0,reason:"",bonus:null,bonusWait:6,bonusDone:0,tooBigT:0,maxDefenders:0,claw:1+re.up.claw*.35,growth:1+re.up.appetite*.2,slamR:1+re.up.slam*.15,slamWait:6.5-re.up.slam*.5}}var Ii=[],Vn=[];function ur(i,t,e,n,s="#ffffff",r=!1){Ii.length>9&&Ii.shift(),Ii.push({x:i,y:t,z:e,text:n,color:s,big:r,t:0,life:r?1.4:1})}function fa(i,t="#ffd23f",e="",n=!1){Vn.length>=2&&Vn.shift(),Vn.forEach((s,r)=>{s.row=r}),Vn.push({text:i,color:t,sub:e,small:n,t:0,life:2.2,row:Vn.length})}function Cl(i=re.mode){re.mode=i,re.runs++,ua(),I=ev(i),Al=99;for(let t of["buggy","police","heli"])delete oa["seen"+t];De.reset(yh+re.runs),gn.clear(),Be.clear(),Ii.length=0,Vn.length=0,Object.assign(Y,{x:8+re.runs%5*5,vx:0,vz:0,yaw:Math.PI,scale:1,tier:0,moving:0}),Y.z=Gn(Y.x)+4.5,pi=1,Y.r=.75,ti.setTier(0),Fn.slot>=0&&De.removeInst(Fn),Gt="play",Pl(),fa(i==="calm"?"CALM TIDE":"RAMPAGE!",i==="calm"?"#7ee0ff":"#ff8a4c",i==="calm"?"NO TIMER. NO FUSS. JUST SMASH.":"GROW BIG BEFORE THE TIDE TURNS"),En.startMusic(i==="calm"),ha(i==="calm"?"Calm mode. Smash anything you like.":"Rampage. Smash the town and grow before time runs out."),Ll(),mr(),Ci.focus({preventScroll:!0})}function ad(i){Gt==="play"&&(I.reason=i,Gt="ending",I.endT=0,En.stopMusic(),Ne.over(),fa(i==="tide"?"TIDE'S TURNING!":"WASHED UP!","#ffffff",i==="tide"?"TIME TO HEAD HOME":"TOO MANY WATER BALLOONS"))}function Mh(){Gt="over";let i=I.money,t=re.best[I.mode],e=Math.floor(I.score)>t;re.bank+=i,e&&(re.best[I.mode]=Math.floor(I.score)),ua(),Zt("#overTitle").replaceChildren(ta(I.reason==="tide"?"TIDE'S OUT":I.reason==="quit"?"BACK TO SEA":"WASHED UP",["#ffffff","#ffe2b0"])),Zt("#overScore").textContent=Math.floor(I.score).toLocaleString("en"),Zt("#overBest").textContent=e?"New best!":"Best "+t.toLocaleString("en"),Zt("#overBest").classList.toggle("new",e),Zt("#overSize").textContent=Ts[I.tier].replace(/\b\w+/g,n=>n[0]+n.slice(1).toLowerCase()),Zt("#overSmashed").textContent=I.smashed.toLocaleString("en"),Zt("#overChain").textContent="\xD7"+I.bestChain,Zt("#overMoney").textContent="+"+i.toLocaleString("en"),Pl(),Zt("#again").focus({preventScroll:!0}),ha(`Run over. Score ${Math.floor(I.score)}. You earned ${i} sand dollars.`)}var Pi=()=>I.tier+1;function nv(i,t,e,n){let s=i.m,r=i.value??s.value;I.chain=I.chainT>0?I.chain+1:1,I.chainT=2.2,I.bestChain=Math.max(I.bestChain,I.chain);let a=Math.round(r*(1+Math.min(I.chain,50)*.04)),o=i.tier??s.tier,l=Pi()-o;if(I.score+=a,I.smashed++,I.money+=Math.max(1,Math.round(Math.pow(r,.6)/2)),I.xp+=r*I.growth*(l<=1?1:l===2?.45:.2),I.rampage){let f=Math.min(1.3,o/Pi());I.heat=Math.min(100,I.heat+(.3+1.7*f*f)*(.5+.12*I.tier)+(i.def?4:0))}I.quietT=0,o>=Pi()-1||i.def?ur(t,e,n,"+"+a,I.chain>=10?"#ffd23f":"#ffffff"):I.chain%25===0&&ur(t,e,n,"*"+I.chain+"!","#ffd23f"),I.chain>=2&&I.chain%5===0&&Ne.chain(Math.min(10,I.chain/5)),s.heal&&I.health<I.maxHealth&&(I.health=Math.min(I.maxHealth,I.health+s.heal),ur(t,e+1,n,"YUM!","#ff9ad5",!0),Ne.yum());let c=s.tag||(i.def?"defender":null);for(I.bonus&&!I.bonus.done&&I.bonus.tag===c&&I.bonus.have++;I.tier<5&&I.xp>=As[I.tier];)Sh()}function Sh(){I.xp-=As[I.tier],I.tier++,ti.setTier(I.tier),fa("SIZE UP!","#7ee06d",Ts[I.tier]),Ne.grow(),wn=Math.max(wn,.5),I.rampage&&(I.timeLeft+=8),I.health=Math.min(I.maxHealth,I.health+20),Be.ring(Y.x,Y.z,6*vh[I.tier],13172661,.8),ha(`Barnaby grew to ${Ts[I.tier].toLowerCase()} size.`)}function Tl(i,t=1){let e=i.m,n=i.traffic||i.def,s=(i.minx+i.maxx)/2,r=(i.minz+i.maxz)/2,a=(i.maxx-i.minx)/2,o=(i.maxz-i.minz)/2,l=i.y||0,c=e.h*(i.sy||1);n?gn.removeVehicle(i):De.smash(i);let f=on(e.s*2.3,.16,1.2),d=a*o*Math.max(.3,c)*4,h=on(Math.round(d/(f*f*f)*.5),6,80),u={x:(s-Y.x)/(Math.hypot(s-Y.x,r-Y.z)||1),z:(r-Y.z)/(Math.hypot(s-Y.x,r-Y.z)||1)};e.key==="pool"?(Be.splash(s,.4,r,1.6,70,1.4),Be.burst(s,r,a*.8,o*.8,.4,[5817565,8377830,16777215],20,.2,1),Ne.splash()):(Be.burst(s,r,a,o,c,e.palette,h,f,t*(.8+Math.min(1,c/6)*.4),u),e.splash&&Be.splash(s,c*.7,r,a,50,1.5),(c>1.5||e.dust)&&Be.dust(s,r,Math.max(a,o)*.8,6+Math.min(30,c*2),e.dust??15722198,Math.max(.3,f*1.3))),Ne.crunch(c/Math.max(1,Y.scale*1.2)),wn=Math.max(wn,Math.min(.7,.1+c/Y.scale*.08)),nv(i,s,l+c+.4,r)}function iv(i,t){let e=Pi(),n=i.tier??i.m.tier;if(i.hp===void 0&&(i.hp=i.m.hp),n<=e-2||I.dashT>0){Tl(i,1.2);return}I.swipeCd>0||(I.swipeCd=.2,ti.swipe(t),i.hp-=I.claw*Math.pow(2,e-n),i.hp<=0?Tl(i):(!i.traffic&&!i.def&&De.wobble(i),Ne.snip(),Be.dust((i.minx+i.maxx)/2,(i.minz+i.maxz)/2,.4,3)))}var aa=(i,t,e)=>{let n=on(t,i.minx,i.maxx),s=on(e,i.minz,i.maxz);return Math.hypot(t-n,e-s)};function sv(i){if(I.tooBigT>0)return;I.tooBigT=3,Ne.bump();let t=(i.tier??i.m.tier)-1;ur((i.minx+i.maxx)/2,(i.y||0)+i.m.h+.5,(i.minz+i.maxz)/2,"TOO STURDY! GROW TO "+Ts[Math.min(5,t)],"#ffd0a0")}function rv(){let i=(2.4+Y.scale*2.1)*I.slamR,t=Pi();Be.ring(Y.x,Y.z,i,16777215,.5),Be.ring(Y.x,Y.z,i*.7,16769696,.7),Y.sink>.2?(Be.splash(Y.x,0,Y.z,i*.5,60,1+Y.scale*.2),Ne.splash()):Be.dust(Y.x,Y.z,i*.6,40,16050902,.3+Y.scale*.2),Ne.slam(),wn=Math.max(wn,1);let e=[];De.forEachNear(Y.x,Y.z,i,n=>{aa(n,Y.x,Y.z)<i&&e.push(n)}),gn.forEachVehicle(Y.x,Y.z,i,n=>{aa(n,Y.x,Y.z)<i&&e.push(n)});for(let n of e){let s=n.tier??n.m.tier;s!==99&&(s<=t?n.alive!==!1&&Tl(n,1.3):!n.traffic&&!n.def&&De.wobble(n))}gn.stun(Y.x,Y.z,i,t,n=>Tl(n,1.4))}function bh(){return Gt!=="play"||I.slamCd>0||I.slamT>=0?!1:(I.slamT=0,I.slamCd=I.slamWait,Ne.hop(),!0)}function wh(){return Gt!=="play"||I.dashCd>0?!1:(I.dashT=.32,I.dashCd=2.2,Ne.dash(),Be.dust(Y.x,Y.z,Y.r,8),!0)}var oa={get rampage(){return I&&I.rampage&&Gt==="play"},hurt(i){!I||Gt!=="play"||I.iframe>0||(i=Math.round(i*(1+I.tier*.15)),I.health-=i,I.hurtT=0,I.iframe=.35,ti.flash(),Ne.hurt(),wn=Math.max(wn,.25),ur(Y.x,Y.r*2+.6,Y.z,"-"+i,"#ff8a8a"),I.health<=0&&(I.health=0,ad("washed")))},net(){!I||Gt!=="play"||(I.netT=2.2,Ne.net(),this.hurt(3),ur(Y.x,Y.r*2+1.2,Y.z,"NETTED!","#f1e7cf",!0))},announce(i){let t={buggy:1,police:2,heli:3}[i];I&&I.firstDefLvl==null&&(I.firstDefLvl=I.heatLvl),t&&!oa["seen"+i]&&(oa["seen"+i]=1,fa(wl[t][0],wl[t][1],i==="buggy"?"THEY SQUIRT WATER":i==="police"?"DODGE THE NETS":"WATCH FOR BALLOONS",!0),Ne.alarm())}};function av(i){let t=0,e=40+Y.r*10;return De.forEachNear(Y.x,Y.z,e,n=>{n.m.tag===i&&t++}),i==="car"&&(t+=gn.traffic.length),t}function ov(){let i=K_.filter(n=>n.min<=I.tier&&n.min>=I.tier-2&&(n.tag==="chain"||av(n.tag)>=n.n*1.3));if(!i.length)return null;let t=i[Tt()*i.length|0],e=t.tag==="chain"?t.n+15*I.tier:t.n;return{tag:t.tag,n:e,time:t.t,left:t.t,have:0,text:t.text.replace("{n}",e),done:!1,doneT:0}}function lv(i){if(!I.bonus){I.bonusWait-=i,I.bonusWait<=0&&(I.bonus=ov(),I.bonusWait=4,I.bonus&&(Ne.click(),ha("Bonus goal: "+I.bonus.text.toLowerCase())));return}let t=I.bonus;if(t.tag==="chain"&&(t.have=Math.max(t.have,I.chain)),t.done){t.doneT-=i,t.doneT<=0&&(I.bonus=null,I.bonusWait=9);return}if(t.left-=i,t.have>=t.n){t.done=!0,t.doneT=1.6,I.bonusDone++;let e=10*(I.tier+1)+10;for(I.money+=e,I.xp+=As[Math.min(4,I.tier)]*.12*I.growth,I.score+=50*(I.tier+1),I.rampage&&(I.timeLeft+=8),fa("BONUS DONE!","#7ee06d",I.rampage?`+8 SECONDS  +${e} SAND DOLLARS`:`+${e} SAND DOLLARS`,!0),Ne.bonus();I.tier<5&&I.xp>=As[I.tier];)Sh()}else t.left<=0&&(I.bonus=null,I.bonusWait=5)}var xn={up:0,down:0,left:0,right:0},od={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"},Es=null,da=!1,me={active:!1,id:-1,bx:0,by:0,kx:0,ky:0,x:0,y:0,show:!1},ts=null;function cv(){if(ts)return{x:ts.x||0,z:ts.z||0};let i=xn.right-xn.left,t=xn.down-xn.up;if(!i&&!t&&me.active&&(i=me.x,t=me.y),!i&&!t&&Es){let n=Es.x-Y.x,s=Es.z-Y.z,r=Math.hypot(n,s);r<.4+Y.r*.3?da||(Es=null):(i=n/r,t=s/r)}let e=Math.hypot(i,t);return e>1&&(i/=e,t/=e),{x:i,z:t}}var ea=new nt,hr=new nt,Qe={x0:0,z0:0,x1:0,z1:0};function hv(){Qe.x0=Qe.z0=1/0,Qe.x1=Qe.z1=-1/0;for(let[i,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){ea.set(i,t,.5).unproject(be).sub(be.position).normalize();let e=ea.y<-.05?Math.min(Wn.fog.far*1.05,-be.position.y/ea.y):Wn.fog.far*1.05,n=be.position.x+ea.x*e,s=be.position.z+ea.z*e;Qe.x0=Math.min(Qe.x0,n),Qe.x1=Math.max(Qe.x1,n),Qe.z0=Math.min(Qe.z0,s),Qe.z1=Math.max(Qe.z1,s)}}var dh=!1,uv=!1;function fv(i){I.t+=i,I.swipeCd-=i,I.slamCd=Math.max(0,I.slamCd-i),I.dashCd=Math.max(0,I.dashCd-i),I.tooBigT-=i,I.iframe-=i,I.hurtT+=i,I.chainT-=i,I.chainT<=0&&(I.chain=0),ts&&(ts.slam&&bh(),ts.dash&&wh());let t=I.tier>=5?1:I.xp/As[I.tier],e=vh[I.tier]*(1+.14*t);Y.scale=Ri(Y.scale,e,3,i),Y.r=.75*Y.scale,Y.tier=Pi();let n=cv(),s=I.netT>0?.4:1,r=I.dashT>0?2.7:1,a=I.slamT>=0&&I.slamT<.85,o=3.5*Math.pow(Y.scale,.8)*s*r*(a?.35:1)*(Y.sink>.2?.7:1),l=n.x,c=n.z;I.dashT>0&&!l&&!c&&(l=Math.sin(Y.yaw+Math.PI/2)*(Y.lastSide||1),c=Math.cos(Y.yaw+Math.PI/2)*(Y.lastSide||1)),Y.vx=Ri(Y.vx,l*o,10,i),Y.vz=Ri(Y.vz,c*o,10,i),Y.x+=Y.vx*i,Y.z+=Y.vz*i,Y.z=Math.min(Y.z,Gn(Y.x)+5.5+Y.r*.5);let f=Math.hypot(Y.vx,Y.vz);if(Y.moving=on(f/(3.5*Math.pow(Y.scale,.8)),0,1.4),f>.2){let d=Math.atan2(Y.vx,Y.vz),h=d+Math.PI/2,u=d-Math.PI/2,x=Math.atan2(Math.sin(h-Y.yaw),Math.cos(h-Y.yaw)),M=Math.atan2(Math.sin(u-Y.yaw),Math.cos(u-Y.yaw)),m=Math.abs(x)<Math.abs(M)?x:M;Y.lastSide=Math.abs(x)<Math.abs(M)?-1:1,Y.yaw+=m*Math.min(1,i*8)}if(I.dashT=Math.max(0,I.dashT-i),I.netT=Math.max(0,I.netT-i),I.slamT>=0){let d=I.slamT;I.slamT+=i/.6,d<.85&&I.slamT>=.85&&rv(),I.slamT>=1&&(I.slamT=-1)}if(!dh){let d=Y.r+.12*Y.scale,h=[];De.forEachNear(Y.x,Y.z,d,x=>{aa(x,Y.x,Y.z)<d&&h.push(x)}),gn.forEachVehicle(Y.x,Y.z,d,x=>{aa(x,Y.x,Y.z)<d&&h.push(x)});let u=Pi();for(let x of h){let M=x.tier??x.m.tier;if(M===99||x.alive===!1)continue;if(M>u){x.m.solid&&f>.3&&sv(x);continue}let m=((x.minx+x.maxx)/2-Y.x)*Math.cos(Y.yaw)-((x.minz+x.maxz)/2-Y.z)*Math.sin(Y.yaw);iv(x,m>0?1:-1)}lr(De,Y,Y.r*.82,x=>x.alive),gn.forEachVehicle(Y.x,Y.z,Y.r,x=>{let M=Y.x-(x.minx+x.maxx)/2,m=Y.z-(x.minz+x.maxz)/2,g=Math.hypot(M,m)||1,T=Y.r*.8+x.r*.8;g<T&&(Y.x+=M/g*(T-g)*.5,Y.z+=m/g*(T-g)*.5)})}if(Y.sink=on((Y.z-Gn(Y.x)+.5)/5,0,1),Y.sink>.15&&f>1&&Tt()<.3&&Be.splash(Y.x+(Tt()-.5)*Y.r*2,0,Y.z+(Tt()-.5)*Y.r,.2*Y.scale,2,.6),I.rampage){I.quietT+=i,I.heat=Math.max(0,I.heat-i*(.8+I.heat*.03+(I.quietT>3?3:0)));let d=0;for(let h=0;h<4;h++)I.heat>=$_[h]&&(d=h+1);d>I.heatLvl&&Ne.alarm(),I.heatLvl=d,I.timeLeft-=i,I.timeLeft<=0&&(I.timeLeft=0,ad("tide")),I.hurtT>4&&(I.health=Math.min(I.maxHealth,I.health+i*1.5))}else I.heat=0,I.heatLvl=0,I.health=I.maxHealth;lv(i)}var oh=0,lh=0;function Eh(i){ws+=i,Gt==="play"?fv(i):Gt==="ending"?(I.endT+=i,Y.moving=.8,Y.yaw+=i*5,Y.z+=i*2*Y.scale,Y.sink=on((Y.z-Gn(Y.x)+.5)/5,0,1),I.endT>1.8&&Mh()):Gt==="title"&&(Y.moving=0,Y.vx=Y.vz=0),ti.root.position.set(Y.x,-Y.sink*.55*Y.scale,Y.z),ti.root.rotation.y=Y.yaw,ti.root.scale.setScalar(Y.scale),ti.update(i,Math.min(1,Y.moving),I&&Gt==="play"&&I.slamT>=0?I.slamT:-1,ws),I&&I.netT>0&&Gt==="play"?(Fn.slot<0&&De.addInst(Fn),Fn.x=Y.x,Fn.z=Y.z,Fn.y=.15*Y.scale,Fn.rot=ws*.5,Fn.sx=Fn.sy=Y.scale*.85,De.updateInst(Fn)):Fn.slot>=0&&De.removeInst(Fn),dv(i),hv();let t=6,e=De.stream(Math.floor((Qe.x0-t)/Nt),Math.floor((Qe.z0-t)/Nt),Math.floor((Qe.x1+t)/Nt),Math.floor((Qe.z1+t)/Nt),Al);Al=Gt==="title"?99:2;let n={x:Y.x,z:Y.z,r:Y.r,tier:I&&Gt==="play"?Pi():1,vx:Y.vx,vz:Y.vz,scale:Y.scale};if(gn.update(i,n,Qe,I?I.heatLvl:0,oa),De.update(i,ws,{x:Y.x,z:Y.z}),Be.update(i),Gt==="play"){let s=gn.counts;oh-=i,s.police&&oh<=0&&(Ne.siren(),oh=1.4),lh-=i,s.heli&&lh<=0&&(Ne.chop(Math.min(1,s.heli*.6)),lh=.085),I&&(I.maxDefenders=Math.max(I.maxDefenders,s.defenders))}for(let s=Ii.length-1;s>=0;s--){let r=Ii[s];r.t+=i,r.y+=i*(r.big?.8:1.6)*Math.max(1,Y.scale*.6),r.t>r.life&&Ii.splice(s,1)}for(let s=Vn.length-1;s>=0;s--){let r=Vn[s];r.t+=i,r.life-=i,r.life<=0&&Vn.splice(s,1)}Vn.forEach((s,r)=>{s.row=r}),wn>0&&(wn=Math.max(0,wn-i*2.5))}var Al=99;function dv(i){pi=Ri(pi,Y.scale,2.2,i);let t=pi<3.6&&ji<2;t!==De.smallShadows&&De.setShadows(!0,t);let e=be.aspect<.9,n,s,r=0,a=Y.x,o=Y.z,l=0;Gt==="title"?(s=.5,n=e?42:27,r=-.2+Math.sin(ws*.07)*.06,a=Y.x-(e?.5:6),o=Y.z-(e?14:7.5),l=0):(s=.98-Math.min(.12,(pi-1)*.012),n=(19+12*pi)*(e?Math.min(1.9,.95/be.aspect):1),o=Y.z-.9*pi);let c=a+Math.sin(r)*Math.cos(s)*n,f=l+Math.sin(s)*n,d=o+Math.cos(r)*Math.cos(s)*n;!be.userData.init||Gt==="title"?(be.position.set(c,f,d),be.userData.init=1):be.position.set(Ri(be.position.x,c,9,i),Ri(be.position.y,f,9,i),Ri(be.position.z,d,9,i)),be.lookAt(a+(be.position.x-c),l,o+(be.position.z-d)),wn>0&&!J_&&(be.position.x+=(Tt()-.5)*wn*.35*pi,be.position.y+=(Tt()-.5)*wn*.25*pi),be.updateMatrixWorld(),Wn.fog.near=n*(Gt==="title"?1.6:2.2),Wn.fog.far=n*(Gt==="title"?4.2:5);let h=n*(e?.75:.62)+6;mn.target.position.set(a,0,o-n*.12),mn.position.copy(mn.target.position).addScaledVector(j_,60+n);let u=mn.shadow.camera;Math.abs(u.right-h)>h*.08&&(u.left=-h,u.right=h,u.top=h,u.bottom=-h,u.near=1,u.far=140+n*2,u.updateProjectionMatrix(),mn.shadow.normalBias=.02+h*.0012),hr.set(Y.x,Y.r,Y.z).project(be),bs.uniforms.uFocus.value=Ri(bs.uniforms.uFocus.value,on(hr.y*.5+.5,.25,.75),5,i),bs.uniforms.uMax.value=(Gt==="title"?5:6.5)*ra,bs.uniforms.uBand.value=Gt==="title"?.22:.17}var pv=56;function mv(){let i=Gt==="play"||Gt==="ending",t=El.W,e=El.H,n=t/innerWidth,s=[];if(i)for(let a of Ii)hr.set(a.x,a.y,a.z).project(be),!(hr.z>1)&&s.push({x:(hr.x*.5+.5)*t,y:(1-(hr.y*.5+.5))*e,text:a.text,color:a.color,big:a.big,a:Math.min(1,(a.life-a.t)*3,a.t*10)});let r=I?I.heatLvl:0;return{show:i,time:ws,popups:s,banners:Vn,tier:I?I.tier:0,tierName:I?Ts[I.tier]:"",tierProg:I?I.tier>=5?1:I.xp/As[I.tier]:0,health:I?I.health:1,maxHealth:I?I.maxHealth:1,score:I?I.score:0,money:I?I.money:0,rampage:I?I.rampage:!0,timeLeft:I?I.timeLeft:0,heat:I?I.heat:0,chain:I?I.chain:0,chainK:I?I.chainT/2.6:0,bonus:I&&I.bonus?I.bonus:null,alarmLabel:I&&I.rampage&&r?"ALARM: "+wl[r][0].replace("!",""):(I&&!I.rampage,""),alarmColor:r?wl[r][1]:"#fff",alarmA:.9,topRight:Math.round((pv+14)*n),bottomPad:0,stick:ca&&i&&(me.active||me.show)?me:null}}var td=-1;function Rl(){if(_n.info.reset(),Be.sync(),bs.render(Wn,be),El.draw(mv()),I&&Gt==="play"){let i=I.slamT>=0?0:1-I.slamCd/I.slamWait,t=1-I.dashCd/2.2;(Math.abs(i-td)>.01||t!==ia.__d)&&(ia.style.setProperty("--k",i.toFixed(3)),xh.style.setProperty("--k",t.toFixed(3)),ia.classList.toggle("ready",i>=1),xh.classList.toggle("ready",t>=1),td=i,ia.__d=t)}}var la=!1,ph=0,fr=0,ch=0,yl=0,na=0,Ml=0;function ld(i){if(fr=0,!la)return;let t=i-(ph||i),e=Math.min(.05,t/1e3);ph=i,Eh(e),Rl(),++ch===2&&ei&&ei.ready&&ei.ready(),!jf&&ji<2&&ch>3&&(Ml=t>100?Ml+1:0,Ml>=3&&(ji++,fh(),Ml=0,yl=0,na=0)),!jf&&ji<2&&ch>60&&(yl+=e,na++,na>=120&&(yl/na>1/46&&(ji++,fh()),yl=0,na=0)),mh+=e,Sl++,fr=requestAnimationFrame(ld)}var mh=0,Sl=0;function mr(){la||(la=!0,ph=0,fr=requestAnimationFrame(ld))}function cd(){la=!1,fr&&cancelAnimationFrame(fr),fr=0}var es=null,gh=!1;function Il(i=!0){Gt!=="paused"&&(es=Gt,Gt="paused",cd(),En.stopMusic(),En.suspend(),xn.up=xn.down=xn.left=xn.right=0,me.active=!1,i&&(es==="play"||es==="ending")&&(Zt("#pause").hidden=!1,Zt("#resume").focus({preventScroll:!0})))}function pr(){Gt!=="paused"||document.hidden||gh||Zt("#help").open||(Gt=es,Zt("#pause").hidden=!0,En.resume(),Gt==="play"&&En.startMusic(!I.rampage),mr())}if(ei)try{ei.onPause(()=>{gh=!0,Il()}),ei.onResume(()=>{gh=!1,es!=="play"&&pr()})}catch{}En.setBlocked(()=>Gt==="paused");document.addEventListener("visibilitychange",()=>{document.hidden?Il():es!=="play"&&pr()});var NS=Zt("#hud"),gv=Zt("#acts"),ia=Zt("#slamBtn"),xh=Zt("#dashBtn"),ca=_h;function Pl(){Zt("#title").hidden=Gt!=="title",Zt("#over").hidden=Gt!=="over",Zt("#topbar").hidden=!(Gt==="play"||Gt==="ending"),gv.hidden=Gt!=="play",Gt!=="paused"&&(Zt("#pause").hidden=!0),pa()}function pa(){for(let t of document.querySelectorAll("[data-mode]"))t.setAttribute("aria-pressed",String(t.dataset.mode===re.mode));Zt("#bankAmt").textContent=re.bank.toLocaleString("en");let i=re.best[re.mode];Zt("#titleBest").textContent=i?`Best ${re.mode==="calm"?"calm":"rampage"} score ${i.toLocaleString("en")}`:re.mode==="calm"?"No timer and no defenders. Just smash.":"Smash, grow, and dodge the defenders before the tide turns."}function Ll(){document.body.classList.toggle("touch",ca)}for(let i of document.querySelectorAll("[data-mode]"))i.addEventListener("click",()=>{re.mode=i.dataset.mode,ua(),pa(),Ne.click()});Zt("#play").addEventListener("click",()=>Cl(re.mode));Zt("#again").addEventListener("click",()=>Cl(re.mode));Zt("#toTitle").addEventListener("click",Th);Zt("#quit").addEventListener("click",()=>{Zt("#pause").hidden=!0,Gt=es,Gt==="play"?(I.reason="quit",Mh()):Th(),mr()});Zt("#resume").addEventListener("click",pr);Zt("#pauseBtn").addEventListener("click",()=>Il());function Th(){Gt="title",I=null,De.reset(yh),gn.clear(),Be.clear(),Ii.length=0,Vn.length=0,Object.assign(Y,{x:24,z:10.2,yaw:-.35,scale:1.35,r:1,tier:0,sink:0}),ti.setTier(0),Pl(),En.stopMusic(),Al=99,mr()}var Ah=Zt("#shop"),bl=null;function Rh(){bl=document.activeElement,hd(),Ah.hidden=!1,Zt("#shopClose").focus({preventScroll:!0})}function Ch(){Ah.hidden=!0,pa(),bl&&bl.focus&&bl.focus({preventScroll:!0})}function hd(){Zt("#shopBank").textContent=re.bank.toLocaleString("en");let i=Zt("#shopList");i.replaceChildren();for(let[t,e]of Object.entries(id)){let n=re.up[t],s=uh[n],r=document.createElement("li");r.innerHTML='<div class="un"><b></b><span></span><i class="pips"></i></div><button type="button" class="btn buy"></button>',r.querySelector("b").textContent=e.name,r.querySelector("span").textContent=e.desc,r.querySelector(".pips").innerHTML=Array.from({length:5},(o,l)=>`<em class="${l<n?"on":""}"></em>`).join(""),r.querySelector(".pips").setAttribute("aria-label",`Level ${n} of 5`);let a=r.querySelector(".buy");n>=5?(a.textContent="Maxed",a.disabled=!0):(a.textContent=s.toLocaleString("en"),a.setAttribute("aria-label",`Buy ${e.name} level ${n+1} for ${s} sand dollars`),a.disabled=re.bank<s,a.addEventListener("click",()=>ud(t))),i.append(r)}}function ud(i){let t=re.up[i];return t>=5||re.bank<uh[t]?!1:(re.bank-=uh[t],re.up[i]=t+1,ua(),Ne.buy(),hd(),pa(),ha(`${id[i].name} is now level ${t+1}.`),!0)}Zt("#shopBtn").addEventListener("click",Rh);Zt("#overShop").addEventListener("click",Rh);Zt("#shopClose").addEventListener("click",Ch);var fd=document.querySelectorAll("[data-mute]");function Ih(){for(let i of fd)i.setAttribute("aria-pressed",String(En.muted)),i.setAttribute("aria-label","Mute sound")}for(let i of fd)i.addEventListener("click",()=>{En.setMuted(!En.muted),Ih()});Ih();var dr=Zt("#help");Zt("#helpBtn").addEventListener("click",()=>{dr.showModal?dr.showModal():dr.setAttribute("open",""),Zt("#helpTitle").focus()});Zt("#helpClose").addEventListener("click",()=>dr.close());dr.addEventListener("close",()=>{Gt==="paused"&&es!=="play"&&pr()});Zt("#logo").replaceChildren(ta("PINCHQUAKE",["#ffe07a","#ff7a3c"]));Zt("#shopTitle").replaceChildren(ta("SHELL SHOP",["#ffffff","#ffe2b0"]));Zt("#pauseTitle").replaceChildren(ta("PAUSED",["#ffffff","#ffe2b0"]));addEventListener("keydown",i=>{if(dr.open)return;if(!Ah.hidden){i.key==="Escape"&&Ch();return}let t=od[i.key];if(t){i.preventDefault(),xn[t]=1,Es=null;return}if(i.key===" "||i.code==="Space"){if(i.target.tagName==="BUTTON"&&Gt!=="play")return;i.preventDefault(),Gt==="play"&&!i.repeat&&bh();return}if(i.key==="Shift"&&!i.repeat){Gt==="play"&&wh();return}if((i.key==="p"||i.key==="P")&&!i.repeat){Gt==="play"?Il():Gt==="paused"&&pr();return}if((i.key==="m"||i.key==="M")&&!i.repeat){En.setMuted(!En.muted),Ih();return}i.key==="Enter"&&i.target.tagName!=="BUTTON"&&(Gt==="title"||Gt==="over"?Cl(re.mode):Gt==="paused"&&pr())});addEventListener("keyup",i=>{let t=od[i.key];t&&(xn[t]=0)});addEventListener("blur",()=>{xn.up=xn.down=xn.left=xn.right=0,da=!1});var ed=new zr,nd=new ie,xv=new Rn(new nt(0,1,0),0),hh=new nt;function dd(i,t){return nd.set(i/innerWidth*2-1,-(t/innerHeight)*2+1),ed.setFromCamera(nd,be),ed.ray.intersectPlane(xv,hh)?{x:hh.x,z:hh.z}:null}Ci.addEventListener("pointerdown",i=>{if(Gt==="play"){if(i.pointerType==="mouse"){if(i.button!==0)return;da=!0,Es=dd(i.clientX,i.clientY),Ci.setPointerCapture(i.pointerId);return}ca=!0,Ll(),!me.active&&i.clientX<innerWidth*.6&&(Object.assign(me,{active:!0,id:i.pointerId,bx:i.clientX,by:i.clientY,kx:i.clientX,ky:i.clientY,x:0,y:0}),Ci.setPointerCapture(i.pointerId))}});Ci.addEventListener("pointermove",i=>{if(i.pointerType==="mouse"){da&&Gt==="play"&&(Es=dd(i.clientX,i.clientY));return}if(!me.active||i.pointerId!==me.id)return;let t=i.clientX-me.bx,e=i.clientY-me.by,n=Math.hypot(t,e),s=44,r=n>s?s/n:1;me.kx=me.bx+t*r,me.ky=me.by+e*r;let a=Math.min(1,n/s),o=.12;me.x=n?t/n*(a<o?0:a):0,me.y=n?e/n*(a<o?0:a):0,n>s*1.6&&(me.bx=i.clientX-t/n*s*1.6,me.by=i.clientY-e/n*s*1.6)});var pd=i=>{if(i.pointerType==="mouse"){da=!1;return}me.active&&i.pointerId===me.id&&(me.active=!1,me.x=me.y=0)};Ci.addEventListener("pointerup",pd);Ci.addEventListener("pointercancel",pd);Ci.addEventListener("contextmenu",i=>i.preventDefault());for(let[i,t]of[[ia,bh],[xh,wh]])i.addEventListener("pointerdown",e=>{e.preventDefault(),e.pointerType!=="mouse"&&(ca=!0,Ll()),t()}),i.addEventListener("keydown",e=>{e.key==="Enter"&&(e.preventDefault(),t())});function md(){me.bx=me.kx=Math.max(80,innerWidth*.14),me.by=me.ky=innerHeight-Math.max(90,innerHeight*.2),me.show=!0}addEventListener("resize",()=>{me.active||md()});md();_h&&(Zt("#keys").textContent="Left thumb moves \xB7 Slam and Dash buttons on the right");fh();Ll();ti.setTier(0);Pl();Eh(.016);_n.compile(Wn,be);mr();ei&&ei.ready;if(Z_){let t=function(n){let s={x:0,z:0,slam:!1,dash:!1};if(i.t+=n,i.t>1.2){if(Math.hypot(Y.x-i.px,Y.z-i.pz)<.5*Y.scale){i.wander=1.1;let h=Tt()*Math.PI*2;i.wx=Math.cos(h),i.wz=Math.sin(h)*.6-.4}i.px=Y.x,i.pz=Y.z,i.t=0}if(i.wander>0)return i.wander-=n,s.x=i.wx,s.z=i.wz,s;let r=Pi(),a=18+Y.r*8,o=null,l=1/0,c=0,f=d=>{let h=d.tier??d.m.tier;if(h>r||h===99||d.alive===!1)return;let u=aa(d,Y.x,Y.z);u<(2.4+Y.scale*2.1)*I.slamR*.8&&c++;let x=u/Math.pow(d.value??d.m.value,.35)+(d.def?-4:0);x<l&&(l=x,o=d)};if(De.forEachNear(Y.x,Y.z,a,f),gn.forEachVehicle(Y.x,Y.z,a,f),o){let d=(o.minx+o.maxx)/2-Y.x,h=(o.minz+o.maxz)/2-Y.z,u=Math.hypot(d,h)||1;s.x=d/u,s.z=h/u,u>8*Y.scale&&Tt()<.02&&(s.dash=!0)}else s.x=Math.sin(ws*.2)*.5,s.z=-1;return(c>=4||I.heatLvl>=2&&gn.counts.defenders&&c>=1)&&(s.slam=!0),s};_v=t;let i={t:0,tx:0,tz:0,stuckT:0,px:0,pz:0,wander:0,wx:0,wz:0},e=()=>({state:Gt,mode:I&&I.mode,reason:I?I.reason:"",tier:I?I.tier:0,tierName:I?Ts[I.tier]:"",score:I?Math.floor(I.score):0,heat:I?Math.round(I.heat):0,heatLvl:I?I.heatLvl:0,health:I?Math.round(I.health):0,timeLeft:I?Math.round(I.timeLeft):0,money:I?I.money:0,smashed:I?I.smashed:0,bestChain:I?I.bestChain:0,bonusDone:I?I.bonusDone:0,x:Math.round(Y.x),z:Math.round(Y.z),scale:+Y.scale.toFixed(2),debris:Be.count,...De.stats(),...gn.counts,maxDefenders:I?I.maxDefenders:0,firstDefLvl:I?I.firstDefLvl??null:null,bank:re.bank,up:{...re.up},quality:ji});window.__pq={start(n="rampage",s={}){return s.seed!==void 0&&(yh=s.seed-(re.runs+1)),Cl(n),e()},step(n,s){cd();let r=Math.round(n*60);for(let a=0;a<r&&Gt!=="paused";a++)s==="bot"&&(uv=!0),ts=s==="bot"?I&&Gt==="play"?t(1/60):{x:0,z:0}:typeof s=="function"?s(Y):s||{x:0,z:0},Eh(1/60);return ts=null,Rl(),e()},snap:e,render:Rl,world:De,actors:gn,fx:Be,crab:Y,TIERS:Ts,get state(){return Gt},get game(){return I},get quality(){return ji},set ghost(n){dh=n},get ghost(){return dh},setTier(n){if(I){for(;I.tier<n;)I.xp=As[I.tier],Sh();Y.scale=vh[I.tier],pi=Y.scale}},setHeat(n){I&&(I.heat=n)},setHealth(n){I&&(I.health=n)},setTime(n){I&&(I.timeLeft=n)},teleport(n,s){Y.x=n,Y.z=s,be.userData.init=0},fingerprint:(n,s,r)=>De.fingerprint(n,s,r),hurt:n=>oa.hurt(n),buy:ud,addMoney(n){re.bank+=n,ua(),pa()},toTitle:Th,finishNow(){Gt==="ending"&&Mh()},fps(){let n=Sl?Sl/mh:0;return mh=0,Sl=0,n},resume(){mr()},keys:xn,stick:me,openShop:Rh,closeShop:Ch,info(){let n=_n.info.render;return{calls:n.calls,triangles:n.triangles,geometries:_n.info.memory.geometries,textures:_n.info.memory.textures}}}}var _v;})();
