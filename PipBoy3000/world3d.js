(()=>{var Xo="187";var lu=0,Pc=1,hu=2;var Xn=1,uu=2,Vs=3,qn=0,en=1,wt=2,es=0,Ws=1,Lc=2,Hc=3,Nc=4,du=5;var ts=100,fu=101,pu=102,mu=103,gu=104,xu=200,yu=201,_u=202,Eu=203,Dc=204,Uc=205,Mu=206,vu=207,wu=208,Su=209,Tu=210,bu=211,Ru=212,Au=213,Cu=214,Eo=0,Mo=1,vo=2,bs=3,wo=4,So=5,To=6,bo=7,Fc=0,Iu=1,Pu=2,Yn=0,Bc=1,Oc=2,Gc=3,zc=4,kc=5,Vc=6,Wc=7,yc="attached",Lu="detached",Xc=300,ns=301,Xs=302,qo=303,Yo=304,Ci=1e3,En=1001,Rs=1002,Tt=1003,Zo=1004;var is=1005;var Ht=1006,qs=1007;var Sn=1008;var an=1009,qc=1010,Yc=1011,Ys=1012,$o=1013,Pn=1014,pn=1015,Ln=1016,Ko=1017,Jo=1018,ss=1020,Zc=35902,$c=35899,Kc=1021,Jc=1022,Tn=1023,oi=1026,xi=1027,jo=1028,Qo=1029,Ni=1030,ea=1031;var ta=1033,Lr=33776,Hr=33777,Nr=33778,Dr=33779,na=35840,ia=35841,sa=35842,ra=35843,oa=36196,aa=37492,ca=37496,la=37488,ha=37489,Ur=37490,ua=37491,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,xa=37813,ya=37814,_a=37815,Ea=37816,Ma=37817,va=37818,wa=37819,Sa=37820,Ta=37821,ba=36492,Ra=36494,Aa=36495,Ca=36283,Ia=36284,Fr=36285,Pa=36286;var qi=2300,Yi=2301,yo=2302,_c=2303,Ec=2400,Mc=2401,vc=2402,Hu=2500;var jc=0,Br=1,Zs=2,Nu=3200;var La=0,Du=1,yi="",gt="srgb",jt="srgb-linear",pr="linear",ot="srgb";var _o=7680;var Uu=519,Fu=512,Bu=513,Ou=514,Qc=515,Gu=516,zu=517,el=518,tl=519,nl=35044;var il="300 es",Mn=2e3,As=2001;function hf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function uf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ku(){let s=Cs("canvas");return s.style.display="block",s}var Mh={},Is=null;function mr(...s){let e="THREE."+s.shift();Is?Is("log",e,...s):console.log(e,...s)}function Vu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=Vu(s);let e="THREE."+s.shift();if(Is)Is("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Vu(s);let e="THREE."+s.shift();if(Is)Is("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Xi(...s){let e=s.join(" ");e in Mh||(Mh[e]=!0,Ie(...s))}function Wu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xu={[Eo]:Eo,[vo]:To,[wo]:wo,[bs]:So,[Mo]:Mo,[To]:vo,[bo]:bo,[So]:bs},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vh=1234567,dr=Math.PI/180,Zi=180/Math.PI;function Zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function sl(s,e){return(s%e+e)%e}function df(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ff(s,e,t){return s!==e?(t-s)/(e-s):0}function fr(s,e,t){return(1-t)*s+t*e}function pf(s,e,t,n){return fr(s,e,1-Math.exp(-t*n))}function mf(s,e=1){return e-Math.abs(sl(s,e*2)-e)}function gf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _f(s,e){return s+Math.random()*(e-s)}function Ef(s){return s*(.5-Math.random())}function Mf(s){s!==void 0&&(vh=s);let e=vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vf(s){return s*dr}function wf(s){return s*Zi}function Sf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Tf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ha(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ol(s,e){if(e.constructor===Float32Array)return s;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function al(s,e){if(e.constructor===Float32Array)return s;let t=Ha(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Na={DEG2RAD:dr,RAD2DEG:Zi,generateUUID:Zn,clamp:Je,euclideanModulo:sl,mapLinear:df,inverseLerp:ff,lerp:fr,damp:pf,pingpong:mf,smoothstep:gf,smootherstep:xf,randInt:yf,randFloat:_f,randFloatSpread:Ef,seededRandom:Mf,degToRad:vf,radToDeg:wf,isPowerOfTwo:Sf,ceilPowerOfTwo:Tf,floorPowerOfTwo:rl,setQuaternionFromProperEuler:bf,normalize:al,denormalize:ol},dl=class dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;var Be=dl,dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fl=class fl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fl.prototype.isVector3=!0;var V=fl,Za=new V,wh=new dn,pl=class pl{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],y=i[1],M=i[4],E=i[7],v=i[2],T=i[5],_=i[8];return r[0]=o*x+a*y+l*v,r[3]=o*m+a*M+l*T,r[6]=o*g+a*E+l*_,r[1]=c*x+h*y+d*v,r[4]=c*m+h*M+d*T,r[7]=c*g+h*E+d*_,r[2]=u*x+f*y+p*v,r[5]=u*m+f*M+p*T,r[8]=u*g+f*E+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pl.prototype.isMatrix3=!0;var Ge=pl,$a=new Ge,Sh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let s={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jt]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:Sh,fromXYZ:Th,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Sh,fromXYZ:Th,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var $e=Rf();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var us,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Cs("canvas")),us.width=e.width,us.height=e.height;let i=us.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Af=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ka(i[o].image)):r.push(Ka(i[o]))}else r=Ka(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Cf=0,Ja=new V,Gt=class s extends Fn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=En,i=En,r=Ht,o=Sn,a=Tn,l=an,c=s.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Zn(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Rs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Rs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Xc;Gt.DEFAULT_ANISOTROPY=1;var ml=class ml{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(f+1)/2,v=(g+1)/2,T=(h+u)/4,_=(d+x)/4,w=(p+m)/4;return M>E&&M>v?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=_/n):E>v?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=T/i,r=w/i):v<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=_/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ml.prototype.isVector4=!0;var ht=ml,Ao=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wo=class Wo{constructor(e,t,n,i,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,u,f,p,x,m)}set(e,t,n,i,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ds.setFromMatrixColumn(e,0).length(),r=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Pf)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),vi.crossVectors(n,ln),vi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),vi.crossVectors(n,ln)),vi.normalize(),qr.crossVectors(ln,vi),i[0]=vi.x,i[4]=qr.x,i[8]=ln.x,i[1]=vi.y,i[5]=qr.y,i[9]=ln.y,i[2]=vi.z,i[6]=qr.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],M=n[7],E=n[11],v=n[15],T=i[0],_=i[4],w=i[8],P=i[12],C=i[1],D=i[5],U=i[9],B=i[13],H=i[2],I=i[6],X=i[10],Y=i[14],O=i[3],A=i[7],F=i[11],z=i[15];return r[0]=o*T+a*C+l*H+c*O,r[4]=o*_+a*D+l*I+c*A,r[8]=o*w+a*U+l*X+c*F,r[12]=o*P+a*B+l*Y+c*z,r[1]=h*T+d*C+u*H+f*O,r[5]=h*_+d*D+u*I+f*A,r[9]=h*w+d*U+u*X+f*F,r[13]=h*P+d*B+u*Y+f*z,r[2]=p*T+x*C+m*H+g*O,r[6]=p*_+x*D+m*I+g*A,r[10]=p*w+x*U+m*X+g*F,r[14]=p*P+x*B+m*Y+g*z,r[3]=y*T+M*C+E*H+v*O,r[7]=y*_+M*D+E*I+v*A,r[11]=y*w+M*U+E*X+v*F,r[15]=y*P+M*B+E*Y+v*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*f-c*u,M=a*f-c*d,E=a*u-l*d,v=o*f-c*h,T=o*u-l*h,_=o*d-a*h;return t*(x*y-m*M+g*E)-n*(p*y-m*v+g*T)+i*(p*M-x*v+g*_)-r*(p*E-x*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-i*o,E=t*c-r*o,v=n*l-i*a,T=n*c-r*a,_=i*c-r*l,w=h*x-d*p,P=h*m-u*p,C=h*g-f*p,D=d*m-u*x,U=d*g-f*x,B=u*g-f*m,H=y*B-M*U+E*D+v*C-T*P+_*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/H;return e[0]=(a*B-l*U+c*D)*I,e[1]=(i*U-n*B-r*D)*I,e[2]=(x*_-m*T+g*v)*I,e[3]=(u*T-d*_-f*v)*I,e[4]=(l*C-o*B-c*P)*I,e[5]=(t*B-i*C+r*P)*I,e[6]=(m*E-p*_-g*M)*I,e[7]=(h*_-u*E+f*M)*I,e[8]=(o*U-a*C+c*w)*I,e[9]=(n*C-t*U-r*w)*I,e[10]=(p*T-x*E+g*y)*I,e[11]=(d*E-h*T-f*y)*I,e[12]=(a*P-o*D-l*w)*I,e[13]=(t*D-n*P+i*w)*I,e[14]=(x*M-p*v-m*y)*I,e[15]=(h*v-d*M+u*y)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,y=l*c,M=l*h,E=l*d,v=n.x,T=n.y,_=n.z;return i[0]=(1-(x+g))*v,i[1]=(f+E)*v,i[2]=(p-M)*v,i[3]=0,i[4]=(f-E)*T,i[5]=(1-(u+g))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(p+M)*_,i[9]=(m-y)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ds.set(i[0],i[1],i[2]).length(),a=ds.set(i[4],i[5],i[6]).length(),l=ds.set(i[8],i[9],i[10]).length();r<0&&(o=-o),An.copy(this);let c=1/o,h=1/a,d=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Mn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===As)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Mn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Mn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===As)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wo.prototype.isMatrix4=!0;var Ve=Wo,ds=new V,An=new Ve,If=new V(0,0,0),Pf=new V(1,1,1),vi=new V,qr=new V,ln=new V,bh=new Ve,Rh=new dn,ai=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,Ah=new V,fs=new dn,Qn=new Ve,Yr=new V,ir=new V,Hf=new V,Nf=new dn,Ch=new V(1,0,0),Ih=new V(0,1,0),Ph=new V(0,0,1),Lh={type:"added"},Df={type:"removed"},ps={type:"childadded",child:null},ja={type:"childremoved",child:null},ut=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new V,t=new ai,n=new dn,i=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ge}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Ch,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ch,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ir,Yr,this.up):Qn.lookAt(Yr,ir,this.up),this.quaternion.setFromRotationMatrix(Qn),i&&(Qn.extractRotation(i.matrixWorld),fs.setFromRotationMatrix(Qn),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),ps.child=e,this.dispatchEvent(ps),ps.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Df),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,Hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new V(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _e=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Qa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=sl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qa(o,r,e+1/3),this.g=Qa(o,r,e),this.b=Qa(o,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return $e.workingToColorSpace(Yt.copy(this),e),Math.round(Je(Yt.r*255,0,255))*65536+Math.round(Je(Yt.g*255,0,255))*256+Math.round(Je(Yt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=gt){$e.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Zr);let n=fr(wi.h,Zr.h,t),i=fr(wi.s,Zr.s,t),r=fr(wi.l,Zr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Te;Te.NAMES=qu;var ci=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bn=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new V,ei=new V,ec=new V,ti=new V,ms=new V,gs=new V,Hh=new V,tc=new V,nc=new V,ic=new V,sc=new ht,rc=new ht,oc=new ht,Ai=class s{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Cn.subVectors(i,t),ei.subVectors(n,t),ec.subVectors(e,t);let o=Cn.dot(Cn),a=Cn.dot(ei),l=Cn.dot(ec),c=ei.dot(ei),h=ei.dot(ec),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return sc.setScalar(0),rc.setScalar(0),oc.setScalar(0),sc.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(sc,r.x),o.addScaledVector(rc,r.y),o.addScaledVector(oc,r.z),o}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),ei.subVectors(e,t),Cn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ms.subVectors(i,n),gs.subVectors(r,n),tc.subVectors(e,n);let l=ms.dot(tc),c=gs.dot(tc);if(l<=0&&c<=0)return t.copy(n);nc.subVectors(e,i);let h=ms.dot(nc),d=gs.dot(nc);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ms,o);ic.subVectors(e,r);let f=ms.dot(ic),p=gs.dot(ic);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(gs,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Hh.subVectors(r,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(Hh,a);let g=1/(m+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zt=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),Kr.subVectors(this.max,sr),xs.subVectors(e.a,sr),ys.subVectors(e.b,sr),_s.subVectors(e.c,sr),Si.subVectors(ys,xs),Ti.subVectors(_s,ys),zi.subVectors(xs,_s);let t=[0,-Si.z,Si.y,0,-Ti.z,Ti.y,0,-zi.z,zi.y,Si.z,0,-Si.x,Ti.z,0,-Ti.x,zi.z,0,-zi.x,-Si.y,Si.x,0,-Ti.y,Ti.x,0,-zi.y,zi.x,0];return!ac(t,xs,ys,_s,Kr)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,xs,ys,_s,Kr))?!1:(Jr.crossVectors(Si,Ti),t=[Jr.x,Jr.y,Jr.z],ac(t,xs,ys,_s,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new V,new V,new V,new V,new V,new V,new V,new V],In=new V,$r=new zt,xs=new V,ys=new V,_s=new V,Si=new V,Ti=new V,zi=new V,sr=new V,Kr=new V,Jr=new V,ki=new V;function ac(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ki.fromArray(s,r);let a=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var At=new V,jr=new Be,Ff=0,Ct=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Ha(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ol(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):al(e,this.array)}};var xr=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bf=new zt,rr=new V,cc=new V,nn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(cc)),this.expandByPoint(rr.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Of=0,_n=new Ve,lc=new ut,Es=new V,hn=new zt,or=new zt,Ot=new V,Et=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?yr:xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(hn.min,or.min),hn.expandByPoint(Ot),Ot.addVectors(hn.max,or.max),hn.expandByPoint(Ot)):(hn.expandByPoint(or.min),hn.expandByPoint(or.max))}hn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(e,c),Ot.add(Es)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let h=new V,d=new V,u=new V,f=new Be,p=new Be,x=new Be,m=new V,g=new V;function y(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(U),a[P].add(m),a[C].add(m),a[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){let D=M[P],U=D.start,B=D.count;for(let H=U,I=U+B;H<I;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let E=new V,v=new V,T=new V,_=new V;function w(P){T.fromBufferAttribute(i,P),_.copy(T);let C=a[P];E.copy(C),E.sub(T.multiplyScalar(T.dot(C))).normalize(),v.crossVectors(_,C);let U=v.dot(l[P])<0?-1:1;o.setXYZW(P,E.x,E.y,E.z,U)}for(let P=0,C=n.count;P<C;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ct(u,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ns=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Zn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Jt=new V,Ds=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ha(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ol(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):al(e,this.data.array)}},hc=new V,Gf=new V,zf=new Ge,un=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hc.subVectors(n,t).cross(Gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(hc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zf.getNormalMatrix(e),i=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kf=0,sn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Ws,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Uc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ii=new V,uc=new V,Qr=new V,eo=new V,Ii=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){uc.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qr),a=eo.dot(this.direction),l=-eo.dot(Qr),c=eo.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(uc).addScaledVector(Qr,u),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,E=Math.abs(l),v=Math.abs(c),T=Math.abs(h),_,w,P,C,D,U,B,H,I,X,Y,O;if(E>=v&&E>=T?(P=l,U=d,I=p,O=g,l>=0?(_=c,w=h,C=u,D=f,B=x,H=m,X=y,Y=M):(_=h,w=c,C=f,D=u,B=m,H=x,X=M,Y=y)):v>=T?(P=c,U=u,I=x,O=y,c>=0?(_=h,w=l,C=f,D=d,B=m,H=p,X=M,Y=g):(_=l,w=h,C=d,D=f,B=p,H=m,X=g,Y=M)):(P=h,U=f,I=m,O=M,h>=0?(_=l,w=c,C=d,D=u,B=p,H=x,X=g,Y=y):(_=c,w=l,C=u,D=d,B=x,H=p,X=y,Y=g)),P===0)return null;let A=_/P,F=w/P,z=1/P,ee=C-A*U,xe=D-F*U,Z=B-A*I,oe=H-F*I,ve=X-A*O,Pe=Y-F*O,we=ve*oe-Pe*Z,We=ee*Pe-xe*ve,bt=Z*xe-oe*ee;if(i){if(we<0||We<0||bt<0)return null}else if((we<0||We<0||bt<0)&&(we>0||We>0||bt>0))return null;let Ue=we+We+bt;if(Ue===0)return null;let ct=z*(we*U+We*I+bt*O);return(Ue>0?ct<0:ct>0)?null:this.at(ct/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dh=new Ve,Vi=new Ii,to=new nn,Uh=new V,no=new V,io=new V,so=new V,dc=new V,ro=new V,Fh=new V,oo=new V,S=class extends ut{constructor(e=new Et,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(dc.fromBufferAttribute(d,e),o?ro.addScaledVector(dc,h):ro.addScaledVector(dc.sub(t),h))}t.add(ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(to.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(to,Uh)===null||Vi.origin.distanceToSquared(Uh)>(e.far-e.near)**2))&&(Dh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,v=M;E<v;E+=3){let T=a.getX(E),_=a.getX(E+1),w=a.getX(E+2);i=ao(this,g,e,n,c,h,d,T,_,w),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),E=a.getX(m+2);i=ao(this,o,e,n,c,h,d,y,M,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,v=M;E<v;E+=3){let T=E,_=E+1,w=E+2;i=ao(this,g,e,n,c,h,d,T,_,w),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,E=m+2;i=ao(this,o,e,n,c,h,d,y,M,E),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Vf(s,e,t,n,i,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===qn,a),l===null)return null;oo.copy(a),oo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(oo);return c<t.near||c>t.far?null:{distance:c,point:oo.clone(),object:s}}function ao(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,no),s.getVertexPosition(l,io),s.getVertexPosition(c,so);let h=Vf(s,e,t,n,no,io,so,Fh);if(h){let d=new V;Ai.getBarycoord(Fh,no,io,so,d),i&&(h.uv=Ai.getInterpolatedAttribute(i,a,l,c,d,new Be)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,d,new Be)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new V,materialIndex:0};Ai.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=d}return h}var ar=new ht,Bh=new ht,Oh=new ht,Wf=new ht,Gh=new Ve,co=new V,fc=new nn,zh=new Ve,pc=new Ii,_r=class extends S{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingBox.expandByPoint(co)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingSphere.expandByPoint(co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(i),e.ray.intersectsSphere(fc)!==!1&&(zh.copy(i).invert(),pc.copy(e.ray).applyMatrix4(zh),!(this.boundingBox!==null&&pc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Bh.fromBufferAttribute(i.attributes.skinIndex,e),Oh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ar.copy(t),t.set(0,0,0,0)):(ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Oh.getComponent(r);if(o!==0){let a=Bh.getComponent(r);Gh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wf.copy(ar).applyMatrix4(Gh),o)}}return t.isVector4&&(t.w=ar.w),t.applyMatrix4(this.bindMatrixInverse)}},Us=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends Gt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Tt,h=Tt,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kh=new Ve,Xf=new Ve,Er=class s{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Xf;kh.multiplyMatrices(a,t[r]),kh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fs(t,e,e,Tn,pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ie("Skeleton: No bone found with UUID:",r),o=new Us),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},li=class extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new Ve,Vh=new Ve,lo=[],Wh=new zt,qf=new Ve,cr=new S,lr=new nn,hi=class extends S{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,qf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),Wh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),lr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ms),Vh.multiplyMatrices(n,Ms),cr.matrixWorld=Vh,cr.raycast(e,lo);for(let o=0,a=lo.length;o<a;o++){let l=lo[o];l.instanceId=r,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fs(new Float32Array(i*this.count),i,this.count,jo,pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new nn,Yf=new Be(.5,.5),ho=new V,Pi=class{constructor(e=new un,t=new un,n=new un,i=new un,r=new un,o=new un){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],E=r[14],v=r[15];if(i[0].setComponents(c-o,f-h,g-p,v-y).normalize(),i[1].setComponents(c+o,f+h,g+p,v+y).normalize(),i[2].setComponents(c+a,f+d,g+x,v+M).normalize(),i[3].setComponents(c-a,f-d,g-x,v-M).normalize(),n)i[4].setComponents(l,u,m,E).normalize(),i[5].setComponents(c-l,f-u,g-m,v-E).normalize();else if(i[4].setComponents(c-l,f-u,g-m,v-E).normalize(),t===Mn)i[5].setComponents(c+l,f+u,g+m,v+E).normalize();else if(t===As)i[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=Yf.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Ve,Io=class s{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Pi),n[i].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Pi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var On=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new V,Lo=new V,qh=new Ve,hr=new Ii,uo=new nn,mc=new V,Yh=new V,Gn=class extends ut{constructor(e=new Et,t=new On){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Po.fromBufferAttribute(t,i-1),Lo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Po.distanceTo(Lo);e.setAttribute("lineDistance",new it(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;qh.copy(i).invert(),hr.copy(e.ray).applyMatrix4(qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),M=fo(this,e,hr,l,g,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=fo(this,e,hr,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=fo(this,e,hr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=fo(this,e,hr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Po.fromBufferAttribute(a,i),Lo.fromBufferAttribute(a,r),t.distanceSqToSegment(Po,Lo,mc,Yh)>n)return;mc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(mc);if(!(c<e.near||c>e.far))return{distance:c,point:Yh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Zh=new V,$h=new V,Bs=class extends Gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zh.fromBufferAttribute(t,i),$h.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zh.distanceTo($h);e.setAttribute("lineDistance",new it(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mr=class extends Gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Li=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kh=new Ve,wc=new Ii,po=new nn,mo=new V,$i=class extends ut{constructor(e=new Et,t=new Li){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Kh.copy(i).invert(),wc.copy(e.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);mo.fromBufferAttribute(d,m),Jh(mo,m,l,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)mo.fromBufferAttribute(d,p),Jh(mo,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jh(s,e,t,n,i,r,o){let a=wc.distanceSqToPoint(s);if(a<t){let l=new V;wc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vr=class extends Gt{constructor(e=[],t=ns,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ui=class extends Gt{constructor(e,t,n=Pn,i,r,o,a=Tt,l=Tt,c,h=oi,d=1){if(h!==oi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends ui{constructor(e,t=Pn,n=ns,i,r,o=Tt,a=Tt,l,c=oi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},W=class s extends Et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function p(x,m,g,y,M,E,v,T,_,w,P){let C=E/_,D=v/w,U=E/2,B=v/2,H=T/2,I=_+1,X=w+1,Y=0,O=0,A=new V;for(let F=0;F<X;F++){let z=F*D-B;for(let ee=0;ee<I;ee++){let xe=ee*C-U;A[x]=xe*y,A[m]=z*M,A[g]=H,c.push(A.x,A.y,A.z),A[x]=0,A[m]=0,A[g]=T>0?1:-1,h.push(A.x,A.y,A.z),d.push(ee/_),d.push(1-F/w),Y+=1}}for(let F=0;F<w;F++)for(let z=0;z<_;z++){let ee=u+z+I*F,xe=u+z+I*(F+1),Z=u+(z+1)+I*(F+1),oe=u+(z+1)+I*F;l.push(ee,xe,oe),l.push(xe,Z,oe),O+=6}a.addGroup(f,O,P),f+=O,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var j=class s extends Et{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function y(){let E=new V,v=new V,T=0,_=(t-e)/n;for(let w=0;w<=r;w++){let P=[],C=w/r,D=C*(t-e)+e;for(let U=0;U<=i;U++){let B=U/i,H=B*l+a,I=Math.sin(H),X=Math.cos(H);v.x=D*I,v.y=-C*n+m,v.z=D*X,d.push(v.x,v.y,v.z),E.set(I,_,X).normalize(),u.push(E.x,E.y,E.z),f.push(B,1-C),P.push(p++)}x.push(P)}for(let w=0;w<i;w++)for(let P=0;P<r;P++){let C=x[P][w],D=x[P+1][w],U=x[P+1][w+1],B=x[P][w+1];(e>0||P!==0)&&(h.push(C,D,B),T+=3),(t>0||P!==r-1)&&(h.push(D,U,B),T+=3)}c.addGroup(g,T,0),g+=T}function M(E){let v=p,T=new Be,_=new V,w=0,P=E===!0?e:t,C=E===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),p++;let D=p;for(let U=0;U<=i;U++){let H=U/i*l+a,I=Math.cos(H),X=Math.sin(H);_.x=P*X,_.y=m*C,_.z=P*I,d.push(_.x,_.y,_.z),u.push(0,C,0),T.x=I*.5+.5,T.y=X*.5*C+.5,f.push(T.x,T.y),p++}for(let U=0;U<i;U++){let B=v+U,H=D+U;E===!0?h.push(H,H+1,B):h.push(H+1,H,B),w+=3}c.addGroup(g,w,E===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ne=class s extends j{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class s extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new V,E=new V,v=new V;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],E),f(t[T+2],v),l(M,E,v,y)}function l(y,M,E,v){let T=v+1,_=[];for(let w=0;w<=T;w++){_[w]=[];let P=y.clone().lerp(E,w/T),C=M.clone().lerp(E,w/T),D=T-w;for(let U=0;U<=D;U++)U===0&&w===T?_[w][U]=P:_[w][U]=P.clone().lerp(C,U/D)}for(let w=0;w<T;w++)for(let P=0;P<2*(T-w)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[w][C+1]),u(_[w+1][C]),u(_[w][C])):(u(_[w][C+1]),u(_[w+1][C+1]),u(_[w+1][C]))}}function c(y){let M=new V;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(y),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function h(){let y=new V;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let E=m(y)/2/Math.PI+.5,v=g(y)/Math.PI+.5;o.push(E,1-v)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let M=o[y+0],E=o[y+2],v=o[y+4],T=Math.max(M,E,v),_=Math.min(M,E,v);T>.9&&_<.1&&(M<.2&&(o[y+0]+=1),E<.2&&(o[y+2]+=1),v<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let E=y*3;M.x=e[E+0],M.y=e[E+1],M.z=e[E+2]}function p(){let y=new V,M=new V,E=new V,v=new V,T=new Be,_=new Be,w=new Be;for(let P=0,C=0;P<r.length;P+=9,C+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),E.set(r[P+6],r[P+7],r[P+8]),T.set(o[C+0],o[C+1]),_.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),v.copy(y).add(M).add(E).divideScalar(3);let D=m(v);x(T,C+0,y,D),x(_,C+2,M,D),x(w,C+4,E,D)}}function x(y,M,E,v){v<0&&y.x===1&&(o[M]=y.x-1),E.x===0&&E.z===0&&(o[M]=v/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},vn=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var It=class s extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var at=class s extends Os{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ki=class s extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let M=0;M<c;M++){let E=M*d-r;p.push(E,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,E=y+c*(g+1),v=y+1+c*(g+1),T=y+1+c*g;f.push(M,E,T),f.push(E,v,T)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},wn=class s extends Et{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new V,p=new Be;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,E=y+n+1,v=y+n+2,T=y+1;a.push(M,E,T),a.push(E,v,T)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oe=class s extends Et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new V,u=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,E=o+M*a,v=e*Math.cos(E),T=Math.sqrt(e*e-v*v),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let P=w/t,C=i+P*r;d.x=-T*Math.cos(C),d.y=v,d.z=T*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(P+_,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],E=h[g][y],v=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&f.push(M,E,T),(g!==n-1||l<Math.PI)&&f.push(E,v,T)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rt=class s extends Et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new V,f=new V,p=new V;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let y=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,E=(i+1)*x+m;l.push(g,y,E),l.push(y,M,E)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function rs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(jh(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(jh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $t(s){let e={};for(let t=0;t<s.length;t++){let n=rs(s[t]);for(let i in n)e[i]=n[i]}return e}function jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Yu={clone:rs,merge:$t},$f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new V().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ho=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},L=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qt=class extends L{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var No=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ur(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Jf(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function jf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var kn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends kn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,a=2*t-n;break;case vc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=e,l=2*n-t;break;case vc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,E=f*m-f*x;for(let v=0;v!==a;++v)r[v]=g*o[h+v]+y*o[c+v]+M*o[l+v]+E*o[d+v];return r}},Fo=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Bo=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends kn{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,y=d[g],M=d[g+1],E=e*u+p*2,v=h[E],T=h[E+1],_=ep(n,t,y,v,i);r[p]=Zu(_,x,M,T,m)}return r}};function Zu(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Qf(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ep(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Zu(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Qf(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ur(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qi:t=this.InterpolantFactoryMethodDiscrete;break;case Yi:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qi;case this.InterpolantFactoryMethodLinear:return Yi;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ur(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ur(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Fe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&uf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ur(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function eu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function tu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Yi;var di=class extends rn{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=qi;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Tr.prototype.ValueTypeName="color";var fi=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};fi.prototype.ValueTypeName="number";var Go=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},pi=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};pi.prototype.ValueTypeName="quaternion";pi.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends rn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=qi;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends rn{constructor(e,t,n,i){super(e,t,n,i)}};Hi.prototype.ValueTypeName="vector";var br=class{constructor(e="",t=-1,n=[],i=Hu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(np(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Jf(l);l=Qh(l,1,h),c=Qh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new fi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fi;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return Tr;case"quaternion":return pi;case"bool":case"boolean":return di;case"string":return mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function np(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tp(s.type);if(s.times===void 0){let n=[],i=[];jf(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ur(s.settings)&&(t.settings={inTangents:Ri(s.settings.inTangents,Float32Array),outTangents:Ri(s.settings.outTangents,Float32Array)}),t}var Un={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(nu(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!nu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function nu(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var zo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new zo,Vn=class{constructor(e){this.manager=e!==void 0?e:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vn.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},Sc=class extends Error{constructor(e,t){super(e),this.response=t}},Gs=class extends Vn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Un.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=si[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:M,value:E})=>{if(M)g.close();else{x+=E.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let T=0,_=h.length;T<_;T++){let w=h[T];w.onProgress&&w.onProgress(v)}g.enqueue(E),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Un.add(`file:${e}`,c);let h=si[e];delete si[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),c;delete si[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vs=new WeakMap,ko=class extends Vn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=vs.get(o);d===void 0&&(d=[],vs.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Cs("img");function l(){h(),t&&t(this);let d=vs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}vs.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Un.remove(`image:${e}`);let u=vs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Un.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Rr=class extends Vn{constructor(e){super(e)}load(e,t,n,i){let r=new Gt,o=new ko(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Ji=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wn=class extends Ji{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gc=new Ve,iu=new V,su=new V,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===As||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},go=new V,xo=new dn,Dn=new V,Ar=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(go,xo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(go,xo,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,xo,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new V,ru=new Be,ou=new Be,_t=class extends Ar{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,ru,ou),t.subVectors(ou,ru)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tc=class extends zs{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ji=class extends Ji{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bc=class extends zs{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0}},Zt=class extends Ji{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qi=class extends Ar{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rc=class extends zs{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},on=class extends Ji{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xc=new WeakMap,Cr=class extends Vn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Un.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{xc.has(o)===!0?(i&&i(xc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Un.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),xc.set(l,c),Un.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Un.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ws=-90,Ss=1,ks=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(ws,Ss,e,t);i.layers=this.layers,this.add(i);let r=new _t(ws,Ss,e,t);r.layers=this.layers,this.add(r);let o=new _t(ws,Ss,e,t);o.layers=this.layers,this.add(o);let a=new _t(ws,Ss,e,t);a.layers=this.layers,this.add(a);let l=new _t(ws,Ss,e,t);l.layers=this.layers,this.add(l);let c=new _t(ws,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vo=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ll="\\[\\]\\.:\\/",ip=new RegExp("["+ll+"]","g"),hl="[^"+ll+"]",sp="[^"+ll.replace("\\.","")+"]",rp=/((?:WC+[\/:])*)/.source.replace("WC",hl),op=/(WCOD+)?/.source.replace("WCOD",sp),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),lp=new RegExp("^"+rp+op+ap+cp+"$"),hp=["material","materials","bones","map"],Ac=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(e){let t=lp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Ac;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gy=new Float32Array(1);var au=new Ve,Ir=class{constructor(e,t,n=0,i=1/0){this.ray=new Ii(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(au),this}intersectObject(e,t=!0,n=[]){return Cc(e,this,n,t),n.sort(cu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Cc(e[i],this,n,t);return n.sort(cu),n}};function cu(s,e){return s.distance-e.distance}function Cc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],e,t,!0)}}var gl=class gl{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};gl.prototype.isMatrix2=!0;var Ic=gl;var Pr=class extends Bs{constructor(e=10,t=10,n=4473924,i=8947848){n=new Te(n),i=new Te(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,p=-a;u<=t;u++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=u===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Et;h.setAttribute("position",new it(l,3)),h.setAttribute("color",new it(c,3));let d=new On({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ul(s,e,t,n){let i=up(n);switch(t){case Kc:return s*e;case jo:return s*e/i.components*i.byteLength;case Qo:return s*e/i.components*i.byteLength;case Ni:return s*e*2/i.components*i.byteLength;case ea:return s*e*2/i.components*i.byteLength;case Jc:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case ta:return s*e*4/i.components*i.byteLength;case Lr:case Hr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Dr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ia:case ra:return Math.max(s,16)*Math.max(e,8)/4;case na:case sa:return Math.max(s,8)*Math.max(e,8)/2;case oa:case aa:case la:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ca:case Ur:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case xa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ba:case Ra:case Aa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ca:case Ia:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fr:case Pa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function up(s){switch(s){case an:case qc:return{byteLength:1,components:1};case Ys:case Yc:case Ln:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case Pn:case $o:case pn:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);function xd(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dp(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Dm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:fp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:yp,aomap_fragment:_p,aomap_pars_fragment:Ep,batching_pars_vertex:Mp,batching_vertex:vp,begin_vertex:wp,beginnormal_vertex:Sp,bsdfs:Tp,iridescence_fragment:bp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Hp,color_pars_vertex:Np,color_vertex:Dp,common:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Bp,displacementmap_vertex:Op,emissivemap_fragment:Gp,emissivemap_pars_fragment:zp,colorspace_fragment:kp,colorspace_pars_fragment:Vp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s0,envmap_vertex:Zp,fog_vertex:$p,fog_pars_vertex:Kp,fog_fragment:Jp,fog_pars_fragment:jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:y0,map_fragment:_0,map_pars_fragment:E0,map_particle_fragment:M0,map_particle_pars_fragment:v0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:S0,morphinstance_vertex:T0,morphcolor_vertex:b0,morphnormal_vertex:R0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:I0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:H0,normal_vertex:N0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:O0,opaque_fragment:G0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:$0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:cm,uv_pars_vertex:lm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:ym,depth_frag:_m,distance_vert:Em,distance_frag:Mm,equirect_vert:vm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:Tm,meshbasic_vert:bm,meshbasic_frag:Rm,meshlambert_vert:Am,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Hm,meshphong_vert:Nm,meshphong_frag:Dm,meshphysical_vert:Um,meshphysical_frag:Fm,meshtoon_vert:Bm,meshtoon_frag:Om,points_vert:Gm,points_frag:zm,shadow_vert:km,shadow_frag:Vm,sprite_vert:Wm,sprite_frag:Xm},Me={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Kn={basic:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:$t([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:$t([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:$t([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:$t([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:$t([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:$t([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:$t([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:$t([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:$t([Me.common,Me.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:$t([Me.lights,Me.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Kn.physical={uniforms:$t([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Da={r:0,b:0,g:0},qm=new Ve,yd=new Ge;yd.set(-1,0,0,0,1,0,0,0,1);function Ym(s,e,t,n,i,r){let o=new Te(0),a=i===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let E=y.backgroundBlurriness>0;M=e.get(M,E)}return M}function p(y){let M=!1,E=f(y);E===null?m(o,a):E&&E.isColor&&(m(E,1),M=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let E=f(M);E&&E.isCubeTexture?(c===void 0&&(c=new S(new W(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:rs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(M.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=$e.getTransfer(E.colorSpace)!==ot,(h!==E||d!==E.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new S(new Ki(2,2),new zn({name:"BackgroundMaterial",uniforms:rs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$e.getTransfer(E.colorSpace)!==ot,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Da,cl(s)),t.buffers.color.setClear(Da.r,Da.g,Da.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:x,dispose:g}}function Zm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(D,U,B,H,I){let X=!1,Y=d(D,H,B,U);r!==Y&&(r=Y,c(r.object)),X=f(D,H,B,I),X&&p(D,H,B,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,E(D,U,B,H),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,U,B,H){let I=H.wireframe===!0,X=n[U.id];X===void 0&&(X={},n[U.id]=X);let Y=D.isInstancedMesh===!0?D.id:0,O=X[Y];O===void 0&&(O={},X[Y]=O);let A=O[B.id];A===void 0&&(A={},O[B.id]=A);let F=A[I];return F===void 0&&(F=u(l()),A[I]=F),F}function u(D){let U=[],B=[],H=[];for(let I=0;I<t;I++)U[I]=0,B[I]=0,H[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,U,B,H){let I=r.attributes,X=U.attributes,Y=0,O=B.getAttributes();for(let A in O)if(O[A].location>=0){let z=I[A],ee=X[A];if(ee===void 0&&(A==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),A==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),z===void 0||z.attribute!==ee||ee&&z.data!==ee.data)return!0;Y++}return r.attributesNum!==Y||r.index!==H}function p(D,U,B,H){let I={},X=U.attributes,Y=0,O=B.getAttributes();for(let A in O)if(O[A].location>=0){let z=X[A];z===void 0&&(A==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),A==="instanceColor"&&D.instanceColor&&(z=D.instanceColor));let ee={};ee.attribute=z,z&&z.data&&(ee.data=z.data),I[A]=ee,Y++}r.attributes=I,r.attributesNum=Y,r.index=H}function x(){let D=r.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let B=r.newAttributes,H=r.enabledAttributes,I=r.attributeDivisors;B[D]=1,H[D]===0&&(s.enableVertexAttribArray(D),H[D]=1),I[D]!==U&&(s.vertexAttribDivisor(D,U),I[D]=U)}function y(){let D=r.newAttributes,U=r.enabledAttributes;for(let B=0,H=U.length;B<H;B++)U[B]!==D[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function M(D,U,B,H,I,X,Y){Y===!0?s.vertexAttribIPointer(D,U,B,I,X):s.vertexAttribPointer(D,U,B,H,I,X)}function E(D,U,B,H){x();let I=H.attributes,X=B.getAttributes(),Y=U.defaultAttributeValues;for(let O in X){let A=X[O];if(A.location>=0){let F=I[O];if(F===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let z=F.normalized,ee=F.itemSize,xe=e.get(F);if(xe===void 0)continue;let Z=xe.buffer,oe=xe.type,ve=xe.bytesPerElement,Pe=oe===s.INT||oe===s.UNSIGNED_INT||F.gpuType===$o;if(F.isInterleavedBufferAttribute){let we=F.data,We=we.isInterleavedBuffer===!0?we.stride:we.itemSize,bt=F.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ue=0;Ue<A.locationSize;Ue++)g(A.location+Ue,we.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ue=0;Ue<A.locationSize;Ue++)m(A.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ue=0;Ue<A.locationSize;Ue++)M(A.location+Ue,ee/A.locationSize,oe,z,We*ve,(bt+ee/A.locationSize*Ue)*ve,Pe)}else{if(F.isInstancedBufferAttribute){for(let we=0;we<A.locationSize;we++)g(A.location+we,F.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let we=0;we<A.locationSize;we++)m(A.location+we);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let we=0;we<A.locationSize;we++)M(A.location+we,ee/A.locationSize,oe,z,ee*ve,ee/A.locationSize*we*ve,Pe)}}else if(Y!==void 0){let z=Y[O];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(A.location,z);break;case 3:s.vertexAttrib3fv(A.location,z);break;case 4:s.vertexAttrib4fv(A.location,z);break;default:s.vertexAttrib1fv(A.location,z)}}}}y()}function v(){P();for(let D in n){let U=n[D];for(let B in U){let H=U[B];for(let I in H){let X=H[I];for(let Y in X)h(X[Y].object),delete X[Y];delete H[I]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let B in U){let H=U[B];for(let I in H){let X=H[I];for(let Y in X)h(X[Y].object),delete X[Y];delete H[I]}}delete n[D.id]}function _(D){for(let U in n){let B=n[U];for(let H in B){let I=B[H];if(I[D.id]===void 0)continue;let X=I[D.id];for(let Y in X)h(X[Y].object),delete X[Y];delete I[D.id]}}}function w(D){for(let U in n){let B=n[U],H=D.isInstancedMesh===!0?D.id:0,I=B[H];if(I!==void 0){for(let X in I){let Y=I[X];for(let O in Y)h(Y[O].object),delete Y[O];delete I[X]}delete B[H],Object.keys(B).length===0&&delete n[U]}}}function P(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function $m(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Km(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Tn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==an&&_!==pn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:E,maxSamples:v,samples:T}}function Jm(s){let e=this,t=null,n=0,i=!1,r=!1,o=new un,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,E=g.clippingState||null;l.value=E,E=h(p,u,M,f);for(let v=0;v!==M;++v)E[v]=t[v];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,E=f;M!==x;++M,E+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var zr=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new vr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new W(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:es});r.uniforms.tEquirect.value=t;let o=new S(i,r),a=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Ht),new ks(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ku=256,jm=3,Qm=20,_d=256,Ed=16,eg=3,tg=new V,ng=new Te,Fa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new S(new W(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=tg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ng));let m=new ks(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ku,rl(e))}_fromTexture(e,t){e.mapping===ns||e.mapping===Xs?this._setSize(e.image.length===0?Ku:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ju(e,!1,!1),n=Math.log2(e)-jm;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ju(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ns||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ig(),this._integrationMaterial=sg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ed);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-eg)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ju(s,e,t){return new zr(s,{minFilter:Sn,generateMipmaps:e,type:Ln,colorSpace:jt,depthBuffer:t})}function kr(s,e,t){return new zn({name:s,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:en,blending:es,depthTest:!1,depthWrite:!1})}function ig(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function sg(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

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
	`)}function rg(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qm}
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
	`)}function ju(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function og(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===qo||f===Yo)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new zr(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===qo||f===Yo,x=f===ns||f===Xs;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Fa(s)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Fa(s)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===qo?u.mapping=ns:f===Yo&&(u.mapping=Xs),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function ag(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xi("WebGLRenderer: "+n+" extension not supported."),i}}}function cg(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?yr:xr,E=new M(Math.ceil(y/3)*6,1),v=E.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,P=0;w<y;w+=3){let C=_[w+0],D=_[w+1],U=_[w+2];v[P++]=C,v[P++]=D,v[P++]=D,v[P++]=U,v[P++]=U,v[P++]=C}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let P=_+0,C=_+1,D=_+2;v[w++]=P,v[w++]=C,v[w++]=C,v[w++]=D,v[w++]=D,v[w++]=P}}E.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,E)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function lg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ug(s,e,t){let n=new WeakMap,i=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let E=a.attributes.position.count*M,v=1;E>e.maxTextureSize&&(v=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*v*4*d),_=new gr(T,E,v,d);_.type=pn,_.needsUpdate=!0;let w=M*4;for(let C=0;C<d;C++){let D=m[C],U=g[C],B=y[C],H=E*v*4*C;for(let I=0;I<D.count;I++){let X=I*w;f===!0&&(i.fromBufferAttribute(D,I),T[H+X+0]=i.x,T[H+X+1]=i.y,T[H+X+2]=i.z,T[H+X+3]=0),p===!0&&(i.fromBufferAttribute(U,I),T[H+X+4]=i.x,T[H+X+5]=i.y,T[H+X+6]=i.z,T[H+X+7]=0),x===!0&&(i.fromBufferAttribute(B,I),T[H+X+8]=i.x,T[H+X+9]=i.y,T[H+X+10]=i.z,T[H+X+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:_,size:new Be(E,v)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dg(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var fg={[Bc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function pg(s,e,t,n,i,r){let o=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Et;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new S(h,d),f=new Qi(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],E=!1;this.setSize=function(v,T){o.setSize(v,T),a!==null&&a.setSize(v,T),l!==null&&l.setSize(v,T);for(let _=0;_<M.length;_++){let w=M[_];w.setSize&&w.setSize(v,T)}},this.setEffects=function(v){M=v,E=M.length>0&&M[0].isRenderPass===!0;let T=o.width,_=o.height;M.length>0&&a===null&&(a=new fn(T,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new fn(T,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ui(T,_),r===!0&&(c.format=xi,c.type=ss)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(T,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,T){if(m||v.toneMapping===Yn&&M.length===0)return!1;if(y=T,T!==null){let _=T.width,w=T.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return E===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=Yn,!0},this.hasRenderPass=function(){return E},this.end=function(v,T){v.toneMapping=g,m=!0;let _=o,w=a;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(v,w,_,T),C.needsSwap!==!1&&(_=w,w=w===a?l:a))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,d.defines={},$e.getTransfer(p)===ot&&(d.defines.SRGB_TRANSFER="");let P=fg[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(y),v.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Md=new Gt,vd=new ui(1,1),wd=new wr(1),Sd=new gr,Td=new Co,bd=new vr,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ed[i];if(r===void 0&&(r=new Float32Array(i),ed[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ba(s,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function xg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function _g(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,n))return;sd.set(n),s.uniformMatrix2fv(this.addr,!1,sd),Dt(t,n)}}function Eg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,n))return;id.set(n),s.uniformMatrix3fv(this.addr,!1,id),Dt(t,n)}}function Mg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Nt(t,n))return;nd.set(n),s.uniformMatrix4fv(this.addr,!1,nd),Dt(t,n)}}function vg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function Sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function bg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function Ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function Cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function Oa(s){return s.version===0&&(s.compareFunction=tl,s.needsUpdate=!0),s}function Ig(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Oa(vd):r=Md,t.setTexture2D(e||r,i)}function Pg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Td,i)}function Lg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Oa(wd):r=bd,t.setTextureCube(e||r,i)}function Hg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Sd,i)}function Ng(s){switch(s){case 5126:return mg;case 35664:return gg;case 35665:return xg;case 35666:return yg;case 35674:return _g;case 35675:return Eg;case 35676:return Mg;case 5124:case 35670:return vg;case 35667:case 35671:return wg;case 35668:case 35672:return Sg;case 35669:case 35673:return Tg;case 5125:return bg;case 36294:return Rg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Dg(s,e){s.uniform1fv(this.addr,e)}function Ug(s,e){let t=Ks(e,this.size,2);s.uniform2fv(this.addr,t)}function Fg(s,e){let t=Ks(e,this.size,3);s.uniform3fv(this.addr,t)}function Bg(s,e){let t=Ks(e,this.size,4);s.uniform4fv(this.addr,t)}function Og(s,e){let t=Ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Gg(s,e){let t=Ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function zg(s,e){let t=Ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function kg(s,e){s.uniform1iv(this.addr,e)}function Vg(s,e){s.uniform2iv(this.addr,e)}function Wg(s,e){s.uniform3iv(this.addr,e)}function Xg(s,e){s.uniform4iv(this.addr,e)}function qg(s,e){s.uniform1uiv(this.addr,e)}function Yg(s,e){s.uniform2uiv(this.addr,e)}function Zg(s,e){s.uniform3uiv(this.addr,e)}function $g(s,e){s.uniform4uiv(this.addr,e)}function Kg(s,e,t){let n=this.cache,i=e.length,r=Ba(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Oa(vd):o=Md;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Jg(s,e,t){let n=this.cache,i=e.length,r=Ba(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Td,r[o])}function jg(s,e,t){let n=this.cache,i=e.length,r=Ba(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Oa(wd):o=bd;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Qg(s,e,t){let n=this.cache,i=e.length,r=Ba(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Sd,r[o])}function ex(s){switch(s){case 5126:return Dg;case 35664:return Ug;case 35665:return Fg;case 35666:return Bg;case 35674:return Og;case 35675:return Gg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ng(t.type)}},El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}},Ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function rd(s,e){s.seq.push(e),s.map[e.id]=e}function tx(s,e,t){let n=s.name,i=n.length;for(xl.lastIndex=0;;){let r=xl.exec(n),o=xl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){rd(t,c===void 0?new _l(a,s,e):new El(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Ml(a),rd(t,d)),t=d}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);tx(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function od(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var nx=37297,ix=0;function sx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ad=new Ge;function rx(s){$e._getMatrix(ad,$e.workingColorSpace,s);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case pr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sx(s.getShaderSource(e),a)}else return r}function ox(s,e){let t=rx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ax={[Bc]:"Linear",[Oc]:"Reinhard",[Gc]:"Cineon",[zc]:"ACESFilmic",[Vc]:"AgX",[Wc]:"Neutral",[kc]:"Custom"};function cx(s,e){let t=ax[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ua=new V;function lx(){$e.getLuminanceCoefficients(Ua);let s=Ua.x.toFixed(4),e=Ua.y.toFixed(4),t=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function ux(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Gr(s){return s!==""}function ld(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(s){return s.replace(fx,px)}function px(s,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vl(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(s){return s.replace(mx,gx)}function gx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function dd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var xx={[Xn]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function yx(s){return xx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[Xs]:"ENVMAP_MODE_REFRACTION"};function Ex(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[Iu]:"ENVMAP_BLENDING_MIX",[Pu]:"ENVMAP_BLENDING_ADD"};function vx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[s.combine]||"ENVMAP_BLENDING_NONE"}function wx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(t),d=vx(t),u=hx(t),f=ux(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(x=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Yn?cx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),o=vl(o),o=ld(o,t),o=hd(o,t),a=vl(a),a=ld(a,t),a=hd(a,t),o=ud(o),a=ud(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,M=g+m+a,E=od(i,i.VERTEX_SHADER,y),v=od(i,i.FRAGMENT_SHADER,M);i.attachShader(p,E),i.attachShader(p,v),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(E)||"",B=i.getShaderInfoLog(v)||"",H=D.trim(),I=U.trim(),X=B.trim(),Y=!0,O=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,E,v);else{let A=cd(i,E,"vertex"),F=cd(i,v,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+A+`
`+F)}else H!==""?Ie("WebGLProgram: Program Info Log:",H):(I===""||X==="")&&(O=!1);O&&(C.diagnostics={runnable:Y,programLog:H,vertexShader:{log:I,prefix:x},fragmentShader:{log:X,prefix:m}})}i.deleteShader(E),i.deleteShader(v),_=new $s(i,p),w=dx(i,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,nx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=v,this}var Sx=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=Sx++,this.code=e,this.usedTimes=0}};function Tx(s){return s===Ni||s===Ur||s===Fr}function bx(s,e,t,n,i,r){let o=new Ls,a=new wl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,P,C,D,U){let B=C.fog,H=D.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||I,X),O=u[_.type],A=n.precision;_.precision!==null&&(A=n.getMaxPrecision(_.precision),A!==_.precision&&Ie("WebGLProgram.getParameters:",_.precision,"not supported, using",A,"instead."));let F=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,z=F!==void 0?F.length:0,ee=0;H.morphAttributes.position!==void 0&&(ee=1),H.morphAttributes.normal!==void 0&&(ee=2),H.morphAttributes.color!==void 0&&(ee=3);let xe,Z,oe,ve;if(O){let Ee=Kn[O];xe=Ee.vertexShader,Z=Ee.fragmentShader}else{xe=_.vertexShader,Z=_.fragmentShader;let Ee=a.getVertexShaderStage(_),lt=a.getFragmentShaderStage(_);a.update(_,Ee,lt),oe=Ee.id,ve=lt.id}let Pe=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),We=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,Ue=!!_.map,ct=!!_.matcap,dt=!!Y,Qe=dt&&Y.isPMREMTexture===!0,kt=!!_.aoMap,Pt=!!_.lightMap,tn=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,Nn=!!_.displacementMap,Ut=!!_.emissiveMap,mn=!!_.metalnessMap,gn=!!_.roughnessMap,xn=_.anisotropy>0,q=_.clearcoat>0,yn=_.diffuseRoughness>0,xt=_.dispersion>0,yt=_.retroreflectivity>0,ye=_.iridescence>0,Lt=_.sheen>0,De=_.transmission>0,ze=xn&&!!_.anisotropyMap,N=q&&!!_.clearcoatMap,b=q&&!!_.clearcoatNormalMap,K=q&&!!_.clearcoatRoughnessMap,ae=yn&&!!_.diffuseRoughnessMap,re=ye&&!!_.iridescenceMap,he=ye&&!!_.iridescenceThicknessMap,me=Lt&&!!_.sheenColorMap,ne=Lt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,de=!!_.specularColorMap,G=!!_.specularIntensityMap,se=De&&!!_.transmissionMap,te=De&&!!_.thicknessMap,fe=!!_.gradientMap,le=!!_.alphaMap,ue=_.alphaTest>0,Le=!!_.alphaHash,qe=!!_.extensions,ce=Yn;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ce=s.toneMapping);let He=Qe?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Xe={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:xe,fragmentShader:Z,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:ve,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:A,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:We,instancingColor:We&&D.instanceColor!==null,instancingMorph:We&&D.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:ct,envMap:dt,envMapMode:dt&&Y.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?He.length-1:null,envMapSize:Qe?He[0].width:null,aoMap:kt,lightMap:Pt,bumpMap:tn,normalMap:Mt,displacementMap:Nn,emissiveMap:Ut,normalMapObjectSpace:Mt&&_.normalMapType===Du,normalMapTangentSpace:Mt&&_.normalMapType===La,packedNormalMap:Mt&&_.normalMapType===La&&Tx(_.normalMap.format),metalnessMap:mn,roughnessMap:gn,anisotropy:xn,anisotropyMap:ze,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:yn,diffuseRoughnessMap:ae,dispersion:xt,retroreflection:yt,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:he,sheen:Lt,sheenColorMap:me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:de,specularIntensityMap:G,transmission:De,transmissionMap:se,thicknessMap:te,gradientMap:fe,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Le,combine:_.combine,mapUv:Ue&&f(_.map.channel),aoMapUv:kt&&f(_.aoMap.channel),lightMapUv:Pt&&f(_.lightMap.channel),bumpMapUv:tn&&f(_.bumpMap.channel),normalMapUv:Mt&&f(_.normalMap.channel),displacementMapUv:Nn&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:mn&&f(_.metalnessMap.channel),roughnessMapUv:gn&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:de&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:se&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:le&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||xn),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ue||le),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===wt,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let w=u[_.type],P;if(w){let C=Kn[w];P=Yu.clone(C.uniforms)}else P=_.uniforms;return P}function M(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new wx(s,w,_,i),c.push(P),h.set(w,P)),P}function E(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:E,releaseShaderCache:v,programs:c,dispose:T}}function Rx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ax(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function fd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function l(u,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(u,f,p,x,m,g){let y=a(u,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Ax),n.length>1&&n.sort(f||fd),i.length>1&&i.sort(f||fd)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Cx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new pd,s.set(n,[o])):i>=r.length?(o=new pd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ix(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Te};break;case"SpotLight":t={position:new V,direction:new V,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Px(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Lx=0;function Hx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Nx(s){let e=new Ix,t=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let i=new V,r=new Ve,o=new Ve;function a(c){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,y=0,M=0,E=0,v=0,T=0,_=0,w=0,P=0,C=0;c.sort(Hx);for(let U=0,B=c.length;U<B;U++){let H=c[U],I=H.color,X=H.intensity,Y=H.distance,O=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Ni?O=H.shadow.map.texture:O=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=I.r*X,d+=I.g*X,u+=I.b*X;else if(H.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(H.sh.coefficients[A],X);C++}else if(H.isSunLight){let A=e.get(H);if(A.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let F=H.shadow,z=t.get(H);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=z,n.sunShadowMap[p]=O;let ee=F.getViewportCount();for(let xe=0;xe<ee;xe++)n.sunShadowMatrix[x+xe]=F.getMatrix(xe),n.sunShadowCascade[x+xe]=F._cascadeData[xe];x+=ee,p++}n.sun[f]=A,f++}else if(H.isDirectionalLight){let A=e.get(H);if(A.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let F=H.shadow,z=t.get(H);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=H.shadow.matrix,v++}n.directional[m]=A,m++}else if(H.isSpotLight){let A=e.get(H);A.position.setFromMatrixPosition(H.matrixWorld),A.color.copy(I).multiplyScalar(X),A.distance=Y,A.coneCos=Math.cos(H.angle),A.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),A.decay=H.decay,n.spot[y]=A;let F=H.shadow;if(H.map&&(n.spotLightMap[w]=H.map,w++,F.updateMatrices(H),H.castShadow&&P++),n.spotLightMatrix[y]=F.matrix,H.castShadow){let z=t.get(H);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=O,_++}y++}else if(H.isRectAreaLight){let A=e.get(H);A.color.copy(I).multiplyScalar(X),A.halfWidth.set(H.width*.5,0,0),A.halfHeight.set(0,H.height*.5,0),n.rectArea[M]=A,M++}else if(H.isPointLight){let A=e.get(H);if(A.color.copy(H.color).multiplyScalar(H.intensity),A.distance=H.distance,A.decay=H.decay,H.castShadow){let F=H.shadow,z=t.get(H);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=H.shadow.matrix,T++}n.point[g]=A,g++}else if(H.isHemisphereLight){let A=e.get(H);A.skyColor.copy(H.color).multiplyScalar(X),A.groundColor.copy(H.groundColor).multiplyScalar(X),n.hemi[E]=A,E++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==E||D.numSunShadows!==p||D.numDirectionalShadows!==v||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=E,D.numSunShadows=p,D.numDirectionalShadows=v,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=C,n.version=Lx++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let E=c[y];if(E.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),d++}else if(E.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(E.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function md(s){let e=new Nx(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Dx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new md(s),e.set(i,[a])):r>=o.length?(a=new md(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`,Bx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ox=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],gd=new Ve,Or=new V,yl=new V;function Gx(s,e,t){let n=new Pi,i=new Be,r=new Be,o=new ht,a=new No,l=new Do,c={},h=t.maxTextureSize,d={[qn]:en,[en]:qn,[wt]:wt},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Ux,fragmentShader:Fx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new S(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xn;let g=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===uu&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xn);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),U=s.state;U.setBlending(es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=g!==this.type;B&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(I=>I.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,I=T.length;H<I;H++){let X=T[H],Y=X.shadow;if(Y===void 0){Ie("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let O=Y.getFrameExtents();i.multiply(O),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,Y.mapSize.y=r.y));let A=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=A,Y.map===null||B===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Vs){if(X.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new fn(i.x,i.y,{format:Ni,type:Ln,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new ui(i.x,i.y,pn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=oi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Tt,Y.map.depthTexture.magFilter=Tt}else X.isPointLight?(Y.map=new zr(i.x),Y.map.depthTexture=new wr(i.x,Pn)):(Y.map=new fn(i.x,i.y),Y.map.depthTexture=new ui(i.x,i.y,Pn)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=oi,this.type===Xn?(Y.map.depthTexture.compareFunction=A?el:Qc,Y.map.depthTexture.minFilter=Ht,Y.map.depthTexture.magFilter=Ht):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Tt,Y.map.depthTexture.magFilter=Tt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let F=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,w);let z=Y.camera.layers.mask&4294967294?Y.camera.layers:w.layers;for(let ee=0;ee<F;ee++){let xe=Y.getCamera(ee);if(X.isPointLight){let Z=Y.camera,oe=Y.matrix,ve=X.distance||Z.far;ve!==Z.far&&(Z.far=ve,Z.updateProjectionMatrix()),Or.setFromMatrixPosition(X.matrixWorld),Z.position.copy(Or),yl.copy(Z.position),yl.add(Bx[ee]),Z.up.copy(Ox[ee]),Z.lookAt(yl),Z.updateMatrixWorld(),oe.makeTranslation(-Or.x,-Or.y,-Or.z),gd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(gd,Z.coordinateSystem,Z.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(Y.map),s.clear());let Z=Y.getViewport(ee);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}n=Y.getFrustum(ee),E(_,w,xe,X,z,this.type)}Y.isPointLightShadow!==!0&&this.type===Vs&&y(Y,w),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,D)};function y(T,_){let w=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(i.x,i.y,{format:Ni,type:Ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function M(T,_,w,P){let C=null,D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)C=D;else if(C=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=C.uuid,B=_.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let I=H[B];I===void 0&&(I=C.clone(),H[B]=I,_.addEventListener("dispose",v)),C=I}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Vs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=w}return C}function E(T,_,w,P,C,D){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Vs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let H=e.update(T),I=T.material;if(Array.isArray(I)){let X=H.groups;for(let Y=0,O=X.length;Y<O;Y++){let A=X[Y],F=I[A.materialIndex];if(F&&F.visible){let z=M(T,F,P,D);T.onBeforeShadow(s,T,_,w,H,z,A),s.renderBufferDirect(w,null,H,z,T,A),T.onAfterShadow(s,T,_,w,H,z,A)}}}else if(I.visible){let X=M(T,I,P,D);T.onBeforeShadow(s,T,_,w,H,X,null),s.renderBufferDirect(w,null,H,X,T,null),T.onAfterShadow(s,T,_,w,H,X,null)}}let B=T.children;for(let H=0,I=B.length;H<I;H++)E(B[H],_,w,P,C,D)}function v(T){T.target.removeEventListener("dispose",v);for(let w in c){let P=c[w],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function zx(s,e){function t(){let G=!1,se=new ht,te=null,fe=new ht(0,0,0,0);return{setMask:function(le){te!==le&&!G&&(s.colorMask(le,le,le,le),te=le)},setLocked:function(le){G=le},setClear:function(le,ue,Le,qe,ce){ce===!0&&(le*=qe,ue*=qe,Le*=qe),se.set(le,ue,Le,qe),fe.equals(se)===!1&&(s.clearColor(le,ue,Le,qe),fe.copy(se))},reset:function(){G=!1,te=null,fe.set(-1,0,0,0)}}}function n(){let G=!1,se=!1,te=null,fe=null,le=null;return{setReversed:function(ue){if(se!==ue){let Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),se=ue;let qe=le;le=null,this.setClear(qe)}},getReversed:function(){return se},setTest:function(ue){ue?we(s.DEPTH_TEST):We(s.DEPTH_TEST)},setMask:function(ue){te!==ue&&!G&&(s.depthMask(ue),te=ue)},setFunc:function(ue){if(se&&(ue=Xu[ue]),fe!==ue){switch(ue){case Eo:s.depthFunc(s.NEVER);break;case Mo:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case wo:s.depthFunc(s.EQUAL);break;case So:s.depthFunc(s.GEQUAL);break;case To:s.depthFunc(s.GREATER);break;case bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=ue}},setLocked:function(ue){G=ue},setClear:function(ue){le!==ue&&(le=ue,se&&(ue=1-ue),s.clearDepth(ue))},reset:function(){G=!1,te=null,fe=null,le=null,se=!1}}}function i(){let G=!1,se=null,te=null,fe=null,le=null,ue=null,Le=null,qe=null,ce=null;return{setTest:function(He){G||(He?we(s.STENCIL_TEST):We(s.STENCIL_TEST))},setMask:function(He){se!==He&&!G&&(s.stencilMask(He),se=He)},setFunc:function(He,Xe,Ee){(te!==He||fe!==Xe||le!==Ee)&&(s.stencilFunc(He,Xe,Ee),te=He,fe=Xe,le=Ee)},setOp:function(He,Xe,Ee){(ue!==He||Le!==Xe||qe!==Ee)&&(s.stencilOp(He,Xe,Ee),ue=He,Le=Xe,qe=Ee)},setLocked:function(He){G=He},setClear:function(He){ce!==He&&(s.clearStencil(He),ce=He)},reset:function(){G=!1,se=null,te=null,fe=null,le=null,ue=null,Le=null,qe=null,ce=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,E=null,v=null,T=null,_=null,w=new Te(0,0,0),P=0,C=!1,D=null,U=null,B=null,H=null,I=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,O=0,A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(A)[1]),Y=O>=1):A.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),Y=O>=2);let F=null,z={},ee=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Z=new ht().fromArray(ee),oe=new ht().fromArray(xe);function ve(G,se,te,fe){let le=new Uint8Array(4),ue=s.createTexture();s.bindTexture(G,ue),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<te;Le++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(se+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return ue}let Pe={};Pe[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(s.DEPTH_TEST),o.setFunc(bs),tn(!1),Mt(Pc),we(s.CULL_FACE),kt(es);function we(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function We(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function bt(G,se){return u[G]!==se?(s.bindFramebuffer(G,se),u[G]=se,G===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=se),G===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Ue(G,se){let te=p,fe=!1;if(G){te=f.get(se),te===void 0&&(te=[],f.set(se,te));let le=G.textures;if(te.length!==le.length||te[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Le=le.length;ue<Le;ue++)te[ue]=s.COLOR_ATTACHMENT0+ue;te.length=le.length,fe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,fe=!0);fe&&s.drawBuffers(te)}function ct(G){return x!==G?(s.useProgram(G),x=G,!0):!1}let dt={[ts]:s.FUNC_ADD,[fu]:s.FUNC_SUBTRACT,[pu]:s.FUNC_REVERSE_SUBTRACT};dt[mu]=s.MIN,dt[gu]=s.MAX;let Qe={[xu]:s.ZERO,[yu]:s.ONE,[_u]:s.SRC_COLOR,[Dc]:s.SRC_ALPHA,[Tu]:s.SRC_ALPHA_SATURATE,[wu]:s.DST_COLOR,[Mu]:s.DST_ALPHA,[Eu]:s.ONE_MINUS_SRC_COLOR,[Uc]:s.ONE_MINUS_SRC_ALPHA,[Su]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[bu]:s.CONSTANT_COLOR,[Ru]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[Cu]:s.ONE_MINUS_CONSTANT_ALPHA};function kt(G,se,te,fe,le,ue,Le,qe,ce,He){if(G===es){m===!0&&(We(s.BLEND),m=!1);return}if(m===!1&&(we(s.BLEND),m=!0),G!==du){if(G!==g||He!==C){if((y!==ts||v!==ts)&&(s.blendEquation(s.FUNC_ADD),y=ts,v=ts),He)switch(G){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lc:s.blendFunc(s.ONE,s.ONE);break;case Hc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",G);break}else switch(G){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hc:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",G);break}M=null,E=null,T=null,_=null,w.set(0,0,0),P=0,g=G,C=He}return}le=le||se,ue=ue||te,Le=Le||fe,(se!==y||le!==v)&&(s.blendEquationSeparate(dt[se],dt[le]),y=se,v=le),(te!==M||fe!==E||ue!==T||Le!==_)&&(s.blendFuncSeparate(Qe[te],Qe[fe],Qe[ue],Qe[Le]),M=te,E=fe,T=ue,_=Le),(qe.equals(w)===!1||ce!==P)&&(s.blendColor(qe.r,qe.g,qe.b,ce),w.copy(qe),P=ce),g=G,C=!1}function Pt(G,se){G.side===wt?We(s.CULL_FACE):we(s.CULL_FACE);let te=G.side===en;se&&(te=!te),tn(te),G.blending===Ws&&G.transparent===!1?kt(es):kt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let fe=G.stencilWrite;a.setTest(fe),fe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?we(s.SAMPLE_ALPHA_TO_COVERAGE):We(s.SAMPLE_ALPHA_TO_COVERAGE)}function tn(G){D!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),D=G)}function Mt(G){G!==lu?(we(s.CULL_FACE),G!==U&&(G===Pc?s.cullFace(s.BACK):G===hu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):We(s.CULL_FACE),U=G}function Nn(G){G!==B&&(Y&&s.lineWidth(G),B=G)}function Ut(G,se,te){G?(we(s.POLYGON_OFFSET_FILL),(H!==se||I!==te)&&(H=se,I=te,o.getReversed()&&(se=-se,te=-te),s.polygonOffset(se,te))):We(s.POLYGON_OFFSET_FILL)}function mn(G){G?we(s.SCISSOR_TEST):We(s.SCISSOR_TEST)}function gn(G){G===void 0&&(G=s.TEXTURE0+X-1),F!==G&&(s.activeTexture(G),F=G)}function xn(G,se,te){te===void 0&&(F===null?te=s.TEXTURE0+X-1:te=F);let fe=z[te];fe===void 0&&(fe={type:void 0,texture:void 0},z[te]=fe),(fe.type!==G||fe.texture!==se)&&(F!==te&&(s.activeTexture(te),F=te),s.bindTexture(G,se||Pe[G]),fe.type=G,fe.texture=se)}function q(){let G=z[F];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function yn(){try{s.compressedTexImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function xt(){try{s.compressedTexImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function yt(){try{s.texSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ye(){try{s.texSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ze(){try{s.texStorage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function N(){try{s.texStorage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function b(){try{s.texImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function K(){try{s.texImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ae(G){return d[G]!==void 0?d[G]:s.getParameter(G)}function re(G,se){d[G]!==se&&(s.pixelStorei(G,se),d[G]=se)}function he(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function me(G){oe.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),oe.copy(G))}function ne(G,se){let te=c.get(se);te===void 0&&(te=new WeakMap,c.set(se,te));let fe=te.get(G);fe===void 0&&(fe=s.getUniformBlockIndex(se,G.name),s.uniformBlockBinding(se,fe,fe),te.set(G,fe))}function ie(G,se,te){let le=c.get(se).get(G);l[le]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,le,te),l[le]=te)}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,z={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,E=null,v=null,T=null,_=null,w=new Te(0,0,0),P=0,C=!1,D=null,U=null,B=null,H=null,I=null,Z.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:We,bindFramebuffer:bt,drawBuffers:Ue,useProgram:ct,setBlending:kt,setMaterial:Pt,setFlipSided:tn,setCullFace:Mt,setLineWidth:Nn,setPolygonOffset:Ut,setScissorTest:mn,activeTexture:gn,bindTexture:xn,unbindTexture:q,compressedTexImage2D:yn,compressedTexImage3D:xt,texImage2D:b,texImage3D:K,pixelStorei:re,getParameter:ae,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:ze,texStorage3D:N,texSubImage2D:yt,texSubImage3D:ye,compressedTexSubImage2D:Lt,compressedTexSubImage3D:De,scissor:he,viewport:me,reset:de}}function kx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,b){return m?new OffscreenCanvas(N,b):Cs("canvas")}function y(N,b,K){let ae=1,re=ze(N);if((re.width>K||re.height>K)&&(ae=K/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let he=Math.floor(ae*re.width),me=Math.floor(ae*re.height);u===void 0&&(u=g(he,me));let ne=b?g(he,me):u;return ne.width=he,ne.height=me,ne.getContext("2d").drawImage(N,0,0,he,me),Ie("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+me+")."),ne}else return"data"in N&&Ie("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function M(N){return N.generateMipmaps}function E(N){s.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,b,K,ae,re,he=!1){if(N!==null){if(s[N]!==void 0)return s[N];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===s.RED&&(K===s.FLOAT&&(ne=s.R32F),K===s.HALF_FLOAT&&(ne=s.R16F),K===s.UNSIGNED_BYTE&&(ne=s.R8),K===s.UNSIGNED_SHORT&&me&&(ne=me.R16_EXT),K===s.SHORT&&me&&(ne=me.R16_SNORM_EXT)),b===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ne=s.R8UI),K===s.UNSIGNED_SHORT&&(ne=s.R16UI),K===s.UNSIGNED_INT&&(ne=s.R32UI),K===s.BYTE&&(ne=s.R8I),K===s.SHORT&&(ne=s.R16I),K===s.INT&&(ne=s.R32I)),b===s.RG&&(K===s.FLOAT&&(ne=s.RG32F),K===s.HALF_FLOAT&&(ne=s.RG16F),K===s.UNSIGNED_BYTE&&(ne=s.RG8),K===s.UNSIGNED_SHORT&&me&&(ne=me.RG16_EXT),K===s.SHORT&&me&&(ne=me.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ne=s.RG8UI),K===s.UNSIGNED_SHORT&&(ne=s.RG16UI),K===s.UNSIGNED_INT&&(ne=s.RG32UI),K===s.BYTE&&(ne=s.RG8I),K===s.SHORT&&(ne=s.RG16I),K===s.INT&&(ne=s.RG32I)),b===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),K===s.UNSIGNED_INT&&(ne=s.RGB32UI),K===s.BYTE&&(ne=s.RGB8I),K===s.SHORT&&(ne=s.RGB16I),K===s.INT&&(ne=s.RGB32I)),b===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),K===s.UNSIGNED_INT&&(ne=s.RGBA32UI),K===s.BYTE&&(ne=s.RGBA8I),K===s.SHORT&&(ne=s.RGBA16I),K===s.INT&&(ne=s.RGBA32I)),b===s.RGB&&(K===s.UNSIGNED_SHORT&&me&&(ne=me.RGB16_EXT),K===s.SHORT&&me&&(ne=me.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),b===s.RGBA){let ie=he?pr:$e.getTransfer(re);K===s.FLOAT&&(ne=s.RGBA32F),K===s.HALF_FLOAT&&(ne=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ne=ie===ot?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&me&&(ne=me.RGBA16_EXT),K===s.SHORT&&me&&(ne=me.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(N,b){let K;return N?b===null||b===Pn||b===ss?K=s.DEPTH24_STENCIL8:b===pn?K=s.DEPTH32F_STENCIL8:b===Ys&&(K=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pn||b===ss?K=s.DEPTH_COMPONENT24:b===pn?K=s.DEPTH_COMPONENT32F:b===Ys&&(K=s.DEPTH_COMPONENT16),K}function w(N,b){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tt&&N.minFilter!==Ht?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function P(N){let b=new WeakRef(N);n.get(N).__ref=b,p.add(b),x.register(N,b,b)}function C(N){let b=n.get(N).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function D(N){B(N.target)}function U(N){H(N.target)}function B(N){N.removeEventListener("dispose",D),C(N),X(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function H(N){N.removeEventListener("dispose",U),C(N),O(N)}function I(){for(let N of p){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?H(b):B(b))}p.clear(),d.clear()}function X(N){let b=n.get(N);if(b.__webglInit===void 0)return;let K=N.source,ae=f.get(K);if(ae){let re=ae[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(N),Object.keys(ae).length===0&&f.delete(K)}n.remove(N)}function Y(N){let b=n.get(N);s.deleteTexture(b.__webglTexture);let K=N.source,ae=f.get(K);delete ae[b.__cacheKey],o.memory.textures--}function O(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&B(K),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let he=0;he<b.__webglFramebuffer[re].length;he++)s.deleteFramebuffer(b.__webglFramebuffer[re][he]);else s.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)s.deleteFramebuffer(b.__webglFramebuffer[re]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=N.textures;for(let re=0,he=ae.length;re<he;re++){let me=n.get(ae[re]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(ae[re])}n.remove(N)}let A=0;function F(){A=0}function z(){return A}function ee(N){A=N}function xe(){let N=A;return N>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),A+=1,N}function Z(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function oe(N,b){let K=n.get(N);if(N.isVideoTexture&&Lt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let ae=N.image;if(ae===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(K,N,b);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+b)}function ve(N,b){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Pt(K,N,b);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+b)}function Pe(N,b){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Pt(K,N,b);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+b)}function we(N,b){let K=n.get(N);if(N.version>0&&K.__version!==N.version){tn(K,N,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+b)}let We={[Ci]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Rs]:s.MIRRORED_REPEAT},bt={[Tt]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[is]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[qs]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},Ue={[Fu]:s.NEVER,[tl]:s.ALWAYS,[Bu]:s.LESS,[Qc]:s.LEQUAL,[Ou]:s.EQUAL,[el]:s.GEQUAL,[Gu]:s.GREATER,[zu]:s.NOTEQUAL};function ct(N,b){if(b.type===pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ht||b.magFilter===qs||b.magFilter===is||b.magFilter===Sn||b.minFilter===Ht||b.minFilter===qs||b.minFilter===is||b.minFilter===Sn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,We[b.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,We[b.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,We[b.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,bt[b.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==is&&b.minFilter!==Sn||b.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function dt(N,b){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",D),P(b));let ae=b.source,re=f.get(ae);re===void 0&&(re={},f.set(ae,re));let he=Z(b);if(he!==N.__cacheKey){re[he]===void 0&&(re[he]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),re[he].usedTimes++;let me=re[N.__cacheKey];me!==void 0&&(re[N.__cacheKey].usedTimes--,me.usedTimes===0&&Y(b)),N.__cacheKey=he,N.__webglTexture=re[he].texture}return K}function Qe(N,b,K){return Math.floor(Math.floor(N/K)/b)}function kt(N,b,K,ae){let he=N.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,K,ae,b.data);else{he.sort((G,se)=>G.start-se.start);let me=0;for(let G=1;G<he.length;G++){let se=he[me],te=he[G],fe=se.start+se.count,le=Qe(te.start,b.width,4),ue=Qe(se.start,b.width,4);te.start<=fe+1&&le===ue&&Qe(te.start+te.count-1,b.width,4)===le?se.count=Math.max(se.count,te.start+te.count-se.start):(++me,he[me]=te)}he.length=me+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),de=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let G=0,se=he.length;G<se;G++){let te=he[G],fe=Math.floor(te.start/4),le=Math.ceil(te.count/4),ue=fe%b.width,Le=Math.floor(fe/b.width),qe=le,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,ue,Le,qe,ce,K,ae,b.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,de)}}function Pt(N,b,K){let ae=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=s.TEXTURE_3D);let re=dt(N,b),he=b.source;t.bindTexture(ae,N.__webglTexture,s.TEXTURE0+K);let me=n.get(he);if(he.version!==me.__version||re===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ce=$e.getPrimaries($e.workingColorSpace),He=b.colorSpace===yi?null:$e.getPrimaries(b.colorSpace),Xe=b.colorSpace===yi||ce===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=y(b.image,!1,i.maxTextureSize);ie=De(b,ie);let de=r.convert(b.format,b.colorSpace),G=r.convert(b.type),se=T(b.internalFormat,de,G,b.normalized,b.colorSpace,b.isVideoTexture);ct(ae,b);let te,fe=b.mipmaps,le=b.isVideoTexture!==!0,ue=me.__version===void 0||re===!0,Le=he.dataReady,qe=w(b,ie);if(b.isDepthTexture)se=_(b.format===xi,b.type),ue&&(le?t.texStorage2D(s.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,de,G,null));else if(b.isDataTexture)if(fe.length>0){le&&ue&&t.texStorage2D(s.TEXTURE_2D,qe,se,fe[0].width,fe[0].height);for(let ce=0,He=fe.length;ce<He;ce++)te=fe[ce],le?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,de,G,te.data):t.texImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,de,G,te.data);b.generateMipmaps=!1}else le?(ue&&t.texStorage2D(s.TEXTURE_2D,qe,se,ie.width,ie.height),Le&&kt(b,ie,de,G)):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,de,G,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,qe,se,fe[0].width,fe[0].height,ie.depth);for(let ce=0,He=fe.length;ce<He;ce++)if(te=fe[ce],b.format!==Tn)if(de!==null)if(le){if(Le)if(b.layerUpdates.size>0){let Xe=ul(te.width,te.height,b.format,b.type);for(let Ee of b.layerUpdates){let lt=te.data.subarray(Ee*Xe/te.data.BYTES_PER_ELEMENT,(Ee+1)*Xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ee,te.width,te.height,1,de,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,de,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,se,te.width,te.height,ie.depth,0,te.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,de,G,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,se,te.width,te.height,ie.depth,0,de,G,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(s.TEXTURE_2D,qe,se,fe[0].width,fe[0].height);for(let ce=0,He=fe.length;ce<He;ce++)te=fe[ce],b.format!==Tn?de!==null?le?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,de,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,te.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,de,G,te.data):t.texImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,de,G,te.data)}else if(b.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,qe,se,ie.width,ie.height,ie.depth),Le)if(b.layerUpdates.size>0){let ce=ul(ie.width,ie.height,b.format,b.type);for(let He of b.layerUpdates){let Xe=ie.data.subarray(He*ce/ie.data.BYTES_PER_ELEMENT,(He+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,de,G,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,G,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,de,G,ie.data);else if(b.isData3DTexture)le?(ue&&t.texStorage3D(s.TEXTURE_3D,qe,se,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,G,ie.data)):t.texImage3D(s.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,de,G,ie.data);else if(b.isFramebufferTexture){if(ue)if(le)t.texStorage2D(s.TEXTURE_2D,qe,se,ie.width,ie.height);else{let ce=ie.width,He=ie.height;for(let Xe=0;Xe<qe;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,se,ce,He,0,de,G,null),ce>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let ce=s.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ie.parentNode!==ce){ce.appendChild(ie),d.add(b),ce.onpaint=He=>{let Xe=He.changedElements;for(let Ee of d)Xe.includes(Ee.image)&&(Ee.needsUpdate=!0)},ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{let Xe=s.RGBA,Ee=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Xe,Ee,lt,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&ue){let ce=ze(fe[0]);t.texStorage2D(s.TEXTURE_2D,qe,se,ce.width,ce.height)}for(let ce=0,He=fe.length;ce<He;ce++)te=fe[ce],le?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,de,G,te):t.texImage2D(s.TEXTURE_2D,ce,se,de,G,te);b.generateMipmaps=!1}else if(le){if(ue){let ce=ze(ie);t.texStorage2D(s.TEXTURE_2D,qe,se,ce.width,ce.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,G,ie)}else t.texImage2D(s.TEXTURE_2D,0,se,de,G,ie);M(b)&&b.mipmapsAutoUpdate===!0&&E(ae),me.__version=he.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function tn(N,b,K){if(b.image.length!==6)return;let ae=dt(N,b),re=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+K);let he=n.get(re);if(re.version!==he.__version||ae===!0){t.activeTexture(s.TEXTURE0+K);let me=$e.getPrimaries($e.workingColorSpace),ne=b.colorSpace===yi?null:$e.getPrimaries(b.colorSpace),ie=b.colorSpace===yi||me===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let de=b.isCompressedTexture||b.image[0].isCompressedTexture,G=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Ee=0;Ee<6;Ee++)!de&&!G?se[Ee]=y(b.image[Ee],!0,i.maxCubemapSize):se[Ee]=G?b.image[Ee].image:b.image[Ee],se[Ee]=De(b,se[Ee]);let te=se[0],fe=r.convert(b.format,b.colorSpace),le=r.convert(b.type),ue=T(b.internalFormat,fe,le,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,qe=he.__version===void 0||ae===!0,ce=re.dataReady,He=w(b,te);ct(s.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(ue=_(b.format===xi,b.type),qe)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ue,te.width,te.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,te.width,te.height,0,fe,le,null)}else if(de){Le&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,ue,te.width,te.height);for(let Ee=0;Ee<6;Ee++){Xe=se[Ee].mipmaps;for(let lt=0;lt<Xe.length;lt++){let Ft=Xe[lt];b.format!==Tn?fe!==null?Le?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Ft.width,Ft.height,fe,Ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,ue,Ft.width,Ft.height,0,Ft.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Ft.width,Ft.height,fe,le,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,ue,Ft.width,Ft.height,0,fe,le,Ft.data)}}}else{if(Xe=b.mipmaps,Le&&qe){Xe.length>0&&He++;let Ee=ze(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,ue,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(G){Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se[Ee].width,se[Ee].height,fe,le,se[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,se[Ee].width,se[Ee].height,0,fe,le,se[Ee].data);for(let lt=0;lt<Xe.length;lt++){let Ei=Xe[lt].image[Ee].image;Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,Ei.width,Ei.height,fe,le,Ei.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,ue,Ei.width,Ei.height,0,fe,le,Ei.data)}}else{Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,fe,le,se[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,fe,le,se[Ee]);for(let lt=0;lt<Xe.length;lt++){let Ft=Xe[lt];Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,fe,le,Ft.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,ue,fe,le,Ft.image[Ee])}}}M(b)&&b.mipmapsAutoUpdate===!0&&E(s.TEXTURE_CUBE_MAP),he.__version=re.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Mt(N,b,K,ae,re,he){let me=r.convert(K.format,K.colorSpace),ne=r.convert(K.type),ie=T(K.internalFormat,me,ne,K.normalized,K.colorSpace),de=n.get(b),G=n.get(K);if(G.__renderTarget=b,!de.__hasExternalTextures){let se=Math.max(1,b.width>>he),te=Math.max(1,b.height>>he);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,he,ie,se,te,b.depth,0,me,ne,null):t.texImage2D(re,he,ie,se,te,0,me,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,re,G.__webglTexture,0,yt(b)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,re,G.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Nn(N,b,K){if(s.bindRenderbuffer(s.RENDERBUFFER,N),b.depthBuffer){let ae=b.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,he=_(b.stencilBuffer,re),me=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt(b),he,b.width,b.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt(b),he,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,he,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,N)}else{let ae=b.textures;for(let re=0;re<ae.length;re++){let he=ae[re],me=r.convert(he.format,he.colorSpace),ne=r.convert(he.type),ie=T(he.internalFormat,me,ne,he.normalized,he.colorSpace);ye(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,yt(b),ie,b.width,b.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,yt(b),ie,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ie,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(N,b,K){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(b.depthTexture);re.__renderTarget=b;let he=ae?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||he.width!==b.width||he.height!==b.height)&&(he.width=b.width,he.height=b.height,b.depthTexture.needsUpdate=!0),ae?we(b.depthTexture,0):oe(b.depthTexture,0);let me=re.__webglTexture,ne=yt(b),ie=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,de=b.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===oi)ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,ie,me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,de,ie,me,0);else if(b.depthTexture.format===xi)ye(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,ie,me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,de,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(N){let b=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let ae=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=ae}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let ae=0;ae<6;ae++)Ut(b.__webglFramebuffer[ae],N,ae);else N.texture.mipmaps.length>0?Ut(b.__webglFramebuffer[0],N,0):Ut(b.__webglFramebuffer,N,0);else if(K){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=s.createRenderbuffer(),Nn(b.__webglDepthbuffer[ae],N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,he)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Nn(b.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(N,b,K){let ae=n.get(N);b!==void 0&&Mt(ae.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&mn(N)}function xn(N){let b=N.texture,K=n.get(N),ae=n.get(b);N.addEventListener("dispose",U),P(N);let re=N.textures,he=N.isWebGLCubeRenderTarget===!0,me=re.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=b.version,o.memory.textures++),he){K.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){K.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)K.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else K.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)K.__webglFramebuffer[ne]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(me)for(let ne=0,ie=re.length;ne<ie;ne++){let de=n.get(re[ne]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];K.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ne]);let de=r.convert(ie.format,ie.colorSpace),G=r.convert(ie.type),se=T(ie.internalFormat,de,G,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),te=yt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,se,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,K.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Nn(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),ct(s.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Mt(K.__webglFramebuffer[ne][ie],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else Mt(K.__webglFramebuffer[ne],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(b)?E(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ne=0,ie=re.length;ne<ie;ne++){let de=re[ne],G=n.get(de),se=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,G.__webglTexture),ct(se,de),Mt(K.__webglFramebuffer,N,de,s.COLOR_ATTACHMENT0+ne,se,0),M(de)&&E(se)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),ct(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)Mt(K.__webglFramebuffer[ie],N,b,s.COLOR_ATTACHMENT0,ne,ie);else Mt(K.__webglFramebuffer,N,b,s.COLOR_ATTACHMENT0,ne,0);M(b)?E(ne):b.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&mn(N)}function q(N){let b=N.textures;for(let K=0,ae=b.length;K<ae;K++){let re=b[K];if(M(re)&&re.mipmapsAutoUpdate===!0){let he=v(N),me=n.get(re).__webglTexture;t.bindTexture(he,me),E(he),t.unbindTexture()}}}let yn=[];function xt(N){if(N.samples>0){if(ye(N)===!1){let b=N.textures,K=N.width,ae=N.height,re=s.COLOR_BUFFER_BIT,he=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(N),ne=b.length>1;if(ne)for(let de=0;de<b.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<b.length;de++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let G=n.get(b[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,G,0)}s.blitFramebuffer(0,0,K,ae,0,0,K,ae,re,s.NEAREST),l===!0&&(yn.length=0,yn.push(s.COLOR_ATTACHMENT0+de),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&yn.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let de=0;de<b.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let G=n.get(b[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,G,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let b=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function yt(N){return Math.min(i.maxSamples,N.samples)}function ye(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(N){let b=o.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function De(N,b){let K=N.colorSpace,ae=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==jt&&K!==yi&&($e.getTransfer(K)===ot?(ae!==Tn||re!==an)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",K)),b}function ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=ee,this.setTexture2D=oe,this.setTexture2DArray=ve,this.setTexture3D=Pe,this.setTextureCube=we,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ye,this.dispose=I}function Vx(s,e){function t(n,i=yi){let r,o=$e.getTransfer(i);if(n===an)return s.UNSIGNED_BYTE;if(n===Ko)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return s.BYTE;if(n===Yc)return s.SHORT;if(n===Ys)return s.UNSIGNED_SHORT;if(n===$o)return s.INT;if(n===Pn)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Ln)return s.HALF_FLOAT;if(n===Kc)return s.ALPHA;if(n===Jc)return s.RGB;if(n===Tn)return s.RGBA;if(n===oi)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===jo)return s.RED;if(n===Qo)return s.RED_INTEGER;if(n===Ni)return s.RG;if(n===ea)return s.RG_INTEGER;if(n===ta)return s.RGBA_INTEGER;if(n===Lr||n===Hr||n===Nr||n===Dr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===sa||n===ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===aa||n===ca||n===la||n===ha||n===Ur||n===ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===aa)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===la)return r.COMPRESSED_R11_EAC;if(n===ha)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===ua)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===ya||n===_a||n===Ea||n===Ma||n===va||n===wa||n===Sa||n===Ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Ra||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ca||n===Ia||n===Fr||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bl=class extends Fn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Tl,g={},y=t.getContextAttributes(),M=null,E=null,v=[],T=[],_=new Be,w=null,P=null,C=new _t;C.viewport=new ht;let D=new _t;D.viewport=new ht;let U=[C,D],B=new Vo,H=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=v[Z];return oe===void 0&&(oe=new Hs,v[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=v[Z];return oe===void 0&&(oe=new Hs,v[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=v[Z];return oe===void 0&&(oe=new Hs,v[Z]=oe),oe.getHandSpace()};function X(Z){let oe=T.indexOf(Z.inputSource);if(oe===-1)return;let ve=v[oe];ve!==void 0&&(ve.update(Z.inputSource,Z.frame,c||o),ve.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",O);for(let Z=0;Z<v.length;Z++){let oe=T[Z];oe!==null&&(T[Z]=null,v[Z].disconnect(oe))}H=null,I=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,E=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?xi:oi,Pe=y.stencil?ss:Pn);let We={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(We),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new fn(u.textureWidth,u.textureHeight,{format:Tn,type:an,depthTexture:new ui(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new fn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(Z){for(let oe=0;oe<Z.removed.length;oe++){let ve=Z.removed[oe],Pe=T.indexOf(ve);Pe>=0&&(T[Pe]=null,v[Pe].disconnect(ve))}for(let oe=0;oe<Z.added.length;oe++){let ve=Z.added[oe],Pe=T.indexOf(ve);if(Pe===-1){for(let We=0;We<v.length;We++)if(We>=T.length){T.push(ve),Pe=We;break}else if(T[We]===null){T[We]=ve,Pe=We;break}if(Pe===-1)break}let we=v[Pe];we&&we.connect(ve)}}function A(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let oe=Z.near,ve=Z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),B.near=D.near=C.near=oe,B.far=D.far=C.far=ve,(H!==B.near||I!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,I=B.far),B.layers.mask=Z.layers.mask|6,C.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let Pe=Z.parent,we=B.cameras;A(B,Pe);for(let We=0;We<we.length;We++)A(we[We],Pe);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),F(Z,B,Pe)};function F(Z,oe,ve){ve===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(ve.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return g[Z]};let z=null;function ee(Z,oe){if(h=oe.getViewerPose(c||o),p=oe,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Pe=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let Ue=0;Ue<ve.length;Ue++){let ct=ve[Ue],dt=null;if(f!==null)dt=f.getViewport(ct);else{let kt=d.getViewSubImage(u,ct);dt=kt.viewport,Ue===0&&(e.setRenderTargetTextures(E,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(E))}let Qe=U[Ue];Qe===void 0&&(Qe=new _t,Qe.layers.enable(Ue),Qe.viewport=new ht,U[Ue]=Qe),Qe.matrix.fromArray(ct.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ct.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(dt.x,dt.y,dt.width,dt.height),Ue===0&&(B.matrix.copy(Qe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(Qe)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ue=d.getDepthInformation(ve[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,i.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<ve.length;Ue++){let ct=ve[Ue].camera;if(ct){let dt=g[ct];dt||(dt=new Sr,g[ct]=dt);let Qe=d.getCameraImage(ct);dt.sourceTexture=Qe}}}}for(let ve=0;ve<v.length;ve++){let Pe=T[ve],we=v[ve];Pe!==null&&we!==void 0&&we.update(Pe,oe,c||o)}z&&z(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let xe=new xd;xe.setAnimationLoop(ee),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}},qx=new Ve,Rd=new Ge;Rd.set(-1,0,0,0,1,0,0,0,1);function Yx(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,cl(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,M,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,E=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zx(s,e,t,n){let i={},r={};function o(y,M){let E=M.program;n.uniformBlockBinding(y,E,i[y.id])}function a(y,M){let E=i[y.id];E===void 0&&(p(y),E=l(y),i[y.id]=E,y.addEventListener("dispose",m));let v=M.program;n.updateUBOMapping(y,v);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=s.createBuffer(),E=y.__size,v=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,E,v),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(y){let M=i[y.id],E=y.uniforms,v=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,_=E.length;T<_;T++){let w=E[T];if(Array.isArray(w))for(let P=0,C=w.length;P<C;P++)h(w[P],T,P,v);else h(w,T,0,v)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,E,v){if(u(y,M,E,v)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let C=_[P],D=x(C,!0);d(C,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,E){typeof y=="number"||typeof y=="boolean"?M[E]=y:y.isMatrix3?(M[E]=y.elements[0],M[E+1]=y.elements[1],M[E+2]=y.elements[2],M[E+3]=0,M[E+4]=y.elements[3],M[E+5]=y.elements[4],M[E+6]=y.elements[5],M[E+7]=0,M[E+8]=y.elements[6],M[E+9]=y.elements[7],M[E+10]=y.elements[8],M[E+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-E),E):y.toArray(M,E)}function u(y,M,E,v){let T=y.value,_=M+"_"+E;if(Array.isArray(T)){v[_]===void 0&&(v[_]=[]);let w=v[_],P=!1;for(let C=0;C<T.length;C++)f(T[C],w,C)===!0&&(P=!0);return P}return f(T,v,_)}function f(y,M,E){if(M[E]===void 0)return typeof y=="number"||typeof y=="boolean"?M[E]=y:ArrayBuffer.isView(y)?M[E]=y.slice():M[E]=y.clone(),!0;{let v=M[E];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return M[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(v.equals(y)===!1)return v.copy(y),!0}}return!1}function p(y){let M=y.uniforms,E=0,v=16;for(let _=0,w=M.length;_<w;_++){let P=Array.isArray(M[_])?M[_]:[M[_]];for(let C=0,D=P.length;C<D;C++){let U=P[C],B=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(M[_])||Array.isArray(U.value),I=E;for(let Y=0,O=B.length;Y<O;Y++){let A=B[Y],F=x(A,H),z=E%v,ee=z%F.boundary,xe=z+ee;E+=ee,xe!==0&&v-xe<F.storage&&(E+=v-xe),Y===0&&(I=E),E+=F.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((E-I)/Float32Array.BYTES_PER_ELEMENT),U.__offset=I}}let T=E%v;return T>0&&(E+=v-T),y.__size=E,y.__cache={},this}function x(y,M){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let M=y.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:g}}var $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Kx(){return $n===null&&($n=new Fs($x,16,16,Ni,Ln),$n.name="DFG_LUT",$n.minFilter=Ht,$n.magFilter=Ht,$n.wrapS=En,$n.wrapT=En,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Di=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ta,ea,Qo]),g=new Set([an,Pn,Ys,ss,Ko,Jo]),y=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},v=null,T=null,_=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,B=null,H=null,I=null;this._outputColorSpace=gt;let X=0,Y=0,O=null,A=-1,F=null,z=new ht,ee=new ht,xe=null,Z=new Te(0),oe=0,ve=t.width,Pe=t.height,we=1,We=null,bt=null,Ue=new ht(0,0,ve,Pe),ct=new ht(0,0,ve,Pe),dt=!1,Qe=new Pi,kt=new Io,Pt=!1,tn=!1,Mt=new Ve,Nn=new V,Ut=new ht,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return O===null?we:1}let q=n;function yn(R,k){return t.getContext(R,k)}let xt,yt,ye,Lt,De,ze,N,b,K,ae,re,he,me,ne,ie,de,G,se,te,fe,le,ue,Le;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xo}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),q===null){let k="webgl2";if(q=yn(k,R),q===null)throw yn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Fe("WebGLRenderer: "+R.message),R}function qe(){xt=new ag(q),xt.init(),le=new Vx(q,xt),yt=new Km(q,xt,e,le),ye=new zx(q,xt),yt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),B=q.createFramebuffer(),H=q.createFramebuffer(),I=q.createFramebuffer(),Lt=new hg(q),De=new Rx,ze=new kx(q,xt,ye,De,yt,le,Lt),N=new og(C),b=new dp(q),ue=new Zm(q,b),K=new cg(q,b,Lt,ue),ae=new dg(q,K,b,ue,Lt),se=new ug(q,yt,ze),ie=new Jm(De),re=new bx(C,N,xt,yt,ue,ie),he=new Yx(C,De),me=new Cx,ne=new Dx(xt),G=new Ym(C,N,ye,ae,p,l),de=new Gx(C,ae,yt),Le=new Zx(q,Lt,yt,ye),te=new $m(q,xt,Lt),fe=new lg(q,xt,Lt),Lt.programs=re.programs,C.capabilities=yt,C.extensions=xt,C.properties=De,C.renderLists=me,C.shadowMap=de,C.state=ye,C.info=Lt}x!==an&&(P=new pg(x,t.width,t.height,a,i,r));let ce=new bl(C,q);this.xr=ce,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(R){R!==void 0&&(we=R,this.setSize(ve,Pe,!1))},this.getSize=function(R){return R.set(ve,Pe)},this.setSize=function(R,k,Q=!0){if(ce.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=R,Pe=k,t.width=Math.floor(R*we),t.height=Math.floor(k*we),Q===!0&&(t.style.width=R+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(ve*we,Pe*we).floor()},this.setDrawingBufferSize=function(R,k,Q){ve=R,Pe=k,we=Q,t.width=Math.floor(R*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(x===an){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(Ue)},this.setViewport=function(R,k,Q,$){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,k,Q,$),ye.viewport(z.copy(Ue).multiplyScalar(xn()).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,k,Q,$){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,k,Q,$),ye.scissor(ee.copy(ct).multiplyScalar(xn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(R){ye.setScissorTest(dt=R)},this.setOpaqueSort=function(R){We=R},this.setTransparentSort=function(R){bt=R},this.getClearColor=function(R){return R.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,Q=!0){let $=0;if(R){let J=!1;if(O!==null){let ge=O.texture.format;J=m.has(ge)}if(J){let ge=O.texture.type,be=g.has(ge),pe=G.getClearColor(),Se=G.getClearAlpha(),Ce=pe.r,ke=pe.g,et=pe.b;be?(y[0]=Ce,y[1]=ke,y[2]=et,y[3]=Se,q.clearBufferuiv(q.COLOR,0,y)):(M[0]=Ce,M[1]=ke,M[2]=et,M[3]=Se,q.clearBufferiv(q.COLOR,0,M))}else $|=q.COLOR_BUFFER_BIT}k&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),G.dispose(),me.dispose(),ne.dispose(),ze.dispose(),De.dispose(),N.dispose(),ae.dispose(),K.dispose(),ue.dispose(),Le.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",uh),ce.removeEventListener("sessionend",dh),Bi.stop()};function He(R){R.preventDefault(),mr("WebGLRenderer: Context Lost."),D=!0}function Xe(){mr("WebGLRenderer: Context Restored."),D=!1;let R=Lt.autoReset,k=de.enabled,Q=de.autoUpdate,$=de.needsUpdate,J=de.type;qe(),Lt.autoReset=R,de.enabled=k,de.autoUpdate=Q,de.needsUpdate=$,de.type=J}function Ee(R){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){let k=R.target;k.removeEventListener("dispose",lt),Ft(k)}function Ft(R){Ei(R),De.remove(R)}function Ei(R){let k=De.get(R).programs;k!==void 0&&(k.forEach(function(Q){re.releaseProgram(Q)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,Q,$,J,ge){k===null&&(k=mn);let be=J.isMesh&&J.matrixWorld.determinantAffine()<0,pe=af(R,k,Q,$,J);ye.setMaterial($,be);let Se=Q.index,Ce=1;if($.wireframe===!0){if(Se=K.getWireframeAttribute(Q),Se===void 0)return;Ce=2}let ke=Q.drawRange,et=Q.attributes.position,Re=ke.start*Ce,tt=(ke.start+ke.count)*Ce;ge!==null&&(Re=Math.max(Re,ge.start*Ce),tt=Math.min(tt,(ge.start+ge.count)*Ce)),Se!==null?(Re=Math.max(Re,0),tt=Math.min(tt,Se.count)):et!=null&&(Re=Math.max(Re,0),tt=Math.min(tt,et.count));let Rt=tt-Re;if(Rt<0||Rt===1/0)return;ue.setup(J,$,pe,Q,Se);let mt,ft=te;if(Se!==null&&(mt=b.get(Se),ft=fe,ft.setIndex(mt)),J.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*xn()),ft.setMode(q.LINES)):ft.setMode(q.TRIANGLES);else if(J.isLine){let Wt=$.linewidth;Wt===void 0&&(Wt=1),ye.setLineWidth(Wt*xn()),J.isLineSegments?ft.setMode(q.LINES):J.isLineLoop?ft.setMode(q.LINE_LOOP):ft.setMode(q.LINE_STRIP)}else J.isPoints?ft.setMode(q.POINTS):J.isSprite&&ft.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Wt=J._multiDrawStarts,Ae=J._multiDrawCounts,Kt=J._multiDrawCount,st=Se?b.get(Se).bytesPerElement:1,Oi=De.get($).currentProgram.getUniforms();for(let Xt=0;Xt<Kt;Xt++)Oi.setValue(q,"_gl_DrawID",Xt),ft.render(Wt[Xt]/st,Ae[Xt])}else if(J.isInstancedMesh)ft.renderInstances(Re,Rt,J.count);else if(Q.isInstancedBufferGeometry){let Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ae=Math.min(Q.instanceCount,Wt);ft.renderInstances(Re,Rt,Ae)}else ft.render(Re,Rt)};function hh(R,k,Q,$){U!==null&&R.isNodeMaterial&&U.setObject($,R),Pt===!0&&ie.setState(R,Q,!1),R.transparent===!0&&R.side===wt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,nr(R,k,$),R.side=qn,R.needsUpdate=!0,nr(R,k,$),R.side=wt):nr(R,k,$)}this.compile=function(R,k,Q=null){Q===null&&(Q=R),U!==null&&U.renderStart(R,k,Q),T=ne.get(Q),T.init(k),w.push(T),Q.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),R!==Q&&R.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),tn=this.localClippingEnabled,Pt=ie.init(this.clippingPlanes,tn),Pt===!0&&ie.setGlobalState(this.clippingPlanes,k),U!==null&&de.render(T.state.shadowsArray,Q,k);let $=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let pe=ge[be];hh(pe,Q,k,J),$.add(pe)}else hh(ge,Q,k,J),$.add(ge)}),T=w.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(R,k,Q=null){let $=this.compile(R,k,Q);return new Promise(J=>{function ge(){if($.forEach(function(be){let Se=De.get(be).currentProgram;(Se===void 0||Se.isReady())&&$.delete(be)}),$.size===0){J(R);return}setTimeout(ge,10)}xt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let qa=null;function rf(R){qa&&qa(R)}function uh(){Bi.stop()}function dh(){Bi.start()}let Bi=new xd;Bi.setAnimationLoop(rf),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(R){qa=R,ce.setAnimationLoop(R),R===null?Bi.stop():Bi.start()},ce.addEventListener("sessionstart",uh),ce.addEventListener("sessionend",dh),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(R,k);let Q=ce.enabled===!0&&ce.isPresenting===!0,$=P!==null&&(O===null||Q)&&P.begin(C,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,k,O),T=ne.get(R,w.length),T.init(k),T.state.textureUnits=ze.getTextureUnits(),w.push(T),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?kt.setFromArrayCamera(k):Qe.setFromProjectionMatrix(Mt,Mn,k.reversedDepth),tn=this.localClippingEnabled,Pt=ie.init(this.clippingPlanes,tn),v=me.get(R,_.length),v.init(),_.push(v),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let be=C.xr.getDepthSensingMesh();be!==null&&Ya(be,k,-1/0,C.sortObjects)}Ya(R,k,0,C.sortObjects),v.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&v.sort(We,bt),gn=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,gn&&G.addToRenderList(v,R),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ie.beginShadows();let J=T.state.shadowsArray;if(de.render(J,R,k),Pt===!0&&ie.endShadows(),($&&P.hasRenderPass())===!1){let be=v.opaque,pe=v.transmissive;if(T.setupLights(),k.isArrayCamera){let Se=k.cameras;if(pe.length>0)for(let Ce=0,ke=Se.length;Ce<ke;Ce++){let et=Se[Ce];ph(be,pe,R,et)}gn&&G.render(R);for(let Ce=0,ke=Se.length;Ce<ke;Ce++){let et=Se[Ce];fh(v,R,et,et.viewport)}}else pe.length>0&&ph(be,pe,R,k),gn&&G.render(R),fh(v,R,k)}O!==null&&Y===0&&(ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O)),$&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,k),ue.resetDefaultState(),A=-1,F=null,w.pop(),w.length>0?(T=w[w.length-1],ze.setTextureUnits(T.state.textureUnits),Pt===!0&&ie.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,U!==null&&U.renderEnd()};function Ya(R,k,Q,$){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let be=k.isArrayCamera?kt:Qe;if(!R.frustumCulled||R.intersectsFrustum(be)){$&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let pe=ae.update(R),Se=R.material;Se.visible&&v.push(R,pe,Se,Q,Ut.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let be=k.isArrayCamera?kt:Qe;if(!R.frustumCulled||R.intersectsFrustum(be)){let pe=ae.update(R),Se=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ut.copy(pe.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(Se)){let Ce=pe.groups;for(let ke=0,et=Ce.length;ke<et;ke++){let Re=Ce[ke],tt=Se[Re.materialIndex];tt&&tt.visible&&v.push(R,pe,tt,Q,Ut.z,Re,k)}}else Se.visible&&v.push(R,pe,Se,Q,Ut.z,null,k)}}}let ge=R.children;for(let be=0,pe=ge.length;be<pe;be++)Ya(ge[be],k,Q,$)}function fh(R,k,Q,$){let{opaque:J,transmissive:ge,transparent:be}=R;T.setupLightsView(Q),Pt===!0&&ie.setGlobalState(C.clippingPlanes,Q),$&&ye.viewport(z.copy($)),J.length>0&&Wr(J,k,Q),ge.length>0&&Wr(ge,k,Q),be.length>0&&Wr(be,k,Q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ph(R,k,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Re=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new fn(1,1,{generateMipmaps:!0,type:Re?Ln:an,minFilter:Sn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let ge=T.state.transmissionRenderTarget[$.id],be=$.viewport||z;ge.setSize(be.z*C.transmissionResolutionScale,be.w*C.transmissionResolutionScale);let pe=C.getRenderTarget(),Se=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(Z),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),gn&&G.render(Q);let ke=C.toneMapping;C.toneMapping=Yn;let et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),Pt===!0&&ie.setGlobalState(C.clippingPlanes,$),Wr(R,Q,$),ze.updateMultisampleRenderTarget(ge),ze.updateRenderTargetMipmap(ge),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let tt=0,Rt=k.length;tt<Rt;tt++){let mt=k[tt],{object:ft,geometry:Wt,material:Ae,group:Kt}=mt;if(Ae.side===wt&&ft.layers.test($.layers)){let st=Ae.side;Ae.side=en,Ae.needsUpdate=!0,mh(ft,Q,$,Wt,Ae,Kt),Ae.side=st,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(ge),ze.updateRenderTargetMipmap(ge))}C.setRenderTarget(pe,Se,Ce),C.setClearColor(Z,oe),et!==void 0&&($.viewport=et),C.toneMapping=ke}function Wr(R,k,Q){let $=k.isScene===!0?k.overrideMaterial:null;for(let J=0,ge=R.length;J<ge;J++){let be=R[J],{object:pe,geometry:Se,group:Ce}=be,ke=be.material;ke.allowOverride===!0&&$!==null&&(ke=$),pe.layers.test(Q.layers)&&mh(pe,k,Q,Se,ke,Ce)}}function mh(R,k,Q,$,J,ge){U!==null&&J.isNodeMaterial&&U.setObject(R,J),R.onBeforeRender(C,k,Q,$,J,ge),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,k,Q,$,R,ge),J.transparent===!0&&J.side===wt&&J.forceSinglePass===!1?(J.side=en,J.needsUpdate=!0,C.renderBufferDirect(Q,k,$,J,R,ge),J.side=qn,J.needsUpdate=!0,C.renderBufferDirect(Q,k,$,J,R,ge),J.side=wt):C.renderBufferDirect(Q,k,$,J,R,ge),R.onAfterRender(C,k,Q,$,J,ge)}function gh(R){let k=0;for(let Q of R)Q.texture!==null&&k++;return k}function nr(R,k,Q){k.isScene!==!0&&(k=mn);let $=De.get(R),J=T.state.lights,ge=T.state.shadowsArray,be=J.state.version,pe=re.getParameters(R,J.state,ge,k,Q,T.state.lightProbeGridArray),Se=re.getProgramCacheKey(pe),Ce=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=N.get(R.envMap||$.environment,ke),$.envMapRotation=$.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ce===void 0&&(R.addEventListener("dispose",lt),Ce=new Map,$.programs=Ce,$.programVariants=new Map);let et=Ce.get(Se);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===be)return yh(R,pe),et}else pe.uniforms=re.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,Q,pe),R.onBeforeCompile(pe,C),et=re.acquireProgram(pe,Se),Ce.set(Se,et),$.uniforms=pe.uniforms;let Re=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=ie.uniform),yh(R,pe),$.needsLights=lf(R),$.lightsStateVersion=be,$.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.lightProbe.value=J.state.probe,Re.sunLights.value=J.state.sun,Re.sunLightShadows.value=J.state.sunShadow,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.sunShadowMatrix.value=J.state.sunShadowMatrix,Re.sunShadowCascade.value=J.state.sunShadowCascade,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=gh(T.state.lightProbeGridArray),$.currentProgram=et,$.uniformsList=null,et}function of(R,k,Q,$,J){let ge=De.get(R),be=ge.currentProgram.id+","+$+","+J,pe=ge.programVariants.get(be);return pe===void 0?(pe=nr(R,k,Q),ge.programVariants.set(be,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=J),pe}function xh(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=$s.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function yh(R,k){let Q=De.get(R);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function af(R,k,Q,$,J){k.isScene!==!0&&(k=mn),ze.resetTextureUnits();let ge=k.fog,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,pe=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ce=N.get($.envMap||be,Se),ke=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Re=!!Q.morphAttributes.position,tt=!!Q.morphAttributes.normal,Rt=!!Q.morphAttributes.color,mt=Yn;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(mt=C.toneMapping);let ft=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Wt=ft!==void 0?ft.length:0,Ae=De.get($),Kt=T.state.lights;if(Pt===!0&&(tn===!0||R!==F)){let vt=R===F&&$.id===A;ie.setState($,R,vt)}let st=!1,Oi=!1;$.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Kt.state.version||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==Ce||$.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==et||Ae.morphTargets!==Re||Ae.morphNormals!==tt||Ae.morphColors!==Rt||Ae.morphTargetsCount!==Wt||Ae.numLightProbeGrids!==gh(T.state.lightProbeGridArray)?st=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==mt)&&(Oi=!0):(st=!0,Ae.__version=$.version);let Xt=Ae.currentProgram;(st===!0||Oi===!0)&&(Xt=Oi===!0?of($,k,J,pe,mt):nr($,k,J),U&&$.isNodeMaterial&&U.onUpdateProgram($,Xt,Ae));let Xr=!1,Mi=!1,Gi=!1,nt=Xt.getUniforms(),Vt=Ae.uniforms;if(ye.useProgram(Xt.program)&&(Xr=!0,Mi=!0,Gi=!0),$.id!==A&&(A=$.id,Mi=!0),Xr||F!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),nt.setValue(q,"projectionMatrix",R.projectionMatrix),nt.setValue(q,"viewMatrix",R.matrixWorldInverse);let Bt=nt.map.cameraPosition;Bt!==void 0&&Bt.setValue(q,Nn.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&nt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&nt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,Mi=!0,Gi=!0)}if(Ae.needsLights&&(Kt.state.sunShadowMap.length>0&&nt.setValue(q,"sunShadowMap",Kt.state.sunShadowMap,ze),Kt.state.directionalShadowMap.length>0&&nt.setValue(q,"directionalShadowMap",Kt.state.directionalShadowMap,ze),Kt.state.spotShadowMap.length>0&&nt.setValue(q,"spotShadowMap",Kt.state.spotShadowMap,ze),Kt.state.pointShadowMap.length>0&&nt.setValue(q,"pointShadowMap",Kt.state.pointShadowMap,ze)),J.isSkinnedMesh){nt.setOptional(q,J,"bindMatrix"),nt.setOptional(q,J,"bindMatrixInverse");let vt=J.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),nt.setValue(q,"boneTexture",vt.boneTexture,ze))}J.isBatchedMesh&&(nt.setOptional(q,J,"batchingTexture"),nt.setValue(q,"batchingTexture",J._matricesTexture,ze),nt.setOptional(q,J,"batchingIdTexture"),nt.setValue(q,"batchingIdTexture",J._indirectTexture,ze),nt.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&nt.setValue(q,"batchingColorTexture",J._colorsTexture,ze));let Rn=Q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&se.update(J,Q,Xt),(Mi||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,nt.setValue(q,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Vt.envMapIntensity.value=k.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=Kx()),Mi){if(nt.setValue(q,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&cf(Vt,Gi),ge&&$.fog===!0&&he.refreshFogUniforms(Vt,ge),he.refreshMaterialUniforms(Vt,$,we,Pe,T.state.transmissionRenderTarget[R.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let vt=E,Bt=0;for(let jn of T.state.lightProbeGridArray)jn.texture!==null&&(vt.textures[Bt]=jn.texture,vt.min[Bt]=jn.boundingBox.min,vt.max[Bt]=jn.boundingBox.max,vt.resolution[Bt]=jn.resolution,Bt++);for(let jn in vt)vt[jn].length=Bt;Vt.probesSH.value=vt.textures,Vt.probesMin.value=vt.min,Vt.probesMax.value=vt.max,Vt.probesResolution.value=vt.resolution}$s.upload(q,xh(Ae),Vt,ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($s.upload(q,xh(Ae),Vt,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&nt.setValue(q,"center",J.center),nt.setValue(q,"modelViewMatrix",J.modelViewMatrix),nt.setValue(q,"normalMatrix",J.normalMatrix),nt.setValue(q,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let vt=$.uniformsGroups;for(let Bt=0,jn=vt.length;Bt<jn;Bt++){let Eh=vt[Bt];Le.update(Eh,Xt),Le.bind(Eh,Xt)}}return Xt}function cf(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function lf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,k,Q){let $=De.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),De.get(R.texture).__webglTexture=k,De.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let Q=De.get(R);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,Q=0){O=R,X=k,Y=Q;let $=null,J=!1,ge=!1;if(R){let pe=De.get(R);if(pe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(q.FRAMEBUFFER,pe.__webglFramebuffer),z.copy(R.viewport),ee.copy(R.scissor),xe=R.scissorTest,ye.viewport(z),ye.scissor(ee),ye.setScissorTest(xe),A=-1;return}else if(pe.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(pe.__hasExternalTextures)ze.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(pe.__boundDepthTexture!==ke){if(ke!==null&&De.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}let Se=R.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let Ce=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ce[k])?$=Ce[k][Q]:$=Ce[k],J=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?$=De.get(R).__webglMultisampledFramebuffer:Array.isArray(Ce)?$=Ce[Q]:$=Ce,z.copy(R.viewport),ee.copy(R.scissor),xe=R.scissorTest}else z.copy(Ue).multiplyScalar(we).floor(),ee.copy(ct).multiplyScalar(we).floor(),xe=dt;if(Q!==0&&($=B),ye.bindFramebuffer(q.FRAMEBUFFER,$)&&ye.drawBuffers(R,$),ye.viewport(z),ye.scissor(ee),ye.setScissorTest(xe),J){let pe=De.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Q)}else if(ge){let pe=k;for(let Se=0;Se<R.textures.length;Se++){let Ce=De.get(R.textures[Se]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,Q,pe)}}else if(R!==null&&Q!==0){let pe=De.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pe.__webglTexture,Q)}A=-1};function _h(R){let k=De.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=yt.textureFormatReadable(R.format),k.__typeReadable=yt.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,Q,$,J,ge,be,pe=0){if(!(R&&R.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se){ye.bindFramebuffer(q.FRAMEBUFFER,Se);try{let Ce=R.textures[pe],ke=Ce.format,et=Ce.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+pe);let Re=_h(Ce);if(Re.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-$&&Q>=0&&Q<=R.height-J&&q.readPixels(k,Q,$,J,le.convert(ke),le.convert(et),ge)}finally{let Ce=O!==null?De.get(O).__webglFramebuffer:null;ye.bindFramebuffer(q.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(R,k,Q,$,J,ge,be,pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se)if(k>=0&&k<=R.width-$&&Q>=0&&Q<=R.height-J){ye.bindFramebuffer(q.FRAMEBUFFER,Se);let Ce=R.textures[pe],ke=Ce.format,et=Ce.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+pe);let Re=_h(Ce);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,tt),q.bufferData(q.PIXEL_PACK_BUFFER,ge.byteLength,q.STREAM_READ),q.readPixels(k,Q,$,J,le.convert(ke),le.convert(et),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Rt=O!==null?De.get(O).__webglFramebuffer:null;ye.bindFramebuffer(q.FRAMEBUFFER,Rt);let mt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Wu(q,mt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,tt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ge),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(tt),q.deleteSync(mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,Q=0){let $=Math.pow(2,-Q),J=Math.floor(R.image.width*$),ge=Math.floor(R.image.height*$),be=k!==null?k.x:0,pe=k!==null?k.y:0;ze.setTexture2D(R,0),q.copyTexSubImage2D(q.TEXTURE_2D,Q,0,0,be,pe,J,ge),ye.unbindTexture()},this.copyTextureToTexture=function(R,k,Q=null,$=null,J=0,ge=0){let be,pe,Se,Ce,ke,et,Re,tt,Rt,mt=R.isCompressedTexture?R.mipmaps[ge]:R.image;if(Q!==null)be=Q.max.x-Q.min.x,pe=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,Ce=Q.min.x,ke=Q.min.y,et=Q.isBox3?Q.min.z:0;else{let nt=Math.pow(2,-J);be=Math.floor(mt.width*nt),pe=Math.floor(mt.height*nt),R.isDataArrayTexture?Se=mt.depth:R.isData3DTexture?Se=Math.floor(mt.depth*nt):Se=1,Ce=0,ke=0,et=0}$!==null?(Re=$.x,tt=$.y,Rt=$.z):(Re=0,tt=0,Rt=0);let ft=le.convert(k.format),Wt=le.convert(k.type),Ae;k.isData3DTexture?(ze.setTexture3D(k,0),Ae=q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ze.setTexture2DArray(k,0),Ae=q.TEXTURE_2D_ARRAY):(ze.setTexture2D(k,0),Ae=q.TEXTURE_2D),ye.activeTexture(q.TEXTURE0),ye.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(q.UNPACK_ALIGNMENT,k.unpackAlignment);let Kt=ye.getParameter(q.UNPACK_ROW_LENGTH),st=ye.getParameter(q.UNPACK_IMAGE_HEIGHT),Oi=ye.getParameter(q.UNPACK_SKIP_PIXELS),Xt=ye.getParameter(q.UNPACK_SKIP_ROWS),Xr=ye.getParameter(q.UNPACK_SKIP_IMAGES);ye.pixelStorei(q.UNPACK_ROW_LENGTH,mt.width),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,mt.height),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,Ce),ye.pixelStorei(q.UNPACK_SKIP_ROWS,ke),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,et);let Mi=R.isDataArrayTexture||R.isData3DTexture,Gi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let nt=De.get(R),Vt=De.get(k),Rn=De.get(nt.__renderTarget),vt=De.get(Vt.__renderTarget);ye.bindFramebuffer(q.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Bt=0;Bt<Se;Bt++)Mi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,De.get(R).__webglTexture,J,et+Bt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,De.get(k).__webglTexture,ge,Rt+Bt)),q.blitFramebuffer(Ce,ke,Ce+be,ke+pe,Re,tt,Re+be,tt+pe,q.DEPTH_BUFFER_BIT,q.NEAREST);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||De.has(R)){let nt=De.get(R),Vt=De.get(k);ye.bindFramebuffer(q.READ_FRAMEBUFFER,H),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,I);for(let Rn=0;Rn<Se;Rn++)Mi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,nt.__webglTexture,J,et+Rn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,nt.__webglTexture,J),Gi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vt.__webglTexture,ge,Rt+Rn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Vt.__webglTexture,ge),J!==0?q.blitFramebuffer(Ce,ke,Ce+be,ke+pe,Re,tt,Re+be,tt+pe,q.COLOR_BUFFER_BIT,q.NEAREST):Gi?q.copyTexSubImage3D(Ae,ge,Re,tt,Rt+Rn,Ce,ke,be,pe):q.copyTexSubImage2D(Ae,ge,Re,tt,Ce,ke,be,pe);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Gi?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Ae,ge,Re,tt,Rt,be,pe,Se,ft,Wt,mt.data):k.isCompressedArrayTexture?q.compressedTexSubImage3D(Ae,ge,Re,tt,Rt,be,pe,Se,ft,mt.data):q.texSubImage3D(Ae,ge,Re,tt,Rt,be,pe,Se,ft,Wt,mt):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ge,Re,tt,be,pe,ft,Wt,mt.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ge,Re,tt,mt.width,mt.height,ft,mt.data):q.texSubImage2D(q.TEXTURE_2D,ge,Re,tt,be,pe,ft,Wt,mt);ye.pixelStorei(q.UNPACK_ROW_LENGTH,Kt),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,st),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,Oi),ye.pixelStorei(q.UNPACK_SKIP_ROWS,Xt),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,Xr),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&q.generateMipmap(Ae),ye.unbindTexture()},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){X=0,Y=0,O=null,ye.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Rl={wasteland:{floor:3885106,floorAlt:4543290,hill:5661764,rock:5920591,tree:3562291,plinth:3878694,skyDay:2109993,skyDusk:3023646,skyNight:462860},desert:{floor:9401416,floorAlt:10256466,hill:11177304,rock:8151620,tree:5012541,plinth:5717800,skyDay:4864808,skyDusk:4663326,skyNight:723730},forest:{floor:3101484,floorAlt:3760692,hill:4944959,rock:5923673,tree:2980409,plinth:3484449,skyDay:1783596,skyDusk:2435116,skyNight:331788},jungle:{floor:2247470,floorAlt:2775608,hill:3828804,rock:4937550,tree:2064971,plinth:2629915,skyDay:1389869,skyDusk:1975598,skyNight:265484},swamp:{floor:2900532,floorAlt:3362108,hill:4414278,rock:4936525,tree:3300924,plinth:2369571,skyDay:1846054,skyDusk:2105895,skyNight:330506},mountain:{floor:4739146,floorAlt:5397076,hill:6450018,rock:7305082,tree:2975803,plinth:3554110,skyDay:2437692,skyDusk:3024691,skyNight:461586},city:{floor:3948864,floorAlt:4672587,hill:5659736,rock:6119782,tree:4544568,plinth:2961459,skyDay:2370602,skyDusk:2892324,skyNight:461323}};function je(s,e){let t=Math.sin(s*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Ad(s){if(!Array.isArray(s))return"0";let e=2166136261;for(let t=0;t<s.length;t++){let n=s[t];if(n)if(typeof n=="string")for(let i=0;i<n.length;i++)e^=n.charCodeAt(i),e=Math.imul(e,16777619);else for(let i=0;i<n.length;i++){let r=String(n[i]||"");e^=r.charCodeAt(0)||0,e=Math.imul(e,16777619)}}return(e>>>0).toString(36)}function os(s){return Rl[s]||Rl.wasteland}function Js(s,e,t,n,i,r){if(!s)return!1;if(s.inCityHub)return s.inCityHub!=="ghost_city"?!0:!!(r&&r[t*n+e]&&r[t*n+e]!==" ");if(!s.explored)return!1;if(r&&r[t*n+e]&&r[t*n+e]!==" ")return!0;let o=s.sector&&!(s.dungeonLevel>0)?`${s.sector.x},${s.sector.y}:`:"";return!!(s.explored[o+e+","+t]||s.explored[e+","+t])}function Ga(s){let e=String(s?.equip?.body?.id||s?.equip?.armor?.id||"");return e.includes("power")?{torso:9741240,accent:3718648,trim:4674921,isPower:!0}:e.includes("combat")?{torso:4153874,accent:3800852,trim:1715717,isPower:!1}:e.includes("leather")?{torso:7877903,accent:14251782,trim:4528643,isPower:!1}:{torso:2450411,accent:16436245,trim:1981066,isPower:!1}}function Al(s){let e=s?.equip?.weapon;if(!e)return{kind:"fists",col:9741240,glow:0};let t=String(e.id||"").toLowerCase();return t==="fists"||t.includes("knuckle")||t.includes("power_fist")?{kind:"fists",col:9741240,glow:t.includes("power")?3718648:0}:t.includes("flamer")||t.includes("flame")||t.includes("incinerator")?{kind:"flame",col:12131356,glow:16347926}:t.includes("minigun")||t.includes("gatling")||t.includes("fatman")||t.includes("missile")||t.includes("launcher")?{kind:"heavy",col:3359061,glow:16436245}:t.includes("plasma")||t.includes("alien")?{kind:"energy",col:3359061,glow:3800852}:t.includes("laser")||t.includes("gauss")?{kind:"energy",col:4674921,glow:3718648}:e.ammoType?t.includes("rifle")||t.includes("sniper")||t.includes("shotgun")?{kind:"rifle",col:4144966,glow:0}:{kind:"pistol",col:5395035,glow:0}:{kind:"melee",col:10265519,glow:0}}function Cd(s){return s==="radstorm"?8702998:s==="rain"?6809849:s==="sandstorm"?16498468:11006928}function za(s){if(!s)return"raider";if(s.id)return String(s.id);let e=String(s.name||"").toLowerCase();return e.includes("kakerlake")||e.includes("roach")?"radRoach":e.includes("blähfliege")||e.includes("bloatfly")?"bloatfly":e.includes("cazador")?"cazador":e.includes("skorpion")||e.includes("scorp")?"radScorpion":e.includes("mirelurk")?"mirelurk":e.includes("todeskralle")||e.includes("deathclaw")?"deathclaw":e.includes("wachbot")||e.includes("sentry")?"sentryBot":e.includes("protectron")?"protectron":e.includes("supermutant")?"superMutant":e.includes("ghul")||e.includes("ghoul")?"ghoul":e.includes("yao guai")?"yaoGuai":e.includes("gecko")?"gecko":e.includes("nachtpirscher")||e.includes("nightstalker")?"nightstalker":e.includes("schlinger")||e.includes("gulper")?"gulper":e.includes("zentaur")||e.includes("centaur")?"centaur":e.includes("hund")||e.includes("dog")?"wildDog":e.includes("maulwurf")||e.includes("mole")?"moleRat":e.includes("söldner")||e.includes("gunner")?"gunner":"raider"}function Id(){return{geo:{box1:new W(.98,1,.98),hillTop:new W(.99,.62,.99),roadFlat:new W(.94,.08,.94),waterTile:new W(1,.24,1),bridgeDeck:new W(.88,.16,.96),wallBlock:new W(.92,1.35,.92),rockPass:new j(.45,.56,1.04,6),rockPeak:new j(.38,.54,1.54,6),coneLow:new Ne(.54,1.45,6),coneTall:new Ne(.42,2.05,6),trunk:new j(.08,.11,.48,5),pineLow:new Ne(.38,.72,6),pineHigh:new Ne(.28,.62,6),canopyRound:new It(.42,1),palmLeaf:new Ne(.14,.56,4),pebble:new vn(.11,0),bush:new It(.16,0),orb:new It(.5,1),beacon:new at(.22,0),crate:new W(.46,.36,.46),ring:new wn(.38,.48,24)},mat:{water:new L({color:947344,emissive:537412,emissiveIntensity:.45,roughness:.25,metalness:.15,transparent:!0,opacity:.88}),road:new L({color:3882820,roughness:.95,flatShading:!0}),bridge:new L({color:7883829,roughness:.85,flatShading:!0}),wall:new L({color:6054762,roughness:.9,flatShading:!0}),trunk:new L({color:6045224,roughness:.92,flatShading:!0}),snowCap:new L({color:14412542,roughness:.65,flatShading:!0}),fogTile:new L({color:463370,roughness:1,flatShading:!0}),pebble:new L({color:7041664,roughness:.9,flatShading:!0}),hover:new Ye({color:3800852,side:wt,transparent:!0,opacity:.9})}}}function Cl(s,e){if(e===jc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zs||e===Br){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zs)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Pd(s){let e=new Map,t=new Map,n=s.clone();return Ld(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ld(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Ld(s.children[n],e.children[n],t)}var ka=class extends Vn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ul(t)}),this.register(function(t){return new Fl(t)}),this.register(function(t){return new Bl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Gl(t)}),this.register(function(t){return new zl(t)}),this.register(function(t){return new kl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Dl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Ol(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new Va(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Va(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kl(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=gi.extractUrlBase(e);o=gi.resolveURL(c,this.path)}else o=gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Gs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Fd){try{o[Ke.KHR_BINARY_GLTF]=new Jl(e)}catch(d){i&&i(d);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ke.KHR_MATERIALS_UNLIT:o[d]=new Nl;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[d]=new jl(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[d]=new Ql;break;case Ke.KHR_MESH_QUANTIZATION:o[d]=new eh;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Jx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function St(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hl=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Te(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new on(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zt(h),c.distance=d;break;case"spot":c=new ji(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Jn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nl=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Ye}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(i)}},Dl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ul=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(i)}},Fl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Bl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ol=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Gl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},zl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},kl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],jt),Promise.all(i)}},Vl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],jt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(i)}},Xl=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},ql=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?Qt:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Yl=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Zl=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},$l=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Va=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},Kl=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==bn.TRIANGLES&&c.mode!==bn.TRIANGLE_STRIP&&c.mode!==bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let x=new Ve,m=new V,g=new dn,y=new V(1,1,1),M=new hi(p.geometry,p.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(m,g,y));let E=null;for(let v in l)if(v==="_COLOR_0"){let T=l[v];M.instanceColor=new li(T.array,T.itemSize,T.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(E===null){let _=M.geometry;E=new Et,E.name=_.name;for(let w in _.attributes)E.setAttribute(w,_.attributes[w]);for(let w in _.morphAttributes)E.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&E.setIndex(_.index),E.morphTargetsRelative=_.morphTargetsRelative;for(let w of _.groups)E.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(E.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(E.boundingSphere=_.boundingSphere.clone()),E.drawRange.start=_.drawRange.start,E.drawRange.count=_.drawRange.count,E.userData=Object.assign({},_.userData),M.geometry=E}let T=l[v];E.setAttribute(v,new li(T.array,T.itemSize,T.normalized))}ut.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Fd="glTF",Vr=12,Hd={JSON:1313821514,BIN:5130562},Jl=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vr,r=new DataView(e,Vr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Hd.JSON){let c=new Uint8Array(e,Vr+o,a);this.content=n.decode(c)}else if(l===Hd.BIN){let c=Vr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let d=nh[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=nh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=js[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}d(f)},a,c,jt,u)})})}},Ql=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},eh=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Wa=class extends kn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,p=e*c,x=p-c,m=-2*f+3*u,g=f-u,y=1-m,M=g-u+d;for(let E=0;E!==a;E++){let v=o[x+E+a],T=o[x+E+l]*h,_=o[p+E+a],w=o[p+E]*h;r[E]=y*v+M*T+m*_+g*w}return r}},jx=new dn,th=class extends Wa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return jx.fromArray(r).normalize().toArray(r),r}},bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nd={9728:Tt,9729:Ht,9984:Zo,9985:qs,9986:is,9987:Sn},Dd={33071:En,33648:Rs,10497:Ci},Il={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qx={CUBICSPLINE:void 0,LINEAR:Yi,STEP:qi},Pl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ey(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new L({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),s.DefaultMaterial}function as(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ty(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function ny(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iy(s){let e,t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ll(t.attributes):e=s.indices+":"+Ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ll(s.targets[n]);return e}function Ll(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ih(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ry=new Ve,sh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Jx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Rr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Gs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),Jn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(gi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Il[i.type],a=js[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ct(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Il[i.type],c=js[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==d){let g=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=t.cache.get(y);M||(x=new c(a,g*f,i.count*f/h),M=new Ns(x,f/h),t.cache.add(y,M)),m=new Ds(M,l,u%f/h,p)}else a===null?x=new c(i.count*l):x=new c(a,u,i.count*l),m=new Ct(x,l,p);if(i.sparse!==void 0){let g=Il.SCALAR,y=js[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,v=new y(o[1],M,i.sparse.count*g),T=new c(o[2],E,i.sparse.count*l);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,w=v.length;_<w;_++){let P=v[_];if(m.setX(P,T[_*l]),l>=2&&m.setY(P,T[_*l+1]),l>=3&&m.setZ(P,T[_*l+2]),l>=4&&m.setW(P,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Nd[u.magFilter]||Ht,h.minFilter=Nd[u.minFilter]||Sn,h.wrapS=Dd[u.wrapS]||Ci,h.wrapT=Dd[u.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tt&&h.minFilter!==Ht,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Gt(m);g.needsUpdate=!0,f(g)}),t.load(gi.resolveURL(u,r.path),x,void 0,p)})})}let d=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Jn(u,o),u.userData.mimeType=o.mimeType||sy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Li,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new On,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return L}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let d=i[Ke.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],jt),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,gt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let h=r.alphaMode||Pl.OPAQUE;if(h===Pl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Ye&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ye){let d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],jt)}return r.emissiveTexture!==void 0&&o!==Ye&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&as(i,d,r),d})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ud(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=iy(c),d=i[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Ud(new Et,c,t),c.mode===bn.TRIANGLE_STRIP?u=u.then(f=>Cl(f,Br)):c.mode===bn.TRIANGLE_FAN&&(u=u.then(f=>Cl(f,Zs))),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?ey(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,y=c[f];if(m.mode===bn.TRIANGLES||m.mode===bn.TRIANGLE_STRIP||m.mode===bn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&E?new _r(x,y):new S(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===bn.LINES)g=new Bs(x,y);else if(m.mode===bn.LINE_STRIP)g=new Gn(x,y);else if(m.mode===bn.LINE_LOOP)g=new Mr(x,y);else if(m.mode===bn.POINTS)g=new $i(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&ny(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Jn(g,r),m.extensions&&as(i,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&as(i,d[0],r),d[0];let u=new _e;r.extensions&&as(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Na.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Qi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d){a.push(d);let u=new Ve;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Er(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let M=0,E=u.length;M<E;M++){let v=u[M],T=f[M],_=p[M],w=x[M],P=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let C=n._createAnimationTracks(v,T,_,w,P);if(C)for(let D=0;D<C.length;D++)g.push(C[D])}let y=new br(r,void 0,g);return Jn(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ry)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Us:c.length>1?h=new _e:c.length===1?h=c[0]:h=new ut,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Jn(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let d=new Ve;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new _e;n.name&&(r.name=i.createUniqueName(n.name)),Jn(r,n),n.extensions&&as(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(Pd(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof sn||u instanceof Gt)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Fi[r.path]===Fi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Fi[r.path]){case Fi.weights:h=fi;break;case Fi.rotation:h=pi;break;case Fi.translation:case Fi.scale:h=Hi;break;default:switch(n.itemSize){case 1:h=fi;break;case 2:case 3:default:h=Hi;break}break}let d=i.interpolation!==void 0?Qx[i.interpolation]:Yi,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Fi[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ih(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof pi?th:Wa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function oy(s,e,t){let n=e.attributes,i=new zt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new V(l[0],l[1],l[2]),new V(c[0],c[1],c[2])),a.normalized){let h=ih(js[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new V,l=new V;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=ih(js[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ud(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=nh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return $e.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Jn(s,e),oy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ty(s,e.targets,t):s})}var er=new Map,cs=new Map,Qs=new Map,_i=new Set,rh=null;function Od(){return rh||(rh=new ka),rh}function Gd(s,e){if(!s||!e)return!1;let t=String(s);return er.set(t,String(e)),_i.delete(t),!0}function ay(s){if(!s||typeof s!="object")return 0;let e=0;for(let[t,n]of Object.entries(s))Gd(t,n)&&e++;return e}function cy(){er.clear(),cs.clear(),Qs.clear(),_i.clear()}function zd(s){return!!(s&&er.has(String(s))&&!_i.has(String(s)))}function Bd(s,e={}){if(!s)return null;let t=typeof s.clone=="function"?s.clone(!0):s;typeof t.traverse=="function"&&t.traverse(r=>{r&&r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)});let n=Number(e.targetHeight)||1.45,i=typeof e.baseY=="number"?e.baseY:-.76;if(typeof zt=="function")try{let r=new zt().setFromObject(t),o=new V,a=new V;r.getSize(o),r.getCenter(a);let l=Math.max(o.x||0,o.y||0,o.z||0,.001),c=n/l;t.scale.multiplyScalar(c),t.position.set(-a.x*c,-r.min.y*c+i,-a.z*c)}catch{}return t.userData=t.userData||{},t.userData.isGlbAsset=!0,t}function ly(s,e){let t=String(s||"");if(!t||!e)return Promise.reject(new Error("Invalid GLB buffer"));let n=e;return typeof ArrayBuffer=="function"&&!(e instanceof ArrayBuffer)&&typeof e.byteLength=="number"&&(n=Uint8Array.from(new Uint8Array(e)).buffer),new Promise((i,r)=>{try{Od().parse(n,"",o=>{let a=o&&o.scene?o.scene:new _e;cs.set(t,a),er.set(t,`memory://${t}`),_i.delete(t),i(a)},o=>{_i.add(t),r(o)})}catch(o){_i.add(t),r(o)}})}function hy(s){let e=String(s||"");if(!e)return Promise.resolve(null);if(cs.has(e))return Promise.resolve(cs.get(e));if(_i.has(e)||!er.has(e))return Promise.resolve(null);if(Qs.has(e))return Qs.get(e);let t=er.get(e),n=Od().loadAsync(t).then(i=>{let r=i&&i.scene?i.scene:null;return r?cs.set(e,r):_i.add(e),Qs.delete(e),r}).catch(()=>(_i.add(e),Qs.delete(e),null));return Qs.set(e,n),n}function cn(s,e,t={}){let n=String(s||"");if(!n||!e)return null;if(cs.has(n)){let i=Bd(cs.get(n),t);if(i){for(let r of[...e.children||[]])r?.userData?.keepWithGlb||(r.visible=!1);e.add(i),typeof t.onLoaded=="function"&&t.onLoaded(i)}return Promise.resolve(i)}return zd(n)?hy(n).then(i=>{if(!i||!e)return null;let r=Bd(i,t);if(!r)return null;for(let o of[...e.children||[]])o?.userData?.keepWithGlb||(o.visible=!1);return e.add(r),typeof t.onLoaded=="function"&&t.onLoaded(r),r}):null}typeof window<"u"&&(window.World3DAssets={register:Gd,registerMany:ay,clear:cy,has:zd,parseBuffer:ly,attach:cn});function ls(s){let e=new _e,t=Ga(s),n=Al(s),i=new W(.11,.24,.12),r=new L({color:t.trim,roughness:.8,flatShading:!0}),o=new S(i,r);o.position.set(-.09,.12,0),o.castShadow=!0,e.add(o);let a=new S(i,r);a.position.set(.09,.12,0),a.castShadow=!0,e.add(a),e.userData.legL=o,e.userData.legR=a;let l=new S(new j(t.isPower?.25:.19,t.isPower?.28:.21,.42,7),new L({color:t.torso,roughness:.65,flatShading:!0}));l.position.y=.44,l.castShadow=!0,e.add(l);let c=new S(new W(.24,.28,.14),new L({color:t.isPower?6583435:7877903,roughness:.75,flatShading:!0}));if(c.position.set(0,.46,.2),c.castShadow=!0,e.add(c),t.isPower){let m=new W(.14,.14,.2),g=new L({color:13358561,roughness:.45,metalness:.35,flatShading:!0}),y=new S(m,g);y.position.set(-.26,.58,0),e.add(y);let M=new S(m,g);M.position.set(.26,.58,0),e.add(M);let E=new S(new j(.07,.07,.1,8),new L({color:3718648,emissive:3718648,emissiveIntensity:1.5}));E.rotation.x=Math.PI/2,E.position.set(0,.5,.28),e.add(E)}let h=new S(new It(t.isPower?.19:.16,1),new L({color:t.isPower?13358561:16639626,roughness:.6,flatShading:!0}));h.position.y=.78,h.castShadow=!0,e.add(h);let d=new S(new W(.2,.08,.12),new L({color:t.accent,emissive:t.accent,emissiveIntensity:.85}));d.position.set(0,.78,-.14),e.add(d);let u=new S(new W(.09,.09,.12),new L({color:3800852,emissive:3800852,emissiveIntensity:1.5}));u.position.set(-.23,.43,-.06),e.add(u);let f=String(s?.equip?.head?.id||"").toLowerCase();if(f){let m=new _e;if(f.includes("mask")||f.includes("gas")){let g=new L({color:3359061,metalness:.45,roughness:.4,flatShading:!0});for(let y of[-.07,.07]){let M=new S(new j(.055,.055,.08,8),g);M.rotation.x=Math.PI/2,M.position.set(y,.72,-.17),m.add(M)}}else if(f.includes("hat")||f.includes("hut")||f.includes("cap")){let g=new L({color:7877903,roughness:.85,flatShading:!0}),y=new S(new j(.27,.27,.03,12),g);y.position.set(0,.9,0),m.add(y);let M=new S(new j(.14,.16,.14,10),g);M.position.set(0,.97,0),m.add(M)}else{let g=f.includes("power")?13358561:f.includes("combat")?4153874:5722958,y=new S(new Oe(.205,10,8,0,Math.PI*2,0,Math.PI*.65),new L({color:g,metalness:.35,roughness:.5,flatShading:!0}));y.position.set(0,.8,0),m.add(y)}e.add(m),e.userData.headGear=m}let p=new _e;if(n.kind==="fists"){let m=new S(new W(.1,.1,.12),new L({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));if(p.add(m),n.glow){let g=new S(new W(.06,.06,.08),new L({color:n.glow,emissive:n.glow,emissiveIntensity:1.6}));g.position.set(0,.06,-.02),p.add(g)}}else if(n.kind==="melee"){let m=new S(new W(.06,.5,.06),new L({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));m.rotation.x=-Math.PI/4,m.position.set(0,.14,-.14),p.add(m);let g=new S(new W(.16,.04,.05),new L({color:7877903,roughness:.7}));g.position.set(0,.02,-.05),p.add(g)}else if(n.kind==="heavy"){let m=new S(new W(.13,.15,.34),new L({color:n.col,metalness:.45,roughness:.45,flatShading:!0}));m.position.set(0,0,-.18),p.add(m);let g=new L({color:6583435,metalness:.6,roughness:.35});for(let[y,M]of[[-.03,.03],[.03,.03],[0,-.03]]){let E=new S(new j(.022,.022,.36,6),g);E.rotation.x=Math.PI/2,E.position.set(y,M,-.44),p.add(E)}}else if(n.kind==="flame"){let m=new S(new j(.075,.075,.24,8),new L({color:12131356,roughness:.5,flatShading:!0}));m.rotation.x=Math.PI/2,m.position.set(0,-.02,-.14),p.add(m);let g=new S(new j(.028,.035,.34,6),new L({color:3359061,metalness:.5}));g.rotation.x=Math.PI/2,g.position.set(0,.02,-.34),p.add(g);let y=new S(new at(.05,0),new L({color:16347926,emissive:16347926,emissiveIntensity:2}));y.position.set(0,.02,-.53),p.add(y)}else{let m=n.kind==="pistol"?.26:.5,g=new S(new W(.07,.09,m),new L({color:n.col,metalness:.4,roughness:.5,flatShading:!0}));if(g.position.set(0,0,-m/2),p.add(g),n.kind==="rifle"){let y=new S(new j(.022,.022,.18,6),new L({color:988970,metalness:.6}));y.rotation.x=Math.PI/2,y.position.set(0,.07,-.22),p.add(y)}if(n.glow){let y=new S(new W(.05,.05,.14),new L({color:n.glow,emissive:n.glow,emissiveIntensity:1.8}));y.position.set(0,.02,-m+.04),p.add(y)}}p.position.set(.24,.42,-.08),e.add(p),e.userData.weaponGroup=p;let x=String(s?.equip?.body?.id||s?.equip?.armor?.id||"default");return cn(`player:${x}`,e,{targetHeight:1,baseY:0})||cn("player:default",e,{targetHeight:1,baseY:0}),e}function hs(s){let e=new _e,t=String(s?.id||""),n=t.includes("bot")||t.includes("robo")||t.includes("ed");if(n){let i=new S(new It(.2,1),new L({color:9741240,metalness:.45,roughness:.45,flatShading:!0}));i.position.y=.55,i.castShadow=!0,e.add(i);let r=new S(new Oe(.07,8,6),new L({color:3718648,emissive:3718648,emissiveIntensity:1.6}));r.position.set(0,.56,-.17),e.add(r);let o=new S(new j(.015,.02,.25,4),new L({color:15381256,emissive:15381256,emissiveIntensity:.6}));o.position.y=.82,e.add(o),e.userData.isBot=!0}else{let i=new L({color:9584654,roughness:.85,flatShading:!0}),r=new S(new W(.22,.18,.36),i);r.position.y=.22,r.castShadow=!0,e.add(r);let o=new S(new W(.24,.1,.1),new L({color:14427686,roughness:.7,flatShading:!0}));o.position.set(0,.26,-.14),e.add(o);let a=new S(new W(.18,.16,.2),i);a.position.set(0,.34,-.22),a.castShadow=!0,e.add(a);let l=new Ne(.04,.1,4),c=new S(l,i);c.position.set(-.06,.45,-.18),e.add(c);let h=new S(l,i);h.position.set(.06,.45,-.18),e.add(h);let d=new W(.06,.14,.06);for(let[f,p]of[[-.08,-.12],[.08,-.12],[-.08,.12],[.08,.12]]){let x=new S(d,i);x.position.set(f,.07,p),e.add(x)}let u=new S(new W(.05,.05,.16),i);u.position.set(0,.28,.22),u.rotation.x=.5,e.add(u),e.userData.tail=u}return t&&cn(`companion:${t}`,e,{targetHeight:n?.72:.55,baseY:0}),e}function kd(s,e){let t=new _e,n=(s*7+e*13)%4;if(n===0){let i=new L({color:12131356,emissive:4524554,emissiveIntensity:.35,roughness:.65,flatShading:!0}),r=new S(new j(.24,.28,.22,6),i);r.position.y=.2,r.castShadow=!0,t.add(r);let o=new W(.1,.09,.26),a=new S(o,i);a.position.set(-.22,.28,-.2),a.rotation.y=.3,t.add(a);let l=new S(o,i);l.position.set(.22,.28,-.2),l.rotation.y=-.3,t.add(l);let c=new S(new Ne(.08,.35,5),new L({color:16436245,emissive:13273604,emissiveIntensity:.7,flatShading:!0}));c.position.set(0,.45,.18),c.rotation.x=-.6,t.add(c)}else if(n===1){let i=new S(new It(.22,0),new L({color:10033947,emissive:4524554,emissiveIntensity:.45,roughness:.6,flatShading:!0}));i.position.y=.56,i.castShadow=!0,t.add(i);let r=new W(.38,.03,.18),o=new L({color:16557477,transparent:!0,opacity:.75,flatShading:!0}),a=new S(r,o);a.position.set(-.26,.62,0),t.add(a);let l=new S(r,o);l.position.set(.26,.62,0),t.add(l),t.userData.wingL=a,t.userData.wingR=l}else if(n===2){let i=new L({color:10105874,emissive:4396039,emissiveIntensity:.4,roughness:.5,flatShading:!0}),r=new S(new W(.34,.18,.46),i);r.position.y=.18,r.castShadow=!0,t.add(r);let o=new W(.26,.04,.05);for(let c of[-.14,0,.14]){let h=new S(o,i);h.position.set(-.2,.12,c),h.rotation.z=.4,t.add(h);let d=new S(o,i);d.position.set(.2,.12,c),d.rotation.z=-.4,t.add(d)}let a=new S(new W(.03,.03,.22),new L({color:3800852,emissive:3800852,emissiveIntensity:.8}));a.position.set(-.08,.24,-.28),a.rotation.x=-.3,t.add(a);let l=a.clone();l.position.x=.08,t.add(l)}else{let i=new L({color:15680580,emissive:4524554,emissiveIntensity:.45,roughness:.7,flatShading:!0}),r=new S(new j(.22,.24,.46,6),i);r.position.y=.36,r.castShadow=!0,t.add(r);let o=new S(new It(.16,0),i);o.position.y=.68,o.castShadow=!0,t.add(o);let a=new S(new W(.18,.07,.08),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));a.position.set(0,.68,-.14),t.add(a)}return t}function Hn(s=165063,e=7877903){let t=new _e,n=new S(new j(.18,.24,.52,6),new L({color:s,roughness:.75,flatShading:!0}));n.position.y=.28,n.castShadow=!0,t.add(n);let i=new S(new It(.15,0),new L({color:16639626,roughness:.7,flatShading:!0}));i.position.y=.64,t.add(i);let r=new S(new Ne(.24,.16,6),new L({color:e,roughness:.85,flatShading:!0}));r.position.y=.78,t.add(r);let o=new S(new j(.02,.025,.85,4),new L({color:9584654,roughness:.9}));return o.position.set(.23,.42,0),t.add(o),t}function Xa(s=null){let e={antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0};s&&(e.canvas=s);let t=new Di(e);return t.setPixelRatio(Math.min(typeof window<"u"&&window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Xn,"outputColorSpace"in t&&gt&&(t.outputColorSpace=gt),t}function Xd(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}var Vd={main:{look:[0,.55,0],offset:[.3,3.1,4.9]},cooking:{look:[.65,.45,.3],offset:[.9,1.85,2.75]},storage:{look:[-1.15,.42,.45],offset:[-1.5,1.75,2.65]},sleep:{look:[-.25,.72,-1.05],offset:[.7,2.1,2.8]}},Wd={rusty_springs:{city:{look:[0,.7,0],offset:[.2,4.4,7.6]},shop:{look:[-2.4,.9,-.6],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.8],offset:[2.3,2.3,3.5]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.75,.3],offset:[.4,2.3,3.8]},bounties:{look:[0,1.1,-2.2],offset:[0,2.1,1.5]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5.1]}},new_arroyo:{city:{look:[0,.7,0],offset:[.2,4.5,7.8]},shop:{look:[-2.4,.9,-.5],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.6],offset:[2.2,2.3,3.6]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.6,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.05,-2.2],offset:[0,2.1,1.6]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.8,.9,1.4],offset:[4.1,2.6,5]}},steel_citadel:{city:{look:[0,.85,0],offset:[.3,4.7,8]},shop:{look:[-2.5,.95,-.5],offset:[-2.2,2.4,3.6]},clinic:{look:[2.4,.95,-.7],offset:[2.2,2.4,3.5]},crafting:{look:[-2.1,.75,1.9],offset:[-1.9,2.1,4.8]},citadel_arena:{look:[0,.75,.4],offset:[.2,2.9,4.2]},town_square:{look:[0,.8,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.15,-2.3],offset:[0,2.2,1.6]},companions:{look:[1.9,.75,1.9],offset:[2.2,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5]}},ghost_city:{ghost_city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]},city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]}}};function oh(s,e={}){if(s==="minigame")return{look:[0,.48,0],offset:[0,1.38,3.05]};if(s==="char")return{look:[0,.72,0],offset:[.12,1.15,2.85]};if(s==="camp"){let r=String(e.subView||"main");return Vd[r]||Vd.main}let t=e.cityId==="ghost_city"||s==="ghost_city"?"ghost_city":Wd[e.cityId]?e.cityId:"rusty_springs",n=Wd[t],i=String(e.subView||"city");return n[i]||n.city||n.ghost_city}function qd(s,e={},t=null){Xd(s);let n=e.biome||t?.currentBiome||"wasteland",i=os(n),r=Math.max(1,Math.min(10,Number(e.campLevel)||Number(t?.camp?.level)||1)),o=String(e.subView||"main"),a=String(e.cookMethod||"grill"),l={flames:[],embers:[],chestLid:null,pot:null,fireLight:null,companions:[],player:null},c=new S(new j(3.8,3.3,.55,10),new L({color:i.floor,roughness:.92,flatShading:!0}));c.position.y=-.28,c.receiveShadow=!0,s.add(c);let h=new S(new Ne(3.25,1.8,8),new L({color:i.plinth,roughness:.96,flatShading:!0}));h.rotation.x=Math.PI,h.position.y=-1.42,s.add(h);let d=new L({color:i.tree,roughness:.85,flatShading:!0}),u=new L({color:6045224,roughness:.9,flatShading:!0});for(let[z,ee,xe]of[[-2.5,-2,1],[2.4,-1.9,.85],[2.7,1.1,.72]]){let Z=new _e,oe=new S(new j(.08,.12,.55,5),u);oe.position.y=.27,oe.castShadow=!0,Z.add(oe);let ve=new S(new Ne(.48*xe,1.05*xe,6),d);ve.position.y=.82,ve.castShadow=!0,Z.add(ve),Z.position.set(z,0,ee),s.add(Z)}let f=.92+(r-1)*.045,p=new _e,x=r>=7?1409085:r>=4?10576391:11817737,m=new S(new Ne(.95*f,1.25*f,4),new L({color:x,roughness:.82,flatShading:!0}));m.rotation.y=Math.PI/4,m.position.y=.62*f,m.castShadow=!0,m.receiveShadow=!0,p.add(m);let g=new S(new W(.42,.55,.08),new L({color:593162,roughness:1}));g.position.set(0,.28,.58*f),p.add(g);let y=new S(new W(.46,.09,.78),new L({color:1981066,roughness:.85,flatShading:!0}));if(y.position.set(0,.05,.82),y.receiveShadow=!0,p.add(y),r>=4){let z=new S(new W(.55,.05,.35),new L({color:165063,metalness:.35,roughness:.3,flatShading:!0}));z.position.set(.45,.75*f,0),z.rotation.z=-.5,p.add(z)}if(r>=7){let z=new S(new j(.025,.03,1.75,5),u);z.position.set(-.78,.87,-.2),p.add(z);let ee=new S(new W(.42,.22,.03),new L({color:3800852,emissive:1332013,emissiveIntensity:.8}));ee.position.set(-.56,1.56,-.2),p.add(ee)}p.position.set(-.25,0,-1.15),s.add(p);let M=new _e,E=new L({color:6583435,roughness:.9,flatShading:!0});for(let z=0;z<8;z++){let ee=z/8*Math.PI*2,xe=new S(new vn(.11,0),E);xe.position.set(Math.cos(ee)*.42,.07,Math.sin(ee)*.42),xe.castShadow=!0,M.add(xe)}for(let z=0;z<3;z++){let ee=new S(new j(.05,.06,.56,5),u);ee.position.y=.08,ee.rotation.z=Math.PI/2,ee.rotation.y=z*Math.PI/3,M.add(ee)}let v=new S(new Ne(.22,.52,5),new L({color:16347926,emissive:15357964,emissiveIntensity:1.9,transparent:!0,opacity:.88}));v.position.y=.3,M.add(v),l.flames.push({mesh:v,speed:5.5,baseY:.3});let T=new S(new at(.14,0),new L({color:16707722,emissive:16436245,emissiveIntensity:2.2}));T.position.y=.24,M.add(T),l.flames.push({mesh:T,speed:8.2,baseY:.24});let _=new L({color:3359061,metalness:.45,roughness:.55}),w=new S(new j(.025,.03,.92,4),_);w.position.set(-.44,.44,0),w.rotation.z=-.18,M.add(w);let P=w.clone();P.position.x=.44,P.rotation.z=.18,M.add(P);let C=new S(new j(.022,.022,.88,5),_);C.rotation.z=Math.PI/2,C.position.y=.85,M.add(C);let D=new _e;if(a==="grill"){let z=new S(new W(.54,.03,.42),_);z.position.y=.46,D.add(z);let ee=new S(new W(.24,.08,.16),new L({color:10033947,roughness:.65,flatShading:!0}));ee.position.set(-.06,.51,0),D.add(ee)}else{let z=a==="boil",ee=new S(new j(.22,.18,.26,8),new L({color:z?4674921:1976635,metalness:.5,roughness:.45}));ee.position.y=.58,D.add(ee);let xe=new S(new j(.19,.19,.04,8),new L({color:z?3718648:16096779,emissive:z?165063:14251782,emissiveIntensity:.8}));xe.position.y=.7,D.add(xe)}M.add(D),l.pot=D;let U=new Ye({color:e.cookingActive?3800852:16498468});for(let z=0;z<8;z++){let ee=new S(new W(.05,.05,.05),U);ee.position.set(Math.sin(z*2.1)*.18,.35+z*.14,Math.cos(z*1.7)*.18),M.add(ee),l.embers.push({mesh:ee,phase:z*.9,baseX:ee.position.x,baseZ:ee.position.z})}let B=new Zt(16347926,e.cookingActive?4.2:3,9);B.position.set(0,.75,0),M.add(B),l.fireLight=B,M.position.set(.68,0,.35),s.add(M);let H=new _e,I=new L({color:r>=5?4674921:7877903,roughness:.75,flatShading:!0}),X=new L({color:r>=5?16436245:9741240,metalness:.5,roughness:.4}),Y=new S(new W(.76,.38,.48),I);Y.position.y=.19,Y.castShadow=!0,H.add(Y);let O=new S(new W(.14,.16,.06),X);O.position.set(0,.28,.25),H.add(O);let A=new _e;A.position.set(0,.38,-.24);let F=new S(new W(.78,.14,.5),I);if(F.position.set(0,.07,.24),F.castShadow=!0,A.add(F),o==="storage"){A.rotation.x=-.85;let z=new S(new W(.56,.06,.32),new L({color:3800852,emissive:3800852,emissiveIntensity:1.2}));z.position.set(0,.39,0),H.add(z)}if(H.add(A),l.chestLid=A,H.position.set(-1.18,0,.48),H.rotation.y=.35,s.add(H),t){let z=ls(t);if(z.position.set(-.22,0,.88),z.rotation.y=-.55,s.add(z),l.player=z,t.companion&&t.companion.id){let ee=hs(t.companion);ee.position.set(1.42,0,.85),ee.rotation.y=.8,s.add(ee),l.companions.push(ee)}}return l}function Yd(s,e={},t=null){Xd(s);let n=e.cityId==="ghost_city"?"ghost_city":e.cityId||t?.currentCityId||"rusty_springs",i=String(e.subView||"city"),r=n==="ghost_city",o=n==="new_arroyo",a=n==="steel_citadel",l={radarDish:null,spores:[],lights:[],companions:[],beacons:[],scanBar:null,sparkCore:null};if(!r&&(i==="clinic"||i==="crafting"||i==="shop")){let p=oh("town",{cityId:n,subView:i}),x=p.look[0],m=p.look[2],g=new _e;g.position.set(x,0,m);let y=i==="clinic"?992284:i==="crafting"?1975339:3877918,M=new S(new W(3.8,.22,2.8),new L({color:y,roughness:.85,flatShading:!0}));M.position.y=-.11,M.receiveShadow=!0,g.add(M);let E=i==="clinic"?13358561:i==="crafting"?3359061:5716774,v=new S(new W(3.8,1.85,.16),new L({color:E,roughness:.82,flatShading:!0}));if(v.position.set(0,.92,-1.32),g.add(v),i==="clinic"){let T=new S(new W(1.65,.34,.72),new L({color:3359061,roughness:.65,flatShading:!0}));T.position.set(-.25,.25,.1),g.add(T);let _=new S(new W(.32,.12,.56),new L({color:14870768,roughness:.8}));_.position.set(-.85,.48,.1),g.add(_);let w=new L({color:2282478,emissive:561586,emissiveIntensity:.8}),P=new S(new rt(.62,.05,6,14,Math.PI),w);P.rotation.y=Math.PI/2,P.position.set(-.25,.42,.1),g.add(P);let C=new S(new W(.12,.05,.74),new L({color:3800852,emissive:3800852,emissiveIntensity:1.6}));C.position.set(-.25,.92,.1),g.add(C),l.scanBar=C;let D=new L({color:15680580,emissive:14427686,emissiveIntensity:1.2}),U=new S(new W(.54,.16,.06),D);U.position.set(0,1.35,-1.2),g.add(U);let B=new S(new W(.16,.54,.06),D);B.position.set(0,1.35,-1.2),g.add(B);let H=Hn(16317180,9741240);H.position.set(1.05,0,-.35),H.rotation.y=-.35,g.add(H);let I=new Zt(2282478,2.8,7);I.position.set(0,1.8,.4),g.add(I),l.lights.push(I)}else if(i==="crafting"){let T=new S(new W(2.15,.16,.95),new L({color:7877903,roughness:.78,flatShading:!0}));T.position.set(0,.58,.08),g.add(T);for(let[H,I]of[[-.9,-.3],[.9,-.3],[-.9,.45],[.9,.45]]){let X=new S(new W(.12,.56,.12),new L({color:4674921}));X.position.set(H,.28,I),g.add(X)}let _=new S(new W(.3,.22,.24),new L({color:14427686,metalness:.55,roughness:.35}));_.position.set(-.72,.77,.28),g.add(_);let w=new S(new W(.82,.03,.54),new L({color:165063,emissive:2282478,emissiveIntensity:.75}));w.position.set(.38,.68,.12),g.add(w);let P=new S(new W(.68,.14,.1),new L({color:9741240,metalness:.75,roughness:.25}));P.position.set(-.08,.75,.14),g.add(P);let C=new S(new j(.08,.1,.72,8),new L({color:6583435,metalness:.6}));C.position.set(-.22,1,-.25),C.rotation.x=.45,g.add(C);let D=new S(new at(.12,0),new L({color:16436245,emissive:16347926,emissiveIntensity:2}));D.position.set(-.08,.88,.14),g.add(D),l.sparkCore=D;let U=new S(new W(1.75,.72,.06),new L({color:1976635,roughness:.9}));U.position.set(0,1.25,-1.2),g.add(U);let B=new Zt(16436245,2.6,6);B.position.set(0,1.5,.5),g.add(B),l.lights.push(B)}else{let T=new S(new W(2.35,.74,.68),new L({color:8138002,roughness:.85,flatShading:!0}));T.position.set(0,.37,.22),g.add(T);let _=new S(new W(.42,.28,.32),new L({color:13273604,metalness:.6,roughness:.35}));_.position.set(.58,.88,.22),g.add(_);let w=new S(new W(.45,.28,.36),new L({color:1467700,roughness:.75,flatShading:!0}));w.position.set(-.55,.88,.22),g.add(w);let P=new S(new W(2.2,1.15,.32),new L({color:4528643,roughness:.88,flatShading:!0}));P.position.set(0,.85,-1.05),g.add(P);for(let[U,B]of[[-.65,15680580],[-.2,3800852],[.25,2282478],[.7,16436245]]){let H=new S(new j(.06,.08,.28,8),new L({color:B,emissive:B,emissiveIntensity:.7}));H.position.set(U,1.18,-.88),g.add(H)}let C=Hn(14251782,4528643);C.position.set(0,0,-.45),g.add(C);let D=new Zt(16707722,2.8,7);D.position.set(0,1.85,.55),g.add(D),l.lights.push(D)}return s.add(g),l}let c=r?1971752:o?2905652:a?3357508:6048309,h=r?1182236:o?2308135:a?1975597:3878176,d=new S(new j(5.6,5.1,.65,12),new L({color:c,roughness:.9,flatShading:!0}));d.position.y=-.33,d.receiveShadow=!0,s.add(d);let u=new S(new Ne(4.9,2.5,8),new L({color:h,roughness:.98,flatShading:!0}));u.rotation.x=Math.PI,u.position.y=-1.9,s.add(u);let f=new L({color:a?4674921:r?3223169:o?7886138:7033668,roughness:.85,metalness:a?.35:.08,flatShading:!0});for(let p=-3;p<=3;p++){if(p===0)continue;let x=a?1.8:r?1.1+Math.abs(p%2)*.9:1.15,m=new S(new W(.95,x,.36),f);m.position.set(p*1.15,x/2,-3.55),r&&(m.rotation.z=p%2===0?.12:-.1),m.castShadow=!0,s.add(m)}if(r){let p=new L({color:2761784,roughness:.92,flatShading:!0});for(let[M,E,v,T,_,w]of[[-2.5,-1.2,1.5,2.8,1.4,.08],[2.5,-1.3,1.6,3.2,1.5,-.09],[-1.9,1.9,1.2,1.6,1.2,.05],[2.1,1.8,1.3,1.9,1.1,-.06]]){let P=new S(new W(v,T,_),p);P.position.set(M,T/2,E),P.rotation.z=w,P.castShadow=!0,s.add(P);let C=new S(new W(v*.45,.25,_+.05),new L({color:3800852,emissive:3800852,emissiveIntensity:1.1}));C.position.set(M,T*.65,E),C.rotation.z=w,s.add(C)}let x=new S(new j(.12,.26,2.4,6),new L({color:4674921,metalness:.4,roughness:.6}));x.position.set(0,1.2,-.6),s.add(x);let m=new S(new at(.28,0),new L({color:12616956,emissive:11032055,emissiveIntensity:1.8}));m.position.set(0,2.55,-.6),s.add(m),l.beacons.push(m);let g=new Ye({color:3800852,transparent:!0,opacity:.85});for(let M=0;M<18;M++){let E=new S(new W(.08,.08,.08),g);E.position.set(Math.sin(M*1.9)*3.8,.4+M%5*.42,Math.cos(M*2.3)*3.4),s.add(E),l.spores.push({mesh:E,phase:M*.65,baseY:E.position.y})}let y=new Zt(11032055,3.2,12);y.position.set(0,2.8,0),s.add(y),l.lights.push(y)}else{let p=new _e,x=new S(new W(1.55,1.15,1.2),new L({color:a?3359061:o?8736014:8138002,roughness:.8,flatShading:!0}));x.position.y=.58,x.castShadow=!0,p.add(x);let m=new S(new W(1.72,.14,.72),new L({color:o?1483594:a?165063:15381256,roughness:.7,flatShading:!0}));m.position.set(0,1.06,.62),m.rotation.x=.25,p.add(m);let g=new S(new W(.95,.24,.08),new L({color:16436245,emissive:13273604,emissiveIntensity:1}));g.position.set(0,1.38,.45),p.add(g);let y=Hn(14251782,4528643);y.position.set(0,0,.78),p.add(y),p.position.set(-2.45,0,-.65),p.rotation.y=.35,s.add(p);let M=new _e,E=new S(new W(1.5,1.12,1.25),new L({color:a?4674921:14870768,roughness:.75,flatShading:!0}));E.position.y=.56,E.castShadow=!0,M.add(E);let v=new L({color:15680580,emissive:14427686,emissiveIntensity:1.1}),T=new S(new W(.46,.14,.06),v);T.position.set(0,.92,.64),M.add(T);let _=new S(new W(.14,.46,.06),v);_.position.set(0,.92,.64),M.add(_);let w=Hn(16317180,9741240);w.position.set(0,0,.8),M.add(w),M.position.set(2.45,0,-.7),M.rotation.y=-.35,s.add(M);let P=new _e,C=new S(new W(1.25,.14,.62),new L({color:7877903,roughness:.8,flatShading:!0}));C.position.y=.58,C.castShadow=!0,P.add(C);for(let[O,A]of[[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]]){let F=new S(new W(.1,.56,.1),f);F.position.set(O,.28,A),P.add(F)}let D=new S(new W(.32,.22,.2),new L({color:1976635,metalness:.65,roughness:.35}));D.position.set(-.28,.74,0),P.add(D);let U=new S(new Oe(.1,6,5),new L({color:3800852,emissive:3800852,emissiveIntensity:1.5}));U.position.set(.38,.85,-.15),P.add(U),P.position.set(-2.05,0,1.9),P.rotation.y=.55,s.add(P);let B=new _e,H=new S(new W(1.25,.95,.12),new L({color:7421714,roughness:.85,flatShading:!0}));H.position.y=1.05,H.castShadow=!0,B.add(H);for(let O of[-.36,0,.36]){let A=new S(new W(.24,.32,.03),new L({color:16708551,emissive:7877903,emissiveIntensity:.2}));A.position.set(O,1.06,.07),B.add(A)}B.position.set(0,0,-2.25),s.add(B);let I=new _e,X=new S(new W(1.1,.62,.72),new L({color:9584654,roughness:.85,flatShading:!0}));X.position.y=.52,X.castShadow=!0,I.add(X);let Y=new S(new j(.38,.38,1.08,6,1,!1,0,Math.PI),new L({color:14078929,roughness:.9,flatShading:!0}));if(Y.rotation.z=Math.PI/2,Y.position.y=.82,I.add(Y),I.position.set(2.95,0,1.45),I.rotation.y=-.65,s.add(I),o){let O=new S(new j(1.05,1.05,.14,14),new L({color:959977,emissive:223649,emissiveIntensity:.55,roughness:.2,transparent:!0,opacity:.9}));O.position.set(0,.04,.25),s.add(O);let A=new S(new Oe(.85,8,6,0,Math.PI*2,0,Math.PI/2),new L({color:8843180,emissive:1409085,emissiveIntensity:.45,transparent:!0,opacity:.55,flatShading:!0}));A.position.set(-1.3,0,-2.1),s.add(A)}else if(a){let O=new S(new rt(1.18,.11,6,16),new L({color:9741240,metalness:.65,roughness:.35,flatShading:!0}));O.rotation.x=Math.PI/2,O.position.set(0,.12,.4),s.add(O);let A=new S(new j(.32,.45,2.2,6),new L({color:4674921,metalness:.5,roughness:.45,flatShading:!0}));A.position.set(1.65,1.1,-2.55),A.castShadow=!0,s.add(A);let F=new S(new Ne(.42,.28,8),new L({color:3718648,emissive:165063,emissiveIntensity:.7,flatShading:!0}));F.position.set(1.65,2.35,-2.55),F.rotation.x=.7,s.add(F),l.radarDish=F}else{let O=new L({color:4674921,roughness:.8});for(let[z,ee]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){let xe=new S(new j(.04,.05,1.65,4),O);xe.position.set(-1.35+z,.82,-2.45+ee),s.add(xe)}let A=new S(new j(.54,.54,.82,8),new L({color:9741240,roughness:.65,flatShading:!0}));A.position.set(-1.35,1.92,-2.45),A.castShadow=!0,s.add(A);let F=new S(new at(.2,0),new L({color:16347926,emissive:16347926,emissiveIntensity:1.8}));F.position.set(0,.24,.35),s.add(F),l.beacons.push(F)}}if(t){let p=ls(t);if(p.position.set(0,0,1.35),s.add(p),t.companion&&t.companion.id){let x=hs(t.companion);x.position.set(1.75,0,1.85),x.rotation.y=-.6,s.add(x),l.companions.push(x)}}return l}function Zd(s){let e=new _e,t=new L({color:3359061,metalness:.55,roughness:.45,flatShading:!0}),n=new L({color:1976635,roughness:.78,flatShading:!0}),i=new L({color:16436245,emissive:8736014,emissiveIntensity:.45,roughness:.45,flatShading:!0}),r=new L({color:1920728,roughness:.55,flatShading:!0}),o=new S(new W(6,.3,18),n);o.position.set(0,-1.65,-7),e.add(o);let a=new S(new W(6,.3,18),n);a.position.set(0,2.35,-7),e.add(a);let l=new S(new W(.4,4.2,18),n);l.position.set(-2.9,.35,-7),e.add(l);let c=l.clone();c.position.x=2.9,e.add(c);for(let E=-2;E>=-14;E-=3){let v=new S(new W(5.6,.25,.35),t);v.position.set(0,2.1,E),e.add(v);let T=new S(new W(1.4,.08,.24),new L({color:8843180,emissive:3800852,emissiveIntensity:1.5}));T.position.set(0,1.98,E),e.add(T)}let h=new S(new W(1.2,4.4,1.2),t);h.position.set(-2.4,.35,0),e.add(h);let d=h.clone();d.position.x=2.4,e.add(d);let u=new S(new W(6.2,1.1,1.2),t);u.position.set(0,2.25,0),e.add(u);let f=new _e;f.position.set(0,.2,.15);let p=new S(new j(1.65,1.65,.55,16),t);p.rotation.x=Math.PI/2,p.castShadow=!0,f.add(p);let x=new S(new rt(1.08,.12,6,16),i);x.position.z=.28,f.add(x);let m=new S(new j(.68,.68,.64,12),r);m.rotation.x=Math.PI/2,f.add(m);for(let E=0;E<8;E++){let v=E/8*Math.PI*2,T=new S(new W(.42,.42,.58),t);T.position.set(Math.cos(v)*1.72,Math.sin(v)*1.72,0),T.rotation.z=v,f.add(T)}let g=new S(new Oe(.18,8,6),new L({color:16436245,emissive:16096779,emissiveIntensity:2}));g.position.set(0,1.72,.68),e.add(g);let y=new Zt(16436245,3.6,10);y.position.set(0,1.6,1.4),e.add(y);let M=new Zt(3800852,2.8,16);return M.position.set(0,1.2,-5.5),e.add(M),e.add(f),s.add(e),{group:e,doorPivot:f,beacon:g,warnLight:y}}function uy(s,e=3800852){if(typeof s=="string"&&s.startsWith("#")){let t=parseInt(s.slice(1),16);if(Number.isFinite(t))return t}return e}function $d(s,e,t,n=50,i=50,r=null){if(!s||!t||!t.inCityHub)return;let o=t.inCityHub,a=o==="ghost_city",l=t.townStations?Object.values(t.townStations):[],c=Array.isArray(t.townProps)?t.townProps:[];e&&(e.cityRings=[],e.cityRadars=[]);let h=(m,g)=>[m-n/2+.5,g-i/2+.5],d=(m,g)=>typeof r=="function"?r(Math.round(m),Math.round(g)):!0,u=new L({color:4674921,metalness:.48,roughness:.45,flatShading:!0}),f=new L({color:1976635,metalness:.55,roughness:.4,flatShading:!0}),p=new L({color:7877903,roughness:.85,flatShading:!0}),x=new L({color:o==="new_arroyo"?14251782:o==="steel_citadel"?6583435:a?3621201:10576391,roughness:.85,flatShading:!0});for(let m of l){if(!m||!d(m.x,m.y))continue;let g=uy(m.color,3800852),[y,M]=h(m.x,m.y),[E,v]=h(m.bx,m.by),T=new _e,_=new S(new rt(.42,.05,6,16),new L({color:g,emissive:g,emissiveIntensity:1.35}));_.rotation.x=Math.PI/2,_.position.y=.05,T.add(_);let w=new S(new at(.16,0),new L({color:g,emissive:g,emissiveIntensity:1.5,flatShading:!0}));w.position.y=.72,T.add(w),T.position.set(y,0,M),s.add(T),e&&e.cityRings&&e.cityRings.push({gem:w,ring:_,baseY:.72,phase:m.x*.4+m.y*.7});let P=new _e;if(P.position.set(E,0,v),m.kind==="gate"){let C=new S(new W(.9,2.8,.9),u);C.position.set(-1.15,1.4,0),C.castShadow=!0,P.add(C);let D=C.clone();D.position.x=1.15,P.add(D);let U=new S(new W(3.4,.7,1),f);U.position.set(0,2.95,0),U.castShadow=!0,P.add(U);let B=new S(new W(1.6,.35,.2),new L({color:g,emissive:g,emissiveIntensity:1.3}));B.position.set(0,2.95,-.52),P.add(B)}else if(m.kind==="shop"){let C=new S(new W(2.8,2,3.2),x);C.position.y=1,C.castShadow=!0,P.add(C);let D=new S(new W(3.2,.28,3.6),new L({color:o==="steel_citadel"?1920728:o==="new_arroyo"?1409085:11817737,roughness:.7,flatShading:!0}));D.position.y=2.12,D.castShadow=!0,P.add(D);let U=new S(new W(.9,.12,2.4),new L({color:g,emissive:g,emissiveIntensity:.45,roughness:.5}));U.position.set(1.65,1.45,0),U.rotation.z=-.25,P.add(U)}else if(m.kind==="clinic"){let C=new S(new W(2.8,2.1,3.2),new L({color:14870768,roughness:.75,flatShading:!0}));C.position.y=1.05,C.castShadow=!0,P.add(C);let D=new S(new W(3,.25,3.4),u);D.position.y=2.22,P.add(D);let U=new L({color:15680580,emissive:15680580,emissiveIntensity:1.25}),B=new S(new W(.95,.35,.22),U);B.position.set(0,2.58,0);let H=new S(new W(.35,.95,.22),U);H.position.set(0,2.58,0),P.add(B,H)}else if(m.kind==="crafting"){let C=new S(new W(2.6,1.5,2.4),f);C.position.y=.75,C.castShadow=!0,P.add(C);let D=new S(new W(2.9,.22,2.7),p);D.position.y=2.15,P.add(D);let U=new S(new Oe(.32,7,5),new L({color:16347926,emissive:16347926,emissiveIntensity:1.7}));U.position.set(0,1.68,.6),P.add(U)}else if(m.kind==="town_hall"){let C=new S(new W(4.4,2.35,2.8),x);C.position.y=1.18,C.castShadow=!0,P.add(C);let D=new S(new Ne(2.6,1.2,4),new L({color:g,emissive:g,emissiveIntensity:.35,roughness:.65,flatShading:!0}));D.rotation.y=Math.PI/4,D.position.y=2.95,P.add(D)}else if(m.kind==="bounties"){let C=new S(new W(2.4,2.1,.45),p);C.position.y=1.1,C.castShadow=!0,P.add(C);for(let D of[-.65,0,.65]){let U=new S(new W(.42,.56,.08),new L({color:16708551,emissive:7877903,emissiveIntensity:.35}));U.position.set(D,1.25,.26),P.add(U)}}else if(m.kind==="companions"){let C=new S(new Ne(1.6,2.1,5),new L({color:7020968,roughness:.85,flatShading:!0}));C.position.y=1.05,C.castShadow=!0,P.add(C)}else if(m.kind==="caravan"){let C=new S(new W(2.4,1.3,1.8),p);C.position.y=.85,C.castShadow=!0,P.add(C);let D=new S(new j(.95,.95,2.3,8,1,!1,0,Math.PI),new L({color:947344,roughness:.8,flatShading:!0}));D.rotation.z=Math.PI/2,D.position.y=1.5,P.add(D)}else if(m.kind==="arena"){let C=new S(new j(2.5,2.7,.32,8),f);C.position.y=.16,C.receiveShadow=!0,P.add(C);for(let U=0;U<8;U++){let B=U/8*Math.PI*2,H=new S(new j(.1,.12,1.9,6),u);H.position.set(Math.cos(B)*2.3,1.05,Math.sin(B)*2.3),H.castShadow=!0,P.add(H)}let D=new S(new rt(2.25,.08,6,16),new L({color:15680580,emissive:15680580,emissiveIntensity:1.15}));D.rotation.x=Math.PI/2,D.position.y=1.92,P.add(D)}else if(m.kind==="supply_crate"){let C=new S(new W(1.1,.95,1.1),p);C.position.set(-.35,.48,0);let D=new S(new W(.95,.85,.95),u);D.position.set(.45,.43,.25),P.add(C,D)}else if(m.kind==="spring"){let C=new S(new rt(.85,.14,6,14),new L({color:2282478,emissive:440020,emissiveIntensity:1.15}));C.rotation.x=Math.PI/2,C.position.y=.12,P.add(C)}else if(m.kind==="ghost_reactor"){let C=new S(new j(1.6,1.9,1.2,8),f);C.position.y=.6;let D=new S(new j(.82,.82,2.7,10),new L({color:4906624,emissive:3800852,emissiveIntensity:1.75}));D.position.y=1.65,P.add(C,D)}else if(m.kind==="ghost_terminal"){let C=new S(new W(1.8,1.9,1.4),f);C.position.y=.95;let D=new S(new W(1.1,.65,.1),new L({color:12616956,emissive:11032055,emissiveIntensity:1.5}));D.position.set(.92,1.25,0),D.rotation.y=Math.PI/2,P.add(C,D)}else if(m.kind==="ghost_locker"){let C=new S(new W(1.6,2.1,2.6),u);C.position.y=1.05,P.add(C)}else if(m.kind==="ghost_meds"){let C=new S(new W(1.5,1.1,1.5),new L({color:1467700,roughness:.7}));C.position.y=.55,P.add(C)}s.add(P)}for(let m of c){if(!m||!d(m.x,m.y))continue;let[g,y]=h(m.x,m.y),M=new _e;if(M.position.set(g,0,y),m.kind==="watertower"){for(let[T,_]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){let w=new S(new j(.11,.14,3.1,6),u);w.position.set(T,1.55,_),w.castShadow=!0,M.add(w)}let E=new S(new j(1.35,1.35,1.75,10),new L({color:9584654,roughness:.75,flatShading:!0}));E.position.y=3.85,E.castShadow=!0,M.add(E);let v=new S(new Ne(1.5,.9,10),f);v.position.y=5.15,M.add(v)}else if(m.kind==="greenhouse"){let E=new S(new Oe(2.1,12,8,0,Math.PI*2,0,Math.PI/2),new L({color:3462041,emissive:366185,emissiveIntensity:.5,transparent:!0,opacity:.65,flatShading:!0}));E.position.y=1.9,M.add(E)}else if(m.kind==="radar_tower"){let E=new S(new j(.32,.65,3.6,8),f);E.position.y=2.3,M.add(E);let v=new S(new Ne(1.05,.55,8,1,!0),new L({color:9741240,side:wt,metalness:.55,roughness:.35}));v.position.y=4.35,v.rotation.x=Math.PI*.68,M.add(v),e&&e.cityRadars&&e.cityRadars.push(v)}else if(m.kind==="lamp"){let E=new S(new j(.06,.09,2.2,6),f);E.position.y=1.1;let v=a?11032055:16707722,T=new S(new Oe(.18,6,5),new L({color:v,emissive:v,emissiveIntensity:1.7}));T.position.y=2.25,M.add(E,T)}else if(m.kind==="ghost_ruin"){let E=new S(new W(1.4,2.9,1.4),x);E.position.y=1.45,E.rotation.z=.09,E.castShadow=!0,M.add(E)}else if(m.kind==="beacon"){let E=new S(new j(.08,.16,3.1,6),u);E.position.y=1.55;let v=new S(new Oe(.24,8,6),new L({color:12616956,emissive:11032055,emissiveIntensity:1.8}));v.position.y=3.2,M.add(E,v)}s.add(M)}}function ah(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function dy(s,e){let t=String(e?.props?.color||s?.color||""),n=String(e?.props?.rarity||s?.rarity||""),i=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),r=Number(e?.props?.modCount||0);return t.includes("yellow")||t.includes("amber")||n==="legendary"?16436245:t.includes("cyan")||t.includes("purple")||n==="rare"||n==="epic"||i>0||r>0?2282478:3800852}function Kd(s,e={},t=null){ah(s);let n=t||{},i=n.equip||{},o=Ga(n).isPower?3718648:3800852,a=new _e;s.add(a);let l=new S(new j(1.15,1.32,.22,16),new L({color:728848,roughness:.75,metalness:.25,flatShading:!0}));l.position.y=-.11,l.receiveShadow=!0,a.add(l);let c=new S(new rt(1.06,.03,8,24),new L({color:o,emissive:o,emissiveIntensity:1.5}));c.rotation.x=Math.PI/2,c.position.y=.02,a.add(c);let h=new S(new rt(.68,.015,6,24),new L({color:o,emissive:o,emissiveIntensity:1.8,transparent:!0,opacity:.55}));h.rotation.x=Math.PI/2,h.position.y=.35,s.add(h);let d=ls(n);if(d.scale.setScalar(1.38),i.arms){let f=String(i.arms.id||"").includes("power")?9741240:7877903,p=new L({color:f,metalness:.35,roughness:.55,flatShading:!0});for(let x of[-.24,.24]){let m=new S(new W(.09,.22,.11),p);m.position.set(x,.45,0),d.add(m)}}if(i.legs||i.feet){let f=new L({color:i.feet?3359061:5722958,metalness:.3,roughness:.6,flatShading:!0});for(let p of[-.09,.09]){if(i.legs){let x=new S(new W(.13,.11,.14),f);x.position.set(p,.2,-.02),d.add(x)}if(i.feet){let x=new S(new W(.13,.08,.19),f);x.position.set(p,.04,-.03),d.add(x)}}}if(i.back){let f=String(i.back.id||"").toLowerCase(),p=f.includes("expedition")||f.includes("vault")||f.includes("military")||f.includes("tactical"),x=new S(new j(.06,.06,p?.34:.24,8),new L({color:p?1409085:9584654,roughness:.8,flatShading:!0}));x.rotation.z=Math.PI/2,x.position.set(0,.63,.21),d.add(x)}a.add(d);let u=null;return n.companion&&(u=hs(n.companion),u.scale.setScalar(1.15),u.position.set(-.62,0,.28),u.rotation.y=.25,a.add(u)),{kind:"char",turntable:a,player:d,companion:u,scanRing:c,scanBeam:h}}function fy(s,e,t){let n=new _e,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.name||"").toLowerCase(),o=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),a=Number(e?.props?.modCount||0),l=new L({color:3359061,metalness:.65,roughness:.35,flatShading:!0}),c=new L({color:9741240,metalness:.72,roughness:.3,flatShading:!0}),h=new L({color:8142620,roughness:.8,flatShading:!0}),d=i.includes("laser")||i.includes("plasma")||i.includes("gauss")||i.includes("alien")||i.includes("tesla"),u=i.includes("minigun")||i.includes("launcher")||i.includes("flamer")||i.includes("fatman")||i.includes("gatling");if(!s?.ammoType&&(i.includes("knife")||i.includes("sword")||i.includes("machete")||i.includes("bat")||i.includes("hammer")||i.includes("sledge")||i.includes("club")||i.includes("blade")||i.includes("fist")||i.includes("ripper")||i.includes("spear")||!i.includes("gun")&&!i.includes("pistol")&&!i.includes("rifle")&&!d)){if(i.includes("hammer")||i.includes("sledge")||r.includes("hammer")){let p=new S(new j(.045,.055,1.35,8),h);p.position.y=-.15,n.add(p);let x=new S(new W(.54,.3,.32),l);x.position.y=.5,n.add(x);let m=new S(new j(.09,.11,.16,8),new L({color:16347926,emissive:15357964,emissiveIntensity:1.2}));m.rotation.z=Math.PI/2,m.position.set(.3,.5,0),n.add(m)}else if(i.includes("bat")||i.includes("club")||r.includes("schläger")){let p=new S(new j(.08,.035,1.25,10),h);n.add(p);let x=new S(new j(.09,.09,.14,10),c);x.position.y=.38,n.add(x)}else{let p=new S(new j(.04,.045,.32,8),h);p.position.y=-.45,n.add(p);let x=new S(new W(.32,.05,.1),l);x.position.y=-.27,n.add(x);let m=i.includes("sword")||i.includes("machete")?.96:.62,g=new S(new W(.09,m,.03),c);g.position.y=-.22+m/2,n.add(g)}n.rotation.z=-.42}else if(u){let p=new S(new W(.36,.32,.85),l);n.add(p);let x=new S(new j(.2,.2,.32,10),h);x.rotation.z=Math.PI/2,x.position.set(0,-.22,.1),n.add(x);for(let m=0;m<4;m++){let g=m/4*Math.PI*2,y=new S(new j(.035,.035,.88,6),c);y.rotation.x=Math.PI/2,y.position.set(Math.cos(g)*.09,Math.sin(g)*.09,-.78),n.add(y)}n.rotation.y=.45}else if(d){let p=i.includes("plasma")||i.includes("alien")?3800852:3718648,x=new L({color:p,emissive:p,emissiveIntensity:1.6}),m=new S(new W(.18,.22,.72),l);n.add(m);let g=new S(new W(.13,.2,.38),h);g.position.set(0,-.05,.48),n.add(g);let y=new S(new j(.06,.07,.56,8),c);y.rotation.x=Math.PI/2,y.position.set(0,.03,-.58),n.add(y);for(let E of[-.42,-.6,-.76]){let v=new S(new rt(.09,.02,6,12),x);v.position.set(0,.03,E),n.add(v)}let M=new S(new j(.055,.055,.24,8),x);M.position.set(0,-.18,-.05),n.add(M),n.rotation.y=.55}else{let p=i.includes("pistol")||i.includes("revolver")||i.includes("10mm")||i.includes("44"),x=p?.46:.78,m=p?.34:.68,g=new S(new W(.14,.17,x),l);n.add(g);let y=new S(new W(.11,.28,.13),h);if(y.position.set(0,-.19,x*.25),y.rotation.x=.22,n.add(y),!p){let v=new S(new W(.11,.18,.38),h);if(v.position.set(0,-.04,x/2+.16),n.add(v),i.includes("sniper")||i.includes("marksman")){let T=new S(new j(.04,.04,.36,8),c);T.rotation.x=Math.PI/2,T.position.set(0,.15,-.05),n.add(T)}}let M=new S(new j(.035,.04,m,8),c);M.rotation.x=Math.PI/2,M.position.set(0,.03,-(x/2+m/2-.04)),n.add(M);let E=new S(new W(.08,.24,.11),c);E.position.set(0,-.18,-.08),E.rotation.x=-.15,n.add(E),n.rotation.y=.55}if(o>0||a>0){let p=new S(new rt(.16,.02,6,16),new L({color:t,emissive:t,emissiveIntensity:1.5}));p.position.set(0,.24,0),n.add(p)}return n}function py(s,e,t){let n=new _e,i=String(s?.type||""),r=String(e?.id||s?.id||"").toLowerCase(),o=r.includes("power"),a=r.includes("combat"),l=o?9741240:a?4153874:r.includes("vault")?2450411:7877903,c=new L({color:l,metalness:o?.55:.2,roughness:o?.4:.72,flatShading:!0}),h=new L({color:3359061,metalness:.4,roughness:.5,flatShading:!0}),d=new L({color:t,emissive:t,emissiveIntensity:1.3});if(i==="head")if(r.includes("mask")||r.includes("gas")){let u=new S(new It(.32,1),h);n.add(u);for(let p of[-.14,.14]){let x=new S(new j(.07,.07,.06,8),d);x.rotation.x=Math.PI/2,x.position.set(p,.06,-.28),n.add(x)}let f=new S(new j(.1,.12,.16,8),c);f.rotation.x=Math.PI/2,f.position.set(0,-.14,-.3),n.add(f)}else{let u=new S(new Oe(.36,12,8),c);n.add(u);let f=new S(new W(.42,.14,.16),d);f.position.set(0,.03,-.28),n.add(f)}else if(i==="body"){let u=new S(new j(.34,.3,.68,8),c);n.add(u);for(let p of[-.42,.42]){let x=new S(new W(.2,.22,.28),o?c:h);x.position.set(p,.22,0),n.add(x)}let f=new S(new W(.24,.14,.08),d);f.position.set(0,.12,-.32),n.add(f)}else if(i==="back"){let u=new S(new W(.5,.62,.3),c);n.add(u);let f=new S(new W(.36,.26,.12),h);f.position.set(0,-.12,-.18),n.add(f);let p=new S(new j(.1,.1,.56,8),d);p.rotation.z=Math.PI/2,p.position.set(0,.36,0),n.add(p)}else if(i==="feet")for(let u of[-.2,.2]){let f=new S(new j(.11,.13,.38,8),c);f.position.set(u,.06,.06),n.add(f);let p=new S(new W(.24,.12,.42),h);p.position.set(u,-.16,-.04),n.add(p)}else for(let u of[-.22,.22]){let f=new S(new j(.13,.15,.48,7),c);f.position.set(u,0,0),n.add(f);let p=new S(new rt(.145,.025,6,12),h);p.rotation.x=Math.PI/2,p.position.set(u,.1,0),n.add(p)}return n}function my(s,e,t){let n=new _e,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.type||"");if(i.includes("stimpack")||i.includes("radaway")||i.includes("radx")||r==="consumable"&&!i.includes("cola")&&!i.includes("water")&&!s?.raw){let l=i.includes("rad")?16096779:i.includes("buff")||i.includes("jet")?2282478:15680580,c=new S(new j(.14,.14,.56,10),new L({color:l,emissive:l,emissiveIntensity:.9,flatShading:!0}));n.add(c);let h=new S(new j(.16,.16,.1,10),new L({color:9741240,metalness:.6,roughness:.35}));h.position.y=.31,n.add(h);let d=new S(new j(.02,.02,.34,6),new L({color:14870768,metalness:.85,roughness:.2}));return d.position.y=-.42,n.add(d),n.rotation.z=-.35,n}if(i.includes("cola")||i.includes("water")||i.includes("quantum")){let l=i.includes("quantum")?3718648:i.includes("water")?6333946:14427686,c=new S(new j(.18,.22,.55,10),new L({color:l,emissive:l,emissiveIntensity:i.includes("quantum")?1.4:.45,roughness:.25}));n.add(c);let h=new S(new j(.08,.16,.26,10),new L({color:l,emissive:l,emissiveIntensity:.5,roughness:.25}));h.position.y=.38,n.add(h);let d=new S(new j(.09,.09,.06,10),new L({color:16436245,metalness:.6,roughness:.3}));return d.position.y=.52,n.add(d),n}if(r==="ammo"){let l=new S(new W(.56,.34,.36),new L({color:4153874,roughness:.7,flatShading:!0}));l.position.y=-.05,n.add(l);let c=new L({color:15381256,metalness:.75,roughness:.3});for(let h of[-.14,0,.14]){let d=new S(new j(.045,.05,.28,8),c);d.position.set(h,.24,.04),n.add(d)}return n}if(r==="weapon_mod"||r==="armor_mod"){let l=new S(new j(.32,.32,.14,8),new L({color:6583435,metalness:.7,roughness:.35,flatShading:!0}));l.rotation.x=Math.PI/2,n.add(l);let c=new S(new Oe(.14,8,8),new L({color:t,emissive:t,emissiveIntensity:1.5}));return n.add(c),n}if(r==="grenade"||i.includes("grenade")||i.includes("mine")){let l=new S(new It(.28,1),new L({color:3560212,roughness:.6,flatShading:!0}));n.add(l);let c=new S(new rt(.09,.02,6,12),new L({color:16436245,metalness:.8,roughness:.2}));return c.position.set(.14,.28,0),n.add(c),n}if(s?.raw||i.includes("steak")||i.includes("meat")||i.includes("stew")||i.includes("cake")||i.includes("roast")){let l=new S(new j(.42,.36,.08,12),new L({color:9741240,metalness:.5,roughness:.4}));l.position.y=-.18,n.add(l);let c=new S(new vn(.26,0),new L({color:s?.raw?12131356:9584654,roughness:.78,flatShading:!0}));return c.scale.set(1.25,.62,.95),c.position.y=-.02,n.add(c),n}let o=new S(new W(.52,.44,.44),new L({color:4674921,metalness:.45,roughness:.55,flatShading:!0}));n.add(o);let a=new S(new W(.55,.1,.47),new L({color:t,emissive:t,emissiveIntensity:.8}));return n.add(a),n}function Jd(s,e,t=null){ah(s);let n=dy(e,t),i=new _e;s.add(i);let r=new S(new j(.75,.88,.14,16),new L({color:465420,roughness:.7,metalness:.3,flatShading:!0}));r.position.y=-.58,i.add(r);let o=new S(new rt(.72,.022,8,24),new L({color:n,emissive:n,emissiveIntensity:1.6}));o.rotation.x=Math.PI/2,o.position.y=-.49,i.add(o);let a=String(e?.type||""),l;return a==="weapon"?l=fy(e,t,n):["head","body","arms","legs","feet","back"].includes(a)?l=py(e,t,n):l=my(e,t,n),l.position.y=.08,e?.id&&cn(`item:${e.id}`,l,{targetHeight:.92,baseY:-.34}),i.add(l),{kind:"item",turntable:i,itemMesh:l,scanRing:o}}function jd(s){ah(s);let e=new _e,t=new S(new j(1.05,1.2,.16,14),new L({color:4930086,roughness:.92,flatShading:!0}));t.position.y=-.45,e.add(t);let n=new S(new W(.95,.44,.62),new L({color:7877903,roughness:.85,flatShading:!0}));n.position.set(-.22,-.02,-.15),e.add(n);let i=new S(new j(.34,.34,.92,6,1,!1,0,Math.PI),new L({color:15197668,roughness:.9,flatShading:!0}));i.rotation.z=Math.PI/2,i.position.set(-.22,.2,-.15),e.add(i);for(let[a,l]of[[-.55,.19],[.12,.19],[-.55,-.49],[.12,-.49]]){let c=new S(new j(.18,.18,.06,10),new L({color:4528643,roughness:.85}));c.rotation.x=Math.PI/2,c.position.set(a,-.19,l),e.add(c)}let r=new S(new at(.09,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.8}));r.position.set(.32,.25,.14),e.add(r);let o=Hn(14251782,4528643);return o.position.set(.45,-.37,.22),o.rotation.y=-.35,o.scale.setScalar(.75),e.add(o),cn("poi:caravan",e,{targetHeight:1.25,baseY:-.37}),s.add(e),{kind:"caravan",itemMesh:e}}var Qd={market:{floorA:3361609,floorB:2636601,wallCol:8142632,wallAccent:3718648,plinthTop:2240560,plinthCore:1120794,skyCol:726552,ambientInt:.78,sunInt:.65,wallHeight:.98},tower:{floorA:2239805,floorB:1647152,wallCol:3359061,wallAccent:2282478,plinthTop:1581616,plinthCore:725274,skyCol:528412,ambientInt:.68,sunInt:.58,wallHeight:1.08},military:{floorA:2831938,floorB:2107699,wallCol:4674921,wallAccent:16436245,plinthTop:1976635,plinthCore:988970,skyCol:659736,ambientInt:.72,sunInt:.6,wallHeight:1.06},raider:{floorA:4008479,floorB:3088407,wallCol:7027236,wallAccent:16347926,plinthTop:2693650,plinthCore:1445129,skyCol:1444872,ambientInt:.74,sunInt:.62,wallHeight:1.02},cave:{floorA:2893345,floorB:2235673,wallCol:4932155,wallAccent:3800852,plinthTop:2038551,plinthCore:1117708,skyCol:594186,ambientInt:.62,sunInt:.48,wallHeight:1.05}};function tr(s="cave",e=1){let t=Qd[s]||Qd.cave,n=Math.max(0,Math.min(4,Number(e||1)-1));return Object.assign({},t,{ambientInt:Math.max(.45,t.ambientInt-n*.04)})}function ch(s,e="cave"){let t=new _e,n=tr(e);if(s==="v"){let i=new L({color:3359061,roughness:.6,metalness:.35,flatShading:!0}),r=new S(new W(.92,.14,.92),i);r.position.y=.07,t.add(r);let o=new S(new W(.66,.16,.66),new L({color:132631,emissive:4988309,emissiveIntensity:.4}));o.position.y=.08,t.add(o);for(let c=0;c<3;c++){let h=new S(new W(.58,.06,.16),i);h.position.set(0,.09-c*.04,-.18+c*.18),t.add(h)}let a=new L({color:16436245,roughness:.5,flatShading:!0});for(let c of[-.4,.4]){let h=new S(new j(.03,.03,.42,6),a);h.position.set(c,.25,-.35),t.add(h)}let l=new S(new Ne(.18,.36,4),new L({color:11032055,emissive:11032055,emissiveIntensity:1.5,flatShading:!0}));return l.rotation.x=Math.PI,l.position.y=.72,t.add(l),t}if(s==="E"){let i=new L({color:4674921,metalness:.4,roughness:.5,flatShading:!0});for(let a of[-.42,.42]){let l=new S(new W(.16,1.12,.24),i);l.position.set(a,.56,0),l.castShadow=!0,t.add(l)}let r=new S(new W(1.04,.2,.28),i);r.position.set(0,1.15,0),t.add(r);let o=new S(new W(.68,.96,.08),new L({color:2282478,emissive:2282478,emissiveIntensity:1.2,transparent:!0,opacity:.85}));return o.position.set(0,.52,0),t.add(o),t}if(s==="X"||s==="B"){let i=s==="B",r=new L({color:i?4674921:7877903,metalness:.45,roughness:.55,flatShading:!0}),o=new L({color:i?6583435:16436245,metalness:.65,roughness:.35,flatShading:!0}),a=new S(new W(.76,.36,.52),r);a.position.y=.18,a.castShadow=!0,t.add(a);let l=new S(new W(.78,.12,.54),o);if(i?(l.rotation.x=-1.25,l.position.set(0,.52,-.24)):l.position.set(0,.42,0),t.add(l),!i){let c=new S(new W(.14,.14,.08),new L({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.5}));c.position.set(0,.26,.27),t.add(c);let h=new S(new at(.15,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));h.position.y=.78,t.add(h)}return t}return t}function ef(s,e,t,n,i,r){if(!s||!t||!Array.isArray(t.currentMap))return;e.dungeonPulses||(e.dungeonPulses=[]),e.dungeonFlames||(e.dungeonFlames=[]);let o=String(t.dungeonType||"cave"),a=tr(o,t.dungeonLevel||1),l=t.currentMap,c=0;for(let h=2;h<i-2&&c<26;h++){let d=l[h];if(d)for(let u=2;u<n-2&&c<26;u++){let f=d[u];if(!(f==="#"||f==="^")||r&&!r(u,h)||je(u*13+7,h*19+3)<.9||!(l[h-1]?.[u]==="."||l[h+1]?.[u]==="."||d[u-1]==="."||d[u+1]==="."))continue;let g=u-n/2+.5,y=h-i/2+.5,M=new _e;if(o==="cave"){let E=new S(new at(.2,0),new L({color:3800852,emissive:3800852,emissiveIntensity:1.4,flatShading:!0}));E.scale.set(.85,1.55,.85),E.position.y=1.08,M.add(E),e.dungeonPulses.push({mesh:E,baseY:1.08,phase:u+h})}else if(o==="raider"){let E=new S(new j(.18,.2,.44,8),new L({color:8138002,roughness:.85,flatShading:!0}));E.position.y=1.15,M.add(E);let v=new S(new at(.16,0),new L({color:16486972,emissive:16347926,emissiveIntensity:1.9}));v.position.y=1.48,M.add(v),e.dungeonFlames.push({mesh:v,baseY:1.48,phase:u*.7+h})}else{let E=new S(new W(.24,.12,.24),new L({color:a.wallAccent,emissive:a.wallAccent,emissiveIntensity:1.4}));E.position.y=a.wallHeight*1.15+.08,M.add(E),e.dungeonPulses.push({mesh:E,baseY:E.position.y,phase:u+h})}M.position.set(g,0,y),s.add(M),c++}}}function tf(s,e="cave"){for(;s.children.length>0;){let h=s.children[0];s.remove(h)}let t=String(e||"cave"),n=tr(t,1),i=new _e,r=new S(new j(1.1,1.25,.22,12),new L({color:n.floorA,roughness:.9,flatShading:!0}));r.position.y=-.34,i.add(r);let o=new L({color:n.wallCol,roughness:.78,flatShading:!0});for(let h of[-.72,.72]){let d=new S(new W(.36,n.wallHeight*1.1,.36),o);d.position.set(h,n.wallHeight*1.1/2-.23,-.25),i.add(d)}let a=new S(new W(1.85,.24,.38),o);a.position.set(0,n.wallHeight*1.1-.12,-.25),i.add(a);let l=new S(new W(.95,.12,.42),new L({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.3}));l.position.set(0,n.wallHeight*1.1-.12,-.24),i.add(l);let c=ch("v",t);return c.position.set(0,-.22,.28),c.scale.setScalar(.88),i.add(c),s.add(i),{itemMesh:i,theme:n}}function nf(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function sf(s,e={}){nf(s);let t=String(e.minigameType||"hacking"),n=e.mgState||{},i=new S(new W(3.4,.18,2.2),new L({color:1976635,roughness:.85,metalness:.25,flatShading:!0}));i.position.y=-.1,i.receiveShadow=!0,s.add(i);let r={kind:"minigame",minigameType:t,updateState:null};if(t==="lockpicking"){let c=new S(new j(.72,.72,.28,16),new L({color:6583435,metalness:.65,roughness:.35,flatShading:!0}));c.rotation.x=Math.PI/2,c.position.set(0,.62,-.15),s.add(c);let h=new _e;h.position.set(0,.62,.02);let d=new S(new j(.42,.42,.16,14),new L({color:11817737,metalness:.7,roughness:.3,flatShading:!0}));d.rotation.x=Math.PI/2,h.add(d);let u=new S(new W(.08,.34,.18),new L({color:132631}));h.add(u);let f=new S(new W(.06,.65,.05),new L({color:9741240,metalness:.75,roughness:.25}));f.position.set(0,-.35,.12),h.add(f),s.add(h);let p=new _e;p.position.set(0,.62,.14);let x=new S(new j(.022,.022,.86,6),new L({color:14870768,metalness:.85,roughness:.2}));x.position.y=.38,p.add(x);let m=new S(new W(.1,.14,.04),new L({color:16436245,emissive:7421714,emissiveIntensity:.5}));return m.position.y=.8,p.add(m),s.add(p),r.lockCylinder=h,r.pinPivot=p,r.updateState=g=>{if(!g)return;let y=(Number(g.currentAngle)||0)*Math.PI/180,M=(Number(g.lockAngle)||0)*Math.PI/180;p.rotation.z=-y,h.rotation.z=-M},r.updateState(n),r}if(t==="hacking"){let c=new S(new W(1.55,1.12,.92),new L({color:3359061,roughness:.65,metalness:.3,flatShading:!0}));c.position.set(0,.56,-.15),s.add(c);let h=new L({color:339478,emissive:3800852,emissiveIntensity:.75}),d=new S(new W(1.24,.82,.06),h);d.position.set(0,.6,.3),s.add(d);let u=new S(new W(1.42,.12,.45),new L({color:4674921,roughness:.7,flatShading:!0}));u.position.set(0,.06,.55),u.rotation.x=.14,s.add(u);let f=[];for(let p=0;p<4;p++){let x=new S(new W(.14,.08,.08),new L({color:16436245,emissive:16436245,emissiveIntensity:1.3}));x.position.set(-.42+p*.28,1.18,.22),s.add(x),f.push(x)}return r.screen=d,r.attemptLeds=f,r.updateState=p=>{let x=Math.max(0,Number(p?.attempts??4));f.forEach((m,g)=>{let y=g<x;m.material.color.setHex(y?3800852:8330525),m.material.emissive.setHex(y?3800852:4524554),m.material.emissiveIntensity=y?1.4:.3})},r.updateState(n),r}if(t==="dice"){let c=new S(new W(2.6,.08,1.5),new L({color:1332013,roughness:.9}));c.position.y=.03,s.add(c);let h=[],d=new L({color:16707722,roughness:.35,metalness:.15,flatShading:!0});for(let u=0;u<3;u++){let f=new S(new W(.42,.42,.42),d);f.position.set(-.68+u*.68,.32,0),f.castShadow=!0,s.add(f),h.push(f)}return r.diceMeshes=h,r.rolling=!!n.rolling,r.updateState=u=>{if(r.rolling=!!u?.rolling,!r.rolling&&u){let f=[Number(u.d1)||1,Number(u.d2)||1,Number(u.d3)||1];h.forEach((p,x)=>{p.position.y=.32,p.rotation.set(f[x]*.7,f[x]*1.1,0)})}},r.updateState(n),r}if(t==="defusal"){let c=new S(new W(1.7,.56,.96),new L({color:8330525,metalness:.4,roughness:.55,flatShading:!0}));c.position.y=.28,s.add(c);let h=[],d=[15680580,16436245,3800852];for(let f=0;f<3;f++){let p=new S(new rt(.24,.035,6,14,Math.PI),new L({color:d[f],emissive:d[f],emissiveIntensity:.7}));p.position.set(-.48+f*.48,.56,0),s.add(p),h.push(p)}let u=new S(new Ne(.1,.3,4),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));return u.rotation.x=Math.PI,u.position.set(0,1,0),s.add(u),r.wires=h,r.cutter=u,r.updateState=f=>{let p=Number(f?.round||1);h.forEach((m,g)=>{let y=g+1<p;m.visible=!y});let x=Math.max(0,Math.min(100,Number(f?.cursor||50)));u.position.x=(x/100-.5)*1.4},r.updateState(n),r}if(t==="memory"){let c=new S(new W(1.55,.36,1.45),new L({color:1976635,roughness:.6,metalness:.4,flatShading:!0}));c.position.y=.2,c.rotation.x=.22,s.add(c);let h=[];for(let d=0;d<3;d++)for(let u=0;u<3;u++){let f=new L({color:413243,emissive:3800852,emissiveIntensity:.15,flatShading:!0}),p=new S(new W(.32,.16,.32),f);p.position.set(-.42+u*.42,.4-(d-1)*.08,-.36+d*.38),s.add(p),h.push(p)}return r.memButtons=h,r.updateState=d=>{let u=d&&typeof d.activeCell=="number"?d.activeCell:-1;h.forEach((f,p)=>{let x=p===u;f.material.color.setHex(x?3800852:413243),f.material.emissiveIntensity=x?1.8:.15,f.scale.y=x?1.4:1})},r.updateState(n),r}if(t==="wiring"){let c=new S(new W(1.9,.24,1.65),new L({color:988970,roughness:.7,metalness:.3,flatShading:!0}));c.position.y=.12,s.add(c);let h=new _e;return h.position.y=.28,s.add(h),r.cellsGroup=h,r.updateState=d=>{nf(h);let u=Array.isArray(d?.grid)?d.grid:[],f=u.length||3,p=1.35/f;for(let x=0;x<f;x++)for(let m=0;m<f;m++){let y=!!u[x]?.[m]?.powered,M=y?3800852:1467700,E=new S(new W(p*.72,.1,p*.72),new L({color:M,emissive:M,emissiveIntensity:y?1.2:.15,flatShading:!0}));E.position.set((m-(f-1)/2)*p,0,(x-(f-1)/2)*p),h.add(E)}},r.updateState(n),r}let o=new S(new j(.88,.92,.3,14),new L({color:4674921,metalness:.55,roughness:.4,flatShading:!0}));o.rotation.x=Math.PI/2,o.position.set(0,.65,-.18),s.add(o);let a=[],l=Math.max(3,Math.min(5,Number(n.digits||n.guess?.length||3)));for(let c=0;c<l;c++){let h=new S(new j(.18,.18,.14,10),new L({color:11817737,metalness:.65,roughness:.35,flatShading:!0}));h.rotation.z=Math.PI/2,h.position.set((c-(l-1)/2)*.42,.68,.08),s.add(h),a.push(h)}return r.dials=a,r.updateState=c=>{let h=Array.isArray(c?.guess)?c.guess:[],d=Number(c?.cursor??-1);a.forEach((u,f)=>{let p=Number(h[f]||0);u.rotation.x=p/10*Math.PI*2;let x=f===d;u.material.color.setHex(x?16436245:11817737),u.material.emissive.setHex(x?7421714:0),u.material.emissiveIntensity=x?.9:0})},r.updateState(n),r}var lh=class{constructor(){this.mounted=!1,this.container=null,this.renderer=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.ambientLight=null,this.sunLight=null,this.flashlight=null,this.flashTarget=null,this.campLight=null,this.hoverRing=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=null,this.wadeRing=null,this.playerGroup=null,this.radarCanvas=null,this.radarCtx=null,this._lastNavYaw=null,this.orbit={yaw:.55,pitch:.78,distance:18,targetX:0,targetZ:0},this.pointer={active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},this.raycaster=new Ir,this.groundPlane=new un(new V(0,1,0),0),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this.entityCache={animatedWaterBase:[],towerLights:[],radOrbs:[],campFlames:[],ambientBugs:[],cityRings:[],cityRadars:[],dungeonPulses:[],dungeonFlames:[],stepDust:[],ambientSparks:[],weatherPts:null,weatherKind:"",monsters:[],companions:[],wanderers:[],coopPartners:[]},this.dialogCam={active:!1,targetTx:null,targetTy:null,blend:0,savedYaw:null,savedPitch:null,savedDist:null},this._sharedGeo={},this._sharedMat={},this._boundResize=()=>this.resize(),this.holo={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,terrainGroup:null,markerGroup:null,hoverRing:null,tooltipEl:null,terrainMesh:null,playerBeacon:null,caravanPin:null,poiMeshes:[],radCloudMeshes:[],weatherBands:[],orbit:{yaw:.42,pitch:.74,distance:34,targetX:0,targetZ:0},pointer:{active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},lastSig:"",rafId:null,boundResize:()=>this.resizeWorldMap()},this.vats={mounted:!1,container:null,renderer:null,scene:null,camera:null,stageGroup:null,enemyGroup:null,beamGroup:null,ringMesh:null,scanRing:null,targetBracket:null,partMap:new Map,focusedPart:"torso",enemySig:"",hitShake:0,hitFlash:0,camKick:0,orbit:{yaw:.35,pitch:.25,distance:3.3},pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeVats()},this.sceneStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,kind:"",sig:"",anim:null,lookTarget:new V(0,.7,0),desiredLook:new V(0,.7,0),desiredOffset:new V(.3,3.8,6.6),orbitYawOffset:0,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeScene()},this.vaultStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,parts:null,startedAt:0,rafId:null,boundResize:()=>this.resizeVault()},this.previewStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,anim:null,sig:"",orbitYaw:.45,orbitPitch:.25,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizePreview()}}_getTileElevationY(e,t=!1){return t?0:e==="Y"?1.54:e==="^"?1.04:e==="h"?.58:e==="~"?-.14:e==="+"?.1:0}isMounted(){return!!(this.mounted&&this.container&&this.container.parentElement)}isWorldMapMounted(){return!!(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement)}isVatsMounted(){return!!(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement)}isSceneMounted(){return!!(this.sceneStage.mounted&&this.sceneStage.container&&this.sceneStage.container.parentElement)}isVaultMounted(){return!!(this.vaultStage.mounted&&this.vaultStage.container&&this.vaultStage.container.parentElement)}_ensureSharedAssets(){if(this._sharedGeo.box1)return;let e=Id();this._sharedGeo=e.geo,this._sharedMat=e.mat}mount(){if(typeof document>"u")return!1;let e=document.getElementById("map-view");if(!e)return!1;if(this.mounted&&this.container&&this.container.parentElement===e)return this.container.classList.remove("hidden"),this.resize(),!0;this._ensureSharedAssets(),this.unmount(!0);let t=document.createElement("div");t.id="world3d-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none";let n;try{n=new Di({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(P){throw new Error("WebGLRenderer init failed: "+(P&&P.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Xn,n.outputColorSpace=gt,n.domElement.id="world3d-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("button");i.id="world3d-radar-btn",i.type="button",i.className="no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400",i.title="Weltkarte öffnen";let r=document.createElement("canvas");r.id="world3d-radar-canvas",r.width=152,r.height=152,r.className="block w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",i.appendChild(r),i.onclick=()=>{typeof UI<"u"&&typeof UI.switchView=="function"&&UI.switchView("worldmap")},t.appendChild(i);let o=document.createElement("div");o.className="hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap",o.textContent="Ziehen: Kamera drehen · Scrollen: Zoom · Klick: Laufen",t.appendChild(o),e.insertBefore(t,e.firstChild);let a=new Bn;a.background=new Te(1451037),a.fog=new ci(1451037,.015);let l=new _t(44,1,.3,180),c=new Wn(14680036,2499099,1.05);a.add(c);let h=new on(16774358,1.35);h.position.set(-18,28,-14),h.castShadow=!0,h.shadow.mapSize.width=1024,h.shadow.mapSize.height=1024,h.shadow.camera.near=2,h.shadow.camera.far=90;let d=28;h.shadow.camera.left=-d,h.shadow.camera.right=d,h.shadow.camera.top=d,h.shadow.camera.bottom=-d,h.shadow.bias=-5e-4,a.add(h);let u=new ji(16775620,0,15,Math.PI/4,.46,1.15),f=new ut;a.add(f),u.target=f,a.add(u);let p=new Zt(16486972,0,10,1.5);a.add(p);let x=new _e,m=new _e,g=new _e;a.add(x),a.add(m),a.add(g);let y=new S(this._sharedGeo.ring,this._sharedMat.hover);y.rotation.x=-Math.PI/2,y.position.y=.06,y.visible=!1,a.add(y);let M=new _e;a.add(M);let E=new _e,v=new L({color:3800852,emissive:3800852,emissiveIntensity:1.5,roughness:.25}),T=new S(new Ne(.16,.34,6),v);T.rotation.x=-Math.PI/2,T.position.z=-.18,E.add(T);let _=new S(new W(.08,.06,.26),v);_.position.z=.05,E.add(_),E.visible=!1,a.add(E);let w=new S(new wn(.28,.42,20),new Ye({color:12248829,side:wt,transparent:!0,opacity:.72}));return w.rotation.x=-Math.PI/2,w.visible=!1,a.add(w),this.container=t,this.renderer=n,this.scene=a,this.camera=l,this.ambientLight=c,this.sunLight=h,this.flashlight=u,this.flashTarget=f,this.campLight=p,this.staticGroup=x,this.dynamicGroup=m,this.fxGroup=g,this.hoverRing=y,this.pathGroup=M,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=E,this.wadeRing=w,this.radarCanvas=r,this.radarCtx=r.getContext("2d"),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this._lastNavYaw=null,this.mounted=!0,this._bindCanvasInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._boundResize),this.resize(),!0}unmount(e=!1){if(typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._boundResize),this.mounted=!1,this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}if(this.container&&this.container.id==="world3d-stage"&&this.container.parentElement&&this.container.parentElement.removeChild(this.container),this.container=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.playerGroup=null,this.waterMesh=null,this.navArrowGroup=null,this.wadeRing=null,this.campLight=null,this.entityCache.weatherPts=null,this.entityCache.weatherKind="",this.entityCache.ambientBugs=[],this.entityCache.stepDust=[],this.entityCache.ambientSparks=[],this.radarCanvas=null,this.radarCtx=null,this.lastStaticSig="",this.lastDynamicSig="",!e&&typeof document<"u"){let t=document.getElementById("map-tile-tooltip");t&&t.classList.add("hidden")}}resize(){if(!this.renderer||!this.camera||!this.container)return;let e=this.container.clientWidth||800,t=this.container.clientHeight||600;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}zoom(e){let t=Math.max(8,Math.min(34,this.orbit.distance-(Number(e)||0)*14));return this.orbit.distance=t,t}resetZoom(){return this.orbit.distance=18,this.orbit.yaw=.55,this.orbit.pitch=.78,18}_screenToMapTile(e,t){if(!this.renderer||!this.camera||typeof Game>"u"||!Game.state||!Game.state.currentMap)return null;let n=this.renderer.domElement.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;let i=new Be((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);let r=Game.MAP_W||50,o=Game.MAP_H||50,a=[];if(this.rockHighMesh&&a.push(this.rockHighMesh),this.rockLowMesh&&a.push(this.rockLowMesh),this.hillMesh&&a.push(this.hillMesh),this.waterMesh&&a.push(this.waterMesh),this.floorMesh&&a.push(this.floorMesh),a.length>0&&typeof this.raycaster.intersectObjects=="function"){let d=this.raycaster.intersectObjects(a,!1);if(d&&d.length>0){let u=d[0].point,f=Math.floor(u.x+r/2),p=Math.floor(u.z+o/2);if(f>=0&&f<r&&p>=0&&p<o)return{x:f,y:p}}}let l=new V;if(!this.raycaster.ray.intersectPlane(this.groundPlane,l))return null;let c=Math.floor(l.x+r/2),h=Math.floor(l.z+o/2);return c<0||c>=r||h<0||h>=o?null:{x:c,y:h}}_bindCanvasInput(e){e.addEventListener("wheel",n=>{if(!this.isMounted())return;n.preventDefault();let i=n.deltaY<0?.14:-.14;this.zoom(i)},{passive:!1}),e.addEventListener("pointerdown",n=>{if(!(!this.isMounted()||n.button===2)){if(this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let i=[...this.pointer.active.values()];this.pointer.pinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y),this.pointer.dragging=!0;return}this.pointer.down=!0,this.pointer.dragging=!1,this.pointer.startX=n.clientX,this.pointer.startY=n.clientY,this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY}}),e.addEventListener("pointermove",n=>{if(!this.isMounted())return;if(this.pointer.active.has(n.pointerId)&&this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let d=[...this.pointer.active.values()],u=Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y);if(this.pointer.pinchDist>0){let f=(u-this.pointer.pinchDist)*.008;this.zoom(f)}this.pointer.pinchDist=u,this.pointer.dragging=!0;return}if(this.pointer.down){let d=n.clientX-this.pointer.lastX,u=n.clientY-this.pointer.lastY;Math.hypot(n.clientX-this.pointer.startX,n.clientY-this.pointer.startY)>5&&(this.pointer.dragging=!0),this.pointer.dragging&&(this.orbit.yaw-=d*.008,this.orbit.pitch=Math.max(.38,Math.min(1.26,this.orbit.pitch+u*.006))),this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY;return}let i=this._screenToMapTile(n.clientX,n.clientY),r=document.getElementById("map-tile-tooltip");if(!i){this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1),r&&r.classList.add("hidden");return}this._hoverPathTile={x:i.x,y:i.y};let o=Game.MAP_W||50,a=Game.MAP_H||50,l=Game.state?.currentMap?.[i.y],c=l&&l[i.x],h=(Game.state?.dungeonLevel||0)>0;if(this.hoverRing){let d=this._getTileElevationY(c,h)+.06;if(this.hoverRing.position.set(i.x-o/2+.5,d,i.y-a/2+.5),this.hoverRing.material&&this.hoverRing.material.color){let u=c==="M"?15680580:["C","N","W","D","U","V","O","R","T","B","K","A","L","I","J"].includes(c)?16436245:c==="~"?3718648:c==="#"||c==="Y"?9741240:3800852;this.hoverRing.material.color.setHex(u)}this.hoverRing.visible=!0}if(typeof UI<"u"&&typeof UI._describeMapTile=="function"){let d=UI._describeMapTile(i.x,i.y);d&&d.label&&r?(r.textContent=d.label,r.classList.remove("hidden")):r&&r.classList.add("hidden")}});let t=n=>{if(this.pointer.active.delete(n.pointerId),this.pointer.active.size>0){this.pointer.pinchDist=0;return}if(!this.pointer.down)return;let i=this.pointer.dragging;if(this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,!i&&n.type==="pointerup"&&typeof UI<"u"&&typeof UI._startSectorAutoWalk=="function"){let r=this._screenToMapTile(n.clientX,n.clientY);r&&UI._startSectorAutoWalk(r.x,r.y)}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1);let n=document.getElementById("map-tile-tooltip");n&&n.classList.add("hidden")})}_clearGroup(e){if(e)for(;e.children.length>0;){let t=e.children.pop();e.remove(t)}}_computeStaticSignature(e){let t=e.state,n=t.sector?`${t.sector.x},${t.sector.y}`:"0,0",i=t.inCityHub?String(t.inCityHub):"",r=i?`city:${i}`:t.dungeonLevel>0?`d:${t.dungeonLevel}`:`s:${n}`,o=t.explored&&t.explored[r]?String(t.explored[r]):"",a=`${o.length}:${o.slice(-16)}`,l=!i&&typeof window<"u"&&window.TerrainSystem&&!(t.dungeonLevel>0)?window.TerrainSystem.getSectorEvents(t).map(h=>`${h.type}:${h.x},${h.y}:${h.triggered?1:0}`).join("|"):"",c=Ad(t.currentMap);return`${i}|${n}|${t.dungeonLevel||0}|${t.dungeonType||""}|${t.currentBiome||""}|${a}|${c}|${l}`}_buildStaticTerrain(e){this._clearGroup(this.staticGroup),this.entityCache.towerLights=[],this.entityCache.animatedWaterBase=[],this.entityCache.ambientBugs=[],this.entityCache.cityRings=[],this.entityCache.cityRadars=[],this.entityCache.dungeonPulses=[],this.entityCache.dungeonFlames=[],this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null;let t=e.state,n=t.currentMap,i=e.MAP_W||50,r=e.MAP_H||50,o=t.currentBiome||"wasteland",a=os(o),l=(t.dungeonLevel||0)>0,c=l?tr(t.dungeonType,t.dungeonLevel):null,h=!!t.inCityHub,d=new S(new W(i+1.2,.9,r+1.2),new L({color:c?c.plinthTop:a.plinth,roughness:.92,flatShading:!0}));d.position.set(0,-.95,0),d.receiveShadow=!0,this.staticGroup.add(d);let u=new S(new j(i*.62,i*.34,4.2,8),new L({color:c?c.plinthCore:2366743,roughness:.98,flatShading:!0}));if(u.rotation.y=Math.PI/8,u.position.set(0,-3.5,0),this.staticGroup.add(u),!l){let O=[{x:-34,y:2.2,z:-26,s:2.6},{x:35,y:3.4,z:-22,s:2.1},{x:32,y:1.6,z:29,s:1.9}];for(let A of O){let F=new _e,z=new S(new Ne(A.s,A.s*1.4,6),new L({color:a.plinth,roughness:.95,flatShading:!0}));z.rotation.x=Math.PI,F.add(z);let ee=new S(new j(A.s*.98,A.s*.98,.4,6),new L({color:a.hill,roughness:.9,flatShading:!0}));ee.position.y=A.s*.7,F.add(ee);let xe=new S(this._sharedGeo.pineLow,new L({color:a.tree,roughness:.85,flatShading:!0}));xe.position.y=A.s*1.15,F.add(xe),F.position.set(A.x,A.y,A.z),this.staticGroup.add(F)}}let f=h?`city:${t.inCityHub}`:l?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",p=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[f]?window.ExploredCodec.decodeGrid(t.explored[f],i*r):null,x=[],m=[],g=[],y=[],M=[],E=[],v=[],T=[],_=[],w=[],P=[],C=[],D=[],U=[];for(let O=0;O<r;O++){let A=n[O];if(A)for(let F=0;F<i;F++){let z=F-i/2+.5,ee=O-r/2+.5;if(!Js(t,F,O,i,r,p)){g.push({x:z,z:ee});continue}let Z=A[F];if(Z==="~"||Z==="b"||Z==="p"){M.push({x:z,z:ee,isDeep:Z==="~"}),je(F*11,O*13)>.91&&U.length<18&&U.push({x:z,y:.35,z:ee,flyer:!0});continue}if(Z==="+"){M.push({x:z,z:ee,isDeep:!0}),E.push({x:z,z:ee});continue}if(Z==="h"&&!l){m.push({x:z,z:ee,tx:F,ty:O});let oe=je(F+3,O+7);oe>.84&&P.push({x:z+(oe-.88)*2.5,z:ee+(je(O,F)-.5)*.4,y:.62,tx:F,ty:O});continue}if(x.push({x:z,z:ee,tx:F,ty:O}),Z==="."||Z==='"'||Z==="_"){let oe=je(F*3+1,O*5+2);oe>.88?P.push({x:z+(oe-.92)*3,z:ee+(je(O,F)-.5)*.5,y:.05,tx:F,ty:O}):oe<.09&&o!=="city"&&!l?C.push({x:z+(je(F,O)-.5)*.45,z:ee+(oe-.04)*4,y:.12,tx:F,ty:O}):oe>.48&&oe<.505&&U.length<18&&U.push({x:z,y:.06,z:ee,flyer:o==="swamp"||o==="jungle"})}Z==="="?y.push({x:z,z:ee}):Z==="#"||l&&Z==="^"?v.push({x:z,z:ee,tx:F,ty:O}):Z==="^"?T.push({x:z,z:ee,tx:F,ty:O}):Z==="Y"?_.push({x:z,z:ee,tx:F,ty:O}):Z==="t"?w.push({x:z,z:ee,tx:F,ty:O}):["V","C","O","Z","G","S","H","A","R","K","N","X","B","!","v","E"].includes(Z)&&D.push({ch:Z,x:z,z:ee,tx:F,ty:O})}}let B=new ut,H=new Te,I=(O,A,F,z,ee=!1,xe=!0)=>{if(!O.length)return null;let Z=new hi(A,F,O.length);Z.castShadow=ee,Z.receiveShadow=xe;for(let oe=0;oe<O.length;oe++)z(O[oe],B,H,oe),B.updateMatrix(),Z.setMatrixAt(oe,B.matrix);return Z.instanceMatrix.needsUpdate=!0,this.staticGroup.add(Z),Z};if(x.length){let O=new L({color:16777215,roughness:l?.82:.94,flatShading:!0}),A=new hi(this._sharedGeo.box1,O,x.length);A.receiveShadow=!0;for(let F=0;F<x.length;F++){let z=x[F],ee=je(z.tx,z.ty);B.position.set(z.x,-.25,z.z),B.scale.set(1,.5,1),B.rotation.set(0,0,0),B.updateMatrix(),A.setMatrixAt(F,B.matrix),c?H.setHex(ee>.5?c.floorA:c.floorB):H.setHex(ee>.5?a.floor:a.floorAlt),A.setColorAt(F,H)}A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,this.floorMesh=A,this.staticGroup.add(A)}if(m.length){let O=new L({color:a.hill,roughness:.88,flatShading:!0});this.hillMesh=I(m,this._sharedGeo.hillTop,O,(A,F)=>{F.position.set(A.x,.28,A.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0)}if(I(g,this._sharedGeo.box1,this._sharedMat.fogTile,(O,A)=>{A.position.set(O.x,-.32,O.z),A.scale.set(1,.36,1),A.rotation.set(0,0,0)},!1,!1),I(y,this._sharedGeo.roadFlat,this._sharedMat.road,(O,A)=>{A.position.set(O.x,.03,O.z),A.scale.set(1,1,1),A.rotation.set(0,0,0)},!1,!0),I(E,this._sharedGeo.bridgeDeck,this._sharedMat.bridge,(O,A)=>{A.position.set(O.x,.02,O.z),A.scale.set(1,1,1),A.rotation.set(0,0,0)},!0,!0),I(P,this._sharedGeo.pebble,this._sharedMat.pebble,(O,A)=>{let F=.7+je(O.tx,O.ty)*.7;A.position.set(O.x,O.y,O.z),A.scale.set(F,F*.65,F),A.rotation.set(je(O.tx,1),je(1,O.ty)*3,0)},!0,!0),C.length){let O=new L({color:a.tree,roughness:.9,flatShading:!0});I(C,this._sharedGeo.bush,O,(A,F)=>{let z=.8+je(A.tx,A.ty)*.6;F.position.set(A.x,A.y,A.z),F.scale.set(z,z*.85,z),F.rotation.set(0,je(A.ty,A.tx)*3,0)},!0,!0)}if(M.length){let O=new hi(this._sharedGeo.waterTile,this._sharedMat.water,M.length);O.receiveShadow=!0;for(let A=0;A<M.length;A++){let F=M[A];B.position.set(F.x,F.isDeep?-.22:-.18,F.z),B.scale.set(1,1,1),B.rotation.set(0,0,0),B.updateMatrix(),O.setMatrixAt(A,B.matrix),this.entityCache.animatedWaterBase.push({i:A,x:F.x,z:F.z,baseY:F.isDeep?-.22:-.18})}O.instanceMatrix.needsUpdate=!0,this.waterMesh=O,this.staticGroup.add(O)}let X=c?new L({color:c.wallCol,roughness:.78,flatShading:!0}):this._sharedMat.wall;I(v,this._sharedGeo.wallBlock,X,(O,A)=>{let F=c?c.wallHeight*(.92+je(O.tx,O.ty)*.16):.8+je(O.tx,O.ty)*.65;A.position.set(O.x,1.35*F/2,O.z),A.scale.set(1,F,1),A.rotation.set(0,0,0)},!0,!0);let Y=new L({color:a.rock,roughness:.9,flatShading:!0});if(this.rockLowMesh=I(T,this._sharedGeo.rockPass,Y,(O,A)=>{A.position.set(O.x,.52,O.z),A.scale.set(1,1,1),A.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!0,!0),this.rockHighMesh=I(_,this._sharedGeo.rockPeak,Y,(O,A)=>{A.position.set(O.x,.77,O.z),A.scale.set(1,1,1),A.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!0,!0),_.length&&I(_,this._sharedGeo.pineHigh,this._sharedMat.snowCap,(O,A)=>{A.position.set(O.x-.16,1.62,O.z-.14),A.scale.set(.55,.48,.55),A.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!1,!0),w.length){let O=new L({color:a.tree,roughness:.85,flatShading:!0});if(o==="desert"){I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.45,A.z),F.scale.set(.8,1.9,.8),F.rotation.set(.08,je(A.tx,A.ty)*Math.PI,0)},!0,!0);for(let A=0;A<4;A++){let F=A*Math.PI/2;I(w,this._sharedGeo.palmLeaf,O,(z,ee)=>{let xe=je(z.tx,z.ty)*Math.PI+F;ee.position.set(z.x+Math.sin(xe)*.24,.92,z.z+Math.cos(xe)*.24),ee.scale.set(1,1,.4),ee.rotation.set(.95,xe,0)},!0,!0)}}else o==="wasteland"||o==="city"?(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.36,A.z),F.scale.set(1.1,1.5,1.1),F.rotation.set(.12,je(A.tx,A.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.canopyRound,O,(A,F)=>{let z=.72+je(A.tx,A.ty)*.3;F.position.set(A.x,.85,A.z),F.scale.set(z,z*.7,z),F.rotation.set(0,je(A.tx,A.ty)*Math.PI,0)},!0,!0)):o==="jungle"||o==="swamp"?(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.32,A.z),F.scale.set(1.2,1.35,1.2),F.rotation.set(0,0,0)},!0,!0),I(w,this._sharedGeo.canopyRound,O,(A,F)=>{let z=1+je(A.tx,A.ty)*.3;F.position.set(A.x,.82,A.z),F.scale.set(z*1.1,z*.8,z*1.1),F.rotation.set(0,je(A.tx,A.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.canopyRound,O,(A,F)=>{let z=.68+je(A.ty,A.tx)*.25;F.position.set(A.x+.12,1.15,A.z-.1),F.scale.set(z,z*.8,z),F.rotation.set(0,0,0)},!0,!0)):(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.24,A.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0),I(w,this._sharedGeo.pineLow,O,(A,F)=>{let z=.9+je(A.tx,A.ty)*.35;F.position.set(A.x,.68,A.z),F.scale.set(z,z,z),F.rotation.set(0,je(A.tx,A.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.pineHigh,O,(A,F)=>{let z=.88+je(A.tx,A.ty)*.35;F.position.set(A.x,1.08,A.z),F.scale.set(z,z,z),F.rotation.set(0,je(A.ty,A.tx)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.pineHigh,O,(A,F)=>{let z=.62+je(A.tx,A.ty)*.2;F.position.set(A.x,1.42,A.z),F.scale.set(z,z,z),F.rotation.set(0,je(A.tx,A.ty)*Math.PI,0)},!0,!0))}for(let O of D){let A=l&&["v","E","X","B"].includes(O.ch)?ch(O.ch,t.dungeonType):this._createPoiProp(O.ch);A.position.set(O.x,0,O.z),this.staticGroup.add(A)}if(h&&$d(this.staticGroup,this.entityCache,t,i,r,(O,A)=>Js(t,O,A,i,r,p)),l&&ef(this.staticGroup,this.entityCache,t,i,r,(O,A)=>Js(t,O,A,i,r,p)),!l&&!h&&typeof window<"u"&&window.TerrainSystem){let O=window.TerrainSystem.getSectorEvents(t);for(let A of O){if(!A||!Js(t,A.x,A.y,i,r,p)||A.type==="buried_cache"&&A.triggered)continue;let F=A.x-i/2+.5,z=A.y-r/2+.5,ee=n[A.y]&&n[A.y][A.x]==="h"?.58:0;if(A.type==="radio_tower"){let xe=new _e,Z=new S(new j(.05,.14,2.2,6),new L({color:9741240,metalness:.4,roughness:.5,flatShading:!0}));Z.position.y=1.1,Z.castShadow=!0,xe.add(Z);let oe=new S(new W(.6,.08,.14),new L({color:6583435,roughness:.6}));oe.position.y=1.65,xe.add(oe);let ve=A.triggered?3800852:2282478,Pe=new S(this._sharedGeo.beacon,new L({color:ve,emissive:ve,emissiveIntensity:1.4,roughness:.2}));Pe.position.y=2.3,xe.add(Pe),this.entityCache.towerLights.push({mesh:Pe,baseY:2.3,phase:A.x+A.y}),xe.position.set(F,ee,z),this.staticGroup.add(xe)}else if(A.type==="buried_cache"){let xe=new _e,Z=new S(this._sharedGeo.crate,new L({color:10576391,emissive:4333574,emissiveIntensity:.4,roughness:.8,flatShading:!0}));Z.position.y=.2,Z.rotation.y=.35,Z.castShadow=!0,xe.add(Z);let oe=new S(this._sharedGeo.beacon,new L({color:16436245,emissive:16436245,emissiveIntensity:1.1}));oe.scale.setScalar(.55),oe.position.y=.62,xe.add(oe),xe.position.set(F,ee,z),this.staticGroup.add(xe)}}}if(!l)for(let O=0;O<U.length;O++){let A=U[O],F=new _e;if(A.flyer){let z=new S(new W(.06,.05,.09),new L({color:8702998,emissive:3800852,emissiveIntensity:1.1}));F.add(z)}else{let z=new S(new W(.11,.06,.14),new L({color:7421714,roughness:.5,metalness:.2,flatShading:!0}));F.add(z);let ee=new S(new W(.09,.02,.05),new L({color:3800852,emissive:3800852,emissiveIntensity:.6}));ee.position.z=-.09,F.add(ee)}F.position.set(A.x,A.y,A.z),this.staticGroup.add(F),this.entityCache.ambientBugs.push({mesh:F,cx:A.x,cy:A.y,cz:A.z,flyer:A.flyer,phase:O*1.7})}}_createPoiProp(e){let t=new _e;if(e==="V"){let l=new S(new W(.95,.95,.95),new L({color:4674921,roughness:.65,metalness:.2,flatShading:!0}));l.position.y=.48,l.castShadow=!0,t.add(l);let c=new S(new j(.38,.38,.14,10),new L({color:15381256,emissive:7421714,emissiveIntensity:.5,roughness:.4,flatShading:!0}));c.rotation.x=Math.PI/2,c.position.set(0,.5,.46),t.add(c);let h=new S(new W(.24,.08,.08),new L({color:3800852,emissive:3800852,emissiveIntensity:1.4}));return h.position.set(0,.92,.44),t.add(h),t}if(e==="X"||e==="B"){let l=e==="B"?16096779:9584654,c=new S(this._sharedGeo.crate,new L({color:l,roughness:.75,flatShading:!0}));return c.position.y=.22,c.castShadow=!0,t.add(c),t}if(e==="!"||e==="v"||e==="E"){let l=e==="E"?2282478:e==="v"?11032055:16436245,c=new S(this._sharedGeo.beacon,new L({color:l,emissive:l,emissiveIntensity:1,flatShading:!0}));return c.position.y=.55,t.add(c),t}if(e==="N"){let l=new S(new W(.84,.36,.54),new L({color:7877903,roughness:.85,flatShading:!0}));l.position.set(-.08,.3,-.08),l.castShadow=!0,t.add(l);let c=new S(new j(.28,.28,.8,6,1,!1,0,Math.PI),new L({color:15197668,roughness:.9,flatShading:!0}));c.rotation.z=Math.PI/2,c.position.set(-.08,.48,-.08),c.castShadow=!0,t.add(c);for(let[u,f]of[[-.36,.2],[.2,.2],[-.36,-.36],[.2,-.36]]){let p=new S(new j(.15,.15,.05,8),new L({color:4528643,roughness:.85}));p.rotation.x=Math.PI/2,p.position.set(u,.15,f),t.add(p)}let h=new S(new at(.08,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.8}));h.position.set(.38,.54,.14),t.add(h);let d=Hn(14251782,4528643);return d.position.set(.32,0,.3),d.scale.setScalar(.86),t.add(d),cn("poi:caravan",t,{targetHeight:1.45,baseY:0}),t}let n=e==="O"?959977:e==="Z"?9741240:6583435,i=new S(new W(.86,.98,.86),new L({color:n,roughness:.78,flatShading:!0}));i.position.y=.49,i.castShadow=!0,t.add(i);let r=new L({color:16707722,emissive:16498468,emissiveIntensity:.9});for(let[l,c]of[[-.2,.44],[.2,.44],[-.2,-.44],[.2,-.44]]){let h=new S(new W(.16,.2,.04),r);h.position.set(l,.54,c),t.add(h)}let o=new S(new Ne(.68,.55,4),new L({color:3359061,roughness:.85,flatShading:!0}));o.rotation.y=Math.PI/4,o.position.y=1.24,o.castShadow=!0,t.add(o);let a=new S(this._sharedGeo.beacon,new L({color:16707722,emissive:16436245,emissiveIntensity:1.1}));return a.scale.setScalar(.5),a.position.y=1.66,t.add(a),t}_buildPlayerGroup(e){return ls(e)}_buildCompanionGroup(e){return hs(e)}_buildMonsterGroup(e,t){return kd(e,t)}_buildWandererGroup(e,t){return Hn(e,t)}_syncDynamicEntities(e){let t=e.state,n=e.MAP_W||50,i=e.MAP_H||50,r=t.currentMap||[],o=(t.dungeonLevel||0)>0,a=!!t.inCityHub,l=a?`city:${t.inCityHub}`:o?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",c=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[l]?window.ExploredCodec.decodeGrid(t.explored[l],n*i):null,h=[],d=[];for(let v=0;v<i;v++){let T=r[v];if(T)for(let _=0;_<n;_++){let w=T[_];w!=="M"&&w!=="W"||Js(t,_,v,n,i,c)&&(w==="M"?h.push({x:_,y:v}):d.push({x:_,y:v}))}}let u=!a&&typeof e.radWolkenImSektor=="function"?e.radWolkenImSektor():!a&&Array.isArray(t.radClouds)?t.radClouds.filter(v=>v&&v.sektor&&t.sector&&v.sektor.x===t.sector.x&&v.sektor.y===t.sector.y):[],f=!!(!o&&!a&&t.camp&&t.camp.sector&&t.sector&&t.camp.sector.x===t.sector.x&&t.camp.sector.y===t.sector.y),p=t?.equip?.body?.id||t?.equip?.armor?.id||"",x=t?.equip?.head?.id||"",m=t?.equip?.weapon?.id||"",g=t?.companion?.id||"",y=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPosition=="function"?window.CoopSession.getPartnerPosition():null,M=y&&Number.isInteger(y.x)?`${y.x},${y.y}`:"",E=`${p}|${x}|${m}|${g}|${M}|${f?`${t.camp.x},${t.camp.y}`:""}|M:${h.map(v=>`${v.x},${v.y}`).join(";")}|W:${d.map(v=>`${v.x},${v.y}`).join(";")}|C:${u.map(v=>`${v.x},${v.y},${v.radius}`).join(";")}`;if(!(E===this.lastDynamicSig&&this.playerGroup)){if(this.lastDynamicSig=E,this._clearGroup(this.dynamicGroup),this.entityCache.radOrbs=[],this.entityCache.campFlames=[],this.entityCache.monsters=[],this.playerGroup=this._buildPlayerGroup(t),this.dynamicGroup.add(this.playerGroup),t.companion&&t.companion.id){let v=this._buildCompanionGroup(t.companion);this.dynamicGroup.add(v),this.entityCache.companions=[v]}else this.entityCache.companions=[];if(y&&Number.isInteger(y.x)&&Number.isInteger(y.y)){let v=Hn(440020,947344),T=new S(new rt(.24,.025,6,16),new L({color:2282478,emissive:2282478,emissiveIntensity:1.6}));T.rotation.x=Math.PI/2,T.position.y=1.05,v.add(T);let _=this._getTileElevationY(r[y.y]&&r[y.y][y.x],o);v.position.set(y.x-n/2+.5,_,y.y-i/2+.5),this.dynamicGroup.add(v)}for(let v of h){let T=this._buildMonsterGroup(v.x,v.y),_=this._getTileElevationY(r[v.y]&&r[v.y][v.x],o);T.position.set(v.x-n/2+.5,_,v.y-i/2+.5),this.dynamicGroup.add(T),this.entityCache.monsters.push({group:T,baseY:_,x:v.x-n/2+.5,z:v.y-i/2+.5,phase:v.x*1.3+v.y})}for(let v of d){let T=this._buildWandererGroup(),_=this._getTileElevationY(r[v.y]&&r[v.y][v.x],o);T.position.set(v.x-n/2+.5,_,v.y-i/2+.5),this.dynamicGroup.add(T)}if(f){let v=new _e,T=new S(new Ne(.55,.65,4),new L({color:11817737,roughness:.85,flatShading:!0}));T.rotation.y=Math.PI/4,T.position.y=.33,T.castShadow=!0,v.add(T);let _=new S(new at(.16,0),new L({color:16486972,emissive:16347926,emissiveIntensity:1.8}));_.position.set(.42,.22,.36),v.add(_),this.entityCache.campFlames.push(_);let w=this._getTileElevationY(r[t.camp.y]&&r[t.camp.y][t.camp.x],o),P=t.camp.x-n/2+.5,C=t.camp.y-i/2+.5;v.position.set(P,w,C),this.dynamicGroup.add(v),this.campLight&&(this.campLight.position.set(P+.42,w+.65,C+.36),this.campLight.intensity=2.4)}else this.campLight&&(this.campLight.intensity=0);for(let v of u){let T=Math.max(1.2,Number(v.radius)||2.5),_=new S(this._sharedGeo.orb,new L({color:8702998,emissive:3800852,emissiveIntensity:.75,transparent:!0,opacity:.26,roughness:.2,depthWrite:!1}));_.scale.set(T*1.5,T*.75,T*1.5),_.position.set(v.x-n/2+.5,.45,v.y-i/2+.5),this.dynamicGroup.add(_),this.entityCache.radOrbs.push({mesh:_,baseScale:T,phase:v.x+v.y})}}}_syncWeatherParticles(e,t){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){this.entityCache.weatherPts&&(this._clearGroup(this.fxGroup),this.entityCache.weatherPts=null,this.entityCache.stepDust=[]);return}let i=e&&e.kind?e.kind:"clear";if(!this.entityCache.weatherPts||this.entityCache.weatherKind!==i){this._clearGroup(this.fxGroup),this.entityCache.stepDust=[];let o=160,a=new Float32Array(o*3);for(let d=0;d<o;d++)a[d*3]=(je(d,1)-.5)*46,a[d*3+1]=.6+je(d,2)*8.5,a[d*3+2]=(je(d,3)-.5)*46;let l=new Et;typeof l.setAttribute=="function"&&l.setAttribute("position",new Ct(a,3));let c=new Li({color:Cd(i),size:i==="rain"?.14:.2,transparent:!0,opacity:i==="clear"?.35:.75}),h=new $i(l,c);this.fxGroup.add(h),this.entityCache.weatherPts=h,this.entityCache.weatherKind=i}let r=this.entityCache.weatherPts;if(r&&r.geometry&&r.geometry.attributes&&r.geometry.attributes.position){let o=r.geometry.attributes.position.array,a=i==="rain"?.16:i==="radstorm"?.08:.02,l=i==="sandstorm"?.12:.015;for(let c=0;c<o.length;c+=3)o[c]+=l,o[c+1]-=a,o[c]>23&&(o[c]=-23),o[c+1]<.3&&(o[c+1]=9);r.geometry.attributes.position.needsUpdate=!0,i==="clear"&&(r.rotation.y=t*8e-5)}}_updateStepDust(e,t,n,i){if(!this.fxGroup)return;let r=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"));if(i&&r&&this.entityCache.stepDust.length<14){let o=new S(new vn(.08,0),new Ye({color:10741301,transparent:!0,opacity:.55}));o.position.set(e+(Math.random()-.5)*.25,t+.08,n+(Math.random()-.5)*.25),this.fxGroup.add(o),this.entityCache.stepDust.push({mesh:o,life:1})}for(let o=this.entityCache.stepDust.length-1;o>=0;o--){let a=this.entityCache.stepDust[o];a.life-=.06,a.mesh.position.y+=.014,a.mesh.scale.setScalar(1+(1-a.life)*.8),a.mesh.material&&(a.mesh.material.opacity=Math.max(0,a.life*.55)),a.life<=0&&(this.fxGroup.remove(a.mesh),this.entityCache.stepDust.splice(o,1))}}_updateAmbientSparks(e){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){for(let n of this.entityCache.ambientSparks)this.fxGroup.remove(n.mesh);this.entityCache.ambientSparks=[];return}if(this.entityCache.ambientSparks.length<18){if(this.entityCache.campFlames.length&&this.campLight&&this.campLight.intensity>0&&e%3===0){let n=new S(new at(.045,0),new Ye({color:16486972,transparent:!0,opacity:.9}));n.position.set(this.campLight.position.x+(Math.random()-.5)*.24,this.campLight.position.y-.25,this.campLight.position.z+(Math.random()-.5)*.24),this.fxGroup.add(n),this.entityCache.ambientSparks.push({mesh:n,life:1,vy:.032,drift:(Math.random()-.5)*.01})}else if(this.entityCache.radOrbs.length&&e%5===0){let n=this.entityCache.radOrbs[Math.floor(Math.random()*this.entityCache.radOrbs.length)];if(n&&n.mesh){let i=new S(new at(.055,0),new Ye({color:3800852,transparent:!0,opacity:.78})),r=n.baseScale*.75;i.position.set(n.mesh.position.x+(Math.random()-.5)*r,.28+Math.random()*.4,n.mesh.position.z+(Math.random()-.5)*r),this.fxGroup.add(i),this.entityCache.ambientSparks.push({mesh:i,life:1,vy:.018,drift:(Math.random()-.5)*.015})}}}for(let n=this.entityCache.ambientSparks.length-1;n>=0;n--){let i=this.entityCache.ambientSparks[n];i.life-=.035,i.mesh.position.y+=i.vy,i.mesh.position.x+=i.drift,i.mesh.rotation.y+=.08,i.mesh.material&&(i.mesh.material.opacity=Math.max(0,i.life*.85)),i.life<=0&&(this.fxGroup.remove(i.mesh),this.entityCache.ambientSparks.splice(n,1))}}_updateAtmosphere(e,t,n){let i=e.state,r=(i?.dungeonLevel||0)>0,o=r?tr(i?.dungeonType,i?.dungeonLevel):null,a=os(i?.currentBiome),l=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("dayNightLighting")),c=typeof t=="number"?t:.5,h=0;if(r)h=.62;else if(l){let x=c*1440;x>=1200||x<360?h=.85:x>=360&&x<480?h=.85-(x-360)/120*.85:x>=1080&&x<1200&&(h=(x-1080)/120*.85)}let d=new Te(o?o.skyCol:a.skyDay),u=new Te(o?o.skyCol:a.skyNight),f=new Te(o?o.skyCol:a.skyDusk),p=h>.45?f.clone().lerp(u,(h-.45)/.4):d.clone().lerp(f,h/.45);if(!r&&n&&n.kind==="radstorm"?p.lerp(new Te(2046481),.5):!r&&n&&n.kind==="sandstorm"&&p.lerp(new Te(6046243),.45),this.scene&&(this.scene.background=p,this.scene.fog&&this.scene.fog.color.copy(p)),this.ambientLight&&(this.ambientLight.intensity=o?o.ambientInt:1.15-h*.72),this.sunLight&&(this.sunLight.intensity=o?o.sunInt:1.35-h*1.15,!r&&this.sunLight.position&&typeof this.sunLight.position.set=="function")){let x=(c-.5)*Math.PI*1.15;this.sunLight.position.set(Math.sin(x)*28,Math.max(12,Math.cos(x)*32),14)}this.flashlight&&(this.flashlight.intensity=r||h>.12?Math.max(.55,h)*4.4:0)}_drawMinimapRadar(e,t){if(!this.radarCtx||!this.radarCanvas||typeof e.drawSectorRadar!="function")return;let n=this.radarCtx;n.clearRect(0,0,this.radarCanvas.width,this.radarCanvas.height);let i=700,r=(this.radarCanvas.width||76)/76,o=e._lastRadarRect;n.save(),r!==1&&typeof n.scale=="function"&&n.scale(r,r),n.translate(-(i-76-14),-36);try{e.drawSectorRadar(n,i,400,t,{cameraYaw:this.orbit.yaw})}catch{}n.restore(),e._lastRadarRect=o}_syncPathPreview(e,t){if(!this.pathGroup)return;let n=e&&e.state;if(!n||!n.currentMap||!n.player)return;let i=e.MAP_W||50,r=e.MAP_H||50,o=n.currentMap,a=(n.dungeonLevel||0)>0,l=typeof window<"u"&&Array.isArray(window.__pipMapPath)&&window.__pipMapPath.length>0?window.__pipMapPath:null,c=l,h=!!l;if(!c&&this._hoverPathTile&&!n.inDialog&&typeof UI<"u"&&typeof UI._findSectorPath=="function"&&(this._hoverPathTile.x!==n.player.x||this._hoverPathTile.y!==n.player.y)){let u=UI._findSectorPath(n.player.x,n.player.y,this._hoverPathTile.x,this._hoverPathTile.y);Array.isArray(u)&&u.length>0&&u.length<=42&&(c=u)}let d=c?`${h?"A":"H"}:${n.player.x},${n.player.y}>${c.map(u=>`${u.x},${u.y}`).join(";")}`:"";if(d!==this._lastPathSig&&(this._lastPathSig=d,this._clearGroup(this.pathGroup),c&&c.length>0)){let u=h?3800852:2282478,f=new Ye({color:u,transparent:!0,opacity:h?.9:.65}),p=new at(h?.11:.085,0);for(let x=0;x<c.length;x++){let m=c[x],g=o[m.y],y=g?g[m.x]:".",M=this._getTileElevationY(y,a)+.18,E=m.x-i/2+.5,v=m.y-r/2+.5,T=new S(p,f);T.position.set(E,M,v),T.userData.baseY=M,T.userData.stepIdx=x,this.pathGroup.add(T)}}if(this.pathGroup.children.length>0)for(let u of this.pathGroup.children){let f=u.userData.stepIdx||0,p=u.userData.baseY??.18;u.position.y=p+Math.sin(t*.008-f*.45)*.04,u.rotation.y=t*.003+f*.3}}sync(e,t,n,i){if(!this.isMounted()||!this.renderer||!this.scene||!this.camera)return!1;let r=e.state;if(!r||!r.currentMap||!r.player)return!1;let o=Date.now(),a=this._computeStaticSignature(e);a!==this.lastStaticSig&&(this.lastStaticSig=a,this._buildStaticTerrain(e)),this._syncDynamicEntities(e),this._syncPathPreview(e,o),this._syncWeatherParticles(i,o),this._updateAtmosphere(e,n,i);let l=e.MAP_W||50,c=e.MAP_H||50,h=r.currentMap,d=(r.dungeonLevel||0)>0,u=t&&typeof t.x=="number"?t.x:r.player.x,f=t&&typeof t.y=="number"?t.y:r.player.y,p=u-l/2+.5,x=f-c/2+.5,m=Math.max(0,Math.min(l-1,Math.round(u))),g=Math.max(0,Math.min(c-1,Math.round(f))),y=h[g]?h[g][m]:".",M=this._getTileElevationY(y,d),E=Math.abs(u-r.player.x)>.02||Math.abs(f-r.player.y)>.02||this.lastPlayerPos.x!==null&&(Math.abs(this.lastPlayerPos.x-u)>.03||Math.abs(this.lastPlayerPos.y-f)>.03);if(this.lastPlayerPos.x=u,this.lastPlayerPos.y=f,this._updateStepDust(p,M,x,E),this._updateAmbientSparks(o),this.wadeRing)if(y==="~"&&!d){this.wadeRing.visible=!0,this.wadeRing.position.set(p,-.05,x);let I=1+Math.sin(o*.008)*.16;this.wadeRing.scale.set(I,I,1)}else this.wadeRing.visible=!1;if(this.navArrowGroup){let I=typeof Navigation<"u"&&typeof Navigation.richtung=="function"?Navigation.richtung():null,X=typeof Navigation<"u"&&typeof Navigation.angekommen=="function"?Navigation.angekommen():!1;if(I&&!X){let Y=I.grad*Math.PI/180,O=Math.sin(Y),A=-Math.cos(Y);this.navArrowGroup.visible=!0,this.navArrowGroup.position.set(p+O*.95,M+.3+Math.sin(o*.006)*.04,x+A*.95),this.navArrowGroup.rotation.y=-Y}else this.navArrowGroup.visible=!1}(this._lastNavYaw===null||Math.abs(this._lastNavYaw-this.orbit.yaw)>.025)&&(this._lastNavYaw=this.orbit.yaw,typeof Navigation<"u"&&typeof Navigation.aktualisiere=="function"&&Navigation.aktualisiere());let v=E?Math.abs(Math.sin(o*.015))*.07:Math.sin(o*.003)*.015;if(this.playerGroup&&(this.playerGroup.position.set(p,M+v,x),this.playerGroup.rotation.y=-(r.player.rot||0),this.playerGroup.userData.legL&&this.playerGroup.userData.legR)){let I=E?Math.sin(o*.02)*.55:0;this.playerGroup.userData.legL.rotation.x=I,this.playerGroup.userData.legR.rotation.x=-I}if(this.entityCache.companions.length){let I=this.entityCache.companions[0],X=I.userData.isBot?Math.sin(o*.005)*.08:0;I.position.set(p-.55,M+X,x+.45),I.rotation.y=-(r.player.rot||0),I.userData.tail&&(I.userData.tail.rotation.y=Math.sin(o*.016)*.45)}if(this.flashlight&&this.flashTarget){let I=r.player.rot||0;this.flashlight.position.set(p,M+.9,x),this.flashTarget.position.set(p+Math.sin(I)*6,M,x-Math.cos(I)*6),this.flashTarget.updateMatrixWorld()}if(this.waterMesh&&this.entityCache.animatedWaterBase.length){let I=new ut;for(let X of this.entityCache.animatedWaterBase){let Y=Math.sin(o*.0028+X.x*.7+X.z*.5)*.035;I.position.set(X.x,X.baseY+Y,X.z),I.scale.set(1,1,1),I.updateMatrix(),this.waterMesh.setMatrixAt(X.i,I.matrix)}this.waterMesh.instanceMatrix.needsUpdate=!0}for(let I of this.entityCache.towerLights)I.mesh.rotation.y=o*.002+I.phase,I.mesh.position.y=I.baseY+Math.sin(o*.004+I.phase)*.06;for(let I of this.entityCache.radOrbs){let X=1+Math.sin(o*.0025+I.phase)*.08;I.mesh.scale.set(I.baseScale*1.5*X,I.baseScale*.75*X,I.baseScale*1.5*X),I.mesh.rotation.y=o*5e-4}for(let I of this.entityCache.campFlames)I.scale.setScalar(.85+Math.sin(o*.015)*.25),I.rotation.y=o*.004;this.campLight&&this.campLight.intensity>0&&(this.campLight.intensity=2.1+Math.sin(o*.018)*.45);for(let I of this.entityCache.monsters){let X=p-I.x,Y=x-I.z,O=X*X+Y*Y,A=O<20.25,F=A?.065:.035,z=A?.0085:.0038;if(I.group.position.y=I.baseY+Math.abs(Math.sin(o*z+I.phase))*F,O<64?I.group.rotation.y=Math.atan2(-X,-Y):I.group.rotation.y=Math.sin(o*8e-4+I.phase)*.55,I.group.userData.wingL&&I.group.userData.wingR){let ee=Math.sin(o*(A?.035:.022)+I.phase)*.45;I.group.userData.wingL.rotation.z=ee,I.group.userData.wingR.rotation.z=-ee}}for(let I of this.entityCache.ambientBugs){let X=o*.003+I.phase,Y=I.flyer?.35:.22,O=I.cx+Math.cos(X)*Y,A=I.cz+Math.sin(X*1.3)*Y,F=I.cy+(I.flyer?Math.sin(X*3.1)*.14:0);I.mesh.position.set(O,F,A),I.mesh.rotation.y=-X}if(this.entityCache.cityRings){for(let I of this.entityCache.cityRings)if(I.gem&&(I.gem.rotation.y=o*.0025+I.phase,I.gem.position.y=I.baseY+Math.sin(o*.004+I.phase)*.1),I.ring){let X=1+Math.sin(o*.0045+I.phase)*.12;I.ring.scale.set(X,X,1)}}if(this.entityCache.cityRadars)for(let I of this.entityCache.cityRadars)I.rotation.y=o*.0011;if(this.entityCache.dungeonPulses)for(let I of this.entityCache.dungeonPulses){let X=.92+Math.sin(o*.0045+I.phase)*.14;I.mesh.scale.y=(I.mesh.geometry?.type==="OctahedronGeometry"?1.55:1)*X,I.mesh.rotation.y=o*.0015+I.phase}if(this.entityCache.dungeonFlames)for(let I of this.entityCache.dungeonFlames)I.mesh.scale.setScalar(.85+Math.sin(o*.016+I.phase)*.25),I.mesh.rotation.y=o*.005;let T=!!(this.dialogCam.active||r.inDialog&&r.view==="map"&&r._encounterTarget),_=p,w=x,P=this.orbit.yaw,C=this.orbit.pitch,D=this.orbit.distance;if(T){let I=this.dialogCam.targetTx!==null&&this.dialogCam.targetTy!==null?{x:this.dialogCam.targetTx,y:this.dialogCam.targetTy}:r._encounterTarget;if(I&&typeof I.x=="number"&&typeof I.y=="number"){let X=I.x-l/2+.5,Y=I.y-c/2+.5;_=(p+X)*.5,w=(x+Y)*.5;let O=X-p,A=Y-x;O*O+A*A>.01&&(P=Math.atan2(-O,-A)+.55)}this.dialogCam.blend=Math.min(1,this.dialogCam.blend+.12),C=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,D=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend}else this.dialogCam.blend=Math.max(0,this.dialogCam.blend-.12),this.dialogCam.blend>.01&&(C=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,D=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend);this.orbit.targetX+=(_-this.orbit.targetX)*.16,this.orbit.targetZ+=(w-this.orbit.targetZ)*.16;let U=T?this.orbit.yaw+(P-this.orbit.yaw)*this.dialogCam.blend*.35:this.orbit.yaw,B=Math.cos(C)*D,H=Math.sin(C)*D;return this.camera.position.set(this.orbit.targetX+Math.sin(U)*B,M+H,this.orbit.targetZ+Math.cos(U)*B),this.camera.lookAt(this.orbit.targetX,M+(T?.52:.35),this.orbit.targetZ),this.renderer.render(this.scene,this.camera),this._drawMinimapRadar(e,o),!0}focusEncounter(e,t){return this.dialogCam.active=!0,this.dialogCam.targetTx=Number.isFinite(e)?e:null,this.dialogCam.targetTy=Number.isFinite(t)?t:null,!0}clearEncounterFocus(){return this.dialogCam.active=!1,this.dialogCam.targetTx=null,this.dialogCam.targetTy=null,!0}mountWorldMap(){if(typeof document>"u")return!1;let e=document.querySelector(".worldmap-stage");if(!e)return!1;if(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement===e)return this.holo.container.classList.remove("hidden"),this.resizeWorldMap(),!0;this.unmountWorldMap();let t=document.createElement("div");t.id="worldmap-holo-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none bg-[#020a04]";let n;try{n=new Di({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(p){throw new Error("WorldMap WebGL init failed: "+(p&&p.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.outputColorSpace=gt,n.domElement.id="worldmap-holo-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("div");i.id="worldmap-holo-tooltip",i.className="hidden absolute top-11 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/85 border border-yellow-400/75 rounded text-[11px] font-mono text-yellow-200 pointer-events-none whitespace-nowrap",t.appendChild(i);let r=document.createElement("div");r.className="hidden sm:flex items-center gap-2 absolute bottom-2 right-3 z-10 px-2.5 py-0.5 bg-black/80 border border-cyan-700/70 rounded text-[11px] font-mono text-cyan-300 pointer-events-none",r.textContent="3D-HOLOGRAMM · Ziehen: Drehen · Scrollen: Zoom · Klick: Ziel",t.appendChild(r),e.insertBefore(t,e.querySelector(".worldmap-hud-tl"));let o=new Bn;o.background=new Te(133637),o.fog=new ci(133637,.011);let a=new _t(42,1,.5,220),l=new Wn(8843180,339478,1.1);o.add(l);let c=new on(14482663,1.25);c.position.set(-22,32,-18),o.add(c);let h=new _e,d=new _e,u=new _e;h.add(d),h.add(u),o.add(h);let f=new S(new wn(1.1,1.38,4),new Ye({color:16436245,side:wt}));return f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.visible=!1,o.add(f),this.holo.container=t,this.holo.renderer=n,this.holo.scene=o,this.holo.camera=a,this.holo.rootGroup=h,this.holo.terrainGroup=d,this.holo.markerGroup=u,this.holo.hoverRing=f,this.holo.tooltipEl=i,this.holo.lastSig="",this.holo.mounted=!0,this._bindWorldMapInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.holo.boundResize),this.resizeWorldMap(),this.centerWorldMapOnPlayer(),this._startWorldMapLoop(),!0}unmountWorldMap(){if(this.holo.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.holo.rafId),this.holo.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.holo.boundResize),this.holo.mounted=!1,this.holo.pointer.active.clear(),this.holo.pointer.down=!1,this.holo.pointer.dragging=!1,this.holo.renderer){try{this.holo.renderer.dispose()}catch{}this.holo.renderer=null}this.holo.container&&this.holo.container.id==="worldmap-holo-stage"&&this.holo.container.parentElement&&this.holo.container.parentElement.removeChild(this.holo.container),this.holo.container=null,this.holo.scene=null,this.holo.camera=null,this.holo.terrainGroup=null,this.holo.markerGroup=null,this.holo.tooltipEl=null,this.holo.terrainMesh=null,this.holo.playerBeacon=null,this.holo.caravanPin=null,this.holo.poiMeshes=[],this.holo.radCloudMeshes=[],this.holo.weatherBands=[],this.holo.lastSig=""}resizeWorldMap(){let e=this.holo;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||800,n=e.container.clientHeight||600;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}zoomWorldMap(e){let t=Number(e)||1;return this.holo.orbit.distance=Math.max(12,Math.min(58,this.holo.orbit.distance/t)),this.holo.orbit.distance}centerWorldMapOnPlayer(){let e=typeof Game<"u"&&Game.state&&Game.state.sector?Game.state.sector:{x:4,y:4},t=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.x:25,n=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.y:25,i=typeof Game<"u"&&Game.WORLD_W?Game.WORLD_W:10,r=typeof Game<"u"&&Game.WORLD_H?Game.WORLD_H:10,o=typeof Game<"u"&&Game.MAP_W?Game.MAP_W:50,a=typeof Game<"u"&&Game.MAP_H?Game.MAP_H:50,l=3;this.holo.orbit.targetX=(e.x+t/o-i/2)*l,this.holo.orbit.targetZ=(e.y+n/a-r/2)*l,this.holo.orbit.distance=28}_screenToWorldSector(e,t){let n=this.holo;if(!n.renderer||!n.camera||typeof Game>"u")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new Be((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),n.terrainMesh&&typeof this.raycaster.intersectObject=="function"){let d=this.raycaster.intersectObject(n.terrainMesh,!1);if(d&&d.length>0){let u=d[0].point,f=Game.WORLD_W||10,p=Game.WORLD_H||10,x=Math.floor(u.x/3+f/2),m=Math.floor(u.z/3+p/2);if(x>=0&&x<f&&m>=0&&m<p)return{sx:x,sy:m,point:u}}}let o=new V;if(!this.raycaster.ray.intersectPlane(this.groundPlane,o))return null;let a=Game.WORLD_W||10,l=Game.WORLD_H||10,c=Math.floor(o.x/3+a/2),h=Math.floor(o.z/3+l/2);return c<0||c>=a||h<0||h>=l?null:{sx:c,sy:h,point:o}}_bindWorldMapInput(e){let t=this.holo;e.addEventListener("wheel",i=>{this.isWorldMapMounted()&&(i.preventDefault(),this.zoomWorldMap(i.deltaY<0?1.15:.87))},{passive:!1}),e.addEventListener("pointerdown",i=>{if(!(!this.isWorldMapMounted()||i.button===2)){if(t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let r=[...t.pointer.active.values()];t.pointer.pinchDist=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y),t.pointer.dragging=!0;return}t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY}}),e.addEventListener("pointermove",i=>{if(!this.isWorldMapMounted())return;if(t.pointer.active.has(i.pointerId)&&t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let c=[...t.pointer.active.values()],h=Math.hypot(c[0].x-c[1].x,c[0].y-c[1].y);if(t.pointer.pinchDist>0){let d=h>t.pointer.pinchDist?1.04:.96;Math.abs(h-t.pointer.pinchDist)>1.5&&this.zoomWorldMap(d)}t.pointer.pinchDist=h,t.pointer.dragging=!0;return}if(t.pointer.down){let c=i.clientX-t.pointer.lastX,h=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.dragging&&(t.orbit.yaw-=c*.008,t.orbit.pitch=Math.max(.28,Math.min(1.38,t.orbit.pitch+h*.006))),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY;return}let r=this._screenToWorldSector(i.clientX,i.clientY);if(!r||!t.hoverRing){t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden");return}let o=Game.WORLD_W||10,a=Game.WORLD_H||10,l=r.point?r.point.y:.4;if(t.hoverRing.position.set((r.sx+.5-o/2)*3,Math.max(.25,l+.2),(r.sy+.5-a/2)*3),t.hoverRing.visible=!0,t.tooltipEl){let c=typeof window<"u"&&window.WorldGen?window.WorldGen:null,h=c&&typeof c.getSectorBiome=="function"?c.getSectorBiome(r.sx,r.sy):"wasteland",d=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(r.sx,r.sy):null,u=Math.max(0,Math.round(l*180));t.tooltipEl.textContent=`[${r.sx}, ${r.sy}] · ${d?d.name:h.toUpperCase()} · ${u} m`,t.tooltipEl.classList.remove("hidden")}});let n=i=>{if(t.pointer.active.delete(i.pointerId),t.pointer.active.size>0){t.pointer.pinchDist=0;return}if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,!r&&i.type==="pointerup"){let o=this._screenToWorldSector(i.clientX,i.clientY);if(!o)return;let a=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(o.sx,o.sy):null;a&&typeof UI<"u"&&typeof UI.promptWorldPoiNavigation=="function"?UI.promptWorldPoiNavigation(a):typeof Navigation<"u"&&typeof Navigation.bestaetigungZeigen=="function"&&(Navigation.marker={x:o.sx,y:o.sy},Navigation.bestaetigungZeigen())}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.active.clear(),t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden")})}_buildWorldMapRelief(e,t){let n=this.holo;this._clearGroup(n.terrainGroup),this._clearGroup(n.markerGroup),n.poiMeshes=[],n.radCloudMeshes=[],n.weatherBands=[],n.playerBeacon=null,n.caravanPin=null;let i=t.state,r=t.WORLD_W||10,o=t.WORLD_H||10,a=t.MAP_W||50,l=t.MAP_H||50,c=r*a,h=o*l,d=100,u=r*3,f=typeof window<"u"&&window.WorldGen?window.WorldGen:null,p=new Ki(u,u,d,d);p.rotateX(-Math.PI/2);let x=p.attributes.position,m=x.count,g=new Float32Array(m*3),y=new Te;for(let U=0;U<m;U++){let B=x.getX(U),H=x.getZ(U),I=B/u+.5,X=H/u+.5,Y=Math.max(0,Math.min(c-1,Math.floor(I*c))),O=Math.max(0,Math.min(h-1,Math.floor(X*h))),A=Math.max(0,Math.min(r-1,Math.floor(Y/a))),F=Math.max(0,Math.min(o-1,Math.floor(O/l))),z=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(Y,O):.35,ee=!!(f&&typeof f.isGlobalRiver=="function"&&f.isGlobalRiver(Y,O)),xe=ee?-.35:Math.pow(Math.max(0,z),1.45)*4.6;x.setY(U,xe);let Z=`s:${A},${F}`,oe=!!(i.explored&&i.explored[Z]);if(ee)y.setHex(oe?959977:805486);else if(oe)if(z>.72)y.setHex(14870768);else if(z>.58)y.setHex(8702998);else{let ve=f&&typeof f.getSectorBiome=="function"?f.getSectorBiome(A,F):"wasteland",Pe=os(ve);y.setHex(Pe.hill)}else{let ve=.16+z*.55;y.setRGB(.03,ve,.08+z*.12)}g[U*3]=y.r,g[U*3+1]=y.g,g[U*3+2]=y.b}typeof p.setAttribute=="function"&&p.setAttribute("color",new Ct(g,3)),p.computeVertexNormals();let M=new L({vertexColors:!0,roughness:.72,metalness:.12,flatShading:!0}),E=new S(p,M);n.terrainMesh=E,n.terrainGroup.add(E);let v=new Ye({color:3800852,wireframe:!0,transparent:!0,opacity:.14}),T=new S(p,v);T.position.y=.02,n.terrainGroup.add(T);let _=new S(new W(u+.8,.7,u+.8),new L({color:339478,emissive:413243,emissiveIntensity:.35,roughness:.8}));_.position.y=-.75,n.terrainGroup.add(_);let w=new Pr(u,r,3800852,1332013);w.position.y=.04,w.material.transparent=!0,w.material.opacity=.25,n.terrainGroup.add(w);let P=(U,B,H=.5,I=.5)=>{let X=Math.max(0,Math.min(c-1,Math.floor((U+H)*a))),Y=Math.max(0,Math.min(h-1,Math.floor((B+I)*l))),O=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(X,Y):.35,A=Math.pow(Math.max(0,O),1.45)*4.6;return new V((U+H-r/2)*3,A,(B+I-o/2)*3)};if(i.sector&&i.player){let U=P(i.sector.x,i.sector.y,i.player.x/a,i.player.y/l),B=new _e,H=new S(new j(.08,.08,3.2,6),new Ye({color:3800852,transparent:!0,opacity:.55}));H.position.y=1.6,B.add(H);let I=new S(new at(.42,0),new L({color:3800852,emissive:3800852,emissiveIntensity:1.6}));I.position.y=3.2,B.add(I),B.position.copy(U),n.markerGroup.add(B),n.playerBeacon=I}if(e&&typeof e.collectWorldPois=="function"){let U=e.collectWorldPois();for(let B of U){if(B.isSectorHint)continue;let H=P(B.x,B.y,.5,.5),I=B.type==="VAULT"?3718648:B.type==="CAMP"?16486972:16436245,X=new S(new at(.35,0),new L({color:I,emissive:I,emissiveIntensity:1.3}));X.position.set(H.x,H.y+1.1,H.z),n.markerGroup.add(X);let Y=new S(new j(.04,.04,1,5),new Ye({color:I,transparent:!0,opacity:.7}));Y.position.set(H.x,H.y+.5,H.z),n.markerGroup.add(Y),n.poiMeshes.push({mesh:X,baseY:H.y+1.1})}}if(f&&typeof f.getCaravanRoute=="function"){let U=f.getCaravanRoute();if(Array.isArray(U)&&U.length>1){let B=U.map(X=>{let Y=P(X.x,X.y,.5,.5);return Y.y+=.35,Y}),H=new Et().setFromPoints(B),I=new Gn(H,new On({color:16638023,transparent:!0,opacity:.65}));n.markerGroup.add(I)}if(typeof f.getActiveCaravanSector=="function"){let B=f.getActiveCaravanSector(i.worldMinutes||0);if(B){let H=P(B.x,B.y,.5,.5),I=new S(new at(.32,0),new L({color:16638023,emissive:15381256,emissiveIntensity:1.5}));I.position.set(H.x,H.y+.85,H.z),n.markerGroup.add(I),n.caravanPin=I}}}let C=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null;if(C&&i.sector){let U=P(i.sector.x,i.sector.y,i.player.x/a,i.player.y/l),B=P(C.x,C.y,.5,.5);U.y+=.45,B.y+=.45;let H=new Et().setFromPoints([U,B]);n.markerGroup.add(new Gn(H,new On({color:2282478})));let I=new V().subVectors(B,U);if(I.length()>.25){let Y=new S(new Ne(.28,.72,6),new L({color:2282478,emissive:2282478,emissiveIntensity:1.4})),O=new V().lerpVectors(U,B,.78);Y.position.copy(O),Y.quaternion.setFromUnitVectors(new V(0,1,0),I.normalize()),n.markerGroup.add(Y)}let X=new S(new wn(.65,.9,16),new Ye({color:2282478,side:wt}));X.rotation.x=-Math.PI/2,X.position.set(B.x,B.y+.1,B.z),n.markerGroup.add(X)}if(Array.isArray(i.radClouds)&&i.radClouds.length>0){let U=new L({color:8702998,emissive:3800852,emissiveIntensity:.9,transparent:!0,opacity:.42,depthWrite:!1});for(let B of i.radClouds){if(!B||!B.sektor)continue;let H=P(B.sektor.x,B.sektor.y,(B.x||25)/a,(B.y||25)/l),I=Math.max(.32,Math.min(1.1,(Number(B.radius)||2.5)*.16)),X=new S(new Oe(I,10,8),U);X.scale.set(1.25,.55,1.25),X.position.set(H.x,H.y+.55,H.z),n.markerGroup.add(X),n.radCloudMeshes.push({mesh:X,baseScale:1,phase:(B.x||0)+(B.y||0)})}}let D=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(i):null;if(D&&D.kind&&D.kind!=="clear"){let U=D.kind==="radstorm"?8702998:D.kind==="rain"?3718648:14251782,B=new Ye({color:U,transparent:!0,opacity:.24,depthWrite:!1});for(let H=0;H<4;H++){let I=new S(new W(u*.46,.22,u*.16),B),X=(H-1.5)*(u*.22);I.position.set((H-1.5)*4.5,5.1+H%2*.55,X),I.rotation.y=-.32,n.markerGroup.add(I),n.weatherBands.push({mesh:I,span:u*.52,speed:.0022+H*4e-4,offset:H*5.2})}}}_startWorldMapLoop(){let e=this.holo,t=()=>{if(!this.isWorldMapMounted()){e.rafId=null;return}this.renderWorldMapFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderWorldMapFrame(){let e=this.holo;if(!this.isWorldMapMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();e.playerBeacon&&(e.playerBeacon.rotation.y=t*.0025,e.playerBeacon.position.y=3.2+Math.sin(t*.004)*.18),e.caravanPin&&(e.caravanPin.rotation.y=-t*.003);for(let r=0;r<e.poiMeshes.length;r++){let o=e.poiMeshes[r];o.mesh.rotation.y=t*.0018+r,o.mesh.position.y=o.baseY+Math.sin(t*.003+r)*.08}for(let r of e.radCloudMeshes){let o=1+Math.sin(t*.0035+r.phase)*.16;r.mesh.scale.set(1.25*o,.55*o,1.25*o),r.mesh.rotation.y=t*8e-4}for(let r of e.weatherBands){let o=r.span||15;r.mesh.position.x=(t*r.speed+r.offset)%(o*2)-o}let n=Math.cos(e.orbit.pitch)*e.orbit.distance,i=Math.sin(e.orbit.pitch)*e.orbit.distance;return e.camera.position.set(e.orbit.targetX+Math.sin(e.orbit.yaw)*n,i,e.orbit.targetZ+Math.cos(e.orbit.yaw)*n),e.camera.lookAt(e.orbit.targetX,.8,e.orbit.targetZ),e.renderer.render(e.scene,e.camera),!0}syncWorldMap(e,t){if(!this.isWorldMapMounted()||!t||!t.state)return!1;let n=t.state,i=typeof window<"u"&&window.WorldGen&&Number.isFinite(Number(window.WorldGen._seed))?Number(window.WorldGen._seed):n.worldSeed||1,r=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null,o=r?`${r.x},${r.y}`:"",a=n.explored?Object.keys(n.explored).length:0,l=typeof window<"u"&&window.WorldGen&&typeof window.WorldGen.getActiveCaravanSector=="function"?window.WorldGen.getActiveCaravanSector(n.worldMinutes||0):null,c=l?`${l.x},${l.y}`:"",h=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(n):null,d=h&&h.kind||"clear",u=Array.isArray(n.radClouds)?n.radClouds.length:0,f=`${i}|${n.sector?.x},${n.sector?.y}|${n.player?.x},${n.player?.y}|${a}|${o}|${c}|${d}|${u}`;return f!==this.holo.lastSig&&(this.holo.lastSig=f,this._buildWorldMapRelief(e,t)),this.renderWorldMapFrame()}mountVats(e){if(typeof document>"u")return!1;let t=document.querySelector(".vats-monster-frame");if(!t)return!1;if(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement===t)return this.vats.container.classList.remove("hidden"),this.resizeVats(),this.syncVatsEnemy(e),!0;this.unmountVats();let n=document.createElement("div");n.id="vats-3d-stage",n.className="absolute inset-0 z-[12] overflow-hidden";let i;try{i=new Di({antialias:!0,powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!0})}catch(C){throw new Error("VATS WebGL init failed: "+(C&&C.message))}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.shadowMap.enabled=!0,i.shadowMap.type=Xn,i.outputColorSpace=gt,i.domElement.id="vats-3d-canvas",i.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(i.domElement),t.insertBefore(n,t.querySelector("#vats-status-overlay")||null);let r=document.getElementById("enemy-img");r&&r.classList.add("opacity-0");let o=typeof Game<"u"&&Game.state&&Game.state.currentBiome?Game.state.currentBiome:"wasteland",a=os(o),l=new Bn,c=new _t(40,1,.2,40),h=new Wn(14482663,339478,1.25);l.add(h);let d=new on(16776171,1.55);d.position.set(-2.6,4.8,3.2),d.castShadow=!0,d.shadow.mapSize.width=512,d.shadow.mapSize.height=512,d.shadow.camera.near=.5,d.shadow.camera.far=15,d.shadow.bias=-.001,l.add(d);let u=new on(3800852,1.05);u.position.set(2.8,2.2,-2.6),l.add(u);let f=new Zt(2282478,.65,5);f.position.set(0,-.5,1.6),l.add(f);let p=new _e,x=new S(new j(1.75,1.95,.14,24),new L({color:a.plinth,roughness:.9,flatShading:!0}));x.position.y=-.98,x.receiveShadow=!0,p.add(x);let m=new S(new j(.84,.98,.16,16),new L({color:413243,emissive:339478,emissiveIntensity:.55,roughness:.45,metalness:.25,flatShading:!0}));m.position.y=-.84,m.receiveShadow=!0,p.add(m);let g=new S(new wn(.88,1.04,32),new Ye({color:3800852,side:wt,transparent:!0,opacity:.52}));g.rotation.x=-Math.PI/2,g.position.y=-.75,p.add(g);let y=new S(new wn(1.36,1.42,32),new Ye({color:2282478,side:wt,transparent:!0,opacity:.3}));y.rotation.x=-Math.PI/2,y.position.y=-.89,p.add(y);let M=new j(.03,.05,.24,6),E=new L({color:3359061,metalness:.4,roughness:.5}),v=new L({color:3800852,emissive:3800852,emissiveIntensity:1.4});for(let C=0;C<4;C++){let D=C*Math.PI/2+Math.PI/4,U=Math.cos(D)*1.48,B=Math.sin(D)*1.48,H=new S(M,E);H.position.set(U,-.79,B),p.add(H);let I=new S(new at(.04,0),v);I.position.set(U,-.64,B),p.add(I)}let T=new L({color:a.rock,roughness:.88,flatShading:!0});for(let[C,D,U]of[[-1.35,-.85,.24],[1.28,-.95,.28],[.95,-1.32,.19],[-1.05,-1.25,.2]]){let B=new S(new vn(U,0),T);B.position.set(C,-.86+U*.45,D),B.rotation.set(C,D,.4),B.receiveShadow=!0,B.castShadow=!0,p.add(B)}let _=new S(new rt(.24,.016,6,20),new Ye({color:16436245,transparent:!0,opacity:.9}));_.visible=!1,p.add(_);let w=new S(new rt(.68,.012,6,32),new Ye({color:2282478,transparent:!0,opacity:.48}));w.rotation.x=Math.PI/2,w.position.y=-.35,p.add(w),l.add(p);let P=new _e;return l.add(P),this.vats.container=n,this.vats.renderer=i,this.vats.scene=l,this.vats.camera=c,this.vats.stageGroup=p,this.vats.ringMesh=g,this.vats.scanRing=w,this.vats.targetBracket=_,this.vats.beamGroup=P,this.vats.camKick=0,this.vats.enemySig="",this.vats.mounted=!0,this._bindVatsInput(i.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.vats.boundResize),this.resizeVats(),e&&this.syncVatsEnemy(e),this._startVatsLoop(),!0}unmountVats(){if(this.vats.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.vats.rafId),this.vats.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.vats.boundResize),this.vats.mounted=!1,this.vats.pointer.down=!1,this.vats.renderer){try{this.vats.renderer.dispose()}catch{}this.vats.renderer=null}if(this.vats.container&&this.vats.container.id==="vats-3d-stage"&&this.vats.container.parentElement&&this.vats.container.parentElement.removeChild(this.vats.container),typeof document<"u"){let e=document.getElementById("enemy-img");e&&e.classList.remove("opacity-0")}this.vats.container=null,this.vats.scene=null,this.vats.camera=null,this.vats.stageGroup=null,this.vats.enemyGroup=null,this.vats.scanRing=null,this.vats.targetBracket=null,this.vats.beamGroup=null,this.vats.camKick=0,this.vats.partMap.clear(),this.vats.enemySig=""}resizeVats(){let e=this.vats;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||320,n=e.container.clientHeight||320;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}_bindVatsInput(e){let t=this.vats;e.addEventListener("pointerdown",i=>{!this.isVatsMounted()||i.button===2||(t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY)}),e.addEventListener("pointermove",i=>{if(!this.isVatsMounted()||!t.pointer.down)return;let r=i.clientX-t.pointer.lastX,o=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.orbit.yaw+=r*.012,t.orbit.pitch=Math.max(-.2,Math.min(.85,t.orbit.pitch+o*.008)),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY});let n=i=>{if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,!r&&i&&i.type==="pointerup"&&t.enemyGroup&&t.camera&&typeof this.raycaster.intersectObjects=="function"){let o=e.getBoundingClientRect();if(o&&o.width>0&&o.height>0){let a=new Be((i.clientX-o.left)/o.width*2-1,-((i.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,t.camera);let l=this.raycaster.intersectObjects(t.enemyGroup.children,!0);if(l&&l.length>0){let c=l[0].object?.userData?.vatsPartKey;if(c&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let h=Combat.bodyParts.findIndex(d=>d.key===c);h>=0&&typeof UI<"u"&&(Combat.selectedPart===h&&typeof UI.triggerVatsAttack=="function"&&typeof Combat.calculateHitChance=="function"?UI.triggerVatsAttack(h,Combat.calculateHitChance(h)):typeof UI.focusVatsPart=="function"&&UI.focusVatsPart(h))}}}}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("wheel",i=>{this.isVatsMounted()&&(i.preventDefault(),t.orbit.distance=Math.max(2.1,Math.min(5.2,t.orbit.distance+(i.deltaY>0?.25:-.25))))},{passive:!1})}_buildVatsEnemyModel(e){let t=za(e),n=new _e,i=new Map,r=(c,h)=>(h.castShadow=!0,h.receiveShadow=!0,h.userData.vatsPartKey=c,i.has(c)||i.set(c,[]),i.get(c).push(h),h.material&&h.material.emissive&&(h.userData.baseEmissive=h.material.emissive.getHex(),h.userData.baseEmissiveIntensity=h.material.emissiveIntensity||0),h),o=(c,h=339478,d=.22,u=null)=>new L({color:c,emissive:h,emissiveIntensity:d,roughness:u?.roughness??.55,metalness:u?.metalness??.08,transparent:!!u?.transparent,opacity:u?.opacity??1,flatShading:u?.flatShading??!0}),a=(c,h,d,u,f,p,x=339478,m=.22,g=null)=>{let y=new S(h,o(p,x,m,g));return y.position.set(d,u,f),g?.rot&&y.rotation.set(g.rot[0]||0,g.rot[1]||0,g.rot[2]||0),g?.scale&&y.scale.set(g.scale[0]||1,g.scale[1]||1,g.scale[2]||1),n.add(y),r(c,y)},l=(c,h,d,u,f=15680580,p=.042)=>{let x=new Oe(p,8,6);a(c,x,-h,d,u,f,f,1.5),a(c,x,h,d,u,f,f,1.5)};if(t==="radRoach"||t==="radScorpion"||t==="mirelurk"){let c=t==="radScorpion",h=t==="mirelurk",d=c?10033947:h?1013358:7877903,u=c?4524554:h?1265226:4528643,f=c?14427686:h?3003583:10576391;a("shell",new Oe(h?.56:.44,12,8),0,-.24,-.02,u,266760,.2,{scale:[h?1.05:.85,.52,h?1.15:1.32]});for(let x of[-.28,-.04,.2])a("shell",new rt(h?.44:.32,.045,6,12,Math.PI),0,-.22,x,f,339478,.22,{rot:[0,0,0]});a("belly",new j(.28,.34,.85,10),0,-.42,.02,d,339478,.2,{rot:[Math.PI/2,0,0],scale:[1.05,1,.55]}),a("head",new It(.22,1),0,-.26,.54,d,339478,.2,{scale:[1.1,.78,1]}),l("head",.11,-.2,.68,h?16436245:15680580,.045),a("weak",new Oe(.11,8,6),0,-.28,.72,16436245,13273604,.9,{scale:[1.1,.7,.9]});for(let x of[-1,1])a("head",new Ne(.035,.18,5),x*.12,-.34,.74,16708551,7421714,.2,{rot:[Math.PI/2.2,0,x*-.25]});let p=c?[-.34,-.12,.1,.3]:[-.28,0,.26];for(let x of p)for(let m of[-1,1])a("legs",new j(.032,.025,.34,6),m*.44,-.34,x,d,339478,.2,{rot:[0,0,m*.9]}),a("legs",new Ne(.028,.28,5),m*.6,-.52,x,u,339478,.2,{rot:[Math.PI,0,m*.2]});if(!c&&!h)for(let x of[-1,1])a("head",new j(.012,.02,.56,5),x*.18,-.1,.84,3800852,3800852,.6,{rot:[.9,0,x*.35]});if(c||h)for(let x of[-1,1]){let m=h&&x===1?1.25:1;a("claws",new j(.055,.048,.36,7),x*.38,-.24,.52,d,339478,.2,{rot:[1.1,x*-.4,0]}),a("claws",new Oe(.14*m,8,6),x*.48,-.18,.74,f,339478,.25,{scale:[.95,.75,1.45]}),a("claws",new Ne(.055*m,.26,6),x*.43,-.16,.94,16708551,7421714,.2,{rot:[Math.PI/2,0,x*.25]}),a("claws",new Ne(.045*m,.22,6),x*.54,-.2,.92,16708551,7421714,.2,{rot:[Math.PI/2,0,x*-.2]})}if(c){let x=[[0,-.12,-.52],[0,.08,-.62],[0,.32,-.52],[0,.5,-.3]];for(let[m,g,y]of x)a("stinger",new Oe(.095,8,6),m,g,y,d,339478,.25);a("stinger",new Oe(.13,10,8),0,.58,-.06,16436245,13273604,.95),a("stinger",new Ne(.055,.3,6),0,.56,.16,16707722,13273604,.85,{rot:[Math.PI/1.85,0,0]})}}else if(t==="bloatfly"||t==="cazador"){let c=t==="cazador",h=c?8330525:4153874,d=c?16347926:10741301;if(a("torso",new Oe(.28,10,8),0,.08,.06,h,339478,.25,{scale:[.92,.85,1.3]}),c)for(let g=0;g<4;g++)a("belly",new Oe(.24-g*.03,10,8),0,.02-g*.06,-.32-g*.18,g%2===0?16347926:1841431,g%2===0?8138002:0,.4);else a("belly",new Oe(.36,12,10),0,-.04,-.4,8702998,3800852,.55,{scale:[.98,.92,1.2]});a("head",new Oe(.19,10,8),0,.14,.48,h,339478,.25),l("sensor",.12,.18,.56,c?16436245:15680580,.085),a("head",new Ne(.03,.28,5),0,.02,.68,1841431,0,.1,{rot:[Math.PI/1.7,0,0]});let u=c?16486972:14285213,f=c?10105874:3560212,p=new j(.14,.06,.92,6),x=new j(.1,.05,.62,6),m=g=>{let y=new _e;y.position.set(g*.22,.18,.08);let M=g*(-Math.PI/2.6);y.rotation.set(.18,g*-.22,M),y.userData.baseRotZ=M;let E=new S(p,o(u,f,.45,{transparent:!0,opacity:.72}));E.position.set(0,.46,0),E.scale.set(1.25,1,.14),y.add(E),r("wings",E);let v=new S(x,o(u,f,.38,{transparent:!0,opacity:.62}));return v.position.set(g*-.06,.3,-.18),v.rotation.x=-.35,v.scale.set(1.15,1,.12),y.add(v),r("wings",v),n.add(y),y};n.userData.wingL=m(-1),n.userData.wingR=m(1);for(let g of[-1,1])a("legs",new j(.02,.015,.36,5),g*.22,-.22,.22,h,339478,.2,{rot:[.6,0,g*.25]}),a("legs",new j(.02,.015,.36,5),g*.24,-.25,-.05,h,339478,.2,{rot:[.7,0,g*.3]});a("stinger",new Ne(.055,.42,6),0,-.18,-.96,d,8736014,.75,{rot:[-Math.PI/2.1,0,0]})}else if(t==="protectron"||t==="sentryBot"){let c=t==="sentryBot",h=c?4674921:9741240,d=1976635,u={metalness:.65,roughness:.35};if(c){a("shell",new j(.46,.56,.62,8),0,.14,0,h,339478,.15,u),a("torso",new j(.38,.42,.52,8),0,.12,.05,d,339478,.2,u);for(let f of[-1,1])a("shell",new Oe(.24,8,6),f*.54,.34,0,h,339478,.15,u);a("head",new j(.24,.28,.26,8),0,.54,.08,d,339478,.2,u),a("sensor",new W(.28,.09,.12),0,.55,.28,15680580,15680580,1.5),a("arms",new j(.11,.11,.42,8),.62,.12,.16,d,339478,.2,{...u,rot:[Math.PI/2,0,0]});for(let[f,p]of[[0,.05],[-.045,-.03],[.045,-.03]])a("arms",new j(.024,.024,.56,6),.62+f,.12+p,.48,9741240,0,.1,{...u,rot:[Math.PI/2,0,0]});a("arms",new W(.26,.26,.48),-.62,.16,.22,4153874,339478,.2,u),a("arms",new j(.045,.045,.06,6),-.56,.2,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("arms",new j(.045,.045,.06,6),-.68,.12,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("core",new j(.18,.18,.28,10),0,.22,-.44,3800852,3800852,1.5,{rot:[Math.PI/2,0,0]});for(let[f,p]of[[-.36,.24],[.36,.24],[0,-.34]])a("legs",new j(.08,.1,.48,6),f,-.42,p,h,339478,.2,u),a("legs",new j(.15,.15,.14,10),f,-.66,p,1120295,0,.1,{rot:[0,0,Math.PI/2]})}else{a("torso",new j(.32,.28,.64,12),0,.06,0,h,339478,.2,u),a("shell",new rt(.31,.045,6,14),0,.22,0,15381256,7421714,.35,{rot:[Math.PI/2,0,0]}),a("shell",new W(.36,.22,.12),0,.06,.28,d,339478,.25,u),a("sensor",new Oe(.24,12,10),0,.56,.02,12248829,959977,.5,{transparent:!0,opacity:.48,metalness:.2,roughness:.1}),a("sensor",new Oe(.1,8,8),0,.54,.08,3718648,3718648,1.7),a("head",new j(.25,.26,.12,10),0,.42,.02,d,339478,.2,u);for(let f of[-1,1])a("arms",new Oe(.11,8,6),f*.4,.26,0,d,339478,.2,u),a("arms",new j(.08,.07,.38,8),f*.44,.06,.12,h,339478,.2,{...u,rot:[-.55,0,0]}),a("arms",new Ne(.045,.16,5),f*.42,-.1,.32,15680580,10033947,.6,{rot:[Math.PI/2,0,0]});a("core",new j(.13,.13,.24,8),0,.14,-.32,3800852,3800852,1.4,{rot:[Math.PI/2,0,0]});for(let f of[-1,1])a("legs",new j(.11,.12,.48,8),f*.19,-.48,0,d,339478,.2,u),a("legs",new W(.22,.1,.32),f*.19,-.72,.06,h,339478,.2,u)}}else if(t==="wildDog"||t==="moleRat"||t==="gecko"||t==="nightstalker"){let c=t==="gecko",h=t==="nightstalker",d=t==="moleRat",u=c?6660877:h?4988309:d?11817737:7877903,f=c?14285213:h?8141549:d?14078929:4528643;if(a("torso",new j(.2,.24,.78,10),0,-.14,0,u,339478,.2,{rot:[Math.PI/2,0,0],scale:[1,1,.85]}),a("belly",new Oe(.21,8,6),0,-.22,.02,f,339478,.15,{scale:[.9,.65,1.65]}),a("head",new Oe(.19,10,8),0,.08,.48,u,339478,.22),a("head",new j(.08,.14,.28,8),0,.02,.68,u,339478,.22,{rot:[Math.PI/2,0,0]}),l("head",.09,.14,.6,h?3800852:c?16436245:15680580,.038),d)for(let p of[-1,1])a("head",new W(.04,.12,.03),p*.04,-.08,.8,16708551,7421714,.2);else if(c){a("head",new j(.32,.2,.04,10),0,.06,.36,16347926,8138002,.45,{rot:[Math.PI/2.3,0,0]});for(let p of[-.25,-.05,.15])a("torso",new Ne(.05,.18,4),0,.12,p,16436245,7421714,.35)}else if(h)for(let p of[-1,1])a("head",new Ne(.025,.14,5),p*.06,-.08,.78,16708551,0,.1,{rot:[Math.PI,0,0]}),a("head",new Ne(.05,.18,4),p*.14,.24,.42,3800852,1467700,.5,{rot:[-.3,0,p*-.4]});else{a("torso",new rt(.18,.035,6,12),0,0,.34,14427686,4524554,.35,{rot:[.4,0,0]});for(let p of[-1,1])a("head",new Ne(.055,.16,4),p*.11,.26,.44,u,339478,.2)}for(let[p,x,m]of[[-.19,.28,"arms"],[.19,.28,"arms"],[-.19,-.28,"legs"],[.19,-.28,"legs"]])a(m,new j(.065,.05,.44,7),p,-.44,x,u,339478,.2),a(m,new Oe(.075,6,5),p,-.68,x+.04,f,339478,.2,{scale:[1,.6,1.3]});if(a("stinger",new j(.04,.065,.52,6),0,-.06,-.6,u,339478,.2,{rot:[Math.PI/2.6,0,0]}),h)for(let p=0;p<3;p++)a("stinger",new Oe(.065-p*.01,7,5),0,.06+p*.04,-.84-p*.08,16436245,8736014,.7)}else{let c=t==="deathclaw",h=t==="superMutant",d=t==="yaoGuai",u=t==="gulper",f=t==="centaur",p=t==="ghoul",x=t==="gunner",m=c?8330525:h?5078031:d?7877903:u?1409085:f?10424889:p?9584654:x?3560212:5722958,g=c?4524554:h?4144966:x?3359061:7421714,y=c?1.18:h||d?1.12:1;if(a("torso",new j(.29*y,.23*y,.62*y,9),0,.08,0,m,339478,.2,{scale:[1.08,1,.72]}),a("belly",new Oe(.24*y,8,6),0,-.14,.06,u?10741301:m,339478,.2,{scale:[1,.85,.8]}),c||d||u)for(let E=0;E<4;E++)a("shell",new Ne(.06*y,.26*y,5),0,.36-E*.16,-.24-E*.02,c?16708551:g,4524554,.35,{rot:[-.85,0,0]});else!p&&!f&&(a("shell",new W(.56*y,.34*y,.38*y),0,.16,0,g,339478,.18,{metalness:.35,roughness:.55}),a("shell",new Oe(.16*y,8,6),-.34*y,.28,0,g,339478,.2,{metalness:.4}),a("shell",new Oe(.16*y,8,6),.34*y,.28,0,g,339478,.2,{metalness:.4}),t==="raider"&&(a("shell",new Ne(.035,.2,5),-.4,.44,0,13948120,0,.1,{rot:[0,0,.35]}),a("shell",new Ne(.035,.2,5),.4,.44,0,13948120,0,.1,{rot:[0,0,-.35]})));let M=.56*y;if(c){a("head",new It(.21,1),0,M,.1,m,4524554,.3,{scale:[.95,.9,1.3]}),a("head",new W(.18,.08,.22),0,M-.1,.24,g,0,.1),l("head",.09,M+.04,.26,15680580,.042);for(let E of[-1,1])a("head",new Ne(.055,.44,6),E*.22,M+.22,-.06,16708551,7421714,.25,{rot:[.55,0,E*-.45]}),a("head",new Ne(.025,.1,4),E*.06,M-.06,.34,16777215,0,.1,{rot:[Math.PI,0,0]})}else if(d){a("head",new Oe(.22,10,8),0,M-.04,.14,m,339478,.2),a("head",new j(.1,.14,.22,8),0,M-.1,.32,4528643,0,.1,{rot:[Math.PI/2,0,0]}),l("head",.09,M,.28,15680580,.04);for(let E of[-1,1])a("head",new Oe(.06,6,5),E*.17,M+.14,.1,m,339478,.2)}else if(u){a("head",new Oe(.25,10,8),0,M-.04,.14,m,1332013,.35,{scale:[1.35,.72,1.15]}),l("head",.18,M+.04,.24,16436245,.052);for(let E of[-1,1])a("head",new Ne(.05,.18,4),E*.34,M-.04,.04,10741301,3800852,.6,{rot:[0,0,E*-1.2]})}else if(f){a("head",new It(.22,1),0,M-.06,.12,12456508,4982041,.35,{scale:[1.2,.9,1]}),l("head",.1,M,.26,16436245,.045);for(let E of[-.08,0,.08])a("head",new j(.025,.015,.36,5),E,M-.24,.28,16007006,8917815,.4,{rot:[.8,0,E*2]})}else{let E=h?6660877:p?10576391:14078929;a("head",new Oe(.18*y,10,8),0,M,.04,E,339478,.2),x||t==="raider"?(a("head",new Oe(.2,10,8,0,Math.PI*2,0,Math.PI*.55),0,M+.02,.04,x?1976635:5722958,339478,.2),a("head",new W(.22,.08,.12),0,M+.01,.18,x?3718648:15680580,x?165063:10033947,1.1)):l("head",.075*y,M+.02,.19*y,p?3800852:16707722,.036)}for(let E of[-1,1])if(a("arms",new j(.095*y,.08*y,.46*y,8),E*.4*y,.08,.06,m,339478,.2,{rot:[-.25,0,E*.12]}),c||d){a("claws",new Oe(.11*y,7,5),E*.43*y,-.18,.16,m,339478,.2);for(let v of[-.06,0,.06])a("claws",new Ne(.026*y,.28*y,5),E*.43*y+v,-.26,.28,16708551,7421714,.3,{rot:[Math.PI/2.2,0,0]})}else a("claws",new Oe(.09*y,7,5),E*.42*y,-.16,.16,m,339478,.2);if(t==="raider"||x||h){let E=h?.72:.54;a("arms",new W(.09,.12,E),.42*y,-.1,.38,2565930,0,.1,{metalness:.6,roughness:.4}),x&&a("arms",new W(.05,.05,.16),.42*y,-.06,.6,3718648,3718648,1.4)}f&&a("arms",new j(.05,.04,.38,6),.18,.24,.26,12456508,4982041,.3,{rot:[.9,0,-.4]});for(let E of[-1,1])a("legs",new j(.11*y,.09*y,.52*y,8),E*.17*y,-.46,0,3359061,339478,.2),a("legs",new W(.18*y,.11,.28*y),E*.17*y,-.72,.05,1976635,0,.15)}if(e&&(e.isBoss||e.isLegendary)){let c=e.isBoss?15680580:16436245,h=new S(new rt(.46,.025,6,24),new Ye({color:c,transparent:!0,opacity:.85}));h.rotation.x=Math.PI/2,h.position.y=.92,n.add(h)}return{group:n,partMap:i}}syncVatsEnemy(e){if(!this.isVatsMounted()||!this.vats.stageGroup||!e)return!1;let t=`${e.id||""}|${e.name||""}|${e.isBoss?1:0}|${e.isLegendary?1:0}`;if(t!==this.vats.enemySig){this.vats.enemySig=t,this.vats.enemyGroup&&this.vats.stageGroup.remove(this.vats.enemyGroup);let n=this._buildVatsEnemyModel(e);this.vats.enemyGroup=n.group,this.vats.partMap=n.partMap,this.vats.stageGroup.add(n.group);let i=za(e);cn(`enemy:${e.id||i}`,n.group,{targetHeight:1.48,baseY:-.76})||cn(`enemy:${i}`,n.group,{targetHeight:1.48,baseY:-.76}),this.setVatsPartFocus(this.vats.focusedPart||"torso")}return!0}_getMeshWorldPoint(e,t){let n=t||new V;if(e&&typeof e.getWorldPosition=="function")return e.getWorldPosition(n),n;let i=e&&e.position?e.position:{x:0,y:0,z:0};return typeof n.set=="function"?n.set(Number(i.x)||0,Number(i.y)||0,Number(i.z)||0):(n.x=Number(i.x)||0,n.y=Number(i.y)||0,n.z=Number(i.z)||0),n}_resolveVatsPartFocusPoint(e){let t=this.vats;if(!t.partMap)return null;let n=t.partMap.get(e);if(!n||!n.length)return null;t.enemyGroup&&typeof t.enemyGroup.updateMatrixWorld=="function"&&t.enemyGroup.updateMatrixWorld(!0);let i=n.map(h=>this._getMeshWorldPoint(h,new V));if(i.length===1)return i[0];let r=1/0,o=-1/0;for(let h of i)h.x<r&&(r=h.x),h.x>o&&(o=h.x);if(o-r>.45&&["wings","arms","claws","legs"].includes(e)){let h=t.camera&&t.camera.position?t.camera.position:{x:0,y:0,z:3},d=i.filter(p=>p.x<0),u=i.filter(p=>p.x>=0),f=p=>{let x={x:0,y:0,z:0};for(let g of p)x.x+=g.x,x.y+=g.y,x.z+=g.z;let m=p.length||1;return x.x/=m,x.y/=m,x.z/=m,x};if(d.length&&u.length){let p=f(d),x=f(u),m=Math.hypot(p.x-(h.x||0),p.y-(h.y||0),p.z-(h.z||0)),y=Math.hypot(x.x-(h.x||0),x.y-(h.y||0),x.z-(h.z||0))<=m+.08?x:p;return new V(y.x,y.y,y.z)}}let a=0,l=0,c=0;for(let h of i)a+=h.x,l+=h.y,c+=h.z;return new V(a/i.length,l/i.length,c/i.length)}getVatsProjectedAnchors(e){let t=this.vats;if(!this.isVatsMounted()||!t.camera||!t.camera.matrixWorldInverse?.elements||!t.camera.projectionMatrix?.elements||!t.partMap||!Array.isArray(e)||typeof V!="function")return null;let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=this._resolveVatsPartFocusPoint(r&&r.key);if(!o||typeof o.project!="function"){n.push(null);continue}let a=o.clone().project(t.camera);if(!Number.isFinite(a.x)||!Number.isFinite(a.y)){n.push(null);continue}let l=Math.max(8,Math.min(92,Math.round((a.x+1)*.5*1e3)/10)),c=Math.max(8,Math.min(92,Math.round((1-a.y)*.5*1e3)/10));n.push({idx:i,ax:l,ay:c})}return n}setVatsPartFocus(e){let t=this.vats;if(t.focusedPart=e||"torso",!t.partMap)return;let n=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,i=Array.isArray(n?.crippledParts)?n.crippledParts:[];for(let[r,o]of t.partMap.entries()){let a=r===t.focusedPart,l=i.includes(r);for(let c of o)!c.material||!c.material.emissive||(a?(c.material.emissive.setHex(16436245),c.material.emissiveIntensity=1.25):l?(c.material.emissive.setHex(14427686),c.material.emissiveIntensity=.85):(c.material.emissive.setHex(c.userData.baseEmissive??339478),c.material.emissiveIntensity=c.userData.baseEmissiveIntensity??.22))}if(t.targetBracket){let r=this._resolveVatsPartFocusPoint(t.focusedPart);r?(t.targetBracket.position.set(r.x,r.y,r.z+.14),t.targetBracket.visible=!0):t.targetBracket.visible=!1}}triggerVatsHit(e,t,n){let i=this.vats;if(!this.isVatsMounted())return!1;if(t!=="miss"&&(i.hitShake=t==="crit"?1:.6,i.hitFlash=1,i.camKick=t==="crit"?.42:.22),i.beamGroup){this._clearGroup(i.beamGroup);let r=this._resolveVatsPartFocusPoint(n||i.focusedPart)||new V(0,.1,0);if(t==="miss"){let o=new S(new j(.018,.025,2.5,6),new Ye({color:9741240,transparent:!0,opacity:.75}));o.position.set(r.x+.42,r.y+.28,r.z+.9),o.rotation.set(Math.PI/2,0,-.28),i.beamGroup.add(o)}else if(e==="flame")for(let o=0;o<3;o++){let a=o===0?16707722:o===1?16347926:14427686,l=new S(new Ne(.14+o*.08,1.5-o*.2,7),new Ye({color:a,transparent:!0,opacity:.85-o*.15}));l.position.set(r.x,r.y,r.z+.75-o*.15),l.rotation.x=-Math.PI/2,i.beamGroup.add(l)}else if(e==="emp"){let o=new S(new j(.032,.032,2.3,6),new Ye({color:2282478}));o.position.set(r.x,r.y,r.z+1.05),o.rotation.x=Math.PI/2,i.beamGroup.add(o);for(let a of[.26,.42]){let l=new S(new rt(a,.024,6,16),new Ye({color:3718648,transparent:!0,opacity:.9}));l.position.copy(r),i.beamGroup.add(l)}}else if(e==="melee"){let o=new S(new rt(.36,.035,6,14,Math.PI*.85),new Ye({color:t==="crit"?16436245:16317180}));o.position.set(r.x,r.y,r.z+.16),o.rotation.z=-Math.PI*.2,i.beamGroup.add(o)}else{let o=e==="plasma"?3800852:e==="laser"?15680580:16436245,a=e==="plasma"?.05:e==="laser"?.022:.028,l=new S(new j(a,a*1.2,2.3,6),new Ye({color:o}));l.position.set(r.x,r.y,r.z+1.05),l.rotation.x=Math.PI/2,i.beamGroup.add(l);let c=new S(new at(t==="crit"?.26:.16,0),new Ye({color:t==="crit"?16436245:o,transparent:!0,opacity:.92}));c.position.copy(r),i.beamGroup.add(c)}if(t==="crit"){let o=new S(new wn(.45,.72,24),new Ye({color:16436245,side:wt,transparent:!0,opacity:.92}));o.rotation.x=-Math.PI/2,o.position.set(0,-.73,0),i.beamGroup.add(o)}setTimeout(()=>{i.beamGroup&&this._clearGroup(i.beamGroup)},220)}return!0}_startVatsLoop(){let e=this.vats,t=()=>{if(!this.isVatsMounted()){e.rafId=null;return}this.renderVatsFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderVatsFrame(){let e=this.vats;if(!this.isVatsMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();if(e.enemyGroup){e.pointer.down||(e.orbit.yaw+=.004);let o=0;if(e.hitShake>.02?(o=Math.sin(t*.08)*e.hitShake*.12,e.hitShake*=.85):e.hitShake=0,e.enemyGroup.position.set(o,Math.sin(t*.003)*.03,0),e.enemyGroup.userData.wingL&&e.enemyGroup.userData.wingR){let a=Math.sin(t*.03)*.28,l=e.enemyGroup.userData.wingL.userData?.baseRotZ??Math.PI/2.6,c=e.enemyGroup.userData.wingR.userData?.baseRotZ??-Math.PI/2.6;e.enemyGroup.userData.wingL.rotation.z=l+a,e.enemyGroup.userData.wingR.rotation.z=c-a}}if(e.ringMesh){e.ringMesh.rotation.z=t*.0012;let o=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,a=Number(o?.bleedTurns||0)>0;e.ringMesh.material&&e.ringMesh.material.color&&(e.ringMesh.material.color.setHex(a?15680580:3800852),e.ringMesh.material.opacity=a?.55+Math.sin(t*.012)*.25:.52)}if(e.hitFlash>.02){e.hitFlash*=.82;let o=e.partMap?e.partMap.get(e.focusedPart||"torso"):null;if(o)for(let a of o)a.material&&a.material.emissive&&(a.material.emissive.setHex(16777215),a.material.emissiveIntensity=1.25+e.hitFlash*1.4)}else e.hitFlash>0&&(e.hitFlash=0,this.setVatsPartFocus(e.focusedPart||"torso"));if(e.scanRing){let o=Math.sin(t*.0024)*.5+.5;e.scanRing.position.y=-.62+o*1.28,e.scanRing.material&&(e.scanRing.material.opacity=.28+Math.sin(t*.006)*.18)}e.camKick>.008?e.camKick*=.84:e.camKick=0;let n=Math.max(1.85,e.orbit.distance-e.camKick),i=Math.cos(e.orbit.pitch)*n,r=Math.sin(e.orbit.pitch)*n;if(e.camera.position.set(Math.sin(e.orbit.yaw)*i,r+.1,Math.cos(e.orbit.yaw)*i),e.camera.lookAt(0,0,0),e.camera&&typeof e.camera.updateMatrixWorld=="function"&&e.camera.updateMatrixWorld(!0),e.targetBracket&&e.targetBracket.visible){let o=this._resolveVatsPartFocusPoint(e.focusedPart||"torso");if(o){let l=Number(e.camera.position.x)||0,c=Number(e.camera.position.y)||0,h=Number(e.camera.position.z)||0,d=l-o.x,u=c-o.y,f=h-o.z,p=Math.hypot(d,u,f)||1;e.targetBracket.position.set(o.x+d/p*.16,o.y+u/p*.16,o.z+f/p*.16)}let a=.92+Math.sin(t*.008)*.12;e.targetBracket.scale.setScalar(a),typeof e.targetBracket.lookAt=="function"&&e.targetBracket.lookAt(e.camera.position)}if(typeof UI<"u"&&typeof UI.updateVats3dAnchors=="function"&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let o=this.getVatsProjectedAnchors(Combat.bodyParts);o&&UI.updateVats3dAnchors(o)}return e.renderer.render(e.scene,e.camera),!0}mountScene(e,t,n={}){if(typeof document>"u"||!e)return!1;let i=this.sceneStage;if(i.mounted&&i.container===e&&i.renderer)return this.syncScene(t,n);this.unmountScene();let r=document.createElement("canvas");r.id="scene-3d-canvas",r.className="w-full h-full block cursor-grab active:cursor-grabbing";let o;try{o=Xa(r)}catch{return!1}let a=new Bn,l=t==="ghost_city"||n.cityId==="ghost_city",c=l?721940:397322;a.background=new Te(c),a.fog=new ci(c,l?.065:.032);let h=Math.max(240,e.clientWidth||440),d=Math.max(140,e.clientHeight||200),u=new _t(44,h/d,.1,80),f=new Wn(l?12616956:12318672,988970,.95);a.add(f);let p=new on(l?14202110:16708551,1.35);p.position.set(4.5,8.5,5.5),p.castShadow=!0,p.shadow.mapSize.set(512,512),a.add(p);let x=new _e;return a.add(x),e.innerHTML="",e.appendChild(r),o.setSize(h,d,!1),i.mounted=!0,i.container=e,i.renderer=o,i.scene=a,i.camera=u,i.rootGroup=x,i.kind=t,i.sig="",i.orbitYawOffset=0,this._bindSceneInput(r),typeof window<"u"&&window.addEventListener("resize",i.boundResize),this.syncScene(t,n,!0),this._startSceneLoop(),!0}_bindSceneInput(e){let t=this.sceneStage,n=(o,a)=>{t.pointer.down=!0,t.pointer.lastX=o,t.pointer.lastY=a},i=(o,a)=>{if(!t.pointer.down)return;let l=o-t.pointer.lastX;t.pointer.lastX=o,t.pointer.lastY=a,t.kind==="char"?t.orbitYawOffset-=l*.012:t.orbitYawOffset=Math.max(-1.6,Math.min(1.6,t.orbitYawOffset-l*.009))},r=()=>{t.pointer.down=!1};e.addEventListener("pointerdown",o=>n(o.clientX,o.clientY)),e.addEventListener("pointermove",o=>i(o.clientX,o.clientY)),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",r)}resizeScene(){let e=this.sceneStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(240,e.container.clientWidth||440),n=Math.max(140,e.container.clientHeight||200);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}syncScene(e,t={},n=!1){let i=this.sceneStage;if(!i.mounted||!i.rootGroup||!i.scene)return!1;let r=typeof Game<"u"&&Game.state?Game.state:null,o=t.cityId||r?.currentCityId||"rusty_springs",a=t.subView||(e==="camp"?"main":e),l=Number(t.campLevel||r?.camp?.level||1),c=t.cookMethod||"grill",h=!!t.cookingActive,d=t.biome||r?.currentBiome||"wasteland",u=r?.equip?.body?.id||r?.equip?.armor?.id||"",f=r?.equip?.head?.id||"",p=r?.equip?.arms?.id||"",x=r?.equip?.legs?.id||"",m=r?.equip?.feet?.id||"",g=r?.equip?.back?.id||"",y=r?.equip?.weapon?.id||"",M=r?.companion?.id||"",E=e==="ghost_city"||o==="ghost_city",v=E?721940:e==="char"||e==="minigame"?200965:397322;i.scene.background&&typeof i.scene.background.setHex=="function"&&i.scene.background.setHex(v),i.scene.fog&&i.scene.fog.color&&typeof i.scene.fog.color.setHex=="function"&&(i.scene.fog.color.setHex(v),i.scene.fog.density=E?.065:e==="char"||e==="minigame"?.02:.032);let T=e==="minigame"?String(t.minigameType||"hacking"):"",_=e==="minigame"?Number(t.mgState?.digits||t.mgState?.guess?.length||0):0,w=e==="minigame"?`minigame|${T}|${_}`:`${e}|${o}|${a}|${l}|${c}|${h?1:0}|${d}|${f}|${u}|${p}|${x}|${m}|${g}|${y}|${M}`;w!==i.sig?(i.sig=w,i.kind=e,e==="minigame"?i.anim=sf(i.rootGroup,{minigameType:T,mgState:t.mgState}):e==="char"?i.anim=Kd(i.rootGroup,t,r):e==="camp"?i.anim=qd(i.rootGroup,{biome:d,campLevel:l,subView:a,cookMethod:c,cookingActive:h},r):i.anim=Yd(i.rootGroup,{cityId:E?"ghost_city":o,subView:a},r)):e==="minigame"&&i.anim&&typeof i.anim.updateState=="function"&&i.anim.updateState(t.mgState);let P=oh(e,{cityId:E?"ghost_city":o,subView:a});return i.desiredLook.set(P.look[0],P.look[1],P.look[2]),i.desiredOffset.set(P.offset[0],P.offset[1],P.offset[2]),n&&i.camera&&(i.lookTarget.copy(i.desiredLook),i.camera.position.copy(i.desiredLook).add(i.desiredOffset),i.camera.lookAt(i.lookTarget)),!0}_startSceneLoop(){let e=this.sceneStage;if(e.rafId)return;let t=()=>{if(!e.mounted){e.rafId=null;return}this.renderSceneFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderSceneFrame(){let e=this.sceneStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=e.anim;if(n){if(Array.isArray(n.flames))for(let h of n.flames){let d=Math.sin(t*.001*h.speed);h.mesh.scale.set(1+d*.14,1+Math.cos(t*.0014*h.speed)*.2,1-d*.12),h.mesh.position.y=h.baseY+d*.03}if(Array.isArray(n.embers))for(let h of n.embers){let d=(t*8e-4+h.phase)%1;h.mesh.position.y=.32+d*1.15,h.mesh.position.x=h.baseX+Math.sin(t*.003+h.phase)*.08,h.mesh.position.z=h.baseZ+Math.cos(t*.0028+h.phase)*.08}if(n.fireLight&&(n.fireLight.intensity=2.8+Math.sin(t*.012)*.55+Math.cos(t*.019)*.35),n.radarDish&&(n.radarDish.rotation.y=t*9e-4),Array.isArray(n.beacons))for(let h of n.beacons){h.rotation.y=t*.002;let d=.92+Math.sin(t*.006)*.14;h.scale.setScalar(d)}if(Array.isArray(n.spores))for(let h of n.spores)h.mesh.position.y=h.baseY+Math.sin(t*.0018+h.phase)*.25;if(n.scanBar&&(n.scanBar.position.x=-.25+Math.sin(t*.0025)*.55),n.sparkCore&&(n.sparkCore.scale.setScalar(.8+Math.abs(Math.sin(t*.02))*.75),n.sparkCore.rotation.y=t*.01),Array.isArray(n.companions))for(let h of n.companions)h.userData?.tail&&(h.userData.tail.rotation.y=Math.sin(t*.01)*.4),h.userData?.isBot&&(h.position.y=Math.sin(t*.004)*.08);n.kind==="char"&&(n.scanBeam&&(n.scanBeam.position.y=.2+(Math.sin(t*.0022)+1)*.5*1.15),n.scanRing&&(n.scanRing.rotation.z=t*.0012),n.player&&(n.player.position.y=Math.sin(t*.0025)*.025),n.companion&&(n.companion.userData?.tail&&(n.companion.userData.tail.rotation.y=Math.sin(t*.01)*.4),n.companion.userData?.isBot&&(n.companion.position.y=Math.sin(t*.004)*.08))),n.kind==="minigame"&&n.rolling&&Array.isArray(n.diceMeshes)&&n.diceMeshes.forEach((h,d)=>{h.rotation.x=t*.014+d*1.1,h.rotation.y=t*.018+d*.7,h.position.y=.46+Math.abs(Math.sin(t*.01+d))*.35})}e.lookTarget.lerp(e.desiredLook,.12);let i=e.orbitYawOffset+Math.sin(t*35e-5)*.07,r=Math.cos(i),o=Math.sin(i),a=e.desiredOffset.x*r+e.desiredOffset.z*o,l=-e.desiredOffset.x*o+e.desiredOffset.z*r,c=new V(e.lookTarget.x+a,e.lookTarget.y+e.desiredOffset.y,e.lookTarget.z+l);return e.camera.position.lerp(c,.12),e.camera.lookAt(e.lookTarget),e.renderer.render(e.scene,e.camera),!0}unmountScene(){let e=this.sceneStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}mountVault(e){if(typeof document>"u"||!e)return!1;this.unmountVault();let t=document.createElement("canvas");t.id="vault-3d-canvas",t.className="absolute inset-0 w-full h-full block z-[2] pointer-events-none";let n;try{n=Xa(t)}catch{return!1}let i=new Bn;i.background=new Te(264454),i.fog=new ci(264454,.055);let r=Math.max(320,e.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),o=Math.max(240,e.clientHeight||(typeof window<"u"?window.innerHeight:480)||480),a=new _t(48,r/o,.1,60);a.position.set(0,.3,6.2),i.add(new Wn(8843180,988970,.85));let l=new on(16707722,1.3);l.position.set(3,5,6),i.add(l);let c=Zd(i);e.appendChild(t),n.setSize(r,o,!1);let h=this.vaultStage;h.mounted=!0,h.container=e,h.renderer=n,h.scene=i,h.camera=a,h.parts=c,h.startedAt=typeof performance<"u"&&performance.now?performance.now():Date.now(),typeof window<"u"&&window.addEventListener("resize",h.boundResize),this.renderVaultFrame();let d=()=>{if(!h.mounted){h.rafId=null;return}this.renderVaultFrame(),typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d))};return typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d)),!0}resizeVault(){let e=this.vaultStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(320,e.container.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),n=Math.max(240,e.container.clientHeight||(typeof window<"u"?window.innerHeight:480)||480);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderVaultFrame(){let e=this.vaultStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera||!e.parts)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=Math.max(0,(t-e.startedAt)/1e3),i=n<.7?Math.sin(n*42)*.035:0,r=Math.max(0,Math.min(1,(n-.65)/2.7)),o=r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2;e.parts.doorPivot.position.x=-o*3.15+i,e.parts.doorPivot.position.z=.15+Math.sin(r*Math.PI)*.35,e.parts.doorPivot.rotation.z=o*2.15;let a=Math.max(0,Math.min(1,(n-1.9)/2.8)),l=a*a*(3-2*a);return e.camera.position.set(i*.5,.3-l*.1,6.2-l*8.4),e.camera.lookAt(0,.2,-5),e.parts.warnLight&&(e.parts.warnLight.intensity=2+Math.max(0,Math.sin(n*9))*3.2),e.renderer.render(e.scene,e.camera),!0}unmountVault(){let e=this.vaultStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}let t=document.getElementById("vault-3d-canvas");t&&t.parentElement&&t.parentElement.removeChild(t),e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.parts=null}isPreviewMounted(){let e=this.previewStage;return!!(e.mounted&&e.container&&e.container.parentElement)}mountPreview(e,t,n=null){if(typeof document>"u"||!e||!t)return!1;this.unmountPreview();let i=document.createElement("canvas");i.id="preview-3d-canvas",i.className="w-full h-full block cursor-grab active:cursor-grabbing";let r;try{r=Xa(i)}catch{return!1}let o=new Bn;o.background=new Te(200965),o.fog=new ci(200965,.04);let a=Math.max(160,e.clientWidth||220),l=Math.max(130,e.clientHeight||160),c=new _t(40,a/l,.1,40);o.add(new Wn(8843180,988970,1.05));let h=new on(16708551,1.45);h.position.set(2.5,4.5,3.5),o.add(h);let d=new on(3800852,.55);d.position.set(-3,2,-3),o.add(d);let u=new _e;o.add(u);let f;if(t.__dungeonPortal)f=tf(u,t.dungeonType);else if(t.__caravanPreview)f=jd(u);else if(t.__monsterPreview){let M=t.isApex?16096779:t.isBoss?15680580:3800852,E=new _e,v=new S(new j(.85,.98,.14,16),new L({color:465420,roughness:.72,metalness:.25,flatShading:!0}));v.position.y=-.58,E.add(v);let T=new S(new rt(.82,.024,8,24),new L({color:M,emissive:M,emissiveIntensity:1.6}));T.rotation.x=Math.PI/2,T.position.y=-.49,E.add(T);let w=this._buildVatsEnemyModel({id:t.enemyId||"raider",name:t.name||""})?.group||new _e;try{let D=new zt().setFromObject(w),U=new V,B=new V;D.getSize(U),D.getCenter(B);let I=1.18/Math.max(.5,U.x,U.y,U.z);w.scale.setScalar(I),w.position.set(-B.x*I,-D.min.y*I-.5,-B.z*I)}catch{w.scale.setScalar(.55),w.position.set(0,-.48,0)}let P=new _e;P.add(w);let C=za({id:t.enemyId||"raider",name:t.name||""});cn(`enemy:${t.enemyId||C}`,P,{targetHeight:1.18,baseY:-.5})||cn(`enemy:${C}`,P,{targetHeight:1.18,baseY:-.5}),E.add(P),u.add(E),f={kind:"monster",turntable:E,itemMesh:P,staticY:!0}}else f=Jd(u,t,n);e.innerHTML="",e.appendChild(i),r.setSize(a,l,!1);let p=this.previewStage;p.mounted=!0,p.container=e,p.renderer=r,p.scene=o,p.camera=c,p.rootGroup=u,p.anim=f,p.orbitYaw=.45,p.orbitPitch=.25,p.sig=`${t.id||t.name||""}|${n?.upgradeLevel||0}|${n?.props?.modCount||0}`;let x=(M,E)=>{p.pointer.down=!0,p.pointer.lastX=M,p.pointer.lastY=E},m=(M,E)=>{if(!p.pointer.down)return;let v=M-p.pointer.lastX,T=E-p.pointer.lastY;p.pointer.lastX=M,p.pointer.lastY=E,p.orbitYaw-=v*.015,p.orbitPitch=Math.max(-.45,Math.min(.85,p.orbitPitch+T*.01))},g=()=>{p.pointer.down=!1};i.addEventListener("pointerdown",M=>x(M.clientX,M.clientY)),i.addEventListener("pointermove",M=>m(M.clientX,M.clientY)),i.addEventListener("pointerup",g),i.addEventListener("pointercancel",g),i.addEventListener("pointerleave",g),typeof window<"u"&&window.addEventListener("resize",p.boundResize),this.renderPreviewFrame();let y=()=>{if(!p.mounted){p.rafId=null;return}this.renderPreviewFrame(),typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y))};return typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y)),!0}resizePreview(){let e=this.previewStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(160,e.container.clientWidth||220),n=Math.max(130,e.container.clientHeight||160);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderPreviewFrame(){let e=this.previewStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now();e.anim&&e.anim.itemMesh&&(e.anim.staticY||(e.anim.itemMesh.position.y=.08+Math.sin(t*.0028)*.04),e.pointer.down||(e.anim.itemMesh.rotation.y=t*.0011));let n=2.25,i=Math.cos(e.orbitPitch);return e.camera.position.set(Math.sin(e.orbitYaw)*i*n,Math.sin(e.orbitPitch)*n+.12,Math.cos(e.orbitYaw)*i*n),e.camera.lookAt(0,.02,0),e.renderer.render(e.scene,e.camera),!0}unmountPreview(){let e=this.previewStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}};window.World3DEngine=new lh;})();
