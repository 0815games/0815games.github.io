(()=>{var Yo="187";var uu=0,Hl=1,du=2;var qn=1,fu=2,Xs=3,Yn=0,nn=1,xt=2,is=0,qs=1,Dl=2,Nl=3,Ul=4,pu=5;var ss=100,mu=101,gu=102,xu=103,yu=104,Eu=200,_u=201,Mu=202,vu=203,Bl=204,Fl=205,wu=206,Su=207,Tu=208,bu=209,Ru=210,Au=211,Cu=212,Iu=213,Pu=214,vo=0,wo=1,So=2,As=3,To=4,bo=5,Ro=6,Ao=7,Ol=0,Lu=1,Hu=2,Kn=0,Gl=1,zl=2,kl=3,Vl=4,Wl=5,Xl=6,ql=7,_l="attached",Du="detached",Yl=300,rs=301,Ys=302,Ko=303,$o=304,Li=1e3,wn=1001,Cs=1002,Tt=1003,Zo=1004;var os=1005;var Dt=1006,Ks=1007;var bn=1008;var cn=1009,Kl=1010,$l=1011,$s=1012,Jo=1013,Hn=1014,xn=1015,Dn=1016,jo=1017,Qo=1018,as=1020,Zl=35902,Jl=35899,jl=1021,Ql=1022,Rn=1023,li=1026,Ei=1027,ea=1028,ta=1029,Bi=1030,na=1031;var ia=1033,Dr=33776,Nr=33777,Ur=33778,Br=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37488,da=37489,Fr=37490,fa=37491,pa=37808,ma=37809,ga=37810,xa=37811,ya=37812,Ea=37813,_a=37814,Ma=37815,va=37816,wa=37817,Sa=37818,Ta=37819,ba=37820,Ra=37821,Aa=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Or=36285,Ha=36286;var $i=2300,Zi=2301,_o=2302,Ml=2303,vl=2400,wl=2401,Sl=2402,Nu=2500;var ec=0,Gr=1,Zs=2,Uu=3200;var Da=0,Bu=1,_i="",gt="srgb",Qt="srgb-linear",gr="linear",at="srgb";var Mo=7680;var Fu=519,Ou=512,Gu=513,zu=514,tc=515,ku=516,Vu=517,nc=518,ic=519,sc=35044;var rc="300 es",Sn=2e3,Is=2001;function df(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ff(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wu(){let s=Ps("canvas");return s.style.display="block",s}var wh={},Ls=null;function xr(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function Xu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){s=Xu(s);let e="THREE."+s.shift();if(Ls)Ls("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Xu(s);let e="THREE."+s.shift();if(Ls)Ls("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ki(...s){let e=s.join(" ");e in wh||(wh[e]=!0,Ie(...s))}function qu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu={[vo]:vo,[So]:Ro,[To]:To,[As]:bo,[wo]:wo,[Ro]:So,[Ao]:Ao,[bo]:As},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,pr=Math.PI/180,Ji=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[s&255]+Kt[s>>8&255]+Kt[s>>16&255]+Kt[s>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function oc(s,e){return(s%e+e)%e}function pf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function mf(s,e,t){return s!==e?(t-s)/(e-s):0}function mr(s,e,t){return(1-t)*s+t*e}function gf(s,e,t,n){return mr(s,e,1-Math.exp(-t*n))}function xf(s,e=1){return e-Math.abs(oc(s,e*2)-e)}function yf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ef(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _f(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Mf(s,e){return s+Math.random()*(e-s)}function vf(s){return s*(.5-Math.random())}function wf(s){s!==void 0&&(Sh=s);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(s){return s*pr}function Tf(s){return s*Ji}function bf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Rf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ac(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Af(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Na(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lc(s,e){if(e.constructor===Float32Array)return s;let t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function cc(s,e){if(e.constructor===Float32Array)return s;let t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Ua={DEG2RAD:pr,RAD2DEG:Ji,generateUUID:$n,clamp:Je,euclideanModulo:oc,mapLinear:pf,inverseLerp:mf,lerp:mr,damp:gf,pingpong:xf,smoothstep:yf,smootherstep:Ef,randInt:_f,randFloat:Mf,randFloatSpread:vf,seededRandom:wf,degToRad:Sf,radToDeg:Tf,isPowerOfTwo:bf,ceilPowerOfTwo:Rf,floorPowerOfTwo:ac,setQuaternionFromProperEuler:Af,normalize:cc,denormalize:lc},pc=class pc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pc.prototype.isVector2=!0;var Be=pc,mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-a*f,e[t+2]=l*p+h*f+a*u-c*d,e[t+3]=h*p-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mc=class mc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mc.prototype.isVector3=!0;var W=mc,Za=new W,Th=new mn,gc=class gc{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],M=i[4],_=i[7],A=i[2],T=i[5],E=i[8];return r[0]=o*x+a*y+c*A,r[3]=o*g+a*M+c*T,r[6]=o*m+a*_+c*E,r[1]=l*x+h*y+d*A,r[4]=l*g+h*M+d*T,r[7]=l*m+h*_+d*E,r[2]=u*x+f*y+p*A,r[5]=u*g+f*M+p*T,r[8]=u*m+f*_+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gc.prototype.isMatrix3=!0;var Ge=gc,Ja=new Ge,bh=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:bh,fromXYZ:Rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:bh,fromXYZ:Rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),s}var $e=Cf();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Ps("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},If=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ja(i[o].image)):r.push(ja(i[o]))}else r=ja(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Pf=0,Qa=new W,zt=class s extends Fn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wn,i=wn,r=Dt,o=bn,a=Rn,c=cn,l=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=$n(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qa).x}get height(){return this.source.getSize(Qa).y}get depth(){return this.source.getSize(Qa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Yl;zt.DEFAULT_ANISOTROPY=1;var xc=class xc{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(f+1)/2,A=(m+1)/2,T=(h+u)/4,E=(d+x)/4,v=(p+g)/4;return M>_&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=E/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=v/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=v/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xc.prototype.isVector4=!0;var ht=xc,Io=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qo=class qo{constructor(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g)}set(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;t[0]=u+x*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lf,e,Hf)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ti.crossVectors(n,dn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ti.crossVectors(n,dn)),Ti.normalize(),Kr.crossVectors(dn,Ti),i[0]=Ti.x,i[4]=Kr.x,i[8]=dn.x,i[1]=Ti.y,i[5]=Kr.y,i[9]=dn.y,i[2]=Ti.z,i[6]=Kr.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],M=n[7],_=n[11],A=n[15],T=i[0],E=i[4],v=i[8],R=i[12],S=i[1],L=i[5],U=i[9],B=i[13],D=i[2],I=i[6],k=i[10],q=i[14],O=i[3],P=i[7],F=i[11],G=i[15];return r[0]=o*T+a*S+c*D+l*O,r[4]=o*E+a*L+c*I+l*P,r[8]=o*v+a*U+c*k+l*F,r[12]=o*R+a*B+c*q+l*G,r[1]=h*T+d*S+u*D+f*O,r[5]=h*E+d*L+u*I+f*P,r[9]=h*v+d*U+u*k+f*F,r[13]=h*R+d*B+u*q+f*G,r[2]=p*T+x*S+g*D+m*O,r[6]=p*E+x*L+g*I+m*P,r[10]=p*v+x*U+g*k+m*F,r[14]=p*R+x*B+g*q+m*G,r[3]=y*T+M*S+_*D+A*O,r[7]=y*E+M*L+_*I+A*P,r[11]=y*v+M*U+_*k+A*F,r[15]=y*R+M*B+_*q+A*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=c*f-l*u,M=a*f-l*d,_=a*u-c*d,A=o*f-l*h,T=o*u-c*h,E=o*d-a*h;return t*(x*y-g*M+m*_)-n*(p*y-g*A+m*T)+i*(p*M-x*A+m*E)-r*(p*_-x*T+g*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*a-n*o,M=t*c-i*o,_=t*l-r*o,A=n*c-i*a,T=n*l-r*a,E=i*l-r*c,v=h*x-d*p,R=h*g-u*p,S=h*m-f*p,L=d*g-u*x,U=d*m-f*x,B=u*m-f*g,D=y*B-M*U+_*L+A*S-T*R+E*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/D;return e[0]=(a*B-c*U+l*L)*I,e[1]=(i*U-n*B-r*L)*I,e[2]=(x*E-g*T+m*A)*I,e[3]=(u*T-d*E-f*A)*I,e[4]=(c*S-o*B-l*R)*I,e[5]=(t*B-i*S+r*R)*I,e[6]=(g*_-p*E-m*M)*I,e[7]=(h*E-u*_+f*M)*I,e[8]=(o*U-a*S+l*v)*I,e[9]=(n*S-t*U-r*v)*I,e[10]=(p*T-x*_+m*y)*I,e[11]=(d*_-h*T-f*y)*I,e[12]=(a*R-o*L-c*v)*I,e[13]=(t*L-n*R+i*v)*I,e[14]=(x*M-p*A-g*y)*I,e[15]=(h*A-d*M+u*y)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,y=c*l,M=c*h,_=c*d,A=n.x,T=n.y,E=n.z;return i[0]=(1-(x+m))*A,i[1]=(f+_)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+m))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(p+M)*E,i[9]=(g-y)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ps.set(i[0],i[1],i[2]).length(),a=ps.set(i[4],i[5],i[6]).length(),c=ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),In.copy(this);let l=1/o,h=1/a,d=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Sn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Is)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Sn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Sn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Is)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qo.prototype.isMatrix4=!0;var We=qo,ps=new W,In=new We,Lf=new W(0,0,0),Hf=new W(1,1,1),Ti=new W,Kr=new W,dn=new W,Ah=new We,Ch=new mn,ci=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Df=0,Ih=new W,ms=new mn,ti=new We,$r=new W,rr=new W,Nf=new W,Uf=new mn,Ph=new W(1,0,0),Lh=new W(0,1,0),Hh=new W(0,0,1),Dh={type:"added"},Bf={type:"removed"},gs={type:"childadded",child:null},el={type:"childremoved",child:null},ut=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new W,t=new ci,n=new mn,i=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new Ge}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(rr,$r,this.up):ti.lookAt($r,rr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ti),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),gs.child=e,this.dispatchEvent(gs),gs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new W(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ff={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ff)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function tl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=oc(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tl(o,r,e+1/3),this.g=tl(o,r,e),this.b=tl(o,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return $e.workingToColorSpace($t.copy(this),e),Math.round(Je($t.r*255,0,255))*65536+Math.round(Je($t.g*255,0,255))*256+Math.round(Je($t.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=gt){$e.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Zr);let n=mr(bi.h,Zr.h,t),i=mr(bi.s,Zr.s,t),r=mr(bi.l,Zr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Te;Te.NAMES=Ku;var hi=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var On=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new W,ni=new W,nl=new W,ii=new W,xs=new W,ys=new W,Nh=new W,il=new W,sl=new W,rl=new W,ol=new ht,al=new ht,ll=new ht,Pi=class s{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Pn.subVectors(i,t),ni.subVectors(n,t),nl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ni),c=Pn.dot(nl),l=ni.dot(ni),h=ni.dot(nl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ol.setScalar(0),al.setScalar(0),ll.setScalar(0),ol.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ol,r.x),o.addScaledVector(al,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),ni.subVectors(e,t),Pn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xs.subVectors(i,n),ys.subVectors(r,n),il.subVectors(e,n);let c=xs.dot(il),l=ys.dot(il);if(c<=0&&l<=0)return t.copy(n);sl.subVectors(e,i);let h=xs.dot(sl),d=ys.dot(sl);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(xs,o);rl.subVectors(e,r);let f=xs.dot(rl),p=ys.dot(rl);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ys,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Nh.subVectors(r,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(Nh,a);let m=1/(g+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kt=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),jr.subVectors(this.max,or),Es.subVectors(e.a,or),_s.subVectors(e.b,or),Ms.subVectors(e.c,or),Ri.subVectors(_s,Es),Ai.subVectors(Ms,_s),Wi.subVectors(Es,Ms);let t=[0,-Ri.z,Ri.y,0,-Ai.z,Ai.y,0,-Wi.z,Wi.y,Ri.z,0,-Ri.x,Ai.z,0,-Ai.x,Wi.z,0,-Wi.x,-Ri.y,Ri.x,0,-Ai.y,Ai.x,0,-Wi.y,Wi.x,0];return!cl(t,Es,_s,Ms,jr)||(t=[1,0,0,0,1,0,0,0,1],!cl(t,Es,_s,Ms,jr))?!1:(Qr.crossVectors(Ri,Ai),t=[Qr.x,Qr.y,Qr.z],cl(t,Es,_s,Ms,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new W,new W,new W,new W,new W,new W,new W,new W],Ln=new W,Jr=new kt,Es=new W,_s=new W,Ms=new W,Ri=new W,Ai=new W,Wi=new W,or=new W,jr=new W,Qr=new W,Xi=new W;function cl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xi.fromArray(s,r);let a=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),c=e.dot(Xi),l=t.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var At=new W,eo=new Be,Of=0,Ct=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Na(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cc(e,this.array)}};var Er=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gf=new kt,ar=new W,hl=new W,rn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(hl)),this.expandByPoint(ar.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zf=0,vn=new We,ul=new ut,vs=new W,fn=new kt,lr=new kt,Gt=new W,Mt=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(df(e)?_r:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(fn.min,lr.min),fn.expandByPoint(Gt),Gt.addVectors(fn.max,lr.max),fn.expandByPoint(Gt)):(fn.expandByPoint(lr.min),fn.expandByPoint(lr.max))}fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gt.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Gt.add(vs)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,c[R]=new W;let h=new W,d=new W,u=new W,f=new Be,p=new Be,x=new Be,g=new W,m=new W;function y(R,S,L){l[R]=l[S]=l[L]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(U),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(U),a[R].add(g),a[S].add(g),a[L].add(g),c[R].add(m),c[S].add(m),c[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,S=M.length;R<S;++R){let L=M[R],U=L.start,B=L.count;for(let D=U,I=U+B;D<I;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new W,A=new W,T=new W,E=new W;function v(R){T.fromBufferAttribute(i,R),E.copy(T);let S=a[R];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),A.crossVectors(E,S);let U=A.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,U)}for(let R=0,S=n.count;R<S;++R)l[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,d=new W;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new Ct(u,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var jt=new W,Bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Na(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cc(e,this.data.array)}},dl=new W,kf=new W,Vf=new Ge,pn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dl.subVectors(n,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(dl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vf.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wf=0,on=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=qs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=Fl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new W,fl=new W,to=new W,no=new W,Hi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fl.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),no.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=no.dot(this.direction),c=-no.dot(to),l=no.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fl).addScaledVector(to,u),f}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(c),A=Math.abs(l),T=Math.abs(h),E,v,R,S,L,U,B,D,I,k,q,O;if(_>=A&&_>=T?(R=c,U=d,I=p,O=m,c>=0?(E=l,v=h,S=u,L=f,B=x,D=g,k=y,q=M):(E=h,v=l,S=f,L=u,B=g,D=x,k=M,q=y)):A>=T?(R=l,U=u,I=x,O=y,l>=0?(E=h,v=c,S=f,L=d,B=g,D=p,k=M,q=m):(E=c,v=h,S=d,L=f,B=p,D=g,k=m,q=M)):(R=h,U=f,I=g,O=M,h>=0?(E=c,v=l,S=d,L=u,B=p,D=x,k=m,q=y):(E=l,v=c,S=u,L=d,B=x,D=p,k=y,q=m)),R===0)return null;let P=E/R,F=v/R,G=1/R,j=S-P*U,ce=L-F*U,K=B-P*I,oe=D-F*I,_e=k-P*O,Pe=q-F*O,we=_e*oe-Pe*K,Xe=j*Pe-ce*_e,bt=K*ce-oe*j;if(i){if(we<0||Xe<0||bt<0)return null}else if((we<0||Xe<0||bt<0)&&(we>0||Xe>0||bt>0))return null;let Ue=we+Xe+bt;if(Ue===0)return null;let lt=G*(we*U+Xe*I+bt*O);return(Ue>0?lt<0:lt>0)?null:this.at(lt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bh=new We,qi=new Hi,io=new rn,Fh=new W,so=new W,ro=new W,oo=new W,pl=new W,ao=new W,Oh=new W,lo=new W,w=class extends ut{constructor(e=new Mt,t=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(pl.fromBufferAttribute(d,e),o?ao.addScaledVector(pl,h):ao.addScaledVector(pl.sub(t),h))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(io.containsPoint(qi.origin)===!1&&(qi.intersectSphere(io,Fh)===null||qi.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){let T=a.getX(_),E=a.getX(_+1),v=a.getX(_+2);i=co(this,m,e,n,l,h,d,T,E,v),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),M=a.getX(g+1),_=a.getX(g+2);i=co(this,o,e,n,l,h,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){let T=_,E=_+1,v=_+2;i=co(this,m,e,n,l,h,d,T,E,v),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,_=g+2;i=co(this,o,e,n,l,h,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Xf(s,e,t,n,i,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Yn,a),c===null)return null;lo.copy(a),lo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:s}}function co(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,so),s.getVertexPosition(c,ro),s.getVertexPosition(l,oo);let h=Xf(s,e,t,n,so,ro,oo,Oh);if(h){let d=new W;Pi.getBarycoord(Oh,so,ro,oo,d),i&&(h.uv=Pi.getInterpolatedAttribute(i,a,c,l,d,new Be)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,c,l,d,new Be)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,c,l,d,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new W,materialIndex:0};Pi.getNormal(so,ro,oo,u.normal),h.face=u,h.barycoord=d}return h}var cr=new ht,Gh=new ht,zh=new ht,qf=new ht,kh=new We,ho=new W,ml=new rn,Vh=new We,gl=new Hi,Mr=class extends w{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_l,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingBox.expandByPoint(ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingSphere.expandByPoint(ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),e.ray.intersectsSphere(ml)!==!1&&(Vh.copy(i).invert(),gl.copy(e.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gh.fromBufferAttribute(i.attributes.skinIndex,e),zh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(cr.copy(t),t.set(0,0,0,0)):(cr.set(t.x,t.y,t.z,1),t.set(0,0,0)),cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=zh.getComponent(r);if(o!==0){let a=Gh.getComponent(r);kh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qf.copy(cr).applyMatrix4(kh),o)}}return t.isVector4&&(t.w=cr.w),t.applyMatrix4(this.bindMatrixInverse)}},Fs=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Os=class extends zt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Tt,h=Tt,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wh=new We,Yf=new We,vr=class s{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yf;Wh.multiplyMatrices(a,t[r]),Wh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Os(t,e,e,Rn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ie("Skeleton: No bone found with UUID:",r),o=new Fs),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ui=class extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new We,Xh=new We,uo=[],qh=new kt,Kf=new We,hr=new w,ur=new rn,di=class extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),qh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ur.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ws),Xh.multiplyMatrices(n,ws),hr.matrixWorld=Xh,hr.raycast(e,uo);for(let o=0,a=uo.length;o<a;o++){let c=uo[o];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(i*this.count),i,this.count,ea,xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new rn,$f=new Be(.5,.5),fo=new W,Di=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],_=r[14],A=r[15];if(i[0].setComponents(l-o,f-h,m-p,A-y).normalize(),i[1].setComponents(l+o,f+h,m+p,A+y).normalize(),i[2].setComponents(l+a,f+d,m+x,A+M).normalize(),i[3].setComponents(l-a,f-d,m-x,A-M).normalize(),n)i[4].setComponents(c,u,g,_).normalize(),i[5].setComponents(l-c,f-u,m-g,A-_).normalize();else if(i[4].setComponents(l-c,f-u,m-g,A-_).normalize(),t===Sn)i[5].setComponents(l+c,f+u,m+g,A+_).normalize();else if(t===Is)i[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=$f.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fo.x=i.normal.x>0?e.max.x:e.min.x,fo.y=i.normal.y>0?e.max.y:e.min.y,fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new We,Lo=class s{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Di),n[i].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Di),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Gn=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new W,Do=new W,Kh=new We,dr=new Hi,po=new rn,xl=new W,$h=new W,zn=class extends ut{constructor(e=new Mt,t=new Gn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ho.fromBufferAttribute(t,i-1),Do.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ho.distanceTo(Do);e.setAttribute("lineDistance",new rt(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Kh.copy(i).invert(),dr.copy(e.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),M=mo(this,e,dr,c,m,y,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=mo(this,e,dr,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=mo(this,e,dr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=mo(this,e,dr,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ho.fromBufferAttribute(a,i),Do.fromBufferAttribute(a,r),t.distanceSqToSegment(Ho,Do,xl,$h)>n)return;xl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(xl);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Zh=new W,Jh=new W,Gs=class extends zn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new rt(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends zn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ni=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jh=new We,Tl=new Hi,go=new rn,xo=new W,ji=class extends ut{constructor(e=new Mt,t=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;jh.copy(i).invert(),Tl.copy(e.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let g=l.getX(p);xo.fromBufferAttribute(d,g),Qh(xo,g,c,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)xo.fromBufferAttribute(d,p),Qh(xo,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(s,e,t,n,i,r,o){let a=Tl.distanceSqToPoint(s);if(a<t){let c=new W;Tl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends zt{constructor(e=[],t=rs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var fi=class extends zt{constructor(e,t,n=Hn,i,r,o,a=Tt,c=Tt,l,h=li,d=1){if(h!==li&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends fi{constructor(e,t=Hn,n=rs,i,r,o=Tt,a=Tt,c,l=li){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class s extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function p(x,g,m,y,M,_,A,T,E,v,R){let S=_/E,L=A/v,U=_/2,B=A/2,D=T/2,I=E+1,k=v+1,q=0,O=0,P=new W;for(let F=0;F<k;F++){let G=F*L-B;for(let j=0;j<I;j++){let ce=j*S-U;P[x]=ce*y,P[g]=G*M,P[m]=D,l.push(P.x,P.y,P.z),P[x]=0,P[g]=0,P[m]=T>0?1:-1,h.push(P.x,P.y,P.z),d.push(j/E),d.push(1-F/v),q+=1}}for(let F=0;F<v;F++)for(let G=0;G<E;G++){let j=u+G+I*F,ce=u+G+I*(F+1),K=u+(G+1)+I*(F+1),oe=u+(G+1)+I*F;c.push(j,ce,oe),c.push(ce,K,oe),O+=6}a.addGroup(f,O,R),f+=O,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Q=class s extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function y(){let _=new W,A=new W,T=0,E=(t-e)/n;for(let v=0;v<=r;v++){let R=[],S=v/r,L=S*(t-e)+e;for(let U=0;U<=i;U++){let B=U/i,D=B*c+a,I=Math.sin(D),k=Math.cos(D);A.x=L*I,A.y=-S*n+g,A.z=L*k,d.push(A.x,A.y,A.z),_.set(I,E,k).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-S),R.push(p++)}x.push(R)}for(let v=0;v<i;v++)for(let R=0;R<r;R++){let S=x[R][v],L=x[R+1][v],U=x[R+1][v+1],B=x[R][v+1];(e>0||R!==0)&&(h.push(S,L,B),T+=3),(t>0||R!==r-1)&&(h.push(L,U,B),T+=3)}l.addGroup(m,T,0),m+=T}function M(_){let A=p,T=new Be,E=new W,v=0,R=_===!0?e:t,S=_===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),p++;let L=p;for(let U=0;U<=i;U++){let D=U/i*c+a,I=Math.cos(D),k=Math.sin(D);E.x=R*k,E.y=g*S,E.z=R*I,d.push(E.x,E.y,E.z),u.push(0,S,0),T.x=I*.5+.5,T.y=k*.5*S+.5,f.push(T.x,T.y),p++}for(let U=0;U<i;U++){let B=A+U,D=L+U;_===!0?h.push(D,D+1,B):h.push(D+1,D,B),v+=3}l.addGroup(m,v,_===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},De=class s extends Q{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class s extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new W,_=new W,A=new W;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],_),f(t[T+2],A),c(M,_,A,y)}function c(y,M,_,A){let T=A+1,E=[];for(let v=0;v<=T;v++){E[v]=[];let R=y.clone().lerp(_,v/T),S=M.clone().lerp(_,v/T),L=T-v;for(let U=0;U<=L;U++)U===0&&v===T?E[v][U]=R:E[v][U]=R.clone().lerp(S,U/L)}for(let v=0;v<T;v++)for(let R=0;R<2*(T-v)-1;R++){let S=Math.floor(R/2);R%2===0?(u(E[v][S+1]),u(E[v+1][S]),u(E[v][S])):(u(E[v][S+1]),u(E[v+1][S+1]),u(E[v+1][S]))}}function l(y){let M=new W;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new W;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(_,1-A)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],A=o[y+4],T=Math.max(M,_,A),E=Math.min(M,_,A);T>.9&&E<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let y=new W,M=new W,_=new W,A=new W,T=new Be,E=new Be,v=new Be;for(let R=0,S=0;R<r.length;R+=9,S+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),T.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),v.set(o[S+4],o[S+5]),A.copy(y).add(M).add(_).divideScalar(3);let L=g(A);x(T,S+0,y,L),x(E,S+2,M,L),x(v,S+4,_,L)}}function x(y,M,_,A){A<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Tn=class s extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var It=class s extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var nt=class s extends zs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qi=class s extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*u-o;for(let M=0;M<l;M++){let _=M*d-r;p.push(_,-y,0),x.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let M=y+l*m,_=y+l*(m+1),A=y+1+l*(m+1),T=y+1+l*m;f.push(M,_,T),f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},en=class s extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=e,u=(t-e)/i,f=new W,p=new Be;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,M=y,_=y+n+1,A=y+n+2,T=y+1;a.push(M,_,T),a.push(_,A,T)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oe=class s extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new W,u=new W,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,_=o+M*a,A=e*Math.cos(_),T=Math.sqrt(e*e-A*A),E=0;m===0&&o===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){let R=v/t,S=i+R*r;d.x=-T*Math.cos(S),d.y=A,d.z=T*Math.sin(S),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+E,1-M),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let M=h[m][y+1],_=h[m][y],A=h[m+1][y],T=h[m+1][y+1];(m!==0||o>0)&&f.push(M,_,T),(m!==n-1||c<Math.PI)&&f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var it=class s extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],u=new W,f=new W,p=new W;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,M=(i+1)*(x-1)+g,_=(i+1)*x+g;c.push(m,y,_),c.push(y,M,_)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(eu(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(eu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=ls(s[t]);for(let i in n)e[i]=n[i]}return e}function eu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var $u={clone:ls,merge:Zt},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(i.value);break;case"m4":this.uniforms[n].value=new We().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},H=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends H{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Qf(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function tu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function ep(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Vn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Vn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wl:r=e,a=2*t-n;break;case Sl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:o=e,c=2*n-t;break;case Sl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+y*o[l+A]+M*o[c+A]+_*o[d+A];return r}},Oo=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Go=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends Vn{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=f*u+p*2,y=d[m],M=d[m+1],_=e*u+p*2,A=h[_],T=h[_+1],E=np(n,t,y,A,i);r[p]=Zu(E,x,M,T,g)}return r}};function Zu(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function tp(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function np(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Zu(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let c=tp(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var an=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),fr(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $i:t=this.InterpolantFactoryMethodDiscrete;break;case Zi:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return Zi;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;fr(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;fr(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Fe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ff(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_o,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,fr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function nu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function iu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Zi;var pi=class extends an{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=$i;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Rr.prototype.ValueTypeName="color";var mi=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};mi.prototype.ValueTypeName="number";var ko=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},gi=class extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends an{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=$i;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends an{constructor(e,t,n,i){super(e,t,n,i)}};Ui.prototype.ValueTypeName="vector";var Ar=class{constructor(e="",t=-1,n=[],i=Nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(sp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(an.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Qf(c);c=tu(c,1,h),l=tu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ip(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return Ui;case"color":return Rr;case"quaternion":return gi;case"bool":case"boolean":return pi;case"string":return xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function sp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ip(s.type);if(s.times===void 0){let n=[],i=[];ep(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),fr(s.settings)&&(t.settings={inTangents:Ii(s.settings.inTangents,Float32Array),outTangents:Ii(s.settings.outTangents,Float32Array)}),t}var Bn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(su(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!su(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function su(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new Vo,Wn=class{constructor(e){this.manager=e!==void 0?e:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},bl=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends Wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:n,onError:i});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=oi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){d.read().then(({done:M,value:_})=>{if(M)m.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let T=0,E=h.length;T<E;T++){let v=h[T];v.onProgress&&v.onProgress(A)}m.enqueue(_),y()}},M=>{m.error(M)})}}});return new Response(g)}else throw new bl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Bn.add(`file:${e}`,l);let h=oi[e];delete oi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete oi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,Wo=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Ss.get(o);d===void 0&&(d=[],Ss.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Ps("img");function c(){h(),t&&t(this);let d=Ss.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ss.delete(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),Bn.remove(`image:${e}`);let u=Ss.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Cr=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new zt,o=new Wo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},es=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xn=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yl=new We,ru=new W,ou=new W,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yo=new W,Eo=new mn,Un=new W,Ir=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yo,Eo,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yo,Eo,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new W,au=new Be,lu=new Be,_t=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ji*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,au,lu),t.subVectors(lu,au)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rl=class extends Vs{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ts=class extends es{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Al=class extends Vs{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0}},Pt=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cl=class extends Vs{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ln=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Cl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var El=new WeakMap,Pr=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{El.has(o)===!0?(i&&i(El.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),El.set(c,l),Bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ts=-90,bs=1,Ws=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Ts,bs,e,t);i.layers=this.layers,this.add(i);let r=new _t(Ts,bs,e,t);r.layers=this.layers,this.add(r);let o=new _t(Ts,bs,e,t);o.layers=this.layers,this.add(o);let a=new _t(Ts,bs,e,t);a.layers=this.layers,this.add(a);let c=new _t(Ts,bs,e,t);c.layers=this.layers,this.add(c);let l=new _t(Ts,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uc="\\[\\]\\.:\\/",rp=new RegExp("["+uc+"]","g"),dc="[^"+uc+"]",op="[^"+uc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",dc),lp=/(WCOD+)?/.source.replace("WCOD",op),cp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),up=new RegExp("^"+ap+lp+cp+hp+"$"),dp=["material","materials","bones","map"],Il=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rp,"")}static parseTrackName(e){let t=up.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);dp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Il;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var cu=new We,Lr=class{constructor(e,t,n=0,i=1/0){this.ray=new Hi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(e,t=!0,n=[]){return Pl(e,this,n,t),n.sort(hu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Pl(e[i],this,n,t);return n.sort(hu),n}};function hu(s,e){return s.distance-e.distance}function Pl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Pl(r[o],e,t,!0)}}var yc=class yc{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};yc.prototype.isMatrix2=!0;var Ll=yc;var Hr=class extends Gs{constructor(e=10,t=10,n=4473924,i=8947848){n=new Te(n),i=new Te(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,f=0,p=-a;u<=t;u++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);let x=u===r?n:i;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let h=new Mt;h.setAttribute("position",new rt(c,3)),h.setAttribute("color",new rt(l,3));let d=new Gn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function fc(s,e,t,n){let i=fp(n);switch(t){case jl:return s*e;case ea:return s*e/i.components*i.byteLength;case ta:return s*e/i.components*i.byteLength;case Bi:return s*e*2/i.components*i.byteLength;case na:return s*e*2/i.components*i.byteLength;case Ql:return s*e*3/i.components*i.byteLength;case Rn:return s*e*4/i.components*i.byteLength;case ia:return s*e*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ra:case aa:return Math.max(s,16)*Math.max(e,8)/4;case sa:case oa:return Math.max(s,8)*Math.max(e,8)/2;case la:case ca:case ua:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ha:case Fr:case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Ca:case Ia:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pa:case La:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Or:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(s){switch(s){case cn:case Kl:return{byteLength:1,components:1};case $s:case $l:case Dn:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case Hn:case Jo:case xn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function pp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform float backgroundBlurriness;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:yp,alphatest_fragment:Ep,alphatest_pars_fragment:_p,aomap_fragment:Mp,aomap_pars_fragment:vp,batching_pars_vertex:wp,batching_vertex:Sp,begin_vertex:Tp,beginnormal_vertex:bp,bsdfs:Rp,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Hp,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Bp,common:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Gp,displacementmap_vertex:zp,emissivemap_fragment:kp,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Kp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:o0,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,lightprobes_pars_fragment:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:_0,map_fragment:M0,map_pars_fragment:v0,map_particle_fragment:w0,map_particle_pars_fragment:S0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:b0,morphinstance_vertex:R0,morphcolor_vertex:A0,morphnormal_vertex:C0,morphtarget_pars_vertex:I0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:H0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:z0,opaque_fragment:k0,packing:V0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:j0,shadowmask_pars_fragment:Q0,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:xm,cube_vert:ym,cube_frag:Em,depth_vert:_m,depth_frag:Mm,distance_vert:vm,distance_frag:wm,equirect_vert:Sm,equirect_frag:Tm,linedashed_vert:bm,linedashed_frag:Rm,meshbasic_vert:Am,meshbasic_frag:Cm,meshlambert_vert:Im,meshlambert_frag:Pm,meshmatcap_vert:Lm,meshmatcap_frag:Hm,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Um,meshphong_frag:Bm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Gm,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Jn={basic:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Zt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Zt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Zt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Zt([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Zt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Zt([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Zt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Zt([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Zt([ve.common,ve.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Zt([ve.lights,ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Jn.physical={uniforms:Zt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Ba={r:0,b:0,g:0},Km=new We,_d=new Ge;_d.set(-1,0,0,0,1,0,0,0,1);function $m(s,e,t,n,i,r){let o=new Te(0),a=i===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(y){let M=!1,_=f(y);_===null?g(o,a):_&&_.isColor&&(g(_,1),M=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,M){let _=f(M);_&&_.isCubeTexture?(l===void 0&&(l=new w(new X(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ls(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=$e.getTransfer(_.colorSpace)!==at,(h!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new w(new Qi(2,2),new kn({name:"BackgroundMaterial",uniforms:ls(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=$e.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,M){y.getRGB(Ba,hc(s)),t.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Zm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(L,U,B,D,I){let k=!1,q=d(L,D,B,U);r!==q&&(r=q,l(r.object)),k=f(L,D,B,I),k&&p(L,D,B,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(L,U,B,D),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function d(L,U,B,D){let I=D.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let q=L.isInstancedMesh===!0?L.id:0,O=k[q];O===void 0&&(O={},k[q]=O);let P=O[B.id];P===void 0&&(P={},O[B.id]=P);let F=P[I];return F===void 0&&(F=u(c()),P[I]=F),F}function u(L){let U=[],B=[],D=[];for(let I=0;I<t;I++)U[I]=0,B[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:D,object:L,attributes:{},index:null}}function f(L,U,B,D){let I=r.attributes,k=U.attributes,q=0,O=B.getAttributes();for(let P in O)if(O[P].location>=0){let G=I[P],j=k[P];if(j===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;q++}return r.attributesNum!==q||r.index!==D}function p(L,U,B,D){let I={},k=U.attributes,q=0,O=B.getAttributes();for(let P in O)if(O[P].location>=0){let G=k[P];G===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(G=L.instanceColor));let j={};j.attribute=G,G&&G.data&&(j.data=G.data),I[P]=j,q++}r.attributes=I,r.attributesNum=q,r.index=D}function x(){let L=r.newAttributes;for(let U=0,B=L.length;U<B;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let B=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;B[L]=1,D[L]===0&&(s.enableVertexAttribArray(L),D[L]=1),I[L]!==U&&(s.vertexAttribDivisor(L,U),I[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let B=0,D=U.length;B<D;B++)U[B]!==L[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function M(L,U,B,D,I,k,q){q===!0?s.vertexAttribIPointer(L,U,B,I,k):s.vertexAttribPointer(L,U,B,D,I,k)}function _(L,U,B,D){x();let I=D.attributes,k=B.getAttributes(),q=U.defaultAttributeValues;for(let O in k){let P=k[O];if(P.location>=0){let F=I[O];if(F===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(F=L.instanceColor)),F!==void 0){let G=F.normalized,j=F.itemSize,ce=e.get(F);if(ce===void 0)continue;let K=ce.buffer,oe=ce.type,_e=ce.bytesPerElement,Pe=oe===s.INT||oe===s.UNSIGNED_INT||F.gpuType===Jo;if(F.isInterleavedBufferAttribute){let we=F.data,Xe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,bt=F.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ue=0;Ue<P.locationSize;Ue++)m(P.location+Ue,we.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ue=0;Ue<P.locationSize;Ue++)g(P.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ue=0;Ue<P.locationSize;Ue++)M(P.location+Ue,j/P.locationSize,oe,G,Xe*_e,(bt+j/P.locationSize*Ue)*_e,Pe)}else{if(F.isInstancedBufferAttribute){for(let we=0;we<P.locationSize;we++)m(P.location+we,F.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let we=0;we<P.locationSize;we++)g(P.location+we);s.bindBuffer(s.ARRAY_BUFFER,K);for(let we=0;we<P.locationSize;we++)M(P.location+we,j/P.locationSize,oe,G,j*_e,j/P.locationSize*we*_e,Pe)}}else if(q!==void 0){let G=q[O];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(P.location,G);break;case 3:s.vertexAttrib3fv(P.location,G);break;case 4:s.vertexAttrib4fv(P.location,G);break;default:s.vertexAttrib1fv(P.location,G)}}}}y()}function A(){R();for(let L in n){let U=n[L];for(let B in U){let D=U[B];for(let I in D){let k=D[I];for(let q in k)h(k[q].object),delete k[q];delete D[I]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let B in U){let D=U[B];for(let I in D){let k=D[I];for(let q in k)h(k[q].object),delete k[q];delete D[I]}}delete n[L.id]}function E(L){for(let U in n){let B=n[U];for(let D in B){let I=B[D];if(I[L.id]===void 0)continue;let k=I[L.id];for(let q in k)h(k[q].object),delete k[q];delete I[L.id]}}}function v(L){for(let U in n){let B=n[U],D=L.isInstancedMesh===!0?L.id:0,I=B[D];if(I!==void 0){for(let k in I){let q=I[k];for(let O in q)h(q[O].object),delete q[O];delete I[k]}delete B[D],Object.keys(B).length===0&&delete n[U]}}}function R(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Jm(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Rn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let v=E===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==cn&&E!==xn&&!v&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:T}}function Qm(s){let e=this,t=null,n=0,i=!1,r=!1,o=new pn,a=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,M=y*4,_=m.clippingState||null;c.value=_,_=h(p,u,M,f);for(let A=0;A!==M;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Vr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new X(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:is});r.uniforms.tEquirect.value=t;let o=new w(i,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=Dt),new Ws(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ju=256,eg=3,tg=20,Md=256,vd=16,ng=3,ig=new W,sg=new Te,Oa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new w(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=ig}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(sg));let g=new Ws(n,i,h);return g.position.copy(a),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,ac(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ys?this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qu(e,!1,!1),n=Math.log2(e)-eg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rs||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rg(),this._integrationMaterial=og());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-ng)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Md*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ag());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qu(s,e,t){return new Vr(s,{minFilter:bn,generateMipmaps:e,type:Dn,colorSpace:Qt,depthBuffer:t})}function Wr(s,e,t){return new kn({name:s,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:nn,blending:is,depthTest:!1,depthWrite:!1})}function rg(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function og(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function ag(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tg}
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
	`)}function ed(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ko||f===$o)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Vr(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ko||f===$o,x=f===rs||f===Ys;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Oa(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Oa(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ko?u.mapping=rs:f===$o&&(u.mapping=Ys),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function cg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ki("WebGLRenderer: "+n+" extension not supported."),i}}}function hg(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?_r:Er,_=new M(Math.ceil(y/3)*6,1),A=_.array;if(x!==null){let E=x.array;m=x.version;for(let v=0,R=0;v<y;v+=3){let S=E[v+0],L=E[v+1],U=E[v+2];A[R++]=S,A[R++]=L,A[R++]=L,A[R++]=U,A[R++]=U,A[R++]=S}}else{m=g.version;for(let E=0,v=0;E<y;E+=3){let R=E+0,S=E+1,L=E+2;A[v++]=R,A[v++]=S,A[v++]=S,A[v++]=L,A[v++]=L,A[v++]=R}}_.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,_)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function ug(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function dg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fg(s,e,t){let n=new WeakMap,i=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*d),E=new yr(T,_,A,d);E.type=xn,E.needsUpdate=!0;let v=M*4;for(let S=0;S<d;S++){let L=g[S],U=m[S],B=y[S],D=_*A*4*S;for(let I=0;I<L.count;I++){let k=I*v;f===!0&&(i.fromBufferAttribute(L,I),T[D+k+0]=i.x,T[D+k+1]=i.y,T[D+k+2]=i.z,T[D+k+3]=0),p===!0&&(i.fromBufferAttribute(U,I),T[D+k+4]=i.x,T[D+k+5]=i.y,T[D+k+6]=i.z,T[D+k+7]=0),x===!0&&(i.fromBufferAttribute(B,I),T[D+k+8]=i.x,T[D+k+9]=i.y,T[D+k+10]=i.z,T[D+k+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:E,size:new Be(_,A)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function pg(s,e,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mg={[Gl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function gg(s,e,t,n,i,r){let o=new gn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Mt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new w(h,d),f=new ns(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],_=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),c!==null&&c.setSize(A,T);for(let E=0;E<M.length;E++){let v=M[E];v.setSize&&v.setSize(A,T)}},this.setEffects=function(A){M=A,_=M.length>0&&M[0].isRenderPass===!0;let T=o.width,E=o.height;M.length>0&&a===null&&(a=new gn(T,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(T,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let v=i===!0&&M.some(R=>R.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new fi(T,E),r===!0&&(l.format=Ei,l.type=as)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let R=0;R<M.length;R++){let S=M[R];S.setSize&&S.setSize(T,E),v&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(A,T){if(g||A.toneMapping===Kn&&M.length===0)return!1;if(y=T,T!==null){let E=T.width,v=T.height;(o.width!==E||o.height!==v)&&this.setSize(E,v)}return _===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=Kn,!0},this.hasRenderPass=function(){return _},this.end=function(A,T){A.toneMapping=m,g=!0;let E=o,v=a;for(let R=0;R<M.length;R++){let S=M[R];S.enabled!==!1&&(S.render(A,v,E,T),S.needsSwap!==!1&&(E=v,v=v===a?c:a))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,d.defines={},$e.getTransfer(p)===at&&(d.defines.SRGB_TRANSFER="");let R=mg[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(y),A.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var wd=new zt,Sd=new fi(1,1),Td=new Tr(1),bd=new yr,Rd=new Po,Ad=new Sr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=nd[i];if(r===void 0&&(r=new Float32Array(i),nd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ga(s,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function xg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function yg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function Eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function _g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function Mg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;od.set(n),s.uniformMatrix2fv(this.addr,!1,od),Ut(t,n)}}function vg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;rd.set(n),s.uniformMatrix3fv(this.addr,!1,rd),Ut(t,n)}}function wg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;sd.set(n),s.uniformMatrix4fv(this.addr,!1,sd),Ut(t,n)}}function Sg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Tg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function Rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function Ag(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function za(s){return s.version===0&&(s.compareFunction=ic,s.needsUpdate=!0),s}function Lg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=za(Sd):r=wd,t.setTexture2D(e||r,i)}function Hg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rd,i)}function Dg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=za(Td):r=Ad,t.setTextureCube(e||r,i)}function Ng(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bd,i)}function Ug(s){switch(s){case 5126:return xg;case 35664:return yg;case 35665:return Eg;case 35666:return _g;case 35674:return Mg;case 35675:return vg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return Tg;case 35668:case 35672:return bg;case 35669:case 35673:return Rg;case 5125:return Ag;case 36294:return Cg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Bg(s,e){s.uniform1fv(this.addr,e)}function Fg(s,e){let t=js(e,this.size,2);s.uniform2fv(this.addr,t)}function Og(s,e){let t=js(e,this.size,3);s.uniform3fv(this.addr,t)}function Gg(s,e){let t=js(e,this.size,4);s.uniform4fv(this.addr,t)}function zg(s,e){let t=js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kg(s,e){let t=js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Vg(s,e){let t=js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wg(s,e){s.uniform1iv(this.addr,e)}function Xg(s,e){s.uniform2iv(this.addr,e)}function qg(s,e){s.uniform3iv(this.addr,e)}function Yg(s,e){s.uniform4iv(this.addr,e)}function Kg(s,e){s.uniform1uiv(this.addr,e)}function $g(s,e){s.uniform2uiv(this.addr,e)}function Zg(s,e){s.uniform3uiv(this.addr,e)}function Jg(s,e){s.uniform4uiv(this.addr,e)}function jg(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=za(Sd):o=wd;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Qg(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rd,r[o])}function ex(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=za(Td):o=Ad;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function tx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||bd,r[o])}function nx(s){switch(s){case 5126:return Bg;case 35664:return Fg;case 35665:return Og;case 35666:return Gg;case 35674:return zg;case 35675:return kg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Kg;case 36294:return $g;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}},vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nx(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function ix(s,e,t){let n=s.name,i=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ad(t,l===void 0?new Mc(a,s,e):new vc(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new wc(a),ad(t,d)),t=d}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);ix(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function ld(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var sx=37297,rx=0;function ox(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cd=new Ge;function ax(s){$e._getMatrix(cd,$e.workingColorSpace,s);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case gr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ox(s.getShaderSource(e),a)}else return r}function lx(s,e){let t=ax(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[Gl]:"Linear",[zl]:"Reinhard",[kl]:"Cineon",[Vl]:"ACESFilmic",[Xl]:"AgX",[ql]:"Neutral",[Wl]:"Custom"};function hx(s,e){let t=cx[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new W;function ux(){$e.getLuminanceCoefficients(Fa);let s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function fx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function px(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function kr(s){return s!==""}function ud(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(mx,gx)}function gx(s,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sc(t)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(s){return s.replace(xx,yx)}function yx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Ex={[qn]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function _x(s){return Ex[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[Ys]:"ENVMAP_MODE_REFRACTION"};function vx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Sx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wx[s.combine]||"ENVMAP_BLENDING_NONE"}function Tx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_x(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vx(t),d=Sx(t),u=dx(t),f=fx(r),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(x=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Kn?hx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,lx("linearToOutputTexel",t.outputColorSpace),ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=Sc(o),o=ud(o,t),o=dd(o,t),a=Sc(a),a=ud(a,t),a=dd(a,t),o=fd(o),a=fd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,M=m+g+a,_=ld(i,i.VERTEX_SHADER,y),A=ld(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(S){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(_)||"",B=i.getShaderInfoLog(A)||"",D=L.trim(),I=U.trim(),k=B.trim(),q=!0,O=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,A);else{let P=hd(i,_,"vertex"),F=hd(i,A,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+P+`
`+F)}else D!==""?Ie("WebGLProgram: Program Info Log:",D):(I===""||k==="")&&(O=!1);O&&(S.diagnostics={runnable:q,programLog:D,vertexShader:{log:I,prefix:x},fragmentShader:{log:k,prefix:g}})}i.deleteShader(_),i.deleteShader(A),E=new Js(i,p),v=px(i,p)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,sx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=A,this}var bx=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}},bc=class{constructor(e){this.id=bx++,this.code=e,this.usedTimes=0}};function Rx(s){return s===Bi||s===Fr||s===Or}function Ax(s,e,t,n,i,r){let o=new Ds,a=new Tc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,v,R,S,L,U){let B=S.fog,D=L.geometry,I=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?S.environment:null,k=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,q=e.get(E.envMap||I,k),O=u[E.type],P=n.precision;E.precision!==null&&(P=n.getMaxPrecision(E.precision),P!==E.precision&&Ie("WebGLProgram.getParameters:",E.precision,"not supported, using",P,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=F!==void 0?F.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let ce,K,oe,_e;if(O){let Me=Jn[O];ce=Me.vertexShader,K=Me.fragmentShader}else{ce=E.vertexShader,K=E.fragmentShader;let Me=a.getVertexShaderStage(E),ct=a.getFragmentShaderStage(E);a.update(E,Me,ct),oe=Me.id,_e=ct.id}let Pe=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Xe=L.isInstancedMesh===!0,bt=L.isBatchedMesh===!0,Ue=!!E.map,lt=!!E.matcap,dt=!!q,Qe=dt&&q.isPMREMTexture===!0,Vt=!!E.aoMap,Lt=!!E.lightMap,sn=!!E.bumpMap&&E.wireframe===!1,vt=!!E.normalMap,Nn=!!E.displacementMap,Bt=!!E.emissiveMap,yn=!!E.metalnessMap,En=!!E.roughnessMap,_n=E.anisotropy>0,Y=E.clearcoat>0,Mn=E.diffuseRoughness>0,yt=E.dispersion>0,Et=E.retroreflectivity>0,Ee=E.iridescence>0,Ht=E.sheen>0,Ne=E.transmission>0,ze=_n&&!!E.anisotropyMap,N=Y&&!!E.clearcoatMap,b=Y&&!!E.clearcoatNormalMap,Z=Y&&!!E.clearcoatRoughnessMap,ae=Mn&&!!E.diffuseRoughnessMap,re=Ee&&!!E.iridescenceMap,ue=Ee&&!!E.iridescenceThicknessMap,ge=Ht&&!!E.sheenColorMap,ne=Ht&&!!E.sheenRoughnessMap,ie=!!E.specularMap,fe=!!E.specularColorMap,z=!!E.specularIntensityMap,se=Ne&&!!E.transmissionMap,te=Ne&&!!E.thicknessMap,pe=!!E.gradientMap,he=!!E.alphaMap,de=E.alphaTest>0,Le=!!E.alphaHash,Ye=!!E.extensions,le=Kn;E.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=s.toneMapping);let He=Qe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,qe={shaderID:O,shaderType:E.type,shaderName:E.name,vertexShader:ce,fragmentShader:K,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:P,batching:bt,batchingColor:bt&&L._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&L.instanceColor!==null,instancingMorph:Xe&&L.morphTexture!==null,outputColorSpace:Pe===null?s.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:lt,envMap:dt,envMapMode:dt&&q.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?He.length-1:null,envMapSize:Qe?He[0].width:null,aoMap:Vt,lightMap:Lt,bumpMap:sn,normalMap:vt,displacementMap:Nn,emissiveMap:Bt,normalMapObjectSpace:vt&&E.normalMapType===Bu,normalMapTangentSpace:vt&&E.normalMapType===Da,packedNormalMap:vt&&E.normalMapType===Da&&Rx(E.normalMap.format),metalnessMap:yn,roughnessMap:En,anisotropy:_n,anisotropyMap:ze,clearcoat:Y,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:Mn,diffuseRoughnessMap:ae,dispersion:yt,retroreflection:Et,iridescence:Ee,iridescenceMap:re,iridescenceThicknessMap:ue,sheen:Ht,sheenColorMap:ge,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:fe,specularIntensityMap:z,transmission:Ne,transmissionMap:se,thicknessMap:te,gradientMap:pe,opaque:E.transparent===!1&&E.blending===qs&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Le,combine:E.combine,mapUv:Ue&&f(E.map.channel),aoMapUv:Vt&&f(E.aoMap.channel),lightMapUv:Lt&&f(E.lightMap.channel),bumpMapUv:sn&&f(E.bumpMap.channel),normalMapUv:vt&&f(E.normalMap.channel),displacementMapUv:Nn&&f(E.displacementMap.channel),emissiveMapUv:Bt&&f(E.emissiveMap.channel),metalnessMapUv:yn&&f(E.metalnessMap.channel),roughnessMapUv:En&&f(E.roughnessMap.channel),anisotropyMapUv:ze&&f(E.anisotropyMap.channel),clearcoatMapUv:N&&f(E.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(E.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(E.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(E.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(E.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(E.sheenRoughnessMap.channel),specularMapUv:ie&&f(E.specularMap.channel),specularColorMapUv:fe&&f(E.specularColorMap.channel),specularIntensityMapUv:z&&f(E.specularIntensityMap.channel),transmissionMapUv:se&&f(E.transmissionMap.channel),thicknessMapUv:te&&f(E.thicknessMap.channel),alphaMapUv:he&&f(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||_n),vertexNormals:!!D.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Ue||he),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:j,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:U.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===at,decodeVideoTextureEmissive:Bt&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===at,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===xt,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ye&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&E.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function x(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)v.push(R),v.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(g(v,E),m(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function g(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapPMREM),E.push(v.envMapMaxLod),E.push(v.envMapSize),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.diffuseRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.numSunLights),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numSunLightShadows),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.numLightProbeGrids),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function m(E,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function y(E){let v=u[E.type],R;if(v){let S=Jn[v];R=$u.clone(S.uniforms)}else R=E.uniforms;return R}function M(E,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new Tx(s,v,E,i),l.push(R),h.set(v,R)),R}function _(E){if(--E.usedTimes===0){let v=l.indexOf(E);l[v]=l[l.length-1],l.pop(),h.delete(E.cacheKey),E.destroy()}}function A(E){a.remove(E)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:T}}function Cx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function md(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function c(u,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=a(u,f,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function l(u,f,p,x,g,m){let y=a(u,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Ix),n.length>1&&n.sort(f||md),i.length>1&&i.sort(f||md)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function Px(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new gd,s.set(n,[o])):i>=r.length?(o=new gd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Lx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Te};break;case"SpotLight":t={position:new W,direction:new W,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function Hx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Dx=0;function Nx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ux(s){let e=new Lx,t=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let i=new W,r=new We,o=new We;function a(l){let h=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,M=0,_=0,A=0,T=0,E=0,v=0,R=0,S=0;l.sort(Nx);for(let U=0,B=l.length;U<B;U++){let D=l[U],I=D.color,k=D.intensity,q=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Bi?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=I.r*k,d+=I.g*k,u+=I.b*k;else if(D.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(D.sh.coefficients[P],k);S++}else if(D.isSunLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=t.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=O;let j=F.getViewportCount();for(let ce=0;ce<j;ce++)n.sunShadowMatrix[x+ce]=F.getMatrix(ce),n.sunShadowCascade[x+ce]=F._cascadeData[ce];x+=j,p++}n.sun[f]=P,f++}else if(D.isDirectionalLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let F=D.shadow,G=t.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=D.shadow.matrix,A++}n.directional[g]=P,g++}else if(D.isSpotLight){let P=e.get(D);P.position.setFromMatrixPosition(D.matrixWorld),P.color.copy(I).multiplyScalar(k),P.distance=q,P.coneCos=Math.cos(D.angle),P.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),P.decay=D.decay,n.spot[y]=P;let F=D.shadow;if(D.map&&(n.spotLightMap[v]=D.map,v++,F.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=F.matrix,D.castShadow){let G=t.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=O,E++}y++}else if(D.isRectAreaLight){let P=e.get(D);P.color.copy(I).multiplyScalar(k),P.halfWidth.set(D.width*.5,0,0),P.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=P,M++}else if(D.isPointLight){let P=e.get(D);if(P.color.copy(D.color).multiplyScalar(D.intensity),P.distance=D.distance,P.decay=D.decay,D.castShadow){let F=D.shadow,G=t.get(D);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=P,m++}else if(D.isHemisphereLight){let P=e.get(D);P.skyColor.copy(D.color).multiplyScalar(k),P.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[_]=P,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==A||L.numPointShadows!==T||L.numSpotShadows!==E||L.numSpotMaps!==v||L.numLightProbes!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=S,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=A,L.numPointShadows=T,L.numSpotShadows=E,L.numSpotMaps=v,L.numLightProbes=S,n.version=Dx++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let _=l[y];if(_.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(_.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function xd(s){let e=new Ux(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Bx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new xd(s),e.set(i,[a])):r>=o.length?(a=new xd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,Gx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],zx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],yd=new We,zr=new W,_c=new W;function kx(s,e,t){let n=new Di,i=new Be,r=new Be,o=new ht,a=new Uo,c=new Bo,l={},h=t.maxTextureSize,d={[Yn]:nn,[nn]:Yn,[xt]:xt},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new w(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qn;let m=this.type;this.render=function(T,E,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===fu&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qn);let R=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(is),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&E.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(I=>I.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,I=T.length;D<I;D++){let k=T[D],q=k.shadow;if(q===void 0){Ie("WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let O=q.getFrameExtents();i.multiply(O),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/O.x),i.x=r.x*O.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/O.y),i.y=r.y*O.y,q.mapSize.y=r.y));let P=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=P,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Xs){if(k.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new gn(i.x,i.y,{format:Bi,type:Dn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),q.map.texture.name=k.name+".shadowMap",q.map.depthTexture=new fi(i.x,i.y,xn),q.map.depthTexture.name=k.name+".shadowMapDepth",q.map.depthTexture.format=li,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Tt,q.map.depthTexture.magFilter=Tt}else k.isPointLight?(q.map=new Vr(i.x),q.map.depthTexture=new Tr(i.x,Hn)):(q.map=new gn(i.x,i.y),q.map.depthTexture=new fi(i.x,i.y,Hn)),q.map.depthTexture.name=k.name+".shadowMap",q.map.depthTexture.format=li,this.type===qn?(q.map.depthTexture.compareFunction=P?nc:tc,q.map.depthTexture.minFilter=Dt,q.map.depthTexture.magFilter=Dt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Tt,q.map.depthTexture.magFilter=Tt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let F=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();k.isPointLight!==!0&&q.updateMatrices(k,v);let G=q.camera.layers.mask&4294967294?q.camera.layers:v.layers;for(let j=0;j<F;j++){let ce=q.getCamera(j);if(k.isPointLight){let K=q.camera,oe=q.matrix,_e=k.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),zr.setFromMatrixPosition(k.matrixWorld),K.position.copy(zr),_c.copy(K.position),_c.add(Gx[j]),K.up.copy(zx[j]),K.lookAt(_c),K.updateMatrixWorld(),oe.makeTranslation(-zr.x,-zr.y,-zr.z),yd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q._frustum.setFromProjectionMatrix(yd,K.coordinateSystem,K.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,j),s.clear();else{j===0&&(s.setRenderTarget(q.map),s.clear());let K=q.getViewport(j);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(o)}n=q.getFrustum(j),_(E,v,ce,k,G,this.type)}q.isPointLightShadow!==!0&&this.type===Xs&&y(q,v),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,S,L)};function y(T,E){let v=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(i.x,i.y,{format:Bi,type:Dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,v,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,v,f,x,null)}function M(T,E,v,R){let S=null,L=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=v.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=S.uuid,B=E.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let I=D[B];I===void 0&&(I=S.clone(),D[B]=I,E.addEventListener("dispose",A)),S=I}if(S.visible=E.visible,S.wireframe=E.wireframe,R===Xs?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=s.properties.get(S);U.light=v}return S}function _(T,E,v,R,S,L){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let D=e.update(T),I=T.material;if(Array.isArray(I)){let k=D.groups;for(let q=0,O=k.length;q<O;q++){let P=k[q],F=I[P.materialIndex];if(F&&F.visible){let G=M(T,F,R,L);T.onBeforeShadow(s,T,E,v,D,G,P),s.renderBufferDirect(v,null,D,G,T,P),T.onAfterShadow(s,T,E,v,D,G,P)}}}else if(I.visible){let k=M(T,I,R,L);T.onBeforeShadow(s,T,E,v,D,k,null),s.renderBufferDirect(v,null,D,k,T,null),T.onAfterShadow(s,T,E,v,D,k,null)}}let B=T.children;for(let D=0,I=B.length;D<I;D++)_(B[D],E,v,R,S,L)}function A(T){T.target.removeEventListener("dispose",A);for(let v in l){let R=l[v],S=T.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function Vx(s,e){function t(){let z=!1,se=new ht,te=null,pe=new ht(0,0,0,0);return{setMask:function(he){te!==he&&!z&&(s.colorMask(he,he,he,he),te=he)},setLocked:function(he){z=he},setClear:function(he,de,Le,Ye,le){le===!0&&(he*=Ye,de*=Ye,Le*=Ye),se.set(he,de,Le,Ye),pe.equals(se)===!1&&(s.clearColor(he,de,Le,Ye),pe.copy(se))},reset:function(){z=!1,te=null,pe.set(-1,0,0,0)}}}function n(){let z=!1,se=!1,te=null,pe=null,he=null;return{setReversed:function(de){if(se!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),se=de;let Ye=he;he=null,this.setClear(Ye)}},getReversed:function(){return se},setTest:function(de){de?we(s.DEPTH_TEST):Xe(s.DEPTH_TEST)},setMask:function(de){te!==de&&!z&&(s.depthMask(de),te=de)},setFunc:function(de){if(se&&(de=Yu[de]),pe!==de){switch(de){case vo:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case To:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=de}},setLocked:function(de){z=de},setClear:function(de){he!==de&&(he=de,se&&(de=1-de),s.clearDepth(de))},reset:function(){z=!1,te=null,pe=null,he=null,se=!1}}}function i(){let z=!1,se=null,te=null,pe=null,he=null,de=null,Le=null,Ye=null,le=null;return{setTest:function(He){z||(He?we(s.STENCIL_TEST):Xe(s.STENCIL_TEST))},setMask:function(He){se!==He&&!z&&(s.stencilMask(He),se=He)},setFunc:function(He,qe,Me){(te!==He||pe!==qe||he!==Me)&&(s.stencilFunc(He,qe,Me),te=He,pe=qe,he=Me)},setOp:function(He,qe,Me){(de!==He||Le!==qe||Ye!==Me)&&(s.stencilOp(He,qe,Me),de=He,Le=qe,Ye=Me)},setLocked:function(He){z=He},setClear:function(He){le!==He&&(s.clearStencil(He),le=He)},reset:function(){z=!1,se=null,te=null,pe=null,he=null,de=null,Le=null,Ye=null,le=null}}}let r=new t,o=new n,a=new i,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,A=null,T=null,E=null,v=new Te(0,0,0),R=0,S=!1,L=null,U=null,B=null,D=null,I=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,O=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(P)[1]),q=O>=1):P.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),q=O>=2);let F=null,G={},j=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),K=new ht().fromArray(j),oe=new ht().fromArray(ce);function _e(z,se,te,pe){let he=new Uint8Array(4),de=s.createTexture();s.bindTexture(z,de),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<te;Le++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(se+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return de}let Pe={};Pe[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(s.DEPTH_TEST),o.setFunc(As),sn(!1),vt(Hl),we(s.CULL_FACE),Vt(is);function we(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Xe(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function bt(z,se){return u[z]!==se?(s.bindFramebuffer(z,se),u[z]=se,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=se),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Ue(z,se){let te=p,pe=!1;if(z){te=f.get(se),te===void 0&&(te=[],f.set(se,te));let he=z.textures;if(te.length!==he.length||te[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Le=he.length;de<Le;de++)te[de]=s.COLOR_ATTACHMENT0+de;te.length=he.length,pe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,pe=!0);pe&&s.drawBuffers(te)}function lt(z){return x!==z?(s.useProgram(z),x=z,!0):!1}let dt={[ss]:s.FUNC_ADD,[mu]:s.FUNC_SUBTRACT,[gu]:s.FUNC_REVERSE_SUBTRACT};dt[xu]=s.MIN,dt[yu]=s.MAX;let Qe={[Eu]:s.ZERO,[_u]:s.ONE,[Mu]:s.SRC_COLOR,[Bl]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Tu]:s.DST_COLOR,[wu]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[Fl]:s.ONE_MINUS_SRC_ALPHA,[bu]:s.ONE_MINUS_DST_COLOR,[Su]:s.ONE_MINUS_DST_ALPHA,[Au]:s.CONSTANT_COLOR,[Cu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Pu]:s.ONE_MINUS_CONSTANT_ALPHA};function Vt(z,se,te,pe,he,de,Le,Ye,le,He){if(z===is){g===!0&&(Xe(s.BLEND),g=!1);return}if(g===!1&&(we(s.BLEND),g=!0),z!==pu){if(z!==m||He!==S){if((y!==ss||A!==ss)&&(s.blendEquation(s.FUNC_ADD),y=ss,A=ss),He)switch(z){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFunc(s.ONE,s.ONE);break;case Nl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",z);break}else switch(z){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",z);break}M=null,_=null,T=null,E=null,v.set(0,0,0),R=0,m=z,S=He}return}he=he||se,de=de||te,Le=Le||pe,(se!==y||he!==A)&&(s.blendEquationSeparate(dt[se],dt[he]),y=se,A=he),(te!==M||pe!==_||de!==T||Le!==E)&&(s.blendFuncSeparate(Qe[te],Qe[pe],Qe[de],Qe[Le]),M=te,_=pe,T=de,E=Le),(Ye.equals(v)===!1||le!==R)&&(s.blendColor(Ye.r,Ye.g,Ye.b,le),v.copy(Ye),R=le),m=z,S=!1}function Lt(z,se){z.side===xt?Xe(s.CULL_FACE):we(s.CULL_FACE);let te=z.side===nn;se&&(te=!te),sn(te),z.blending===qs&&z.transparent===!1?Vt(is):Vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let pe=z.stencilWrite;a.setTest(pe),pe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?we(s.SAMPLE_ALPHA_TO_COVERAGE):Xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function sn(z){L!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),L=z)}function vt(z){z!==uu?(we(s.CULL_FACE),z!==U&&(z===Hl?s.cullFace(s.BACK):z===du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Xe(s.CULL_FACE),U=z}function Nn(z){z!==B&&(q&&s.lineWidth(z),B=z)}function Bt(z,se,te){z?(we(s.POLYGON_OFFSET_FILL),(D!==se||I!==te)&&(D=se,I=te,o.getReversed()&&(se=-se,te=-te),s.polygonOffset(se,te))):Xe(s.POLYGON_OFFSET_FILL)}function yn(z){z?we(s.SCISSOR_TEST):Xe(s.SCISSOR_TEST)}function En(z){z===void 0&&(z=s.TEXTURE0+k-1),F!==z&&(s.activeTexture(z),F=z)}function _n(z,se,te){te===void 0&&(F===null?te=s.TEXTURE0+k-1:te=F);let pe=G[te];pe===void 0&&(pe={type:void 0,texture:void 0},G[te]=pe),(pe.type!==z||pe.texture!==se)&&(F!==te&&(s.activeTexture(te),F=te),s.bindTexture(z,se||Pe[z]),pe.type=z,pe.texture=se)}function Y(){let z=G[F];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Mn(){try{s.compressedTexImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function yt(){try{s.compressedTexImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Et(){try{s.texSubImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ee(){try{s.texSubImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function ze(){try{s.texStorage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function N(){try{s.texStorage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function b(){try{s.texImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Z(){try{s.texImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function ae(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function re(z,se){d[z]!==se&&(s.pixelStorei(z,se),d[z]=se)}function ue(z){K.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function ge(z){oe.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ne(z,se){let te=l.get(se);te===void 0&&(te=new WeakMap,l.set(se,te));let pe=te.get(z);pe===void 0&&(pe=s.getUniformBlockIndex(se,z.name),s.uniformBlockBinding(se,pe,pe),te.set(z,pe))}function ie(z,se,te){let he=l.get(se).get(z);c[he]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,te),c[he]=te)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,G={},u={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,_=null,A=null,T=null,E=null,v=new Te(0,0,0),R=0,S=!1,L=null,U=null,B=null,D=null,I=null,K.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:Xe,bindFramebuffer:bt,drawBuffers:Ue,useProgram:lt,setBlending:Vt,setMaterial:Lt,setFlipSided:sn,setCullFace:vt,setLineWidth:Nn,setPolygonOffset:Bt,setScissorTest:yn,activeTexture:En,bindTexture:_n,unbindTexture:Y,compressedTexImage2D:Mn,compressedTexImage3D:yt,texImage2D:b,texImage3D:Z,pixelStorei:re,getParameter:ae,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:ze,texStorage3D:N,texSubImage2D:Et,texSubImage3D:Ee,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ne,scissor:ue,viewport:ge,reset:fe}}function Wx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,b){return g?new OffscreenCanvas(N,b):Ps("canvas")}function y(N,b,Z){let ae=1,re=ze(N);if((re.width>Z||re.height>Z)&&(ae=Z/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(ae*re.width),ge=Math.floor(ae*re.height);u===void 0&&(u=m(ue,ge));let ne=b?m(ue,ge):u;return ne.width=ue,ne.height=ge,ne.getContext("2d").drawImage(N,0,0,ue,ge),Ie("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ue+"x"+ge+")."),ne}else return"data"in N&&Ie("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function M(N){return N.generateMipmaps}function _(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,b,Z,ae,re,ue=!1){if(N!==null){if(s[N]!==void 0)return s[N];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ge;ae&&(ge=e.get("EXT_texture_norm16"),ge||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===s.RED&&(Z===s.FLOAT&&(ne=s.R32F),Z===s.HALF_FLOAT&&(ne=s.R16F),Z===s.UNSIGNED_BYTE&&(ne=s.R8),Z===s.UNSIGNED_SHORT&&ge&&(ne=ge.R16_EXT),Z===s.SHORT&&ge&&(ne=ge.R16_SNORM_EXT)),b===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.R8UI),Z===s.UNSIGNED_SHORT&&(ne=s.R16UI),Z===s.UNSIGNED_INT&&(ne=s.R32UI),Z===s.BYTE&&(ne=s.R8I),Z===s.SHORT&&(ne=s.R16I),Z===s.INT&&(ne=s.R32I)),b===s.RG&&(Z===s.FLOAT&&(ne=s.RG32F),Z===s.HALF_FLOAT&&(ne=s.RG16F),Z===s.UNSIGNED_BYTE&&(ne=s.RG8),Z===s.UNSIGNED_SHORT&&ge&&(ne=ge.RG16_EXT),Z===s.SHORT&&ge&&(ne=ge.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Z===s.UNSIGNED_INT&&(ne=s.RG32UI),Z===s.BYTE&&(ne=s.RG8I),Z===s.SHORT&&(ne=s.RG16I),Z===s.INT&&(ne=s.RG32I)),b===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Z===s.UNSIGNED_INT&&(ne=s.RGB32UI),Z===s.BYTE&&(ne=s.RGB8I),Z===s.SHORT&&(ne=s.RGB16I),Z===s.INT&&(ne=s.RGB32I)),b===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Z===s.BYTE&&(ne=s.RGBA8I),Z===s.SHORT&&(ne=s.RGBA16I),Z===s.INT&&(ne=s.RGBA32I)),b===s.RGB&&(Z===s.UNSIGNED_SHORT&&ge&&(ne=ge.RGB16_EXT),Z===s.SHORT&&ge&&(ne=ge.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),b===s.RGBA){let ie=ue?gr:$e.getTransfer(re);Z===s.FLOAT&&(ne=s.RGBA32F),Z===s.HALF_FLOAT&&(ne=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ne=ie===at?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&ge&&(ne=ge.RGBA16_EXT),Z===s.SHORT&&ge&&(ne=ge.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function E(N,b){let Z;return N?b===null||b===Hn||b===as?Z=s.DEPTH24_STENCIL8:b===xn?Z=s.DEPTH32F_STENCIL8:b===$s&&(Z=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hn||b===as?Z=s.DEPTH_COMPONENT24:b===xn?Z=s.DEPTH_COMPONENT32F:b===$s&&(Z=s.DEPTH_COMPONENT16),Z}function v(N,b){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Tt&&N.minFilter!==Dt?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function R(N){let b=new WeakRef(N);n.get(N).__ref=b,p.add(b),x.register(N,b,b)}function S(N){let b=n.get(N).__ref;b!==void 0&&(p.delete(b),x.unregister(b))}function L(N){B(N.target)}function U(N){D(N.target)}function B(N){N.removeEventListener("dispose",L),S(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function D(N){N.removeEventListener("dispose",U),S(N),O(N)}function I(){for(let N of p){let b=N.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):B(b))}p.clear(),d.clear()}function k(N){let b=n.get(N);if(b.__webglInit===void 0)return;let Z=N.source,ae=f.get(Z);if(ae){let re=ae[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&q(N),Object.keys(ae).length===0&&f.delete(Z)}n.remove(N)}function q(N){let b=n.get(N);s.deleteTexture(b.__webglTexture);let Z=N.source,ae=f.get(Z);delete ae[b.__cacheKey],o.memory.textures--}function O(N){let b=n.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&B(Z),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ue=0;ue<b.__webglFramebuffer[re].length;ue++)s.deleteFramebuffer(b.__webglFramebuffer[re][ue]);else s.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)s.deleteFramebuffer(b.__webglFramebuffer[re]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ae=N.textures;for(let re=0,ue=ae.length;re<ue;re++){let ge=n.get(ae[re]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(ae[re])}n.remove(N)}let P=0;function F(){P=0}function G(){return P}function j(N){P=N}function ce(){let N=P;return N>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,N}function K(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function oe(N,b){let Z=n.get(N);if(N.isVideoTexture&&Ht(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let ae=N.image;if(ae===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Z,N,b);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+b)}function _e(N,b){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Lt(Z,N,b);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+b)}function Pe(N,b){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Lt(Z,N,b);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+b)}function we(N,b){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){sn(Z,N,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+b)}let Xe={[Li]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[Cs]:s.MIRRORED_REPEAT},bt={[Tt]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[os]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[Ks]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},Ue={[Ou]:s.NEVER,[ic]:s.ALWAYS,[Gu]:s.LESS,[tc]:s.LEQUAL,[zu]:s.EQUAL,[nc]:s.GEQUAL,[ku]:s.GREATER,[Vu]:s.NOTEQUAL};function lt(N,b){if(b.type===xn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Dt||b.magFilter===Ks||b.magFilter===os||b.magFilter===bn||b.minFilter===Dt||b.minFilter===Ks||b.minFilter===os||b.minFilter===bn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,Xe[b.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Xe[b.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Xe[b.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,bt[b.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Tt||b.minFilter!==os&&b.minFilter!==bn||b.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function dt(N,b){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",L),R(b));let ae=b.source,re=f.get(ae);re===void 0&&(re={},f.set(ae,re));let ue=K(b);if(ue!==N.__cacheKey){re[ue]===void 0&&(re[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),re[ue].usedTimes++;let ge=re[N.__cacheKey];ge!==void 0&&(re[N.__cacheKey].usedTimes--,ge.usedTimes===0&&q(b)),N.__cacheKey=ue,N.__webglTexture=re[ue].texture}return Z}function Qe(N,b,Z){return Math.floor(Math.floor(N/Z)/b)}function Vt(N,b,Z,ae){let ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,Z,ae,b.data);else{ue.sort((z,se)=>z.start-se.start);let ge=0;for(let z=1;z<ue.length;z++){let se=ue[ge],te=ue[z],pe=se.start+se.count,he=Qe(te.start,b.width,4),de=Qe(se.start,b.width,4);te.start<=pe+1&&he===de&&Qe(te.start+te.count-1,b.width,4)===he?se.count=Math.max(se.count,te.start+te.count-se.start):(++ge,ue[ge]=te)}ue.length=ge+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let z=0,se=ue.length;z<se;z++){let te=ue[z],pe=Math.floor(te.start/4),he=Math.ceil(te.count/4),de=pe%b.width,Le=Math.floor(pe/b.width),Ye=he,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,de,Le,Ye,le,Z,ae,b.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function Lt(N,b,Z){let ae=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=s.TEXTURE_3D);let re=dt(N,b),ue=b.source;t.bindTexture(ae,N.__webglTexture,s.TEXTURE0+Z);let ge=n.get(ue);if(ue.version!==ge.__version||re===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let le=$e.getPrimaries($e.workingColorSpace),He=b.colorSpace===_i?null:$e.getPrimaries(b.colorSpace),qe=b.colorSpace===_i||le===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let ie=y(b.image,!1,i.maxTextureSize);ie=Ne(b,ie);let fe=r.convert(b.format,b.colorSpace),z=r.convert(b.type),se=T(b.internalFormat,fe,z,b.normalized,b.colorSpace,b.isVideoTexture);lt(ae,b);let te,pe=b.mipmaps,he=b.isVideoTexture!==!0,de=ge.__version===void 0||re===!0,Le=ue.dataReady,Ye=v(b,ie);if(b.isDepthTexture)se=E(b.format===Ei,b.type),de&&(he?t.texStorage2D(s.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,fe,z,null));else if(b.isDataTexture)if(pe.length>0){he&&de&&t.texStorage2D(s.TEXTURE_2D,Ye,se,pe[0].width,pe[0].height);for(let le=0,He=pe.length;le<He;le++)te=pe[le],he?Le&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,fe,z,te.data):t.texImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,fe,z,te.data);b.generateMipmaps=!1}else he?(de&&t.texStorage2D(s.TEXTURE_2D,Ye,se,ie.width,ie.height),Le&&Vt(b,ie,fe,z)):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,fe,z,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){he&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,se,pe[0].width,pe[0].height,ie.depth);for(let le=0,He=pe.length;le<He;le++)if(te=pe[le],b.format!==Rn)if(fe!==null)if(he){if(Le)if(b.layerUpdates.size>0){let qe=fc(te.width,te.height,b.format,b.type);for(let Me of b.layerUpdates){let ct=te.data.subarray(Me*qe/te.data.BYTES_PER_ELEMENT,(Me+1)*qe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,Me,te.width,te.height,1,fe,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ie.depth,fe,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,se,te.width,te.height,ie.depth,0,te.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ie.depth,fe,z,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,se,te.width,te.height,ie.depth,0,fe,z,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{he&&de&&t.texStorage2D(s.TEXTURE_2D,Ye,se,pe[0].width,pe[0].height);for(let le=0,He=pe.length;le<He;le++)te=pe[le],b.format!==Rn?fe!==null?he?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,fe,te.data):t.compressedTexImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,te.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,fe,z,te.data):t.texImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,fe,z,te.data)}else if(b.isDataArrayTexture)if(he){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ye,se,ie.width,ie.height,ie.depth),Le)if(b.layerUpdates.size>0){let le=fc(ie.width,ie.height,b.format,b.type);for(let He of b.layerUpdates){let qe=ie.data.subarray(He*le/ie.data.BYTES_PER_ELEMENT,(He+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,ie.width,ie.height,1,fe,z,qe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,fe,z,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,fe,z,ie.data);else if(b.isData3DTexture)he?(de&&t.texStorage3D(s.TEXTURE_3D,Ye,se,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,fe,z,ie.data)):t.texImage3D(s.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,fe,z,ie.data);else if(b.isFramebufferTexture){if(de)if(he)t.texStorage2D(s.TEXTURE_2D,Ye,se,ie.width,ie.height);else{let le=ie.width,He=ie.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(s.TEXTURE_2D,qe,se,le,He,0,fe,z,null),le>>=1,He>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ie.parentNode!==le){le.appendChild(ie),d.add(b),le.onpaint=He=>{let qe=He.changedElements;for(let Me of d)qe.includes(Me.image)&&(Me.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{let qe=s.RGBA,Me=s.RGBA,ct=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qe,Me,ct,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pe.length>0){if(he&&de){let le=ze(pe[0]);t.texStorage2D(s.TEXTURE_2D,Ye,se,le.width,le.height)}for(let le=0,He=pe.length;le<He;le++)te=pe[le],he?Le&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,fe,z,te):t.texImage2D(s.TEXTURE_2D,le,se,fe,z,te);b.generateMipmaps=!1}else if(he){if(de){let le=ze(ie);t.texStorage2D(s.TEXTURE_2D,Ye,se,le.width,le.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,z,ie)}else t.texImage2D(s.TEXTURE_2D,0,se,fe,z,ie);M(b)&&b.mipmapsAutoUpdate===!0&&_(ae),ge.__version=ue.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function sn(N,b,Z){if(b.image.length!==6)return;let ae=dt(N,b),re=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Z);let ue=n.get(re);if(re.version!==ue.__version||ae===!0){t.activeTexture(s.TEXTURE0+Z);let ge=$e.getPrimaries($e.workingColorSpace),ne=b.colorSpace===_i?null:$e.getPrimaries(b.colorSpace),ie=b.colorSpace===_i||ge===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let fe=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)!fe&&!z?se[Me]=y(b.image[Me],!0,i.maxCubemapSize):se[Me]=z?b.image[Me].image:b.image[Me],se[Me]=Ne(b,se[Me]);let te=se[0],pe=r.convert(b.format,b.colorSpace),he=r.convert(b.type),de=T(b.internalFormat,pe,he,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,Ye=ue.__version===void 0||ae===!0,le=re.dataReady,He=v(b,te);lt(s.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(de=E(b.format===Ei,b.type),Ye)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,te.width,te.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,te.width,te.height,0,pe,he,null)}else if(fe){Le&&Ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,de,te.width,te.height);for(let Me=0;Me<6;Me++){qe=se[Me].mipmaps;for(let ct=0;ct<qe.length;ct++){let Ft=qe[ct];b.format!==Rn?pe!==null?Le?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,Ft.width,Ft.height,pe,Ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,de,Ft.width,Ft.height,0,Ft.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,0,0,Ft.width,Ft.height,pe,he,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct,de,Ft.width,Ft.height,0,pe,he,Ft.data)}}}else{if(qe=b.mipmaps,Le&&Ye){qe.length>0&&He++;let Me=ze(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,de,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(z){Le?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,pe,he,se[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,se[Me].width,se[Me].height,0,pe,he,se[Me].data);for(let ct=0;ct<qe.length;ct++){let wi=qe[ct].image[Me].image;Le?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,wi.width,wi.height,pe,he,wi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,de,wi.width,wi.height,0,pe,he,wi.data)}}else{Le?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,pe,he,se[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,de,pe,he,se[Me]);for(let ct=0;ct<qe.length;ct++){let Ft=qe[ct];Le?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,0,0,pe,he,Ft.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct+1,de,pe,he,Ft.image[Me])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ue.__version=re.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function vt(N,b,Z,ae,re,ue){let ge=r.convert(Z.format,Z.colorSpace),ne=r.convert(Z.type),ie=T(Z.internalFormat,ge,ne,Z.normalized,Z.colorSpace),fe=n.get(b),z=n.get(Z);if(z.__renderTarget=b,!fe.__hasExternalTextures){let se=Math.max(1,b.width>>ue),te=Math.max(1,b.height>>ue);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ue,ie,se,te,b.depth,0,ge,ne,null):t.texImage2D(re,ue,ie,se,te,0,ge,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,re,z.__webglTexture,0,Et(b)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,re,z.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Nn(N,b,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,N),b.depthBuffer){let ae=b.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,ue=E(b.stencilBuffer,re),ge=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ee(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(b),ue,b.width,b.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(b),ue,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ue,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,N)}else{let ae=b.textures;for(let re=0;re<ae.length;re++){let ue=ae[re],ge=r.convert(ue.format,ue.colorSpace),ne=r.convert(ue.type),ie=T(ue.internalFormat,ge,ne,ue.normalized,ue.colorSpace);Ee(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(b),ie,b.width,b.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(b),ie,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ie,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(N,b,Z){let ae=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(b.depthTexture);re.__renderTarget=b;let ue=ae?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||ue.width!==b.width||ue.height!==b.height)&&(ue.width=b.width,ue.height=b.height,b.depthTexture.needsUpdate=!0),ae?we(b.depthTexture,0):oe(b.depthTexture,0);let ge=re.__webglTexture,ne=Et(b),ie=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,fe=b.depthTexture.format===Ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===li)Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ie,ge,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,fe,ie,ge,0);else if(b.depthTexture.format===Ei)Ee(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ie,ge,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,fe,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(N){let b=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let ae=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=ae}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let ae=0;ae<6;ae++)Bt(b.__webglFramebuffer[ae],N,ae);else N.texture.mipmaps.length>0?Bt(b.__webglFramebuffer[0],N,0):Bt(b.__webglFramebuffer,N,0);else if(Z){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=s.createRenderbuffer(),Nn(b.__webglDepthbuffer[ae],N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ue)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Nn(b.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function En(N,b,Z){let ae=n.get(N);b!==void 0&&vt(ae.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&yn(N)}function _n(N){let b=N.texture,Z=n.get(N),ae=n.get(b);N.addEventListener("dispose",U),R(N);let re=N.textures,ue=N.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=b.version,o.memory.textures++),ue){Z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){Z.__webglFramebuffer[ne]=[];for(let ie=0;ie<b.mipmaps.length;ie++)Z.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else Z.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)Z.__webglFramebuffer[ne]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(ge)for(let ne=0,ie=re.length;ne<ie;ne++){let fe=n.get(re[ne]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Ee(N)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];Z.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ne]);let fe=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),se=T(ie.internalFormat,fe,z,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),te=Et(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,se,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Nn(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),lt(s.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)vt(Z.__webglFramebuffer[ne][ie],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else vt(Z.__webglFramebuffer[ne],N,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ne=0,ie=re.length;ne<ie;ne++){let fe=re[ne],z=n.get(fe),se=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,z.__webglTexture),lt(se,fe),vt(Z.__webglFramebuffer,N,fe,s.COLOR_ATTACHMENT0+ne,se,0),M(fe)&&_(se)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),lt(ne,b),b.mipmaps.length>0)for(let ie=0;ie<b.mipmaps.length;ie++)vt(Z.__webglFramebuffer[ie],N,b,s.COLOR_ATTACHMENT0,ne,ie);else vt(Z.__webglFramebuffer,N,b,s.COLOR_ATTACHMENT0,ne,0);M(b)?_(ne):b.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&yn(N)}function Y(N){let b=N.textures;for(let Z=0,ae=b.length;Z<ae;Z++){let re=b[Z];if(M(re)&&re.mipmapsAutoUpdate===!0){let ue=A(N),ge=n.get(re).__webglTexture;t.bindTexture(ue,ge),_(ue),t.unbindTexture()}}}let Mn=[];function yt(N){if(N.samples>0){if(Ee(N)===!1){let b=N.textures,Z=N.width,ae=N.height,re=s.COLOR_BUFFER_BIT,ue=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=n.get(N),ne=b.length>1;if(ne)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let z=n.get(b[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,re,s.NEAREST),c===!0&&(Mn.length=0,Mn.push(s.COLOR_ATTACHMENT0+fe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mn.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let z=n.get(b[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let b=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Et(N){return Math.min(i.maxSamples,N.samples)}function Ee(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(N){let b=o.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function Ne(N,b){let Z=N.colorSpace,ae=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Qt&&Z!==_i&&($e.getTransfer(Z)===at?(ae!==Rn||re!==cn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",Z)),b}function ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=_e,this.setTexture3D=Pe,this.setTextureCube=we,this.rebindTextures=En,this.setupRenderTarget=_n,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ee,this.dispose=I}function Xx(s,e){function t(n,i=_i){let r,o=$e.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return s.BYTE;if(n===$l)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===jl)return s.ALPHA;if(n===Ql)return s.RGB;if(n===Rn)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===ea)return s.RED;if(n===ta)return s.RED_INTEGER;if(n===Bi)return s.RG;if(n===na)return s.RG_INTEGER;if(n===ia)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Br)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===Fr||n===fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ua)return r.COMPRESSED_R11_EAC;if(n===da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===ya||n===Ea||n===_a||n===Ma||n===va||n===wa||n===Sa||n===Ta||n===ba||n===Ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Ca||n===Ia)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Or||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:qx,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new w(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Fn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Rc,m={},y=t.getContextAttributes(),M=null,_=null,A=[],T=[],E=new Be,v=null,R=null,S=new _t;S.viewport=new ht;let L=new _t;L.viewport=new ht;let U=[S,L],B=new Xo,D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getHandSpace()};function k(K){let oe=T.indexOf(K.inputSource);if(oe===-1)return;let _e=A[oe];_e!==void 0&&(_e.update(K.inputSource,K.frame,l||o),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",O);for(let K=0;K<A.length;K++){let oe=T[K];oe!==null&&(T[K]=null,A[K].disconnect(oe))}D=null,I=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",q),i.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Pe=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Ei:li,Pe=y.stencil?as:Hn);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new gn(u.textureWidth,u.textureHeight,{format:Rn,type:cn,depthTexture:new fi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new gn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(K){for(let oe=0;oe<K.removed.length;oe++){let _e=K.removed[oe],Pe=T.indexOf(_e);Pe>=0&&(T[Pe]=null,A[Pe].disconnect(_e))}for(let oe=0;oe<K.added.length;oe++){let _e=K.added[oe],Pe=T.indexOf(_e);if(Pe===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=T.length){T.push(_e),Pe=Xe;break}else if(T[Xe]===null){T[Xe]=_e,Pe=Xe;break}if(Pe===-1)break}let we=A[Pe];we&&we.connect(_e)}}function P(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let oe=K.near,_e=K.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),B.near=L.near=S.near=oe,B.far=L.far=S.far=_e,(D!==B.near||I!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),D=B.near,I=B.far),B.layers.mask=K.layers.mask|6,S.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let Pe=K.parent,we=B.cameras;P(B,Pe);for(let Xe=0;Xe<we.length;Xe++)P(we[Xe],Pe);B.projectionMatrix.copy(S.projectionMatrix),B.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),F(K,B,Pe)};function F(K,oe,_e){_e===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ji*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(K){return m[K]};let G=null;function j(K,oe){if(h=oe.getViewerPose(l||o),p=oe,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Pe=!1;_e.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let Ue=0;Ue<_e.length;Ue++){let lt=_e[Ue],dt=null;if(f!==null)dt=f.getViewport(lt);else{let Vt=d.getViewSubImage(u,lt);dt=Vt.viewport,Ue===0&&(e.setRenderTargetTextures(_,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(_))}let Qe=U[Ue];Qe===void 0&&(Qe=new _t,Qe.layers.enable(Ue),Qe.viewport=new ht,U[Ue]=Qe),Qe.matrix.fromArray(lt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(lt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(dt.x,dt.y,dt.width,dt.height),Ue===0&&(B.matrix.copy(Qe.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(Qe)}let we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ue=d.getDepthInformation(_e[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,i.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<_e.length;Ue++){let lt=_e[Ue].camera;if(lt){let dt=m[lt];dt||(dt=new br,m[lt]=dt);let Qe=d.getCameraImage(lt);dt.sourceTexture=Qe}}}}for(let _e=0;_e<A.length;_e++){let Pe=T[_e],we=A[_e];Pe!==null&&we!==void 0&&we.update(Pe,oe,l||o)}G&&G(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let ce=new Ed;ce.setAnimationLoop(j),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},Kx=new We,Cd=new Ge;Cd.set(-1,0,0,0,1,0,0,0,1);function $x(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,hc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zx(s,e,t,n){let i={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function a(y,M){let _=i[y.id];_===void 0&&(p(y),_=c(y),i[y.id]=_,y.addEventListener("dispose",g));let A=M.program;n.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let M=s.createBuffer(),_=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(y){let M=i[y.id],_=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,E=_.length;T<E;T++){let v=_[T];if(Array.isArray(v))for(let R=0,S=v.length;R<S;R++)h(v[R],T,R,A);else h(v,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,M,_,A){if(u(y,M,_,A)===!0){let T=y.__offset,E=y.value;if(Array.isArray(E)){let v=0;for(let R=0;R<E.length;R++){let S=E[R],L=x(S,!0);d(S,y.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(E,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,A){let T=y.value,E=M+"_"+_;if(Array.isArray(T)){A[E]===void 0&&(A[E]=[]);let v=A[E],R=!1;for(let S=0;S<T.length;S++)f(T[S],v,S)===!0&&(R=!0);return R}return f(T,A,E)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let A=M[_];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,A=16;for(let E=0,v=M.length;E<v;E++){let R=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,L=R.length;S<L;S++){let U=R[S],B=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(M[E])||Array.isArray(U.value),I=_;for(let q=0,O=B.length;q<O;q++){let P=B[q],F=x(P,D),G=_%A,j=G%F.boundary,ce=G+j;_+=j,ce!==0&&A-ce<F.storage&&(_+=A-ce),q===0&&(I=_),_+=F.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((_-I)/Float32Array.BYTES_PER_ELEMENT),U.__offset=I}}let T=_%A;return T>0&&(_+=A-T),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let M=y.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function jx(){return Zn===null&&(Zn=new Os(Jx,16,16,Bi,Dn),Zn.name="DFG_LUT",Zn.minFilter=Dt,Zn.magFilter=Dt,Zn.wrapS=wn,Zn.wrapT=wn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Fi=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([ia,na,ta]),m=new Set([cn,Hn,$s,as,jo,Qo]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},A=null,T=null,E=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,U=null,B=null,D=null,I=null;this._outputColorSpace=gt;let k=0,q=0,O=null,P=-1,F=null,G=new ht,j=new ht,ce=null,K=new Te(0),oe=0,_e=t.width,Pe=t.height,we=1,Xe=null,bt=null,Ue=new ht(0,0,_e,Pe),lt=new ht(0,0,_e,Pe),dt=!1,Qe=new Di,Vt=new Lo,Lt=!1,sn=!1,vt=new We,Nn=new W,Bt=new ht,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function _n(){return O===null?we:1}let Y=n;function Mn(C,V){return t.getContext(C,V)}let yt,Et,Ee,Ht,Ne,ze,N,b,Z,ae,re,ue,ge,ne,ie,fe,z,se,te,pe,he,de,Le;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),Y===null){let V="webgl2";if(Y=Mn(V,C),Y===null)throw Mn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(C){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Fe("WebGLRenderer: "+C.message),C}function Ye(){yt=new cg(Y),yt.init(),he=new Xx(Y,yt),Et=new jm(Y,yt,e,he),Ee=new Vx(Y,yt),Et.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),B=Y.createFramebuffer(),D=Y.createFramebuffer(),I=Y.createFramebuffer(),Ht=new dg(Y),Ne=new Cx,ze=new Wx(Y,yt,Ee,Ne,Et,he,Ht),N=new lg(S),b=new pp(Y),de=new Zm(Y,b),Z=new hg(Y,b,Ht,de),ae=new pg(Y,Z,b,de,Ht),se=new fg(Y,Et,ze),ie=new Qm(Ne),re=new Ax(S,N,yt,Et,de,ie),ue=new $x(S,Ne),ge=new Px,ne=new Bx(yt),z=new $m(S,N,Ee,ae,p,c),fe=new kx(S,ae,Et),Le=new Zx(Y,Ht,Et,Ee),te=new Jm(Y,yt,Ht),pe=new ug(Y,yt,Ht),Ht.programs=re.programs,S.capabilities=Et,S.extensions=yt,S.properties=Ne,S.renderLists=ge,S.shadowMap=fe,S.state=Ee,S.info=Ht}x!==cn&&(R=new gg(x,t.width,t.height,a,i,r));let le=new Ac(S,Y);this.xr=le,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=yt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=yt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C!==void 0&&(we=C,this.setSize(_e,Pe,!1))},this.getSize=function(C){return C.set(_e,Pe)},this.setSize=function(C,V,ee=!0){if(le.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=C,Pe=V,t.width=Math.floor(C*we),t.height=Math.floor(V*we),ee===!0&&(t.style.width=C+"px",t.style.height=V+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(_e*we,Pe*we).floor()},this.setDrawingBufferSize=function(C,V,ee){_e=C,Pe=V,we=ee,t.width=Math.floor(C*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(x===cn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,V,ee,$){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,V,ee,$),Ee.viewport(G.copy(Ue).multiplyScalar(_n()).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,V,ee,$){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,V,ee,$),Ee.scissor(j.copy(lt).multiplyScalar(_n()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){Ee.setScissorTest(dt=C)},this.setOpaqueSort=function(C){Xe=C},this.setTransparentSort=function(C){bt=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,ee=!0){let $=0;if(C){let J=!1;if(O!==null){let xe=O.texture.format;J=g.has(xe)}if(J){let xe=O.texture.type,be=m.has(xe),me=z.getClearColor(),Se=z.getClearAlpha(),Ce=me.r,Ve=me.g,et=me.b;be?(y[0]=Ce,y[1]=Ve,y[2]=et,y[3]=Se,Y.clearBufferuiv(Y.COLOR,0,y)):(M[0]=Ce,M[1]=Ve,M[2]=et,M[3]=Se,Y.clearBufferiv(Y.COLOR,0,M))}else $|=Y.COLOR_BUFFER_BIT}V&&($|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),z.dispose(),ge.dispose(),ne.dispose(),ze.dispose(),Ne.dispose(),N.dispose(),ae.dispose(),Z.dispose(),de.dispose(),Le.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",fh),le.removeEventListener("sessionend",ph),zi.stop()};function He(C){C.preventDefault(),xr("WebGLRenderer: Context Lost."),L=!0}function qe(){xr("WebGLRenderer: Context Restored."),L=!1;let C=Ht.autoReset,V=fe.enabled,ee=fe.autoUpdate,$=fe.needsUpdate,J=fe.type;Ye(),Ht.autoReset=C,fe.enabled=V,fe.autoUpdate=ee,fe.needsUpdate=$,fe.type=J}function Me(C){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let V=C.target;V.removeEventListener("dispose",ct),Ft(V)}function Ft(C){wi(C),Ne.remove(C)}function wi(C){let V=Ne.get(C).programs;V!==void 0&&(V.forEach(function(ee){re.releaseProgram(ee)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,ee,$,J,xe){V===null&&(V=yn);let be=J.isMesh&&J.matrixWorld.determinantAffine()<0,me=cf(C,V,ee,$,J);Ee.setMaterial($,be);let Se=ee.index,Ce=1;if($.wireframe===!0){if(Se=Z.getWireframeAttribute(ee),Se===void 0)return;Ce=2}let Ve=ee.drawRange,et=ee.attributes.position,Re=Ve.start*Ce,tt=(Ve.start+Ve.count)*Ce;xe!==null&&(Re=Math.max(Re,xe.start*Ce),tt=Math.min(tt,(xe.start+xe.count)*Ce)),Se!==null?(Re=Math.max(Re,0),tt=Math.min(tt,Se.count)):et!=null&&(Re=Math.max(Re,0),tt=Math.min(tt,et.count));let Rt=tt-Re;if(Rt<0||Rt===1/0)return;de.setup(J,$,me,ee,Se);let mt,ft=te;if(Se!==null&&(mt=b.get(Se),ft=pe,ft.setIndex(mt)),J.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*_n()),ft.setMode(Y.LINES)):ft.setMode(Y.TRIANGLES);else if(J.isLine){let qt=$.linewidth;qt===void 0&&(qt=1),Ee.setLineWidth(qt*_n()),J.isLineSegments?ft.setMode(Y.LINES):J.isLineLoop?ft.setMode(Y.LINE_LOOP):ft.setMode(Y.LINE_STRIP)}else J.isPoints?ft.setMode(Y.POINTS):J.isSprite&&ft.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let qt=J._multiDrawStarts,Ae=J._multiDrawCounts,Jt=J._multiDrawCount,ot=Se?b.get(Se).bytesPerElement:1,ki=Ne.get($).currentProgram.getUniforms();for(let Yt=0;Yt<Jt;Yt++)ki.setValue(Y,"_gl_DrawID",Yt),ft.render(qt[Yt]/ot,Ae[Yt])}else if(J.isInstancedMesh)ft.renderInstances(Re,Rt,J.count);else if(ee.isInstancedBufferGeometry){let qt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ae=Math.min(ee.instanceCount,qt);ft.renderInstances(Re,Rt,Ae)}else ft.render(Re,Rt)};function dh(C,V,ee,$){U!==null&&C.isNodeMaterial&&U.setObject($,C),Lt===!0&&ie.setState(C,ee,!1),C.transparent===!0&&C.side===xt&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,sr(C,V,$),C.side=Yn,C.needsUpdate=!0,sr(C,V,$),C.side=xt):sr(C,V,$)}this.compile=function(C,V,ee=null){ee===null&&(ee=C),U!==null&&U.renderStart(C,V,ee),T=ne.get(ee),T.init(V),v.push(T),ee.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),C!==ee&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),sn=this.localClippingEnabled,Lt=ie.init(this.clippingPlanes,sn),Lt===!0&&ie.setGlobalState(this.clippingPlanes,V),U!==null&&fe.render(T.state.shadowsArray,ee,V);let $=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let be=0;be<xe.length;be++){let me=xe[be];dh(me,ee,V,J),$.add(me)}else dh(xe,ee,V,J),$.add(xe)}),T=v.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(C,V,ee=null){let $=this.compile(C,V,ee);return new Promise(J=>{function xe(){if($.forEach(function(be){let Se=Ne.get(be).currentProgram;(Se===void 0||Se.isReady())&&$.delete(be)}),$.size===0){J(C);return}setTimeout(xe,10)}yt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ka=null;function af(C){Ka&&Ka(C)}function fh(){zi.stop()}function ph(){zi.start()}let zi=new Ed;zi.setAnimationLoop(af),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(C){Ka=C,le.setAnimationLoop(C),C===null?zi.stop():zi.start()},le.addEventListener("sessionstart",fh),le.addEventListener("sessionend",ph),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(C,V);let ee=le.enabled===!0&&le.isPresenting===!0,$=R!==null&&(O===null||ee)&&R.begin(S,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,V,O),T=ne.get(C,v.length),T.init(V),T.state.textureUnits=ze.getTextureUnits(),v.push(T),vt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Vt.setFromArrayCamera(V):Qe.setFromProjectionMatrix(vt,Sn,V.reversedDepth),sn=this.localClippingEnabled,Lt=ie.init(this.clippingPlanes,sn),A=ge.get(C,E.length),A.init(),E.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&$a(be,V,-1/0,S.sortObjects)}$a(C,V,0,S.sortObjects),A.finish(),U!==null&&U.updateLights(T.state.lightsArray),S.sortObjects===!0&&A.sort(Xe,bt),En=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,En&&z.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ie.beginShadows();let J=T.state.shadowsArray;if(fe.render(J,C,V),Lt===!0&&ie.endShadows(),($&&R.hasRenderPass())===!1){let be=A.opaque,me=A.transmissive;if(T.setupLights(),V.isArrayCamera){let Se=V.cameras;if(me.length>0)for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let et=Se[Ce];gh(be,me,C,et)}En&&z.render(C);for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let et=Se[Ce];mh(A,C,et,et.viewport)}}else me.length>0&&gh(be,me,C,V),En&&z.render(C),mh(A,C,V)}O!==null&&q===0&&(ze.updateMultisampleRenderTarget(O),ze.updateRenderTargetMipmap(O)),$&&R.end(S),C.isScene===!0&&C.onAfterRender(S,C,V),de.resetDefaultState(),P=-1,F=null,v.pop(),v.length>0?(T=v[v.length-1],ze.setTextureUnits(T.state.textureUnits),Lt===!0&&ie.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,U!==null&&U.renderEnd()};function $a(C,V,ee,$){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let be=V.isArrayCamera?Vt:Qe;if(!C.frustumCulled||C.intersectsFrustum(be)){$&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let me=ae.update(C),Se=C.material;Se.visible&&A.push(C,me,Se,ee,Bt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let be=V.isArrayCamera?Vt:Qe;if(!C.frustumCulled||C.intersectsFrustum(be)){let me=ae.update(C),Se=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Bt.copy(me.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Se)){let Ce=me.groups;for(let Ve=0,et=Ce.length;Ve<et;Ve++){let Re=Ce[Ve],tt=Se[Re.materialIndex];tt&&tt.visible&&A.push(C,me,tt,ee,Bt.z,Re,V)}}else Se.visible&&A.push(C,me,Se,ee,Bt.z,null,V)}}}let xe=C.children;for(let be=0,me=xe.length;be<me;be++)$a(xe[be],V,ee,$)}function mh(C,V,ee,$){let{opaque:J,transmissive:xe,transparent:be}=C;T.setupLightsView(ee),Lt===!0&&ie.setGlobalState(S.clippingPlanes,ee),$&&Ee.viewport(G.copy($)),J.length>0&&qr(J,V,ee),xe.length>0&&qr(xe,V,ee),be.length>0&&qr(be,V,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function gh(C,V,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let Re=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new gn(1,1,{generateMipmaps:!0,type:Re?Dn:cn,minFilter:bn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let xe=T.state.transmissionRenderTarget[$.id],be=$.viewport||G;xe.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let me=S.getRenderTarget(),Se=S.getActiveCubeFace(),Ce=S.getActiveMipmapLevel();S.setRenderTarget(xe),S.getClearColor(K),oe=S.getClearAlpha(),oe<1&&S.setClearColor(16777215,.5),S.clear(),En&&z.render(ee);let Ve=S.toneMapping;S.toneMapping=Kn;let et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),Lt===!0&&ie.setGlobalState(S.clippingPlanes,$),qr(C,ee,$),ze.updateMultisampleRenderTarget(xe),ze.updateRenderTargetMipmap(xe),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let tt=0,Rt=V.length;tt<Rt;tt++){let mt=V[tt],{object:ft,geometry:qt,material:Ae,group:Jt}=mt;if(Ae.side===xt&&ft.layers.test($.layers)){let ot=Ae.side;Ae.side=nn,Ae.needsUpdate=!0,xh(ft,ee,$,qt,Ae,Jt),Ae.side=ot,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(xe),ze.updateRenderTargetMipmap(xe))}S.setRenderTarget(me,Se,Ce),S.setClearColor(K,oe),et!==void 0&&($.viewport=et),S.toneMapping=Ve}function qr(C,V,ee){let $=V.isScene===!0?V.overrideMaterial:null;for(let J=0,xe=C.length;J<xe;J++){let be=C[J],{object:me,geometry:Se,group:Ce}=be,Ve=be.material;Ve.allowOverride===!0&&$!==null&&(Ve=$),me.layers.test(ee.layers)&&xh(me,V,ee,Se,Ve,Ce)}}function xh(C,V,ee,$,J,xe){U!==null&&J.isNodeMaterial&&U.setObject(C,J),C.onBeforeRender(S,V,ee,$,J,xe),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(S,V,ee,$,C,xe),J.transparent===!0&&J.side===xt&&J.forceSinglePass===!1?(J.side=nn,J.needsUpdate=!0,S.renderBufferDirect(ee,V,$,J,C,xe),J.side=Yn,J.needsUpdate=!0,S.renderBufferDirect(ee,V,$,J,C,xe),J.side=xt):S.renderBufferDirect(ee,V,$,J,C,xe),C.onAfterRender(S,V,ee,$,J,xe)}function yh(C){let V=0;for(let ee of C)ee.texture!==null&&V++;return V}function sr(C,V,ee){V.isScene!==!0&&(V=yn);let $=Ne.get(C),J=T.state.lights,xe=T.state.shadowsArray,be=J.state.version,me=re.getParameters(C,J.state,xe,V,ee,T.state.lightProbeGridArray),Se=re.getProgramCacheKey(me),Ce=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let Ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=N.get(C.envMap||$.environment,Ve),$.envMapRotation=$.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",ct),Ce=new Map,$.programs=Ce,$.programVariants=new Map);let et=Ce.get(Se);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===be)return _h(C,me),et}else me.uniforms=re.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,ee,me),C.onBeforeCompile(me,S),et=re.acquireProgram(me,Se),Ce.set(Se,et),$.uniforms=me.uniforms;let Re=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=ie.uniform),_h(C,me),$.needsLights=uf(C),$.lightsStateVersion=be,$.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.lightProbe.value=J.state.probe,Re.sunLights.value=J.state.sun,Re.sunLightShadows.value=J.state.sunShadow,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.sunShadowMatrix.value=J.state.sunShadowMatrix,Re.sunShadowCascade.value=J.state.sunShadowCascade,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=yh(T.state.lightProbeGridArray),$.currentProgram=et,$.uniformsList=null,et}function lf(C,V,ee,$,J){let xe=Ne.get(C),be=xe.currentProgram.id+","+$+","+J,me=xe.programVariants.get(be);return me===void 0?(me=sr(C,V,ee),xe.programVariants.set(be,me)):(xe.currentProgram=me,xe.uniformsList=null,xe.outputColorSpace=$,xe.toneMapping=J),me}function Eh(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Js.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function _h(C,V){let ee=Ne.get(C);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function cf(C,V,ee,$,J){V.isScene!==!0&&(V=yn),ze.resetTextureUnits();let xe=V.fog,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,me=O===null?S.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ce=N.get($.envMap||be,Se),Ve=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,et=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Re=!!ee.morphAttributes.position,tt=!!ee.morphAttributes.normal,Rt=!!ee.morphAttributes.color,mt=Kn;$.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(mt=S.toneMapping);let ft=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,qt=ft!==void 0?ft.length:0,Ae=Ne.get($),Jt=T.state.lights;if(Lt===!0&&(sn===!0||C!==F)){let wt=C===F&&$.id===P;ie.setState($,C,wt)}let ot=!1,ki=!1;$.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Jt.state.version||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==Ce||$.fog===!0&&Ae.fog!==xe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Ve||Ae.vertexTangents!==et||Ae.morphTargets!==Re||Ae.morphNormals!==tt||Ae.morphColors!==Rt||Ae.morphTargetsCount!==qt||Ae.numLightProbeGrids!==yh(T.state.lightProbeGridArray)?ot=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==mt)&&(ki=!0):(ot=!0,Ae.__version=$.version);let Yt=Ae.currentProgram;(ot===!0||ki===!0)&&(Yt=ki===!0?lf($,V,J,me,mt):sr($,V,J),U&&$.isNodeMaterial&&U.onUpdateProgram($,Yt,Ae));let Yr=!1,Si=!1,Vi=!1,st=Yt.getUniforms(),Wt=Ae.uniforms;if(Ee.useProgram(Yt.program)&&(Yr=!0,Si=!0,Vi=!0),$.id!==P&&(P=$.id,Si=!0),Yr||F!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),st.setValue(Y,"projectionMatrix",C.projectionMatrix),st.setValue(Y,"viewMatrix",C.matrixWorldInverse);let Ot=st.map.cameraPosition;Ot!==void 0&&Ot.setValue(Y,Nn.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&st.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&st.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Si=!0,Vi=!0)}if(Ae.needsLights&&(Jt.state.sunShadowMap.length>0&&st.setValue(Y,"sunShadowMap",Jt.state.sunShadowMap,ze),Jt.state.directionalShadowMap.length>0&&st.setValue(Y,"directionalShadowMap",Jt.state.directionalShadowMap,ze),Jt.state.spotShadowMap.length>0&&st.setValue(Y,"spotShadowMap",Jt.state.spotShadowMap,ze),Jt.state.pointShadowMap.length>0&&st.setValue(Y,"pointShadowMap",Jt.state.pointShadowMap,ze)),J.isSkinnedMesh){st.setOptional(Y,J,"bindMatrix"),st.setOptional(Y,J,"bindMatrixInverse");let wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),st.setValue(Y,"boneTexture",wt.boneTexture,ze))}J.isBatchedMesh&&(st.setOptional(Y,J,"batchingTexture"),st.setValue(Y,"batchingTexture",J._matricesTexture,ze),st.setOptional(Y,J,"batchingIdTexture"),st.setValue(Y,"batchingIdTexture",J._indirectTexture,ze),st.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&st.setValue(Y,"batchingColorTexture",J._colorsTexture,ze));let Cn=ee.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&se.update(J,ee,Yt),(Si||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,st.setValue(Y,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(Wt.envMapIntensity.value=V.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=jx()),Si){if(st.setValue(Y,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&hf(Wt,Vi),xe&&$.fog===!0&&ue.refreshFogUniforms(Wt,xe),ue.refreshMaterialUniforms(Wt,$,we,Pe,T.state.transmissionRenderTarget[C.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let wt=_,Ot=0;for(let ei of T.state.lightProbeGridArray)ei.texture!==null&&(wt.textures[Ot]=ei.texture,wt.min[Ot]=ei.boundingBox.min,wt.max[Ot]=ei.boundingBox.max,wt.resolution[Ot]=ei.resolution,Ot++);for(let ei in wt)wt[ei].length=Ot;Wt.probesSH.value=wt.textures,Wt.probesMin.value=wt.min,Wt.probesMax.value=wt.max,Wt.probesResolution.value=wt.resolution}Js.upload(Y,Eh(Ae),Wt,ze)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Js.upload(Y,Eh(Ae),Wt,ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&st.setValue(Y,"center",J.center),st.setValue(Y,"modelViewMatrix",J.modelViewMatrix),st.setValue(Y,"normalMatrix",J.normalMatrix),st.setValue(Y,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let wt=$.uniformsGroups;for(let Ot=0,ei=wt.length;Ot<ei;Ot++){let vh=wt[Ot];Le.update(vh,Yt),Le.bind(vh,Yt)}}return Yt}function hf(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function uf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,V,ee){let $=Ne.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ne.get(C.texture).__webglTexture=V,Ne.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let ee=Ne.get(C);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,ee=0){O=C,k=V,q=ee;let $=null,J=!1,xe=!1;if(C){let me=Ne.get(C);if(me.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(Y.FRAMEBUFFER,me.__webglFramebuffer),G.copy(C.viewport),j.copy(C.scissor),ce=C.scissorTest,Ee.viewport(G),Ee.scissor(j),Ee.setScissorTest(ce),P=-1;return}else if(me.__webglFramebuffer===void 0)ze.setupRenderTarget(C);else if(me.__hasExternalTextures)ze.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ve=C.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&Ne.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(xe=!0);let Ce=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ce[V])?$=Ce[V][ee]:$=Ce[V],J=!0):C.samples>0&&ze.useMultisampledRTT(C)===!1?$=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(Ce)?$=Ce[ee]:$=Ce,G.copy(C.viewport),j.copy(C.scissor),ce=C.scissorTest}else G.copy(Ue).multiplyScalar(we).floor(),j.copy(lt).multiplyScalar(we).floor(),ce=dt;if(ee!==0&&($=B),Ee.bindFramebuffer(Y.FRAMEBUFFER,$)&&Ee.drawBuffers(C,$),Ee.viewport(G),Ee.scissor(j),Ee.setScissorTest(ce),J){let me=Ne.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+V,me.__webglTexture,ee)}else if(xe){let me=V;for(let Se=0;Se<C.textures.length;Se++){let Ce=Ne.get(C.textures[Se]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,ee,me)}}else if(C!==null&&ee!==0){let me=Ne.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,me.__webglTexture,ee)}P=-1};function Mh(C){let V=Ne.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=Et.textureFormatReadable(C.format),V.__typeReadable=Et.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,ee,$,J,xe,be,me=0){if(!(C&&C.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se){Ee.bindFramebuffer(Y.FRAMEBUFFER,Se);try{let Ce=C.textures[me],Ve=Ce.format,et=Ce.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+me);let Re=Mh(Ce);if(Re.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-$&&ee>=0&&ee<=C.height-J&&Y.readPixels(V,ee,$,J,he.convert(Ve),he.convert(et),xe)}finally{let Ce=O!==null?Ne.get(O).__webglFramebuffer:null;Ee.bindFramebuffer(Y.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,V,ee,$,J,xe,be,me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se)if(V>=0&&V<=C.width-$&&ee>=0&&ee<=C.height-J){Ee.bindFramebuffer(Y.FRAMEBUFFER,Se);let Ce=C.textures[me],Ve=Ce.format,et=Ce.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+me);let Re=Mh(Ce);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,tt),Y.bufferData(Y.PIXEL_PACK_BUFFER,xe.byteLength,Y.STREAM_READ),Y.readPixels(V,ee,$,J,he.convert(Ve),he.convert(et),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Rt=O!==null?Ne.get(O).__webglFramebuffer:null;Ee.bindFramebuffer(Y.FRAMEBUFFER,Rt);let mt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await qu(Y,mt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,tt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,xe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(tt),Y.deleteSync(mt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,ee=0){let $=Math.pow(2,-ee),J=Math.floor(C.image.width*$),xe=Math.floor(C.image.height*$),be=V!==null?V.x:0,me=V!==null?V.y:0;ze.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ee,0,0,be,me,J,xe),Ee.unbindTexture()},this.copyTextureToTexture=function(C,V,ee=null,$=null,J=0,xe=0){let be,me,Se,Ce,Ve,et,Re,tt,Rt,mt=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(ee!==null)be=ee.max.x-ee.min.x,me=ee.max.y-ee.min.y,Se=ee.isBox3?ee.max.z-ee.min.z:1,Ce=ee.min.x,Ve=ee.min.y,et=ee.isBox3?ee.min.z:0;else{let st=Math.pow(2,-J);be=Math.floor(mt.width*st),me=Math.floor(mt.height*st),C.isDataArrayTexture?Se=mt.depth:C.isData3DTexture?Se=Math.floor(mt.depth*st):Se=1,Ce=0,Ve=0,et=0}$!==null?(Re=$.x,tt=$.y,Rt=$.z):(Re=0,tt=0,Rt=0);let ft=he.convert(V.format),qt=he.convert(V.type),Ae;V.isData3DTexture?(ze.setTexture3D(V,0),Ae=Y.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ze.setTexture2DArray(V,0),Ae=Y.TEXTURE_2D_ARRAY):(ze.setTexture2D(V,0),Ae=Y.TEXTURE_2D),Ee.activeTexture(Y.TEXTURE0),Ee.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,V.flipY),Ee.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ee.pixelStorei(Y.UNPACK_ALIGNMENT,V.unpackAlignment);let Jt=Ee.getParameter(Y.UNPACK_ROW_LENGTH),ot=Ee.getParameter(Y.UNPACK_IMAGE_HEIGHT),ki=Ee.getParameter(Y.UNPACK_SKIP_PIXELS),Yt=Ee.getParameter(Y.UNPACK_SKIP_ROWS),Yr=Ee.getParameter(Y.UNPACK_SKIP_IMAGES);Ee.pixelStorei(Y.UNPACK_ROW_LENGTH,mt.width),Ee.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,mt.height),Ee.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ce),Ee.pixelStorei(Y.UNPACK_SKIP_ROWS,Ve),Ee.pixelStorei(Y.UNPACK_SKIP_IMAGES,et);let Si=C.isDataArrayTexture||C.isData3DTexture,Vi=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let st=Ne.get(C),Wt=Ne.get(V),Cn=Ne.get(st.__renderTarget),wt=Ne.get(Wt.__renderTarget);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ot=0;Ot<Se;Ot++)Si&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,J,et+Ot),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ne.get(V).__webglTexture,xe,Rt+Ot)),Y.blitFramebuffer(Ce,Ve,Ce+be,Ve+me,Re,tt,Re+be,tt+me,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Ne.has(C)){let st=Ne.get(C),Wt=Ne.get(V);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,D),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,I);for(let Cn=0;Cn<Se;Cn++)Si?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,st.__webglTexture,J,et+Cn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,st.__webglTexture,J),Vi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Wt.__webglTexture,xe,Rt+Cn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Wt.__webglTexture,xe),J!==0?Y.blitFramebuffer(Ce,Ve,Ce+be,Ve+me,Re,tt,Re+be,tt+me,Y.COLOR_BUFFER_BIT,Y.NEAREST):Vi?Y.copyTexSubImage3D(Ae,xe,Re,tt,Rt+Cn,Ce,Ve,be,me):Y.copyTexSubImage2D(Ae,xe,Re,tt,Ce,Ve,be,me);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Vi?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Ae,xe,Re,tt,Rt,be,me,Se,ft,qt,mt.data):V.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ae,xe,Re,tt,Rt,be,me,Se,ft,mt.data):Y.texSubImage3D(Ae,xe,Re,tt,Rt,be,me,Se,ft,qt,mt):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,xe,Re,tt,be,me,ft,qt,mt.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,xe,Re,tt,mt.width,mt.height,ft,mt.data):Y.texSubImage2D(Y.TEXTURE_2D,xe,Re,tt,be,me,ft,qt,mt);Ee.pixelStorei(Y.UNPACK_ROW_LENGTH,Jt),Ee.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ot),Ee.pixelStorei(Y.UNPACK_SKIP_PIXELS,ki),Ee.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),Ee.pixelStorei(Y.UNPACK_SKIP_IMAGES,Yr),xe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ae),Ee.unbindTexture()},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ze.setTextureCube(C,0):C.isData3DTexture?ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ze.setTexture2DArray(C,0):ze.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){k=0,q=0,O=null,Ee.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Cc={wasteland:{floor:3885106,floorAlt:4543290,hill:5661764,rock:5920591,tree:3562291,plinth:3878694,skyDay:2109993,skyDusk:3023646,skyNight:462860},desert:{floor:9401416,floorAlt:10256466,hill:11177304,rock:8151620,tree:5012541,plinth:5717800,skyDay:4864808,skyDusk:4663326,skyNight:723730},forest:{floor:3101484,floorAlt:3760692,hill:4944959,rock:5923673,tree:2980409,plinth:3484449,skyDay:1783596,skyDusk:2435116,skyNight:331788},jungle:{floor:2247470,floorAlt:2775608,hill:3828804,rock:4937550,tree:2064971,plinth:2629915,skyDay:1389869,skyDusk:1975598,skyNight:265484},swamp:{floor:2900532,floorAlt:3362108,hill:4414278,rock:4936525,tree:3300924,plinth:2369571,skyDay:1846054,skyDusk:2105895,skyNight:330506},mountain:{floor:4739146,floorAlt:5397076,hill:6450018,rock:7305082,tree:2975803,plinth:3554110,skyDay:2437692,skyDusk:3024691,skyNight:461586},city:{floor:3948864,floorAlt:4672587,hill:5659736,rock:6119782,tree:4544568,plinth:2961459,skyDay:2370602,skyDusk:2892324,skyNight:461323}};function je(s,e){let t=Math.sin(s*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Id(s){if(!Array.isArray(s))return"0";let e=2166136261;for(let t=0;t<s.length;t++){let n=s[t];if(n)if(typeof n=="string")for(let i=0;i<n.length;i++)e^=n.charCodeAt(i),e=Math.imul(e,16777619);else for(let i=0;i<n.length;i++){let r=String(n[i]||"");e^=r.charCodeAt(0)||0,e=Math.imul(e,16777619)}}return(e>>>0).toString(36)}function cs(s){return Cc[s]||Cc.wasteland}function Qs(s,e,t,n,i,r){if(!s)return!1;if(s.inCityHub)return s.inCityHub!=="ghost_city"?!0:!!(r&&r[t*n+e]&&r[t*n+e]!==" ");if(!s.explored)return!1;if(r&&r[t*n+e]&&r[t*n+e]!==" ")return!0;let o=s.sector&&!(s.dungeonLevel>0)?`${s.sector.x},${s.sector.y}:`:"";return!!(s.explored[o+e+","+t]||s.explored[e+","+t])}function ka(s){let e=String(s?.equip?.body?.id||s?.equip?.armor?.id||"");return e.includes("power")?{torso:9741240,accent:3718648,trim:4674921,isPower:!0}:e.includes("combat")?{torso:4153874,accent:3800852,trim:1715717,isPower:!1}:e.includes("leather")?{torso:7877903,accent:14251782,trim:4528643,isPower:!1}:{torso:2450411,accent:16436245,trim:1981066,isPower:!1}}function Ic(s){let e=s?.equip?.weapon;if(!e)return{kind:"fists",col:9741240,glow:0};let t=String(e.id||"").toLowerCase();return t==="fists"||t.includes("knuckle")||t.includes("power_fist")?{kind:"fists",col:9741240,glow:t.includes("power")?3718648:0}:t.includes("flamer")||t.includes("flame")||t.includes("incinerator")?{kind:"flame",col:12131356,glow:16347926}:t.includes("minigun")||t.includes("gatling")||t.includes("fatman")||t.includes("missile")||t.includes("launcher")?{kind:"heavy",col:3359061,glow:16436245}:t.includes("plasma")||t.includes("alien")?{kind:"energy",col:3359061,glow:3800852}:t.includes("laser")||t.includes("gauss")?{kind:"energy",col:4674921,glow:3718648}:e.ammoType?t.includes("rifle")||t.includes("sniper")||t.includes("shotgun")?{kind:"rifle",col:4144966,glow:0}:{kind:"pistol",col:5395035,glow:0}:{kind:"melee",col:10265519,glow:0}}function Pd(s){return s==="radstorm"?8702998:s==="rain"?6809849:s==="sandstorm"?16498468:s==="ash"?16486972:s==="snow"?16317180:11006928}function Va(s){if(!s)return"raider";if(s.id)return String(s.id);let e=String(s.name||"").toLowerCase();return e.includes("kakerlake")||e.includes("roach")?"radRoach":e.includes("blähfliege")||e.includes("bloatfly")?"bloatfly":e.includes("cazador")?"cazador":e.includes("skorpion")||e.includes("scorp")?"radScorpion":e.includes("mirelurk")?"mirelurk":e.includes("todeskralle")||e.includes("deathclaw")?"deathclaw":e.includes("wachbot")||e.includes("sentry")?"sentryBot":e.includes("protectron")?"protectron":e.includes("supermutant")?"superMutant":e.includes("ghul")||e.includes("ghoul")?"ghoul":e.includes("yao guai")?"yaoGuai":e.includes("gecko")?"gecko":e.includes("nachtpirscher")||e.includes("nightstalker")?"nightstalker":e.includes("schlinger")||e.includes("gulper")?"gulper":e.includes("zentaur")||e.includes("centaur")?"centaur":e.includes("hund")||e.includes("dog")?"wildDog":e.includes("maulwurf")||e.includes("mole")?"moleRat":e.includes("söldner")||e.includes("gunner")?"gunner":"raider"}function Ld(){return{geo:{box1:new X(.98,1,.98),hillTop:new X(.99,.62,.99),roadFlat:new X(.94,.08,.94),waterTile:new X(1,.24,1),bridgeDeck:new X(.88,.16,.96),wallBlock:new X(.92,1.35,.92),rockPass:new Q(.45,.56,1.04,6),rockPeak:new Q(.38,.54,1.54,6),coneLow:new De(.54,1.45,6),coneTall:new De(.42,2.05,6),trunk:new Q(.08,.11,.48,5),pineLow:new De(.38,.72,6),pineHigh:new De(.28,.62,6),canopyRound:new It(.42,1),palmLeaf:new De(.14,.56,4),pebble:new Tn(.11,0),bush:new It(.16,0),orb:new It(.5,1),beacon:new nt(.22,0),crate:new X(.46,.36,.46),ring:new en(.38,.48,24)},mat:{water:new H({color:947344,emissive:537412,emissiveIntensity:.45,roughness:.25,metalness:.15,transparent:!0,opacity:.88}),road:new H({color:3882820,roughness:.95,flatShading:!0}),bridge:new H({color:7883829,roughness:.85,flatShading:!0}),wall:new H({color:6054762,roughness:.9,flatShading:!0}),trunk:new H({color:6045224,roughness:.92,flatShading:!0}),snowCap:new H({color:14412542,roughness:.65,flatShading:!0}),fogTile:new H({color:463370,roughness:1,flatShading:!0}),pebble:new H({color:7041664,roughness:.9,flatShading:!0}),hover:new ke({color:3800852,side:xt,transparent:!0,opacity:.9})}}}function Pc(s,e){if(e===ec)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zs||e===Gr){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zs)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Hd(s){let e=new Map,t=new Map,n=s.clone();return Dd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Dd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Dd(s.children[n],e.children[n],t)}var Wa=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Xa(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xa(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jc(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=yi.extractUrlBase(e);o=yi.resolveURL(l,this.path)}else o=yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ks(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Od){try{o[Ze.KHR_BINARY_GLTF]=new Qc(e)}catch(d){i&&i(d);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new oh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ze.KHR_MATERIALS_UNLIT:o[d]=new Uc;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[d]=new eh(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[d]=new th;break;case Ze.KHR_MESH_QUANTIZATION:o[d]=new nh;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Qx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function St(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nc=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ln(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pt(h),l.distance=d;break;case"spot":l=new ts(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Uc=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return ke}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(i)}},Bc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Fc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(i)}},Oc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Gc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},zc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},kc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Vc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Wc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},Xc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},qc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(i)}},Yc=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Kc=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},$c=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Zc=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Jc=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Xa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},jc=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==An.TRIANGLES&&l.mode!==An.TRIANGLE_STRIP&&l.mode!==An.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let p of d){let x=new We,g=new W,m=new mn,y=new W(1,1,1),M=new di(p.geometry,p.material,u);for(let A=0;A<u;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,A),c.SCALE&&y.fromBufferAttribute(c.SCALE,A),M.setMatrixAt(A,x.compose(g,m,y));let _=null;for(let A in c)if(A==="_COLOR_0"){let T=c[A];M.instanceColor=new ui(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(_===null){let E=M.geometry;_=new Mt,_.name=E.name;for(let v in E.attributes)_.setAttribute(v,E.attributes[v]);for(let v in E.morphAttributes)_.morphAttributes[v]=E.morphAttributes[v];E.index!==null&&_.setIndex(E.index),_.morphTargetsRelative=E.morphTargetsRelative;for(let v of E.groups)_.addGroup(v.start,v.count,v.materialIndex);E.boundingBox!==null&&(_.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(_.boundingSphere=E.boundingSphere.clone()),_.drawRange.start=E.drawRange.start,_.drawRange.count=E.drawRange.count,_.userData=Object.assign({},E.userData),M.geometry=_}let T=c[A];_.setAttribute(A,new ui(T.array,T.itemSize,T.normalized))}ut.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Od="glTF",Xr=12,Nd={JSON:1313821514,BIN:5130562},Qc=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Nd.JSON){let l=new Uint8Array(e,Xr+o,a);this.content=n.decode(l)}else if(c===Nd.BIN){let l=Xr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},eh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=sh[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=sh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=er[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}d(f)},a,l,Qt,u)})})}},th=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},nh=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},qa=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,p=e*l,x=p-l,g=-2*f+3*u,m=f-u,y=1-g,M=m-u+d;for(let _=0;_!==a;_++){let A=o[x+_+a],T=o[x+_+c]*h,E=o[p+_+a],v=o[p+_]*h;r[_]=y*A+M*T+g*E+m*v}return r}},ey=new mn,ih=class extends qa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ey.fromArray(r).normalize().toArray(r),r}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ud={9728:Tt,9729:Dt,9984:Zo,9985:Ks,9986:os,9987:bn},Bd={33071:wn,33648:Cs,10497:Li},Lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ty={CUBICSPLINE:void 0,LINEAR:Zi,STEP:$i},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ny(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new H({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),s.DefaultMaterial}function hs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function iy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function sy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ry(s){let e,t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dc(t.attributes):e=s.indices+":"+Dc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Dc(s.targets[n]);return e}function Dc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function rh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ay=new We,oh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Pr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hs(r,a,i),jn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(yi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Lc[i.type],a=er[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ct(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Lc[i.type],l=er[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==d){let m=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(y);M||(x=new l(a,m*f,i.count*f/h),M=new Us(x,f/h),t.cache.add(y,M)),g=new Bs(M,c,u%f/h,p)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),g=new Ct(x,c,p);if(i.sparse!==void 0){let m=Lc.SCALAR,y=er[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new y(o[1],M,i.sparse.count*m),T=new l(o[2],_,i.sparse.count*c);a!==null&&(g=new Ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,v=A.length;E<v;E++){let R=A[E];if(g.setX(R,T[E*c]),c>=2&&g.setY(R,T[E*c+1]),c>=3&&g.setZ(R,T[E*c+2]),c>=4&&g.setW(R,T[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ud[u.magFilter]||Dt,h.minFilter=Ud[u.minFilter]||bn,h.wrapS=Bd[u.wrapS]||Li,h.wrapT=Bd[u.wrapT]||Li,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tt&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new zt(g);m.needsUpdate=!0,f(m)}),t.load(yi.resolveURL(u,r.path),x,void 0,p)})})}let d=h.then(function(u){return l===!0&&a.revokeObjectURL(c),jn(u,o),u.userData.mimeType=o.mimeType||oy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ni,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gn,on.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return H}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){let d=i[Ze.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Qt),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,gt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xt);let h=r.alphaMode||Hc.OPAQUE;if(h===Hc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ke&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==ke&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ke){let d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],Qt)}return r.emissiveTexture!==void 0&&o!==ke&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&hs(i,d,r),d})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Fd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ry(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Fd(new Mt,l,t),l.mode===An.TRIANGLE_STRIP?u=u.then(f=>Pc(f,Gr)):l.mode===An.TRIANGLE_FAN&&(u=u.then(f=>Pc(f,Zs))),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ny(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=o[f],m,y=l[f];if(g.mode===An.TRIANGLES||g.mode===An.TRIANGLE_STRIP||g.mode===An.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&_?new Mr(x,y):new w(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===An.LINES)m=new Gs(x,y);else if(g.mode===An.LINE_STRIP)m=new zn(x,y);else if(g.mode===An.LINE_LOOP)m=new wr(x,y);else if(g.mode===An.POINTS)m=new ji(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&sy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),jn(m,r),g.extensions&&hs(i,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&hs(i,d[0],r),d[0];let u=new ye;r.extensions&&hs(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Ua.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ns(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new We;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],g=d[4],m=[];for(let M=0,_=u.length;M<_;M++){let A=u[M],T=f[M],E=p[M],v=x[M],R=g[M];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let S=n._createAnimationTracks(A,T,E,v,R);if(S)for(let L=0;L<S.length;L++)m.push(S[L])}let y=new Ar(r,void 0,m);return jn(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ay)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new W().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Fs:l.length>1?h=new ye:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=o),jn(h,r),r.extensions&&hs(n,h,r),r.matrix!==void 0){let d=new We;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ye;n.name&&(r.name=i.createUniqueName(n.name)),jn(r,n),n.extensions&&hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Hd(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof on||u instanceof zt)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Gi[r.path]===Gi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Gi[r.path]){case Gi.weights:h=mi;break;case Gi.rotation:h=gi;break;case Gi.translation:case Gi.scale:h=Ui;break;default:switch(n.itemSize){case 1:h=mi;break;case 2:case 3:default:h=Ui;break}break}let d=i.interpolation!==void 0?ty[i.interpolation]:Zi,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+Gi[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=rh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof gi?ih:qa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ly(s,e,t){let n=e.attributes,i=new kt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new W(c[0],c[1],c[2]),new W(l[0],l[1],l[2])),a.normalized){let h=rh(er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new W,c=new W;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=rh(er[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=sh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return $e.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),jn(s,e),ly(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?iy(s,e.targets,t):s})}var nr=new Map,us=new Map,tr=new Map,Mi=new Set,ah=null;function zd(){return ah||(ah=new Wa),ah}function kd(s,e){if(!s||!e)return!1;let t=String(s);return nr.set(t,String(e)),Mi.delete(t),!0}function cy(s){if(!s||typeof s!="object")return 0;let e=0;for(let[t,n]of Object.entries(s))kd(t,n)&&e++;return e}function hy(){nr.clear(),us.clear(),tr.clear(),Mi.clear()}function Vd(s){return!!(s&&nr.has(String(s))&&!Mi.has(String(s)))}function Gd(s,e={}){if(!s)return null;let t=typeof s.clone=="function"?s.clone(!0):s;typeof t.traverse=="function"&&t.traverse(r=>{r&&r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)});let n=Number(e.targetHeight)||1.45,i=typeof e.baseY=="number"?e.baseY:-.76;if(typeof kt=="function")try{let r=new kt().setFromObject(t),o=new W,a=new W;r.getSize(o),r.getCenter(a);let c=Math.max(o.x||0,o.y||0,o.z||0,.001),l=n/c;t.scale.multiplyScalar(l),t.position.set(-a.x*l,-r.min.y*l+i,-a.z*l)}catch{}return t.userData=t.userData||{},t.userData.isGlbAsset=!0,t}function uy(s,e){let t=String(s||"");if(!t||!e)return Promise.reject(new Error("Invalid GLB buffer"));let n=e;return typeof ArrayBuffer=="function"&&!(e instanceof ArrayBuffer)&&typeof e.byteLength=="number"&&(n=Uint8Array.from(new Uint8Array(e)).buffer),new Promise((i,r)=>{try{zd().parse(n,"",o=>{let a=o&&o.scene?o.scene:new ye;us.set(t,a),nr.set(t,`memory://${t}`),Mi.delete(t),i(a)},o=>{Mi.add(t),r(o)})}catch(o){Mi.add(t),r(o)}})}function dy(s){let e=String(s||"");if(!e)return Promise.resolve(null);if(us.has(e))return Promise.resolve(us.get(e));if(Mi.has(e)||!nr.has(e))return Promise.resolve(null);if(tr.has(e))return tr.get(e);let t=nr.get(e),n=zd().loadAsync(t).then(i=>{let r=i&&i.scene?i.scene:null;return r?us.set(e,r):Mi.add(e),tr.delete(e),r}).catch(()=>(Mi.add(e),tr.delete(e),null));return tr.set(e,n),n}function hn(s,e,t={}){let n=String(s||"");if(!n||!e)return null;if(us.has(n)){let i=Gd(us.get(n),t);if(i){for(let r of[...e.children||[]])r?.userData?.keepWithGlb||(r.visible=!1);e.add(i),typeof t.onLoaded=="function"&&t.onLoaded(i)}return Promise.resolve(i)}return Vd(n)?dy(n).then(i=>{if(!i||!e)return null;let r=Gd(i,t);if(!r)return null;for(let o of[...e.children||[]])o?.userData?.keepWithGlb||(o.visible=!1);return e.add(r),typeof t.onLoaded=="function"&&t.onLoaded(r),r}):null}typeof window<"u"&&(window.World3DAssets={register:kd,registerMany:cy,clear:hy,has:Vd,parseBuffer:uy,attach:hn});function Qn(s){let e=new ye,t=ka(s),n=Ic(s),i=new X(.11,.24,.12),r=new H({color:t.trim,roughness:.8,flatShading:!0}),o=new w(i,r);o.position.set(-.09,.12,0),o.castShadow=!0,e.add(o);let a=new w(i,r);a.position.set(.09,.12,0),a.castShadow=!0,e.add(a),e.userData.legL=o,e.userData.legR=a;let c=new w(new Q(t.isPower?.25:.19,t.isPower?.28:.21,.42,7),new H({color:t.torso,roughness:.65,flatShading:!0}));c.position.y=.44,c.castShadow=!0,e.add(c);let l=new w(new X(.24,.28,.14),new H({color:t.isPower?6583435:7877903,roughness:.75,flatShading:!0}));if(l.position.set(0,.46,.2),l.castShadow=!0,e.add(l),t.isPower){let g=new X(.14,.14,.2),m=new H({color:13358561,roughness:.45,metalness:.35,flatShading:!0}),y=new w(g,m);y.position.set(-.26,.58,0),e.add(y);let M=new w(g,m);M.position.set(.26,.58,0),e.add(M);let _=new w(new Q(.07,.07,.1,8),new H({color:3718648,emissive:3718648,emissiveIntensity:1.5}));_.rotation.x=Math.PI/2,_.position.set(0,.5,.28),e.add(_)}let h=new w(new It(t.isPower?.19:.16,1),new H({color:t.isPower?13358561:16639626,roughness:.6,flatShading:!0}));h.position.y=.78,h.castShadow=!0,e.add(h);let d=new w(new X(.2,.08,.12),new H({color:t.accent,emissive:t.accent,emissiveIntensity:.85}));d.position.set(0,.78,-.14),e.add(d);let u=new w(new X(.09,.09,.12),new H({color:3800852,emissive:3800852,emissiveIntensity:1.5}));u.position.set(-.23,.43,-.06),e.add(u);let f=String(s?.equip?.head?.id||"").toLowerCase();if(f){let g=new ye;if(f.includes("mask")||f.includes("gas")){let m=new H({color:3359061,metalness:.45,roughness:.4,flatShading:!0});for(let y of[-.07,.07]){let M=new w(new Q(.055,.055,.08,8),m);M.rotation.x=Math.PI/2,M.position.set(y,.72,-.17),g.add(M)}}else if(f.includes("hat")||f.includes("hut")||f.includes("cap")){let m=new H({color:7877903,roughness:.85,flatShading:!0}),y=new w(new Q(.27,.27,.03,12),m);y.position.set(0,.9,0),g.add(y);let M=new w(new Q(.14,.16,.14,10),m);M.position.set(0,.97,0),g.add(M)}else{let m=f.includes("power")?13358561:f.includes("combat")?4153874:5722958,y=new w(new Oe(.205,10,8,0,Math.PI*2,0,Math.PI*.65),new H({color:m,metalness:.35,roughness:.5,flatShading:!0}));y.position.set(0,.8,0),g.add(y)}e.add(g),e.userData.headGear=g}let p=new ye;if(n.kind==="fists"){let g=new w(new X(.1,.1,.12),new H({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));if(p.add(g),n.glow){let m=new w(new X(.06,.06,.08),new H({color:n.glow,emissive:n.glow,emissiveIntensity:1.6}));m.position.set(0,.06,-.02),p.add(m)}}else if(n.kind==="melee"){let g=new w(new X(.06,.5,.06),new H({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));g.rotation.x=-Math.PI/4,g.position.set(0,.14,-.14),p.add(g);let m=new w(new X(.16,.04,.05),new H({color:7877903,roughness:.7}));m.position.set(0,.02,-.05),p.add(m)}else if(n.kind==="heavy"){let g=new w(new X(.13,.15,.34),new H({color:n.col,metalness:.45,roughness:.45,flatShading:!0}));g.position.set(0,0,-.18),p.add(g);let m=new H({color:6583435,metalness:.6,roughness:.35});for(let[y,M]of[[-.03,.03],[.03,.03],[0,-.03]]){let _=new w(new Q(.022,.022,.36,6),m);_.rotation.x=Math.PI/2,_.position.set(y,M,-.44),p.add(_)}}else if(n.kind==="flame"){let g=new w(new Q(.075,.075,.24,8),new H({color:12131356,roughness:.5,flatShading:!0}));g.rotation.x=Math.PI/2,g.position.set(0,-.02,-.14),p.add(g);let m=new w(new Q(.028,.035,.34,6),new H({color:3359061,metalness:.5}));m.rotation.x=Math.PI/2,m.position.set(0,.02,-.34),p.add(m);let y=new w(new nt(.05,0),new H({color:16347926,emissive:16347926,emissiveIntensity:2}));y.position.set(0,.02,-.53),p.add(y)}else{let g=n.kind==="pistol"?.26:.5,m=new w(new X(.07,.09,g),new H({color:n.col,metalness:.4,roughness:.5,flatShading:!0}));if(m.position.set(0,0,-g/2),p.add(m),n.kind==="rifle"){let y=new w(new Q(.022,.022,.18,6),new H({color:988970,metalness:.6}));y.rotation.x=Math.PI/2,y.position.set(0,.07,-.22),p.add(y)}if(n.glow){let y=new w(new X(.05,.05,.14),new H({color:n.glow,emissive:n.glow,emissiveIntensity:1.8}));y.position.set(0,.02,-g+.04),p.add(y)}}p.position.set(.24,.42,-.08),e.add(p),e.userData.weaponGroup=p;let x=String(s?.equip?.body?.id||s?.equip?.armor?.id||"default");return hn(`player:${x}`,e,{targetHeight:1,baseY:0})||hn("player:default",e,{targetHeight:1,baseY:0}),e}function vi(s){let e=new ye,t=String(s?.id||""),n=t.includes("bot")||t.includes("robo")||t.includes("ed");if(n){let i=new w(new It(.2,1),new H({color:9741240,metalness:.45,roughness:.45,flatShading:!0}));i.position.y=.55,i.castShadow=!0,e.add(i);let r=new w(new Oe(.07,8,6),new H({color:3718648,emissive:3718648,emissiveIntensity:1.6}));r.position.set(0,.56,-.17),e.add(r);let o=new w(new Q(.015,.02,.25,4),new H({color:15381256,emissive:15381256,emissiveIntensity:.6}));o.position.y=.82,e.add(o),e.userData.isBot=!0}else{let i=new H({color:9584654,roughness:.85,flatShading:!0}),r=new w(new X(.22,.18,.36),i);r.position.y=.22,r.castShadow=!0,e.add(r);let o=new w(new X(.24,.1,.1),new H({color:14427686,roughness:.7,flatShading:!0}));o.position.set(0,.26,-.14),e.add(o);let a=new w(new X(.18,.16,.2),i);a.position.set(0,.34,-.22),a.castShadow=!0,e.add(a);let c=new De(.04,.1,4),l=new w(c,i);l.position.set(-.06,.45,-.18),e.add(l);let h=new w(c,i);h.position.set(.06,.45,-.18),e.add(h);let d=new X(.06,.14,.06);for(let[f,p]of[[-.08,-.12],[.08,-.12],[-.08,.12],[.08,.12]]){let x=new w(d,i);x.position.set(f,.07,p),e.add(x)}let u=new w(new X(.05,.05,.16),i);u.position.set(0,.28,.22),u.rotation.x=.5,e.add(u),e.userData.tail=u}return t&&hn(`companion:${t}`,e,{targetHeight:n?.72:.55,baseY:0}),e}function Wd(s,e){let t=new ye,n=(s*7+e*13)%4;if(n===0){let i=new H({color:12131356,emissive:4524554,emissiveIntensity:.35,roughness:.65,flatShading:!0}),r=new w(new Q(.24,.28,.22,6),i);r.position.y=.2,r.castShadow=!0,t.add(r);let o=new X(.1,.09,.26),a=new w(o,i);a.position.set(-.22,.28,-.2),a.rotation.y=.3,t.add(a);let c=new w(o,i);c.position.set(.22,.28,-.2),c.rotation.y=-.3,t.add(c);let l=new w(new De(.08,.35,5),new H({color:16436245,emissive:13273604,emissiveIntensity:.7,flatShading:!0}));l.position.set(0,.45,.18),l.rotation.x=-.6,t.add(l)}else if(n===1){let i=new w(new It(.22,0),new H({color:10033947,emissive:4524554,emissiveIntensity:.45,roughness:.6,flatShading:!0}));i.position.y=.56,i.castShadow=!0,t.add(i);let r=new X(.38,.03,.18),o=new H({color:16557477,transparent:!0,opacity:.75,flatShading:!0}),a=new w(r,o);a.position.set(-.26,.62,0),t.add(a);let c=new w(r,o);c.position.set(.26,.62,0),t.add(c),t.userData.wingL=a,t.userData.wingR=c}else if(n===2){let i=new H({color:10105874,emissive:4396039,emissiveIntensity:.4,roughness:.5,flatShading:!0}),r=new w(new X(.34,.18,.46),i);r.position.y=.18,r.castShadow=!0,t.add(r);let o=new X(.26,.04,.05);for(let l of[-.14,0,.14]){let h=new w(o,i);h.position.set(-.2,.12,l),h.rotation.z=.4,t.add(h);let d=new w(o,i);d.position.set(.2,.12,l),d.rotation.z=-.4,t.add(d)}let a=new w(new X(.03,.03,.22),new H({color:3800852,emissive:3800852,emissiveIntensity:.8}));a.position.set(-.08,.24,-.28),a.rotation.x=-.3,t.add(a);let c=a.clone();c.position.x=.08,t.add(c)}else{let i=new H({color:15680580,emissive:4524554,emissiveIntensity:.45,roughness:.7,flatShading:!0}),r=new w(new Q(.22,.24,.46,6),i);r.position.y=.36,r.castShadow=!0,t.add(r);let o=new w(new It(.16,0),i);o.position.y=.68,o.castShadow=!0,t.add(o);let a=new w(new X(.18,.07,.08),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));a.position.set(0,.68,-.14),t.add(a)}return t}function un(s=165063,e=7877903){let t=new ye,n=new w(new Q(.18,.24,.52,6),new H({color:s,roughness:.75,flatShading:!0}));n.position.y=.28,n.castShadow=!0,t.add(n);let i=new w(new It(.15,0),new H({color:16639626,roughness:.7,flatShading:!0}));i.position.y=.64,t.add(i);let r=new w(new De(.24,.16,6),new H({color:e,roughness:.85,flatShading:!0}));r.position.y=.78,t.add(r);let o=new w(new Q(.02,.025,.85,4),new H({color:9584654,roughness:.9}));return o.position.set(.23,.42,0),t.add(o),t}function Xt(s,e,t){return s&&(s.userData=s.userData||{},s.userData.townAction=e,s.userData.townLabel=t,s)}function ds(s){let e=s;return!e&&typeof window<"u"&&(window.World3D&&typeof window.World3D.getQuality=="function"?e=window.World3D.getQuality():window.PipSettings&&typeof window.PipSettings.get=="function"&&(e=window.PipSettings.get("quality3d"))),e==="low"?{tier:"low",pixelRatioCap:1,shadowsEnabled:!1,shadowSize:512,particleScale:.45}:e==="high"?{tier:"high",pixelRatioCap:2,shadowsEnabled:!0,shadowSize:2048,particleScale:1.4}:{tier:"medium",pixelRatioCap:1.5,shadowsEnabled:!0,shadowSize:1024,particleScale:1}}function Ya(s=null,e=null){let t=ds(e),n={antialias:t.tier!=="low",powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0};s&&(n.canvas=s);let i=new Fi(n);return i.setPixelRatio(Math.min(typeof window<"u"&&window.devicePixelRatio||1,t.pixelRatioCap)),i.shadowMap.enabled=t.shadowsEnabled,i.shadowMap.type=qn,"outputColorSpace"in i&&gt&&(i.outputColorSpace=gt),i}function Yd(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}var Xd={main:{look:[0,.55,0],offset:[.3,3.1,4.9]},cooking:{look:[.65,.45,.3],offset:[.9,1.85,2.75]},storage:{look:[-1.15,.42,.45],offset:[-1.5,1.75,2.65]},sleep:{look:[-.25,.72,-1.05],offset:[.7,2.1,2.8]}},qd={rusty_springs:{city:{look:[0,.7,0],offset:[.2,4.4,7.6]},shop:{look:[-2.4,.9,-.6],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.8],offset:[2.3,2.3,3.5]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.75,.3],offset:[.4,2.3,3.8]},bounties:{look:[0,1.1,-2.2],offset:[0,2.1,1.5]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5.1]}},new_arroyo:{city:{look:[0,.7,0],offset:[.2,4.5,7.8]},shop:{look:[-2.4,.9,-.5],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.6],offset:[2.2,2.3,3.6]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.6,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.05,-2.2],offset:[0,2.1,1.6]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.8,.9,1.4],offset:[4.1,2.6,5]}},steel_citadel:{city:{look:[0,.85,0],offset:[.3,4.7,8]},shop:{look:[-2.5,.95,-.5],offset:[-2.2,2.4,3.6]},clinic:{look:[2.4,.95,-.7],offset:[2.2,2.4,3.5]},crafting:{look:[-2.1,.75,1.9],offset:[-1.9,2.1,4.8]},citadel_arena:{look:[0,.75,.4],offset:[.2,2.9,4.2]},town_square:{look:[0,.8,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.15,-2.3],offset:[0,2.2,1.6]},companions:{look:[1.9,.75,1.9],offset:[2.2,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5]}},ghost_city:{ghost_city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]},city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]}}};function lh(s,e={}){if(s==="minigame")return{look:[0,.48,0],offset:[0,1.38,3.05]};if(s==="char")return{look:[0,.72,0],offset:[.12,1.15,2.85]};if(s==="camp"){let r=String(e.subView||"main");return Xd[r]||Xd.main}let t=e.cityId==="ghost_city"||s==="ghost_city"?"ghost_city":qd[e.cityId]?e.cityId:"rusty_springs",n=qd[t],i=String(e.subView||"city");return n[i]||n.city||n.ghost_city}function Kd(s,e={},t=null){Yd(s);let n=e.biome||t?.currentBiome||"wasteland",i=cs(n),r=Math.max(1,Math.min(10,Number(e.campLevel)||Number(t?.camp?.level)||1)),o=String(e.subView||"main"),a=String(e.cookMethod||"grill"),c={flames:[],embers:[],chestLid:null,pot:null,fireLight:null,companions:[],player:null},l=new w(new Q(3.8,3.3,.55,10),new H({color:i.floor,roughness:.92,flatShading:!0}));l.position.y=-.28,l.receiveShadow=!0,s.add(l);let h=new w(new De(3.25,1.8,8),new H({color:i.plinth,roughness:.96,flatShading:!0}));h.rotation.x=Math.PI,h.position.y=-1.42,s.add(h);let d=new H({color:i.tree,roughness:.85,flatShading:!0}),u=new H({color:6045224,roughness:.9,flatShading:!0});for(let[G,j,ce]of[[-2.5,-2,1],[2.4,-1.9,.85],[2.7,1.1,.72]]){let K=new ye,oe=new w(new Q(.08,.12,.55,5),u);oe.position.y=.27,oe.castShadow=!0,K.add(oe);let _e=new w(new De(.48*ce,1.05*ce,6),d);_e.position.y=.82,_e.castShadow=!0,K.add(_e),K.position.set(G,0,j),s.add(K)}let f=.92+(r-1)*.045,p=new ye,x=r>=7?1409085:r>=4?10576391:11817737,g=new w(new De(.95*f,1.25*f,4),new H({color:x,roughness:.82,flatShading:!0}));g.rotation.y=Math.PI/4,g.position.y=.62*f,g.castShadow=!0,g.receiveShadow=!0,p.add(g);let m=new w(new X(.42,.55,.08),new H({color:593162,roughness:1}));m.position.set(0,.28,.58*f),p.add(m);let y=new w(new X(.46,.09,.78),new H({color:1981066,roughness:.85,flatShading:!0}));if(y.position.set(0,.05,.82),y.receiveShadow=!0,p.add(y),r>=4){let G=new w(new X(.55,.05,.35),new H({color:165063,metalness:.35,roughness:.3,flatShading:!0}));G.position.set(.45,.75*f,0),G.rotation.z=-.5,p.add(G)}if(r>=7){let G=new w(new Q(.025,.03,1.75,5),u);G.position.set(-.78,.87,-.2),p.add(G);let j=new w(new X(.42,.22,.03),new H({color:3800852,emissive:1332013,emissiveIntensity:.8}));j.position.set(-.56,1.56,-.2),p.add(j)}p.position.set(-.25,0,-1.15),s.add(p);let M=new ye,_=new H({color:6583435,roughness:.9,flatShading:!0});for(let G=0;G<8;G++){let j=G/8*Math.PI*2,ce=new w(new Tn(.11,0),_);ce.position.set(Math.cos(j)*.42,.07,Math.sin(j)*.42),ce.castShadow=!0,M.add(ce)}for(let G=0;G<3;G++){let j=new w(new Q(.05,.06,.56,5),u);j.position.y=.08,j.rotation.z=Math.PI/2,j.rotation.y=G*Math.PI/3,M.add(j)}let A=new w(new De(.22,.52,5),new H({color:16347926,emissive:15357964,emissiveIntensity:1.9,transparent:!0,opacity:.88}));A.position.y=.3,M.add(A),c.flames.push({mesh:A,speed:5.5,baseY:.3});let T=new w(new nt(.14,0),new H({color:16707722,emissive:16436245,emissiveIntensity:2.2}));T.position.y=.24,M.add(T),c.flames.push({mesh:T,speed:8.2,baseY:.24});let E=new H({color:3359061,metalness:.45,roughness:.55}),v=new w(new Q(.025,.03,.92,4),E);v.position.set(-.44,.44,0),v.rotation.z=-.18,M.add(v);let R=v.clone();R.position.x=.44,R.rotation.z=.18,M.add(R);let S=new w(new Q(.022,.022,.88,5),E);S.rotation.z=Math.PI/2,S.position.y=.85,M.add(S);let L=new ye;if(a==="grill"){let G=new w(new X(.54,.03,.42),E);G.position.y=.46,L.add(G);let j=new w(new X(.24,.08,.16),new H({color:10033947,roughness:.65,flatShading:!0}));j.position.set(-.06,.51,0),L.add(j)}else{let G=a==="boil",j=new w(new Q(.22,.18,.26,8),new H({color:G?4674921:1976635,metalness:.5,roughness:.45}));j.position.y=.58,L.add(j);let ce=new w(new Q(.19,.19,.04,8),new H({color:G?3718648:16096779,emissive:G?165063:14251782,emissiveIntensity:.8}));ce.position.y=.7,L.add(ce)}M.add(L),c.pot=L;let U=new ke({color:e.cookingActive?3800852:16498468});for(let G=0;G<8;G++){let j=new w(new X(.05,.05,.05),U);j.position.set(Math.sin(G*2.1)*.18,.35+G*.14,Math.cos(G*1.7)*.18),M.add(j),c.embers.push({mesh:j,phase:G*.9,baseX:j.position.x,baseZ:j.position.z})}let B=new Pt(16347926,e.cookingActive?4.2:3,9);B.position.set(0,.75,0),M.add(B),c.fireLight=B,M.position.set(.68,0,.35),s.add(M);let D=new ye,I=new H({color:r>=5?4674921:7877903,roughness:.75,flatShading:!0}),k=new H({color:r>=5?16436245:9741240,metalness:.5,roughness:.4}),q=new w(new X(.76,.38,.48),I);q.position.y=.19,q.castShadow=!0,D.add(q);let O=new w(new X(.14,.16,.06),k);O.position.set(0,.28,.25),D.add(O);let P=new ye;P.position.set(0,.38,-.24);let F=new w(new X(.78,.14,.5),I);if(F.position.set(0,.07,.24),F.castShadow=!0,P.add(F),o==="storage"){P.rotation.x=-.85;let G=new w(new X(.56,.06,.32),new H({color:3800852,emissive:3800852,emissiveIntensity:1.2}));G.position.set(0,.39,0),D.add(G)}if(D.add(P),c.chestLid=P,D.position.set(-1.18,0,.48),D.rotation.y=.35,s.add(D),t){let G=Qn(t);if(G.position.set(-.22,0,.88),G.rotation.y=-.55,s.add(G),c.player=G,t.companion&&t.companion.id){let j=vi(t.companion);j.position.set(1.42,0,.85),j.rotation.y=.8,s.add(j),c.companions.push(j)}}return c}function $d(s,e={},t=null){Yd(s);let n=e.cityId==="ghost_city"?"ghost_city":e.cityId||t?.currentCityId||"rusty_springs",i=String(e.subView||"city"),r=n==="ghost_city",o=n==="new_arroyo",a=n==="steel_citadel",c={radarDish:null,spores:[],lights:[],companions:[],beacons:[],scanBar:null,sparkCore:null};if(!r&&["clinic","crafting","shop","citadel_arena","bounties","companions","town_square"].includes(i)){let p=lh("town",{cityId:n,subView:i}),x=p.look[0],g=p.look[2],m=new ye;m.position.set(x,0,g);let y=i==="clinic"?992284:i==="crafting"?1975339:i==="citadel_arena"?2042167:i==="bounties"?2825490:i==="companions"?1713688:i==="town_square"?o?1786674:a?2634043:4404259:3877918,M=new w(new X(3.8,.22,2.8),new H({color:y,roughness:.85,flatShading:!0}));M.position.y=-.11,M.receiveShadow=!0,m.add(M);let _=i==="clinic"?13358561:i==="crafting"?3359061:i==="citadel_arena"?4674921:i==="bounties"?6044193:i==="companions"?4140575:i==="town_square"?a?4674921:o?7426617:7033668:5716774,A=new w(new X(3.8,1.85,.16),new H({color:_,roughness:.82,flatShading:!0}));if(A.position.set(0,.92,-1.32),m.add(A),i==="clinic"){let T=new w(new X(1.65,.34,.72),new H({color:3359061,roughness:.65,flatShading:!0}));T.position.set(-.25,.25,.1),m.add(T);let E=new w(new X(.32,.12,.56),new H({color:14870768,roughness:.8}));E.position.set(-.85,.48,.1),m.add(E);let v=new H({color:2282478,emissive:561586,emissiveIntensity:.8}),R=new w(new it(.62,.05,6,14,Math.PI),v);R.rotation.y=Math.PI/2,R.position.set(-.25,.42,.1),m.add(R);let S=new w(new X(.12,.05,.74),new H({color:3800852,emissive:3800852,emissiveIntensity:1.6}));S.position.set(-.25,.92,.1),m.add(S),c.scanBar=S;let L=new H({color:15680580,emissive:14427686,emissiveIntensity:1.2}),U=new w(new X(.54,.16,.06),L);U.position.set(0,1.35,-1.2),m.add(U);let B=new w(new X(.16,.54,.06),L);B.position.set(0,1.35,-1.2),m.add(B);let D=un(16317180,9741240);D.position.set(1.05,0,-.35),D.rotation.y=-.35,m.add(D);let I=new Pt(2282478,2.8,7);I.position.set(0,1.8,.4),m.add(I),c.lights.push(I)}else if(i==="crafting"){let T=new w(new X(2.15,.16,.95),new H({color:7877903,roughness:.78,flatShading:!0}));T.position.set(0,.58,.08),m.add(T);for(let[D,I]of[[-.9,-.3],[.9,-.3],[-.9,.45],[.9,.45]]){let k=new w(new X(.12,.56,.12),new H({color:4674921}));k.position.set(D,.28,I),m.add(k)}let E=new w(new X(.3,.22,.24),new H({color:14427686,metalness:.55,roughness:.35}));E.position.set(-.72,.77,.28),m.add(E);let v=new w(new X(.82,.03,.54),new H({color:165063,emissive:2282478,emissiveIntensity:.75}));v.position.set(.38,.68,.12),m.add(v);let R=new w(new X(.68,.14,.1),new H({color:9741240,metalness:.75,roughness:.25}));R.position.set(-.08,.75,.14),m.add(R);let S=new w(new Q(.08,.1,.72,8),new H({color:6583435,metalness:.6}));S.position.set(-.22,1,-.25),S.rotation.x=.45,m.add(S);let L=new w(new nt(.12,0),new H({color:16436245,emissive:16347926,emissiveIntensity:2}));L.position.set(-.08,.88,.14),m.add(L),c.sparkCore=L;let U=new w(new X(1.75,.72,.06),new H({color:1976635,roughness:.9}));U.position.set(0,1.25,-1.2),m.add(U);let B=new Pt(16436245,2.6,6);B.position.set(0,1.5,.5),m.add(B),c.lights.push(B)}else if(i==="shop"){let T=new w(new X(2.35,.74,.68),new H({color:8138002,roughness:.85,flatShading:!0}));T.position.set(0,.37,.22),m.add(T);let E=new w(new X(.42,.28,.32),new H({color:13273604,metalness:.6,roughness:.35}));E.position.set(.58,.88,.22),m.add(E);let v=new w(new X(.45,.28,.36),new H({color:1467700,roughness:.75,flatShading:!0}));v.position.set(-.55,.88,.22),m.add(v);let R=new w(new X(2.2,1.15,.32),new H({color:4528643,roughness:.88,flatShading:!0}));R.position.set(0,.85,-1.05),m.add(R);for(let[U,B]of[[-.65,15680580],[-.2,3800852],[.25,2282478],[.7,16436245]]){let D=new w(new Q(.06,.08,.28,8),new H({color:B,emissive:B,emissiveIntensity:.7}));D.position.set(U,1.18,-.88),m.add(D)}let S=un(14251782,4528643);S.position.set(0,0,-.45),m.add(S);let L=new Pt(16707722,2.8,7);L.position.set(0,1.85,.55),m.add(L),c.lights.push(L)}else if(i==="citadel_arena"){let T=new H({color:16436245,emissive:8736014,emissiveIntensity:.45,metalness:.4,roughness:.45}),E=new w(new it(1.18,.08,6,8),T);E.rotation.x=Math.PI/2,E.position.set(0,.08,.08),m.add(E);for(let S=0;S<4;S++){let L=S*Math.PI/2+Math.PI/4,U=new w(new Q(.06,.07,1.15,6),new H({color:6583435,metalness:.65,roughness:.35}));U.position.set(Math.cos(L)*1.18,.58,.08+Math.sin(L)*1.18),m.add(U);let B=new w(new nt(.09,0),new H({color:3718648,emissive:3718648,emissiveIntensity:1.5}));B.position.set(U.position.x,1.2,U.position.z),m.add(B),c.beacons.push(B)}if(t){let S=Qn(t);S.position.set(-.52,0,.25),S.rotation.y=.85,m.add(S)}let v=un(10033947,3359061);v.position.set(.55,0,-.05),v.rotation.y=-.9,m.add(v);let R=new Pt(3718648,3,8);R.position.set(0,2,.2),m.add(R),c.lights.push(R)}else if(i==="bounties"){let T=new w(new X(2.3,1.15,.14),new H({color:7421714,roughness:.86,flatShading:!0}));T.position.set(0,.96,-1.16),m.add(T);for(let[S,L,U]of[[-.72,1.08,16708551],[-.24,.98,16639626],[.24,1.12,16698058],[.72,.96,16708551]]){let B=new w(new X(.34,.44,.04),new H({color:U,emissive:7877903,emissiveIntensity:.28}));B.position.set(S,L,-1.07),m.add(B)}let E=new w(new X(1.65,.62,.65),new H({color:4528643,roughness:.85,flatShading:!0}));E.position.set(0,.31,.18),m.add(E);let v=new w(new nt(.11,0),new H({color:16436245,emissive:16347926,emissiveIntensity:1.7}));v.position.set(.52,.76,.18),m.add(v),c.beacons.push(v);let R=new Pt(16707722,2.5,6);R.position.set(0,1.65,.35),m.add(R),c.lights.push(R)}else if(i==="companions"){let T=new w(new X(3.2,.12,2.2),new H({color:1467700,roughness:.9,flatShading:!0}));T.position.set(0,1.68,-.2),T.rotation.x=.12,m.add(T);let E=new w(new X(.65,.48,.55),new H({color:7877903,roughness:.85,flatShading:!0}));if(E.position.set(-1.1,.24,-.45),m.add(E),t){let L=Qn(t);L.position.set(-.35,0,.25),m.add(L)}let v=t&&t.companion&&t.companion.id?t.companion:{id:"dogmeat",name:"Streuner"},R=vi(v);R.position.set(.55,0,.25),R.rotation.y=-.5,m.add(R),c.companions.push(R);let S=new Pt(16486972,2.6,6);S.position.set(0,1.4,.5),m.add(S),c.lights.push(S)}else if(i==="town_square"){let T=new w(new X(2.6,1.55,.45),new H({color:a?3359061:o?7421714:7033668,roughness:.85,flatShading:!0}));T.position.set(0,.78,-.95),m.add(T);let E=new w(new nt(.22,0),new H({color:o?3718648:a?3800852:16436245,emissive:o?165063:13273604,emissiveIntensity:1.3}));E.position.set(0,.92,.15),m.add(E),c.beacons.push(E);let v=un(14251782,4528643);v.position.set(-.85,0,.15),v.rotation.y=.45,m.add(v);let R=un(165063,1976635);R.position.set(.85,0,.15),R.rotation.y=-.45,m.add(R);let S=new Pt(16708551,2.8,7);S.position.set(0,1.85,.6),m.add(S),c.lights.push(S)}return s.add(m),c}let l=r?1971752:o?2905652:a?3357508:6048309,h=r?1182236:o?2308135:a?1975597:3878176,d=new w(new Q(5.6,5.1,.65,12),new H({color:l,roughness:.9,flatShading:!0}));d.position.y=-.33,d.receiveShadow=!0,s.add(d);let u=new w(new De(4.9,2.5,8),new H({color:h,roughness:.98,flatShading:!0}));u.rotation.x=Math.PI,u.position.y=-1.9,s.add(u);let f=new H({color:a?4674921:r?3223169:o?7886138:7033668,roughness:.85,metalness:a?.35:.08,flatShading:!0});for(let p=-3;p<=3;p++){if(p===0)continue;let x=a?1.8:r?1.1+Math.abs(p%2)*.9:1.15,g=new w(new X(.95,x,.36),f);g.position.set(p*1.15,x/2,-3.55),r&&(g.rotation.z=p%2===0?.12:-.1),g.castShadow=!0,s.add(g)}if(r){let p=new H({color:2761784,roughness:.92,flatShading:!0});for(let[M,_,A,T,E,v]of[[-2.5,-1.2,1.5,2.8,1.4,.08],[2.5,-1.3,1.6,3.2,1.5,-.09],[-1.9,1.9,1.2,1.6,1.2,.05],[2.1,1.8,1.3,1.9,1.1,-.06]]){let R=new w(new X(A,T,E),p);R.position.set(M,T/2,_),R.rotation.z=v,R.castShadow=!0,Xt(R,"ghost_scavenge","RUINEN PLÜNDERN"),s.add(R);let S=new w(new X(A*.45,.25,E+.05),new H({color:3800852,emissive:3800852,emissiveIntensity:1.1}));S.position.set(M,T*.65,_),S.rotation.z=v,Xt(S,"ghost_scavenge","RUINEN PLÜNDERN"),s.add(S)}let x=new w(new Q(.12,.26,2.4,6),new H({color:4674921,metalness:.4,roughness:.6}));x.position.set(0,1.2,-.6),Xt(x,"ghost_boss","REAKTOR-WÄCHTER"),s.add(x);let g=new w(new nt(.28,0),new H({color:12616956,emissive:11032055,emissiveIntensity:1.8}));g.position.set(0,2.55,-.6),Xt(g,"ghost_boss","REAKTOR-WÄCHTER"),s.add(g),c.beacons.push(g);let m=new ke({color:3800852,transparent:!0,opacity:.85});for(let M=0;M<18;M++){let _=new w(new X(.08,.08,.08),m);_.position.set(Math.sin(M*1.9)*3.8,.4+M%5*.42,Math.cos(M*2.3)*3.4),s.add(_),c.spores.push({mesh:_,phase:M*.65,baseY:_.position.y})}let y=new Pt(11032055,3.2,12);y.position.set(0,2.8,0),s.add(y),c.lights.push(y)}else{let p=new ye,x=new w(new X(1.55,1.15,1.2),new H({color:a?3359061:o?8736014:8138002,roughness:.8,flatShading:!0}));x.position.y=.58,x.castShadow=!0,p.add(x);let g=new w(new X(1.72,.14,.72),new H({color:o?1483594:a?165063:15381256,roughness:.7,flatShading:!0}));g.position.set(0,1.06,.62),g.rotation.x=.25,p.add(g);let m=new w(new X(.95,.24,.08),new H({color:16436245,emissive:13273604,emissiveIntensity:1}));m.position.set(0,1.38,.45),p.add(m);let y=un(14251782,4528643);y.position.set(0,0,.78),p.add(y),p.position.set(-2.45,0,-.65),p.rotation.y=.35,Xt(p,"shop","HANDELSPOSTEN"),s.add(p);let M=new ye,_=new w(new X(1.5,1.12,1.25),new H({color:a?4674921:14870768,roughness:.75,flatShading:!0}));_.position.y=.56,_.castShadow=!0,M.add(_);let A=new H({color:15680580,emissive:14427686,emissiveIntensity:1.1}),T=new w(new X(.46,.14,.06),A);T.position.set(0,.92,.64),M.add(T);let E=new w(new X(.14,.46,.06),A);E.position.set(0,.92,.64),M.add(E);let v=un(16317180,9741240);v.position.set(0,0,.8),M.add(v),M.position.set(2.45,0,-.7),M.rotation.y=-.35,Xt(M,"clinic",a?"ZITADELLEN-MEDBAY":o?"KRÄUTER-KLINIK":"KLINIK"),s.add(M);let R=new ye,S=new w(new X(1.25,.14,.62),new H({color:7877903,roughness:.8,flatShading:!0}));S.position.y=.58,S.castShadow=!0,R.add(S);for(let[G,j]of[[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]]){let ce=new w(new X(.1,.56,.1),f);ce.position.set(G,.28,j),R.add(ce)}let L=new w(new X(.32,.22,.2),new H({color:1976635,metalness:.65,roughness:.35}));L.position.set(-.28,.74,0),R.add(L);let U=new w(new Oe(.1,6,5),new H({color:3800852,emissive:3800852,emissiveIntensity:1.5}));U.position.set(.38,.85,-.15),R.add(U),R.position.set(-2.05,0,1.9),R.rotation.y=.55,Xt(R,"crafting",a?"PANZER-WERKBANK":"WERKBANK"),s.add(R);let B=new ye,D=new w(new X(1.25,.95,.12),new H({color:7421714,roughness:.85,flatShading:!0}));D.position.y=1.05,D.castShadow=!0,B.add(D);for(let G of[-.36,0,.36]){let j=new w(new X(.24,.32,.03),new H({color:16708551,emissive:7877903,emissiveIntensity:.2}));j.position.set(G,1.06,.07),B.add(j)}B.position.set(0,0,-2.25),Xt(B,"bounties","SCHWARZES BRETT"),s.add(B);let I=new ye,k=new w(new X(1.1,.62,.72),new H({color:9584654,roughness:.85,flatShading:!0}));k.position.y=.52,k.castShadow=!0,I.add(k);let q=new w(new Q(.38,.38,1.08,6,1,!1,0,Math.PI),new H({color:14078929,roughness:.9,flatShading:!0}));q.rotation.z=Math.PI/2,q.position.y=.82,I.add(q),I.position.set(2.95,0,1.45),I.rotation.y=-.65,Xt(I,"caravan_travel","KARAWANEN-TOR"),s.add(I);let O=new ye,P=new w(new Q(.06,.08,1.05,6),new H({color:7877903,roughness:.85,flatShading:!0}));P.position.y=.52,O.add(P);let F=new w(new nt(.16,0),new H({color:12616956,emissive:11032055,emissiveIntensity:1.4}));if(F.position.y=1.12,O.add(F),O.position.set(1.75,0,1.85),Xt(O,"companions","BEGLEITER-TREFF"),s.add(O),o){let G=new w(new Q(1.05,1.05,.14,14),new H({color:959977,emissive:223649,emissiveIntensity:.55,roughness:.2,transparent:!0,opacity:.9}));G.position.set(0,.04,.25),Xt(G,"town_square","STADTPLATZ & OASE"),s.add(G);let j=new w(new Oe(.85,8,6,0,Math.PI*2,0,Math.PI/2),new H({color:8843180,emissive:1409085,emissiveIntensity:.45,transparent:!0,opacity:.55,flatShading:!0}));j.position.set(-1.3,0,-2.1),Xt(j,"town_square","HYDROPONIK & STADTPLATZ"),s.add(j)}else if(a){let G=new w(new it(1.18,.11,6,16),new H({color:9741240,metalness:.65,roughness:.35,flatShading:!0}));G.rotation.x=Math.PI/2,G.position.set(0,.12,.4),Xt(G,"citadel_arena","STÄHLERNER RING"),s.add(G);let j=new w(new Q(.32,.45,2.2,6),new H({color:4674921,metalness:.5,roughness:.45,flatShading:!0}));j.position.set(1.65,1.1,-2.55),j.castShadow=!0,Xt(j,"town_square","STADTPLATZ & BEWOHNER"),s.add(j);let ce=new w(new De(.42,.28,8),new H({color:3718648,emissive:165063,emissiveIntensity:.7,flatShading:!0}));ce.position.set(1.65,2.35,-2.55),ce.rotation.x=.7,Xt(ce,"town_square","STADTPLATZ & BEWOHNER"),s.add(ce),c.radarDish=ce}else{let G=new H({color:4674921,roughness:.8});for(let[K,oe]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){let _e=new w(new Q(.04,.05,1.65,4),G);_e.position.set(-1.35+K,.82,-2.45+oe),s.add(_e)}let j=new w(new Q(.54,.54,.82,8),new H({color:9741240,roughness:.65,flatShading:!0}));j.position.set(-1.35,1.92,-2.45),j.castShadow=!0,Xt(j,"town_square","STADTPLATZ & BEWOHNER"),s.add(j);let ce=new w(new nt(.2,0),new H({color:16347926,emissive:16347926,emissiveIntensity:1.8}));ce.position.set(0,.24,.35),Xt(ce,"town_square","STADTPLATZ & BEWOHNER"),s.add(ce),c.beacons.push(ce)}}if(t){let p=Qn(t);if(p.position.set(0,0,1.35),s.add(p),t.companion&&t.companion.id){let x=vi(t.companion);x.position.set(1.75,0,1.85),x.rotation.y=-.6,s.add(x),c.companions.push(x)}}return c}function Zd(s){let e=new ye,t=new H({color:3359061,metalness:.55,roughness:.45,flatShading:!0}),n=new H({color:1976635,roughness:.78,flatShading:!0}),i=new H({color:16436245,emissive:8736014,emissiveIntensity:.45,roughness:.45,flatShading:!0}),r=new H({color:1920728,roughness:.55,flatShading:!0}),o=new w(new X(6,.3,18),n);o.position.set(0,-1.65,-7),e.add(o);let a=new w(new X(6,.3,18),n);a.position.set(0,2.35,-7),e.add(a);let c=new w(new X(.4,4.2,18),n);c.position.set(-2.9,.35,-7),e.add(c);let l=c.clone();l.position.x=2.9,e.add(l);for(let _=-2;_>=-14;_-=3){let A=new w(new X(5.6,.25,.35),t);A.position.set(0,2.1,_),e.add(A);let T=new w(new X(1.4,.08,.24),new H({color:8843180,emissive:3800852,emissiveIntensity:1.5}));T.position.set(0,1.98,_),e.add(T)}let h=new w(new X(1.2,4.4,1.2),t);h.position.set(-2.4,.35,0),e.add(h);let d=h.clone();d.position.x=2.4,e.add(d);let u=new w(new X(6.2,1.1,1.2),t);u.position.set(0,2.25,0),e.add(u);let f=new ye;f.position.set(0,.2,.15);let p=new w(new Q(1.65,1.65,.55,16),t);p.rotation.x=Math.PI/2,p.castShadow=!0,f.add(p);let x=new w(new it(1.08,.12,6,16),i);x.position.z=.28,f.add(x);let g=new w(new Q(.68,.68,.64,12),r);g.rotation.x=Math.PI/2,f.add(g);for(let _=0;_<8;_++){let A=_/8*Math.PI*2,T=new w(new X(.42,.42,.58),t);T.position.set(Math.cos(A)*1.72,Math.sin(A)*1.72,0),T.rotation.z=A,f.add(T)}let m=new w(new Oe(.18,8,6),new H({color:16436245,emissive:16096779,emissiveIntensity:2}));m.position.set(0,1.72,.68),e.add(m);let y=new Pt(16436245,3.6,10);y.position.set(0,1.6,1.4),e.add(y);let M=new Pt(3800852,2.8,16);return M.position.set(0,1.2,-5.5),e.add(M),e.add(f),s.add(e),{group:e,doorPivot:f,beacon:m,warnLight:y}}function fy(s,e=3800852){if(typeof s=="string"&&s.startsWith("#")){let t=parseInt(s.slice(1),16);if(Number.isFinite(t))return t}return e}function Jd(s,e,t,n=50,i=50,r=null){if(!s||!t||!t.inCityHub)return;let o=t.inCityHub,a=o==="ghost_city",c=t.townStations?Object.values(t.townStations):[],l=Array.isArray(t.townProps)?t.townProps:[];e&&(e.cityRings=[],e.cityRadars=[]);let h=(g,m)=>[g-n/2+.5,m-i/2+.5],d=(g,m)=>typeof r=="function"?r(Math.round(g),Math.round(m)):!0,u=new H({color:4674921,metalness:.48,roughness:.45,flatShading:!0}),f=new H({color:1976635,metalness:.55,roughness:.4,flatShading:!0}),p=new H({color:7877903,roughness:.85,flatShading:!0}),x=new H({color:o==="new_arroyo"?14251782:o==="steel_citadel"?6583435:a?3621201:10576391,roughness:.85,flatShading:!0});for(let g of c){if(!g||!d(g.x,g.y))continue;let m=fy(g.color,3800852),[y,M]=h(g.x,g.y),[_,A]=h(g.bx,g.by),T=new ye,E=new w(new it(.42,.05,6,16),new H({color:m,emissive:m,emissiveIntensity:1.35}));E.rotation.x=Math.PI/2,E.position.y=.05,T.add(E);let v=new w(new nt(.16,0),new H({color:m,emissive:m,emissiveIntensity:1.5,flatShading:!0}));v.position.y=.72,T.add(v),T.position.set(y,0,M),s.add(T),e&&e.cityRings&&e.cityRings.push({gem:v,ring:E,baseY:.72,phase:g.x*.4+g.y*.7});let R=new ye;if(R.position.set(_,0,A),g.kind==="gate"){let S=new w(new X(.9,2.8,.9),u);S.position.set(-1.15,1.4,0),S.castShadow=!0,R.add(S);let L=S.clone();L.position.x=1.15,R.add(L);let U=new w(new X(3.4,.7,1),f);U.position.set(0,2.95,0),U.castShadow=!0,R.add(U);let B=new w(new X(1.6,.35,.2),new H({color:m,emissive:m,emissiveIntensity:1.3}));B.position.set(0,2.95,-.52),R.add(B)}else if(g.kind==="shop"){let S=new w(new X(2.8,2,3.2),x);S.position.y=1,S.castShadow=!0,R.add(S);let L=new w(new X(3.2,.28,3.6),new H({color:o==="steel_citadel"?1920728:o==="new_arroyo"?1409085:11817737,roughness:.7,flatShading:!0}));L.position.y=2.12,L.castShadow=!0,R.add(L);let U=new w(new X(.9,.12,2.4),new H({color:m,emissive:m,emissiveIntensity:.45,roughness:.5}));U.position.set(1.65,1.45,0),U.rotation.z=-.25,R.add(U)}else if(g.kind==="clinic"){let S=new w(new X(2.8,2.1,3.2),new H({color:14870768,roughness:.75,flatShading:!0}));S.position.y=1.05,S.castShadow=!0,R.add(S);let L=new w(new X(3,.25,3.4),u);L.position.y=2.22,R.add(L);let U=new H({color:15680580,emissive:15680580,emissiveIntensity:1.25}),B=new w(new X(.95,.35,.22),U);B.position.set(0,2.58,0);let D=new w(new X(.35,.95,.22),U);D.position.set(0,2.58,0),R.add(B,D)}else if(g.kind==="crafting"){let S=new w(new X(2.6,1.5,2.4),f);S.position.y=.75,S.castShadow=!0,R.add(S);let L=new w(new X(2.9,.22,2.7),p);L.position.y=2.15,R.add(L);let U=new w(new Oe(.32,7,5),new H({color:16347926,emissive:16347926,emissiveIntensity:1.7}));U.position.set(0,1.68,.6),R.add(U)}else if(g.kind==="town_hall"){let S=new w(new X(4.4,2.35,2.8),x);S.position.y=1.18,S.castShadow=!0,R.add(S);let L=new w(new De(2.6,1.2,4),new H({color:m,emissive:m,emissiveIntensity:.35,roughness:.65,flatShading:!0}));L.rotation.y=Math.PI/4,L.position.y=2.95,R.add(L)}else if(g.kind==="bounties"){let S=new w(new X(2.4,2.1,.45),p);S.position.y=1.1,S.castShadow=!0,R.add(S);for(let L of[-.65,0,.65]){let U=new w(new X(.42,.56,.08),new H({color:16708551,emissive:7877903,emissiveIntensity:.35}));U.position.set(L,1.25,.26),R.add(U)}}else if(g.kind==="companions"){let S=new w(new De(1.6,2.1,5),new H({color:7020968,roughness:.85,flatShading:!0}));S.position.y=1.05,S.castShadow=!0,R.add(S)}else if(g.kind==="caravan"){let S=new w(new X(2.4,1.3,1.8),p);S.position.y=.85,S.castShadow=!0,R.add(S);let L=new w(new Q(.95,.95,2.3,8,1,!1,0,Math.PI),new H({color:947344,roughness:.8,flatShading:!0}));L.rotation.z=Math.PI/2,L.position.y=1.5,R.add(L)}else if(g.kind==="arena"){let S=new w(new Q(2.5,2.7,.32,8),f);S.position.y=.16,S.receiveShadow=!0,R.add(S);for(let U=0;U<8;U++){let B=U/8*Math.PI*2,D=new w(new Q(.1,.12,1.9,6),u);D.position.set(Math.cos(B)*2.3,1.05,Math.sin(B)*2.3),D.castShadow=!0,R.add(D)}let L=new w(new it(2.25,.08,6,16),new H({color:15680580,emissive:15680580,emissiveIntensity:1.15}));L.rotation.x=Math.PI/2,L.position.y=1.92,R.add(L)}else if(g.kind==="supply_crate"){let S=new w(new X(1.1,.95,1.1),p);S.position.set(-.35,.48,0);let L=new w(new X(.95,.85,.95),u);L.position.set(.45,.43,.25),R.add(S,L)}else if(g.kind==="spring"){let S=new w(new it(.85,.14,6,14),new H({color:2282478,emissive:440020,emissiveIntensity:1.15}));S.rotation.x=Math.PI/2,S.position.y=.12,R.add(S)}else if(g.kind==="ghost_reactor"){let S=new w(new Q(1.6,1.9,1.2,8),f);S.position.y=.6;let L=new w(new Q(.82,.82,2.7,10),new H({color:4906624,emissive:3800852,emissiveIntensity:1.75}));L.position.y=1.65,R.add(S,L)}else if(g.kind==="ghost_terminal"){let S=new w(new X(1.8,1.9,1.4),f);S.position.y=.95;let L=new w(new X(1.1,.65,.1),new H({color:12616956,emissive:11032055,emissiveIntensity:1.5}));L.position.set(.92,1.25,0),L.rotation.y=Math.PI/2,R.add(S,L)}else if(g.kind==="ghost_locker"){let S=new w(new X(1.6,2.1,2.6),u);S.position.y=1.05,R.add(S)}else if(g.kind==="ghost_meds"){let S=new w(new X(1.5,1.1,1.5),new H({color:1467700,roughness:.7}));S.position.y=.55,R.add(S)}s.add(R)}for(let g of l){if(!g||!d(g.x,g.y))continue;let[m,y]=h(g.x,g.y),M=new ye;if(M.position.set(m,0,y),g.kind==="watertower"){for(let[T,E]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){let v=new w(new Q(.11,.14,3.1,6),u);v.position.set(T,1.55,E),v.castShadow=!0,M.add(v)}let _=new w(new Q(1.35,1.35,1.75,10),new H({color:9584654,roughness:.75,flatShading:!0}));_.position.y=3.85,_.castShadow=!0,M.add(_);let A=new w(new De(1.5,.9,10),f);A.position.y=5.15,M.add(A)}else if(g.kind==="greenhouse"){let _=new w(new Oe(2.1,12,8,0,Math.PI*2,0,Math.PI/2),new H({color:3462041,emissive:366185,emissiveIntensity:.5,transparent:!0,opacity:.65,flatShading:!0}));_.position.y=1.9,M.add(_)}else if(g.kind==="radar_tower"){let _=new w(new Q(.32,.65,3.6,8),f);_.position.y=2.3,M.add(_);let A=new w(new De(1.05,.55,8,1,!0),new H({color:9741240,side:xt,metalness:.55,roughness:.35}));A.position.y=4.35,A.rotation.x=Math.PI*.68,M.add(A),e&&e.cityRadars&&e.cityRadars.push(A)}else if(g.kind==="lamp"){let _=new w(new Q(.06,.09,2.2,6),f);_.position.y=1.1;let A=a?11032055:16707722,T=new w(new Oe(.18,6,5),new H({color:A,emissive:A,emissiveIntensity:1.7}));T.position.y=2.25,M.add(_,T)}else if(g.kind==="ghost_ruin"){let _=new w(new X(1.4,2.9,1.4),x);_.position.y=1.45,_.rotation.z=.09,_.castShadow=!0,M.add(_)}else if(g.kind==="beacon"){let _=new w(new Q(.08,.16,3.1,6),u);_.position.y=1.55;let A=new w(new Oe(.24,8,6),new H({color:12616956,emissive:11032055,emissiveIntensity:1.8}));A.position.y=3.2,M.add(_,A)}s.add(M)}}function ch(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function py(s,e){let t=String(e?.props?.color||s?.color||""),n=String(e?.props?.rarity||s?.rarity||""),i=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),r=Number(e?.props?.modCount||0);return t.includes("yellow")||t.includes("amber")||n==="legendary"?16436245:t.includes("cyan")||t.includes("purple")||n==="rare"||n==="epic"||i>0||r>0?2282478:3800852}function jd(s,e={},t=null){ch(s);let n=t||{},i=n.equip||{},o=ka(n).isPower?3718648:3800852,a=new ye;s.add(a);let c=new w(new Q(1.15,1.32,.22,16),new H({color:728848,roughness:.75,metalness:.25,flatShading:!0}));c.position.y=-.11,c.receiveShadow=!0,a.add(c);let l=new w(new it(1.06,.03,8,24),new H({color:o,emissive:o,emissiveIntensity:1.5}));l.rotation.x=Math.PI/2,l.position.y=.02,a.add(l);let h=new w(new it(.68,.015,6,24),new H({color:o,emissive:o,emissiveIntensity:1.8,transparent:!0,opacity:.55}));h.rotation.x=Math.PI/2,h.position.y=.35,s.add(h);let d=Qn(n);if(d.scale.setScalar(1.38),i.arms){let f=String(i.arms.id||"").includes("power")?9741240:7877903,p=new H({color:f,metalness:.35,roughness:.55,flatShading:!0});for(let x of[-.24,.24]){let g=new w(new X(.09,.22,.11),p);g.position.set(x,.45,0),d.add(g)}}if(i.legs||i.feet){let f=new H({color:i.feet?3359061:5722958,metalness:.3,roughness:.6,flatShading:!0});for(let p of[-.09,.09]){if(i.legs){let x=new w(new X(.13,.11,.14),f);x.position.set(p,.2,-.02),d.add(x)}if(i.feet){let x=new w(new X(.13,.08,.19),f);x.position.set(p,.04,-.03),d.add(x)}}}if(i.back){let f=String(i.back.id||"").toLowerCase(),p=f.includes("expedition")||f.includes("vault")||f.includes("military")||f.includes("tactical"),x=new w(new Q(.06,.06,p?.34:.24,8),new H({color:p?1409085:9584654,roughness:.8,flatShading:!0}));x.rotation.z=Math.PI/2,x.position.set(0,.63,.21),d.add(x)}a.add(d);let u=null;return n.companion&&(u=vi(n.companion),u.scale.setScalar(1.15),u.position.set(-.62,0,.28),u.rotation.y=.25,a.add(u)),{kind:"char",turntable:a,player:d,companion:u,scanRing:l,scanBeam:h}}function my(s,e,t){let n=new ye,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.name||"").toLowerCase(),o=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),a=Number(e?.props?.modCount||0),c=new H({color:3359061,metalness:.65,roughness:.35,flatShading:!0}),l=new H({color:9741240,metalness:.72,roughness:.3,flatShading:!0}),h=new H({color:8142620,roughness:.8,flatShading:!0}),d=i.includes("laser")||i.includes("plasma")||i.includes("gauss")||i.includes("alien")||i.includes("tesla"),u=i.includes("minigun")||i.includes("launcher")||i.includes("flamer")||i.includes("fatman")||i.includes("gatling");if(!s?.ammoType&&(i.includes("knife")||i.includes("sword")||i.includes("machete")||i.includes("bat")||i.includes("hammer")||i.includes("sledge")||i.includes("club")||i.includes("blade")||i.includes("fist")||i.includes("ripper")||i.includes("spear")||!i.includes("gun")&&!i.includes("pistol")&&!i.includes("rifle")&&!d)){if(i.includes("hammer")||i.includes("sledge")||r.includes("hammer")){let p=new w(new Q(.045,.055,1.35,8),h);p.position.y=-.15,n.add(p);let x=new w(new X(.54,.3,.32),c);x.position.y=.5,n.add(x);let g=new w(new Q(.09,.11,.16,8),new H({color:16347926,emissive:15357964,emissiveIntensity:1.2}));g.rotation.z=Math.PI/2,g.position.set(.3,.5,0),n.add(g)}else if(i.includes("bat")||i.includes("club")||r.includes("schläger")){let p=new w(new Q(.08,.035,1.25,10),h);n.add(p);let x=new w(new Q(.09,.09,.14,10),l);x.position.y=.38,n.add(x)}else{let p=new w(new Q(.04,.045,.32,8),h);p.position.y=-.45,n.add(p);let x=new w(new X(.32,.05,.1),c);x.position.y=-.27,n.add(x);let g=i.includes("sword")||i.includes("machete")?.96:.62,m=new w(new X(.09,g,.03),l);m.position.y=-.22+g/2,n.add(m)}n.rotation.z=-.42}else if(u){let p=new w(new X(.36,.32,.85),c);n.add(p);let x=new w(new Q(.2,.2,.32,10),h);x.rotation.z=Math.PI/2,x.position.set(0,-.22,.1),n.add(x);for(let g=0;g<4;g++){let m=g/4*Math.PI*2,y=new w(new Q(.035,.035,.88,6),l);y.rotation.x=Math.PI/2,y.position.set(Math.cos(m)*.09,Math.sin(m)*.09,-.78),n.add(y)}n.rotation.y=.45}else if(d){let p=i.includes("plasma")||i.includes("alien")?3800852:3718648,x=new H({color:p,emissive:p,emissiveIntensity:1.6}),g=new w(new X(.18,.22,.72),c);n.add(g);let m=new w(new X(.13,.2,.38),h);m.position.set(0,-.05,.48),n.add(m);let y=new w(new Q(.06,.07,.56,8),l);y.rotation.x=Math.PI/2,y.position.set(0,.03,-.58),n.add(y);for(let _ of[-.42,-.6,-.76]){let A=new w(new it(.09,.02,6,12),x);A.position.set(0,.03,_),n.add(A)}let M=new w(new Q(.055,.055,.24,8),x);M.position.set(0,-.18,-.05),n.add(M),n.rotation.y=.55}else{let p=i.includes("pistol")||i.includes("revolver")||i.includes("10mm")||i.includes("44"),x=p?.46:.78,g=p?.34:.68,m=new w(new X(.14,.17,x),c);n.add(m);let y=new w(new X(.11,.28,.13),h);if(y.position.set(0,-.19,x*.25),y.rotation.x=.22,n.add(y),!p){let A=new w(new X(.11,.18,.38),h);if(A.position.set(0,-.04,x/2+.16),n.add(A),i.includes("sniper")||i.includes("marksman")){let T=new w(new Q(.04,.04,.36,8),l);T.rotation.x=Math.PI/2,T.position.set(0,.15,-.05),n.add(T)}}let M=new w(new Q(.035,.04,g,8),l);M.rotation.x=Math.PI/2,M.position.set(0,.03,-(x/2+g/2-.04)),n.add(M);let _=new w(new X(.08,.24,.11),l);_.position.set(0,-.18,-.08),_.rotation.x=-.15,n.add(_),n.rotation.y=.55}if(o>0||a>0){let p=new w(new it(.16,.02,6,16),new H({color:t,emissive:t,emissiveIntensity:1.5}));p.position.set(0,.24,0),n.add(p)}return n}function gy(s,e,t){let n=new ye,i=String(s?.type||""),r=String(e?.id||s?.id||"").toLowerCase(),o=r.includes("power"),a=r.includes("combat"),c=o?9741240:a?4153874:r.includes("vault")?2450411:7877903,l=new H({color:c,metalness:o?.55:.2,roughness:o?.4:.72,flatShading:!0}),h=new H({color:3359061,metalness:.4,roughness:.5,flatShading:!0}),d=new H({color:t,emissive:t,emissiveIntensity:1.3});if(i==="head")if(r.includes("mask")||r.includes("gas")){let u=new w(new It(.32,1),h);n.add(u);for(let p of[-.14,.14]){let x=new w(new Q(.07,.07,.06,8),d);x.rotation.x=Math.PI/2,x.position.set(p,.06,-.28),n.add(x)}let f=new w(new Q(.1,.12,.16,8),l);f.rotation.x=Math.PI/2,f.position.set(0,-.14,-.3),n.add(f)}else{let u=new w(new Oe(.36,12,8),l);n.add(u);let f=new w(new X(.42,.14,.16),d);f.position.set(0,.03,-.28),n.add(f)}else if(i==="body"){let u=new w(new Q(.34,.3,.68,8),l);n.add(u);for(let p of[-.42,.42]){let x=new w(new X(.2,.22,.28),o?l:h);x.position.set(p,.22,0),n.add(x)}let f=new w(new X(.24,.14,.08),d);f.position.set(0,.12,-.32),n.add(f)}else if(i==="back"){let u=new w(new X(.5,.62,.3),l);n.add(u);let f=new w(new X(.36,.26,.12),h);f.position.set(0,-.12,-.18),n.add(f);let p=new w(new Q(.1,.1,.56,8),d);p.rotation.z=Math.PI/2,p.position.set(0,.36,0),n.add(p)}else if(i==="feet")for(let u of[-.2,.2]){let f=new w(new Q(.11,.13,.38,8),l);f.position.set(u,.06,.06),n.add(f);let p=new w(new X(.24,.12,.42),h);p.position.set(u,-.16,-.04),n.add(p)}else for(let u of[-.22,.22]){let f=new w(new Q(.13,.15,.48,7),l);f.position.set(u,0,0),n.add(f);let p=new w(new it(.145,.025,6,12),h);p.rotation.x=Math.PI/2,p.position.set(u,.1,0),n.add(p)}return n}function xy(s,e,t){let n=new ye,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.type||"");if(i.includes("stimpack")||i.includes("radaway")||i.includes("radx")||r==="consumable"&&!i.includes("cola")&&!i.includes("water")&&!s?.raw){let c=i.includes("rad")?16096779:i.includes("buff")||i.includes("jet")?2282478:15680580,l=new w(new Q(.14,.14,.56,10),new H({color:c,emissive:c,emissiveIntensity:.9,flatShading:!0}));n.add(l);let h=new w(new Q(.16,.16,.1,10),new H({color:9741240,metalness:.6,roughness:.35}));h.position.y=.31,n.add(h);let d=new w(new Q(.02,.02,.34,6),new H({color:14870768,metalness:.85,roughness:.2}));return d.position.y=-.42,n.add(d),n.rotation.z=-.35,n}if(i.includes("cola")||i.includes("water")||i.includes("quantum")){let c=i.includes("quantum")?3718648:i.includes("water")?6333946:14427686,l=new w(new Q(.18,.22,.55,10),new H({color:c,emissive:c,emissiveIntensity:i.includes("quantum")?1.4:.45,roughness:.25}));n.add(l);let h=new w(new Q(.08,.16,.26,10),new H({color:c,emissive:c,emissiveIntensity:.5,roughness:.25}));h.position.y=.38,n.add(h);let d=new w(new Q(.09,.09,.06,10),new H({color:16436245,metalness:.6,roughness:.3}));return d.position.y=.52,n.add(d),n}if(r==="ammo"){let c=new w(new X(.56,.34,.36),new H({color:4153874,roughness:.7,flatShading:!0}));c.position.y=-.05,n.add(c);let l=new H({color:15381256,metalness:.75,roughness:.3});for(let h of[-.14,0,.14]){let d=new w(new Q(.045,.05,.28,8),l);d.position.set(h,.24,.04),n.add(d)}return n}if(r==="weapon_mod"||r==="armor_mod"){let c=new w(new Q(.32,.32,.14,8),new H({color:6583435,metalness:.7,roughness:.35,flatShading:!0}));c.rotation.x=Math.PI/2,n.add(c);let l=new w(new Oe(.14,8,8),new H({color:t,emissive:t,emissiveIntensity:1.5}));return n.add(l),n}if(r==="grenade"||i.includes("grenade")||i.includes("mine")){let c=new w(new It(.28,1),new H({color:3560212,roughness:.6,flatShading:!0}));n.add(c);let l=new w(new it(.09,.02,6,12),new H({color:16436245,metalness:.8,roughness:.2}));return l.position.set(.14,.28,0),n.add(l),n}if(s?.raw||i.includes("steak")||i.includes("meat")||i.includes("stew")||i.includes("cake")||i.includes("roast")){let c=new w(new Q(.42,.36,.08,12),new H({color:9741240,metalness:.5,roughness:.4}));c.position.y=-.18,n.add(c);let l=new w(new Tn(.26,0),new H({color:s?.raw?12131356:9584654,roughness:.78,flatShading:!0}));return l.scale.set(1.25,.62,.95),l.position.y=-.02,n.add(l),n}let o=new w(new X(.52,.44,.44),new H({color:4674921,metalness:.45,roughness:.55,flatShading:!0}));n.add(o);let a=new w(new X(.55,.1,.47),new H({color:t,emissive:t,emissiveIntensity:.8}));return n.add(a),n}function Qd(s,e,t=null){ch(s);let n=py(e,t),i=new ye;s.add(i);let r=new w(new Q(.75,.88,.14,16),new H({color:465420,roughness:.7,metalness:.3,flatShading:!0}));r.position.y=-.58,i.add(r);let o=new w(new it(.72,.022,8,24),new H({color:n,emissive:n,emissiveIntensity:1.6}));o.rotation.x=Math.PI/2,o.position.y=-.49,i.add(o);let a=String(e?.type||""),c;return a==="weapon"?c=my(e,t,n):["head","body","arms","legs","feet","back"].includes(a)?c=gy(e,t,n):c=xy(e,t,n),c.position.y=.08,e?.id&&hn(`item:${e.id}`,c,{targetHeight:.92,baseY:-.34}),i.add(c),{kind:"item",turntable:i,itemMesh:c,scanRing:o}}function ef(s){ch(s);let e=new ye,t=new w(new Q(1.05,1.2,.16,14),new H({color:4930086,roughness:.92,flatShading:!0}));t.position.y=-.45,e.add(t);let n=new w(new X(.95,.44,.62),new H({color:7877903,roughness:.85,flatShading:!0}));n.position.set(-.22,-.02,-.15),e.add(n);let i=new w(new Q(.34,.34,.92,6,1,!1,0,Math.PI),new H({color:15197668,roughness:.9,flatShading:!0}));i.rotation.z=Math.PI/2,i.position.set(-.22,.2,-.15),e.add(i);for(let[a,c]of[[-.55,.19],[.12,.19],[-.55,-.49],[.12,-.49]]){let l=new w(new Q(.18,.18,.06,10),new H({color:4528643,roughness:.85}));l.rotation.x=Math.PI/2,l.position.set(a,-.19,c),e.add(l)}let r=new w(new nt(.09,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.8}));r.position.set(.32,.25,.14),e.add(r);let o=un(14251782,4528643);return o.position.set(.45,-.37,.22),o.rotation.y=-.35,o.scale.setScalar(.75),e.add(o),hn("poi:caravan",e,{targetHeight:1.25,baseY:-.37}),s.add(e),{kind:"caravan",itemMesh:e}}var tf={market:{floorA:3361609,floorB:2636601,wallCol:8142632,wallAccent:3718648,plinthTop:2240560,plinthCore:1120794,skyCol:726552,ambientInt:.78,sunInt:.65,wallHeight:.98},tower:{floorA:2239805,floorB:1647152,wallCol:3359061,wallAccent:2282478,plinthTop:1581616,plinthCore:725274,skyCol:528412,ambientInt:.68,sunInt:.58,wallHeight:1.08},military:{floorA:2831938,floorB:2107699,wallCol:4674921,wallAccent:16436245,plinthTop:1976635,plinthCore:988970,skyCol:659736,ambientInt:.72,sunInt:.6,wallHeight:1.06},raider:{floorA:4008479,floorB:3088407,wallCol:7027236,wallAccent:16347926,plinthTop:2693650,plinthCore:1445129,skyCol:1444872,ambientInt:.74,sunInt:.62,wallHeight:1.02},cave:{floorA:2893345,floorB:2235673,wallCol:4932155,wallAccent:3800852,plinthTop:2038551,plinthCore:1117708,skyCol:594186,ambientInt:.62,sunInt:.48,wallHeight:1.05}};function ir(s="cave",e=1){let t=tf[s]||tf.cave,n=Math.max(0,Math.min(4,Number(e||1)-1));return Object.assign({},t,{ambientInt:Math.max(.45,t.ambientInt-n*.04)})}function hh(s,e="cave"){let t=new ye,n=ir(e);if(s==="v"){let i=new H({color:3359061,roughness:.6,metalness:.35,flatShading:!0}),r=new w(new X(.92,.14,.92),i);r.position.y=.07,t.add(r);let o=new w(new X(.66,.16,.66),new H({color:132631,emissive:4988309,emissiveIntensity:.4}));o.position.y=.08,t.add(o);for(let l=0;l<3;l++){let h=new w(new X(.58,.06,.16),i);h.position.set(0,.09-l*.04,-.18+l*.18),t.add(h)}let a=new H({color:16436245,roughness:.5,flatShading:!0});for(let l of[-.4,.4]){let h=new w(new Q(.03,.03,.42,6),a);h.position.set(l,.25,-.35),t.add(h)}let c=new w(new De(.18,.36,4),new H({color:11032055,emissive:11032055,emissiveIntensity:1.5,flatShading:!0}));return c.rotation.x=Math.PI,c.position.y=.72,t.add(c),t}if(s==="E"){let i=new H({color:4674921,metalness:.4,roughness:.5,flatShading:!0});for(let a of[-.42,.42]){let c=new w(new X(.16,1.12,.24),i);c.position.set(a,.56,0),c.castShadow=!0,t.add(c)}let r=new w(new X(1.04,.2,.28),i);r.position.set(0,1.15,0),t.add(r);let o=new w(new X(.68,.96,.08),new H({color:2282478,emissive:2282478,emissiveIntensity:1.2,transparent:!0,opacity:.85}));return o.position.set(0,.52,0),t.add(o),t}if(s==="X"||s==="B"){let i=s==="B",r=new H({color:i?4674921:7877903,metalness:.45,roughness:.55,flatShading:!0}),o=new H({color:i?6583435:16436245,metalness:.65,roughness:.35,flatShading:!0}),a=new w(new X(.76,.36,.52),r);a.position.y=.18,a.castShadow=!0,t.add(a);let c=new w(new X(.78,.12,.54),o);if(i?(c.rotation.x=-1.25,c.position.set(0,.52,-.24)):c.position.set(0,.42,0),t.add(c),!i){let l=new w(new X(.14,.14,.08),new H({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.5}));l.position.set(0,.26,.27),t.add(l);let h=new w(new nt(.15,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));h.position.y=.78,t.add(h)}return t}return t}function nf(s,e,t,n,i,r){if(!s||!t||!Array.isArray(t.currentMap))return;e.dungeonPulses||(e.dungeonPulses=[]),e.dungeonFlames||(e.dungeonFlames=[]);let o=String(t.dungeonType||"cave"),a=ir(o,t.dungeonLevel||1),c=t.currentMap,l=0;for(let h=2;h<i-2&&l<26;h++){let d=c[h];if(d)for(let u=2;u<n-2&&l<26;u++){let f=d[u];if(!(f==="#"||f==="^")||r&&!r(u,h)||je(u*13+7,h*19+3)<.9||!(c[h-1]?.[u]==="."||c[h+1]?.[u]==="."||d[u-1]==="."||d[u+1]==="."))continue;let m=u-n/2+.5,y=h-i/2+.5,M=new ye;if(o==="cave"){let _=new w(new nt(.2,0),new H({color:3800852,emissive:3800852,emissiveIntensity:1.4,flatShading:!0}));_.scale.set(.85,1.55,.85),_.position.y=1.08,M.add(_),e.dungeonPulses.push({mesh:_,baseY:1.08,phase:u+h})}else if(o==="raider"){let _=new w(new Q(.18,.2,.44,8),new H({color:8138002,roughness:.85,flatShading:!0}));_.position.y=1.15,M.add(_);let A=new w(new nt(.16,0),new H({color:16486972,emissive:16347926,emissiveIntensity:1.9}));A.position.y=1.48,M.add(A),e.dungeonFlames.push({mesh:A,baseY:1.48,phase:u*.7+h})}else{let _=new w(new X(.24,.12,.24),new H({color:a.wallAccent,emissive:a.wallAccent,emissiveIntensity:1.4}));_.position.y=a.wallHeight*1.15+.08,M.add(_),e.dungeonPulses.push({mesh:_,baseY:_.position.y,phase:u+h})}M.position.set(m,0,y),s.add(M),l++}}}function sf(s,e="cave"){for(;s.children.length>0;){let h=s.children[0];s.remove(h)}let t=String(e||"cave"),n=ir(t,1),i=new ye,r=new w(new Q(1.1,1.25,.22,12),new H({color:n.floorA,roughness:.9,flatShading:!0}));r.position.y=-.34,i.add(r);let o=new H({color:n.wallCol,roughness:.78,flatShading:!0});for(let h of[-.72,.72]){let d=new w(new X(.36,n.wallHeight*1.1,.36),o);d.position.set(h,n.wallHeight*1.1/2-.23,-.25),i.add(d)}let a=new w(new X(1.85,.24,.38),o);a.position.set(0,n.wallHeight*1.1-.12,-.25),i.add(a);let c=new w(new X(.95,.12,.42),new H({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.3}));c.position.set(0,n.wallHeight*1.1-.12,-.24),i.add(c);let l=hh("v",t);return l.position.set(0,-.22,.28),l.scale.setScalar(.88),i.add(l),s.add(i),{itemMesh:i,theme:n}}function rf(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function of(s,e={}){rf(s);let t=String(e.minigameType||"hacking"),n=e.mgState||{},i=new w(new X(3.4,.18,2.2),new H({color:1976635,roughness:.85,metalness:.25,flatShading:!0}));i.position.y=-.1,i.receiveShadow=!0,s.add(i);let r={kind:"minigame",minigameType:t,updateState:null};if(t==="lockpicking"){let l=new w(new Q(.72,.72,.28,16),new H({color:6583435,metalness:.65,roughness:.35,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.62,-.15),s.add(l);let h=new ye;h.position.set(0,.62,.02);let d=new w(new Q(.42,.42,.16,14),new H({color:11817737,metalness:.7,roughness:.3,flatShading:!0}));d.rotation.x=Math.PI/2,h.add(d);let u=new w(new X(.08,.34,.18),new H({color:132631}));h.add(u);let f=new w(new X(.06,.65,.05),new H({color:9741240,metalness:.75,roughness:.25}));f.position.set(0,-.35,.12),h.add(f),s.add(h);let p=new ye;p.position.set(0,.62,.14);let x=new w(new Q(.022,.022,.86,6),new H({color:14870768,metalness:.85,roughness:.2}));x.position.y=.38,p.add(x);let g=new w(new X(.1,.14,.04),new H({color:16436245,emissive:7421714,emissiveIntensity:.5}));return g.position.y=.8,p.add(g),s.add(p),r.lockCylinder=h,r.pinPivot=p,r.updateState=m=>{if(!m)return;let y=(Number(m.currentAngle)||0)*Math.PI/180,M=(Number(m.lockAngle)||0)*Math.PI/180;p.rotation.z=-y,h.rotation.z=-M},r.updateState(n),r}if(t==="hacking"){let l=new w(new X(1.55,1.12,.92),new H({color:3359061,roughness:.65,metalness:.3,flatShading:!0}));l.position.set(0,.56,-.15),s.add(l);let h=new H({color:339478,emissive:3800852,emissiveIntensity:.75}),d=new w(new X(1.24,.82,.06),h);d.position.set(0,.6,.3),s.add(d);let u=new w(new X(1.42,.12,.45),new H({color:4674921,roughness:.7,flatShading:!0}));u.position.set(0,.06,.55),u.rotation.x=.14,s.add(u);let f=[];for(let p=0;p<4;p++){let x=new w(new X(.14,.08,.08),new H({color:16436245,emissive:16436245,emissiveIntensity:1.3}));x.position.set(-.42+p*.28,1.18,.22),s.add(x),f.push(x)}return r.screen=d,r.attemptLeds=f,r.updateState=p=>{let x=Math.max(0,Number(p?.attempts??4));f.forEach((g,m)=>{let y=m<x;g.material.color.setHex(y?3800852:8330525),g.material.emissive.setHex(y?3800852:4524554),g.material.emissiveIntensity=y?1.4:.3})},r.updateState(n),r}if(t==="dice"){let l=new w(new X(2.6,.08,1.5),new H({color:1332013,roughness:.9}));l.position.y=.03,s.add(l);let h=[],d=new H({color:16707722,roughness:.35,metalness:.15,flatShading:!0});for(let u=0;u<3;u++){let f=new w(new X(.42,.42,.42),d);f.position.set(-.68+u*.68,.32,0),f.castShadow=!0,s.add(f),h.push(f)}return r.diceMeshes=h,r.rolling=!!n.rolling,r.updateState=u=>{if(r.rolling=!!u?.rolling,!r.rolling&&u){let f=[Number(u.d1)||1,Number(u.d2)||1,Number(u.d3)||1];h.forEach((p,x)=>{p.position.y=.32,p.rotation.set(f[x]*.7,f[x]*1.1,0)})}},r.updateState(n),r}if(t==="defusal"){let l=new w(new X(1.7,.56,.96),new H({color:8330525,metalness:.4,roughness:.55,flatShading:!0}));l.position.y=.28,s.add(l);let h=[],d=[15680580,16436245,3800852];for(let f=0;f<3;f++){let p=new w(new it(.24,.035,6,14,Math.PI),new H({color:d[f],emissive:d[f],emissiveIntensity:.7}));p.position.set(-.48+f*.48,.56,0),s.add(p),h.push(p)}let u=new w(new De(.1,.3,4),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));return u.rotation.x=Math.PI,u.position.set(0,1,0),s.add(u),r.wires=h,r.cutter=u,r.updateState=f=>{let p=Number(f?.round||1);h.forEach((g,m)=>{let y=m+1<p;g.visible=!y});let x=Math.max(0,Math.min(100,Number(f?.cursor||50)));u.position.x=(x/100-.5)*1.4},r.updateState(n),r}if(t==="memory"){let l=new w(new X(1.55,.36,1.45),new H({color:1976635,roughness:.6,metalness:.4,flatShading:!0}));l.position.y=.2,l.rotation.x=.22,s.add(l);let h=[];for(let d=0;d<3;d++)for(let u=0;u<3;u++){let f=new H({color:413243,emissive:3800852,emissiveIntensity:.15,flatShading:!0}),p=new w(new X(.32,.16,.32),f);p.position.set(-.42+u*.42,.4-(d-1)*.08,-.36+d*.38),s.add(p),h.push(p)}return r.memButtons=h,r.updateState=d=>{let u=d&&typeof d.activeCell=="number"?d.activeCell:-1;h.forEach((f,p)=>{let x=p===u;f.material.color.setHex(x?3800852:413243),f.material.emissiveIntensity=x?1.8:.15,f.scale.y=x?1.4:1})},r.updateState(n),r}if(t==="wiring"){let l=new w(new X(1.9,.24,1.65),new H({color:988970,roughness:.7,metalness:.3,flatShading:!0}));l.position.y=.12,s.add(l);let h=new ye;return h.position.y=.28,s.add(h),r.cellsGroup=h,r.updateState=d=>{rf(h);let u=Array.isArray(d?.grid)?d.grid:[],f=u.length||3,p=1.35/f;for(let x=0;x<f;x++)for(let g=0;g<f;g++){let y=!!u[x]?.[g]?.powered,M=y?3800852:1467700,_=new w(new X(p*.72,.1,p*.72),new H({color:M,emissive:M,emissiveIntensity:y?1.2:.15,flatShading:!0}));_.position.set((g-(f-1)/2)*p,0,(x-(f-1)/2)*p),h.add(_)}},r.updateState(n),r}let o=new w(new Q(.88,.92,.3,14),new H({color:4674921,metalness:.55,roughness:.4,flatShading:!0}));o.rotation.x=Math.PI/2,o.position.set(0,.65,-.18),s.add(o);let a=[],c=Math.max(3,Math.min(5,Number(n.digits||n.guess?.length||3)));for(let l=0;l<c;l++){let h=new w(new Q(.18,.18,.14,10),new H({color:11817737,metalness:.65,roughness:.35,flatShading:!0}));h.rotation.z=Math.PI/2,h.position.set((l-(c-1)/2)*.42,.68,.08),s.add(h),a.push(h)}return r.dials=a,r.updateState=l=>{let h=Array.isArray(l?.guess)?l.guess:[],d=Number(l?.cursor??-1);a.forEach((u,f)=>{let p=Number(h[f]||0);u.rotation.x=p/10*Math.PI*2;let x=f===d;u.material.color.setHex(x?16436245:11817737),u.material.emissive.setHex(x?7421714:0),u.material.emissiveIntensity=x?.9:0})},r.updateState(n),r}var uh=class{constructor(){this.mounted=!1,this.container=null,this.renderer=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.ambientLight=null,this.sunLight=null,this.flashlight=null,this.flashTarget=null,this.campLight=null,this.hoverRing=null,this.targetPulseRing=null,this.targetPulseState=null,this.qualityTier="medium",this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=null,this.wadeRing=null,this.playerGroup=null,this.radarCanvas=null,this.radarCtx=null,this._lastNavYaw=null,this.orbit={yaw:.55,pitch:.78,distance:18,targetX:0,targetZ:0},this.pointer={active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},this.raycaster=new Lr,this.groundPlane=new pn(new W(0,1,0),0),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this.entityCache={animatedWaterBase:[],towerLights:[],radOrbs:[],campFlames:[],ambientBugs:[],cityRings:[],cityRadars:[],dungeonPulses:[],dungeonFlames:[],stepDust:[],ambientSparks:[],weatherPts:null,weatherKind:"",monsters:[],companions:[],wanderers:[],coopPartners:[],coopPings:[]},this.dialogCam={active:!1,targetTx:null,targetTy:null,blend:0,savedYaw:null,savedPitch:null,savedDist:null},this._sharedGeo={},this._sharedMat={},this._boundResize=()=>this.resize(),this.holo={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,terrainGroup:null,markerGroup:null,hoverRing:null,tooltipEl:null,terrainMesh:null,playerBeacon:null,caravanPin:null,poiMeshes:[],radCloudMeshes:[],weatherBands:[],orbit:{yaw:.42,pitch:.74,distance:34,targetX:0,targetZ:0},pointer:{active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},lastSig:"",rafId:null,boundResize:()=>this.resizeWorldMap()},this.vats={mounted:!1,container:null,renderer:null,scene:null,camera:null,sunLight:null,stageGroup:null,enemyGroup:null,duelPlayerGroup:null,duelCompanionGroup:null,duelPlayerSig:"",beamGroup:null,ringMesh:null,playerRingMesh:null,healRingMesh:null,scanRing:null,targetBracket:null,partMap:new Map,focusedPart:"torso",enemySig:"",cameraMode:"duel",hitShake:0,hitFlash:0,camKick:0,playerAction:null,enemyAttackUntil:0,playerHealUntil:0,orbit:{yaw:.35,pitch:.25,distance:3.3},pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeVats()},this.sceneStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,sunLight:null,rootGroup:null,hoverBadge:null,kind:"",sig:"",anim:null,lookTarget:new W(0,.7,0),desiredLook:new W(0,.7,0),desiredOffset:new W(.3,3.8,6.6),orbitYawOffset:0,pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeScene()},this.vaultStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,parts:null,startedAt:0,rafId:null,boundResize:()=>this.resizeVault()},this.previewStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,anim:null,sig:"",orbitYaw:.45,orbitPitch:.25,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizePreview()}}_getTileElevationY(e,t=!1){return t?0:e==="Y"?1.54:e==="^"?1.04:e==="h"?.58:e==="~"?-.14:e==="+"?.1:0}isMounted(){return!!(this.mounted&&this.container&&this.container.parentElement)}isWorldMapMounted(){return!!(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement)}isVatsMounted(){return!!(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement)}isSceneMounted(){return!!(this.sceneStage.mounted&&this.sceneStage.container&&this.sceneStage.container.parentElement)}isVaultMounted(){return!!(this.vaultStage.mounted&&this.vaultStage.container&&this.vaultStage.container.parentElement)}_ensureSharedAssets(){if(this._sharedGeo.box1)return;let e=Ld();this._sharedGeo=e.geo,this._sharedMat=e.mat}setQuality(e){let t=ds(e||this.qualityTier);this.qualityTier=t.tier;let n=typeof window<"u"&&window.devicePixelRatio?window.devicePixelRatio:1,i=(r,o)=>{r&&(typeof r.setPixelRatio=="function"&&r.setPixelRatio(Math.min(n,t.pixelRatioCap)),r.shadowMap&&(r.shadowMap.enabled=t.shadowsEnabled,r.shadowMap.needsUpdate=!0),o&&(o.castShadow=t.shadowsEnabled,o.shadow&&o.shadow.mapSize&&typeof o.shadow.mapSize.set=="function"&&(o.shadow.mapSize.set(t.shadowSize,t.shadowSize),o.shadow.map&&typeof o.shadow.map.dispose=="function"&&(o.shadow.map.dispose(),o.shadow.map=null))))};return i(this.renderer,this.sunLight),i(this.holo?.renderer,null),i(this.vats?.renderer,this.vats?.sunLight),i(this.sceneStage?.renderer,this.sceneStage?.sunLight),i(this.previewStage?.renderer,null),this.entityCache&&this.entityCache.weatherPts&&(this.entityCache.weatherKind=""),this.qualityTier}mount(){if(typeof document>"u")return!1;let e=document.getElementById("map-view");if(!e)return!1;if(this.mounted&&this.container&&this.container.parentElement===e)return this.container.classList.remove("hidden"),this.resize(),!0;this._ensureSharedAssets(),this.unmount(!0);let t=ds(this.qualityTier);this.qualityTier=t.tier;let n=document.createElement("div");n.id="world3d-stage",n.className="absolute inset-0 z-[5] overflow-hidden select-none";let i;try{i=new Fi({antialias:t.tier!=="low",powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(L){throw new Error("WebGLRenderer init failed: "+(L&&L.message))}i.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatioCap)),i.shadowMap.enabled=t.shadowsEnabled,i.shadowMap.type=qn,i.outputColorSpace=gt,i.domElement.id="world3d-canvas",i.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(i.domElement);let r=document.createElement("button");r.id="world3d-radar-btn",r.type="button",r.className="no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400",r.title="Weltkarte öffnen";let o=document.createElement("canvas");o.id="world3d-radar-canvas",o.width=152,o.height=152,o.className="block w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",r.appendChild(o),r.onclick=()=>{typeof UI<"u"&&typeof UI.switchView=="function"&&UI.switchView("worldmap")},n.appendChild(r);let a=document.createElement("div");a.className="hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap",a.textContent="Ziehen: Kamera drehen · Scrollen: Zoom · Klick: Laufen",n.appendChild(a),e.insertBefore(n,e.firstChild);let c=new On;c.background=new Te(1451037),c.fog=new hi(1451037,.015);let l=new _t(44,1,.3,180),h=new Xn(14680036,2499099,1.05);c.add(h);let d=new ln(16774358,1.35);d.position.set(-18,28,-14),d.castShadow=t.shadowsEnabled,d.shadow.mapSize.width=t.shadowSize,d.shadow.mapSize.height=t.shadowSize,d.shadow.camera.near=2,d.shadow.camera.far=90;let u=28;d.shadow.camera.left=-u,d.shadow.camera.right=u,d.shadow.camera.top=u,d.shadow.camera.bottom=-u,d.shadow.bias=-5e-4,c.add(d);let f=new ts(16775620,0,15,Math.PI/4,.46,1.15),p=new ut;c.add(p),f.target=p,c.add(f);let x=new Pt(16486972,0,10,1.5);c.add(x);let g=new ye,m=new ye,y=new ye;c.add(g),c.add(m),c.add(y);let M=new w(this._sharedGeo.ring,this._sharedMat.hover);M.rotation.x=-Math.PI/2,M.position.y=.06,M.visible=!1,c.add(M);let _=new w(new en(.22,.44,24),new ke({color:2282478,side:xt,transparent:!0,opacity:.9}));_.rotation.x=-Math.PI/2,_.visible=!1,c.add(_);let A=new ye;c.add(A);let T=new ye,E=new H({color:3800852,emissive:3800852,emissiveIntensity:1.5,roughness:.25}),v=new w(new De(.16,.34,6),E);v.rotation.x=-Math.PI/2,v.position.z=-.18,T.add(v);let R=new w(new X(.08,.06,.26),E);R.position.z=.05,T.add(R),T.visible=!1,c.add(T);let S=new w(new en(.28,.42,20),new ke({color:12248829,side:xt,transparent:!0,opacity:.72}));return S.rotation.x=-Math.PI/2,S.visible=!1,c.add(S),this.container=n,this.renderer=i,this.scene=c,this.camera=l,this.ambientLight=h,this.sunLight=d,this.flashlight=f,this.flashTarget=p,this.campLight=x,this.staticGroup=g,this.dynamicGroup=m,this.fxGroup=y,this.hoverRing=M,this.targetPulseRing=_,this.targetPulseState=null,this.pathGroup=A,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=T,this.wadeRing=S,this.radarCanvas=o,this.radarCtx=o.getContext("2d"),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this._lastNavYaw=null,this.mounted=!0,this._bindCanvasInput(i.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._boundResize),this.resize(),!0}unmount(e=!1){if(typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._boundResize),this.mounted=!1,this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}if(this.container&&this.container.id==="world3d-stage"&&this.container.parentElement&&this.container.parentElement.removeChild(this.container),this.container=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.hoverRing=null,this.targetPulseRing=null,this.targetPulseState=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.playerGroup=null,this.waterMesh=null,this.navArrowGroup=null,this.wadeRing=null,this.campLight=null,this.entityCache.weatherPts=null,this.entityCache.weatherKind="",this.entityCache.ambientBugs=[],this.entityCache.stepDust=[],this.entityCache.ambientSparks=[],this.radarCanvas=null,this.radarCtx=null,this.lastStaticSig="",this.lastDynamicSig="",!e&&typeof document<"u"){let t=document.getElementById("map-tile-tooltip");t&&t.classList.add("hidden")}}resize(){if(!this.renderer||!this.camera||!this.container)return;let e=this.container.clientWidth||800,t=this.container.clientHeight||600;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}zoom(e){let t=Math.max(8,Math.min(34,this.orbit.distance-(Number(e)||0)*14));return this.orbit.distance=t,t}resetZoom(){return this.orbit.distance=18,this.orbit.yaw=.55,this.orbit.pitch=.78,18}_screenToMapTile(e,t){if(!this.renderer||!this.camera||typeof Game>"u"||!Game.state||!Game.state.currentMap)return null;let n=this.renderer.domElement.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;let i=new Be((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);let r=Game.MAP_W||50,o=Game.MAP_H||50,a=[];if(this.rockHighMesh&&a.push(this.rockHighMesh),this.rockLowMesh&&a.push(this.rockLowMesh),this.hillMesh&&a.push(this.hillMesh),this.waterMesh&&a.push(this.waterMesh),this.floorMesh&&a.push(this.floorMesh),a.length>0&&typeof this.raycaster.intersectObjects=="function"){let d=this.raycaster.intersectObjects(a,!1);if(d&&d.length>0){let u=d[0].point,f=Math.floor(u.x+r/2),p=Math.floor(u.z+o/2);if(f>=0&&f<r&&p>=0&&p<o)return{x:f,y:p}}}let c=new W;if(!this.raycaster.ray.intersectPlane(this.groundPlane,c))return null;let l=Math.floor(c.x+r/2),h=Math.floor(c.z+o/2);return l<0||l>=r||h<0||h>=o?null:{x:l,y:h}}_bindCanvasInput(e){e.addEventListener("wheel",n=>{if(!this.isMounted())return;n.preventDefault();let i=n.deltaY<0?.14:-.14;this.zoom(i)},{passive:!1}),e.addEventListener("pointerdown",n=>{if(!(!this.isMounted()||n.button===2)){if(this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let i=[...this.pointer.active.values()];this.pointer.pinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y),this.pointer.dragging=!0;return}this.pointer.down=!0,this.pointer.dragging=!1,this.pointer.startX=n.clientX,this.pointer.startY=n.clientY,this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY}}),e.addEventListener("pointermove",n=>{if(!this.isMounted())return;if(this.pointer.active.has(n.pointerId)&&this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let d=[...this.pointer.active.values()],u=Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y);if(this.pointer.pinchDist>0){let f=(u-this.pointer.pinchDist)*.008;this.zoom(f)}this.pointer.pinchDist=u,this.pointer.dragging=!0;return}if(this.pointer.down){let d=n.clientX-this.pointer.lastX,u=n.clientY-this.pointer.lastY;Math.hypot(n.clientX-this.pointer.startX,n.clientY-this.pointer.startY)>5&&(this.pointer.dragging=!0),this.pointer.dragging&&(this.orbit.yaw-=d*.008,this.orbit.pitch=Math.max(.38,Math.min(1.26,this.orbit.pitch+u*.006))),this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY;return}let i=this._screenToMapTile(n.clientX,n.clientY),r=document.getElementById("map-tile-tooltip");if(!i){this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1),r&&r.classList.add("hidden");return}this._hoverPathTile={x:i.x,y:i.y};let o=Game.MAP_W||50,a=Game.MAP_H||50,c=Game.state?.currentMap?.[i.y],l=c&&c[i.x],h=(Game.state?.dungeonLevel||0)>0;if(this.hoverRing){let d=this._getTileElevationY(l,h)+.06;if(this.hoverRing.position.set(i.x-o/2+.5,d,i.y-a/2+.5),this.hoverRing.material&&this.hoverRing.material.color){let u=l==="M"?15680580:["C","N","W","D","U","V","O","R","T","B","K","A","L","I","J"].includes(l)?16436245:l==="~"?3718648:l==="#"||l==="Y"?9741240:3800852;this.hoverRing.material.color.setHex(u)}this.hoverRing.visible=!0}if(typeof UI<"u"&&typeof UI._describeMapTile=="function"){let d=UI._describeMapTile(i.x,i.y);d&&d.label&&r?(r.textContent=d.label,r.classList.remove("hidden")):r&&r.classList.add("hidden")}});let t=n=>{if(this.pointer.active.delete(n.pointerId),this.pointer.active.size>0){this.pointer.pinchDist=0;return}if(!this.pointer.down)return;let i=this.pointer.dragging;if(this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,!i&&n.type==="pointerup"&&typeof UI<"u"&&typeof UI._startSectorAutoWalk=="function"){let r=this._screenToMapTile(n.clientX,n.clientY);r&&(this.targetPulseState={x:r.x,y:r.y,until:Date.now()+2e3},UI._startSectorAutoWalk(r.x,r.y))}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1);let n=document.getElementById("map-tile-tooltip");n&&n.classList.add("hidden")})}_clearGroup(e){if(e)for(;e.children.length>0;){let t=e.children.pop();e.remove(t)}}_computeStaticSignature(e){let t=e.state,n=t.sector?`${t.sector.x},${t.sector.y}`:"0,0",i=t.inCityHub?String(t.inCityHub):"",r=i?`city:${i}`:t.dungeonLevel>0?`d:${t.dungeonLevel}`:`s:${n}`,o=t.explored&&t.explored[r]?String(t.explored[r]):"",a=`${o.length}:${o.slice(-16)}`,c=!i&&typeof window<"u"&&window.TerrainSystem&&!(t.dungeonLevel>0)?window.TerrainSystem.getSectorEvents(t).map(h=>`${h.type}:${h.x},${h.y}:${h.triggered?1:0}`).join("|"):"",l=Id(t.currentMap);return`${i}|${n}|${t.dungeonLevel||0}|${t.dungeonType||""}|${t.currentBiome||""}|${a}|${l}|${c}`}_buildStaticTerrain(e){this._clearGroup(this.staticGroup),this.entityCache.towerLights=[],this.entityCache.animatedWaterBase=[],this.entityCache.ambientBugs=[],this.entityCache.cityRings=[],this.entityCache.cityRadars=[],this.entityCache.dungeonPulses=[],this.entityCache.dungeonFlames=[],this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null;let t=e.state,n=t.currentMap,i=e.MAP_W||50,r=e.MAP_H||50,o=t.currentBiome||"wasteland",a=cs(o),c=(t.dungeonLevel||0)>0,l=c?ir(t.dungeonType,t.dungeonLevel):null,h=!!t.inCityHub,d=new w(new X(i+1.2,.9,r+1.2),new H({color:l?l.plinthTop:a.plinth,roughness:.92,flatShading:!0}));d.position.set(0,-.95,0),d.receiveShadow=!0,this.staticGroup.add(d);let u=new w(new Q(i*.62,i*.34,4.2,8),new H({color:l?l.plinthCore:2366743,roughness:.98,flatShading:!0}));if(u.rotation.y=Math.PI/8,u.position.set(0,-3.5,0),this.staticGroup.add(u),!c){let O=[{x:-34,y:2.2,z:-26,s:2.6},{x:35,y:3.4,z:-22,s:2.1},{x:32,y:1.6,z:29,s:1.9}];for(let P of O){let F=new ye,G=new w(new De(P.s,P.s*1.4,6),new H({color:a.plinth,roughness:.95,flatShading:!0}));G.rotation.x=Math.PI,F.add(G);let j=new w(new Q(P.s*.98,P.s*.98,.4,6),new H({color:a.hill,roughness:.9,flatShading:!0}));j.position.y=P.s*.7,F.add(j);let ce=new w(this._sharedGeo.pineLow,new H({color:a.tree,roughness:.85,flatShading:!0}));ce.position.y=P.s*1.15,F.add(ce),F.position.set(P.x,P.y,P.z),this.staticGroup.add(F)}}let f=h?`city:${t.inCityHub}`:c?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",p=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[f]?window.ExploredCodec.decodeGrid(t.explored[f],i*r):null,x=[],g=[],m=[],y=[],M=[],_=[],A=[],T=[],E=[],v=[],R=[],S=[],L=[],U=[];for(let O=0;O<r;O++){let P=n[O];if(P)for(let F=0;F<i;F++){let G=F-i/2+.5,j=O-r/2+.5;if(!Qs(t,F,O,i,r,p)){m.push({x:G,z:j});continue}let K=P[F];if(K==="~"||K==="b"||K==="p"){M.push({x:G,z:j,isDeep:K==="~"}),je(F*11,O*13)>.91&&U.length<18&&U.push({x:G,y:.35,z:j,flyer:!0});continue}if(K==="+"){M.push({x:G,z:j,isDeep:!0}),_.push({x:G,z:j});continue}if(K==="h"&&!c){g.push({x:G,z:j,tx:F,ty:O});let oe=je(F+3,O+7);oe>.84&&R.push({x:G+(oe-.88)*2.5,z:j+(je(O,F)-.5)*.4,y:.62,tx:F,ty:O});continue}if(x.push({x:G,z:j,tx:F,ty:O}),K==="."||K==='"'||K==="_"){let oe=je(F*3+1,O*5+2);oe>.88?R.push({x:G+(oe-.92)*3,z:j+(je(O,F)-.5)*.5,y:.05,tx:F,ty:O}):oe<.09&&o!=="city"&&!c?S.push({x:G+(je(F,O)-.5)*.45,z:j+(oe-.04)*4,y:.12,tx:F,ty:O}):oe>.48&&oe<.505&&U.length<18&&U.push({x:G,y:.06,z:j,flyer:o==="swamp"||o==="jungle"})}K==="="?y.push({x:G,z:j}):K==="#"||c&&K==="^"?A.push({x:G,z:j,tx:F,ty:O}):K==="^"?T.push({x:G,z:j,tx:F,ty:O}):K==="Y"?E.push({x:G,z:j,tx:F,ty:O}):K==="t"?v.push({x:G,z:j,tx:F,ty:O}):["V","C","O","Z","G","S","H","A","R","K","N","X","B","!","v","E"].includes(K)&&L.push({ch:K,x:G,z:j,tx:F,ty:O})}}let B=new ut,D=new Te,I=(O,P,F,G,j=!1,ce=!0)=>{if(!O.length)return null;let K=new di(P,F,O.length);K.castShadow=j,K.receiveShadow=ce;for(let oe=0;oe<O.length;oe++)G(O[oe],B,D,oe),B.updateMatrix(),K.setMatrixAt(oe,B.matrix);return K.instanceMatrix.needsUpdate=!0,this.staticGroup.add(K),K};if(x.length){let O=new H({color:16777215,roughness:c?.82:.94,flatShading:!0}),P=new di(this._sharedGeo.box1,O,x.length);P.receiveShadow=!0;for(let F=0;F<x.length;F++){let G=x[F],j=je(G.tx,G.ty);B.position.set(G.x,-.25,G.z),B.scale.set(1,.5,1),B.rotation.set(0,0,0),B.updateMatrix(),P.setMatrixAt(F,B.matrix),l?D.setHex(j>.5?l.floorA:l.floorB):D.setHex(j>.5?a.floor:a.floorAlt),P.setColorAt(F,D)}P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0,this.floorMesh=P,this.staticGroup.add(P)}if(g.length){let O=new H({color:a.hill,roughness:.88,flatShading:!0});this.hillMesh=I(g,this._sharedGeo.hillTop,O,(P,F)=>{F.position.set(P.x,.28,P.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0)}if(I(m,this._sharedGeo.box1,this._sharedMat.fogTile,(O,P)=>{P.position.set(O.x,-.32,O.z),P.scale.set(1,.36,1),P.rotation.set(0,0,0)},!1,!1),I(y,this._sharedGeo.roadFlat,this._sharedMat.road,(O,P)=>{P.position.set(O.x,.03,O.z),P.scale.set(1,1,1),P.rotation.set(0,0,0)},!1,!0),I(_,this._sharedGeo.bridgeDeck,this._sharedMat.bridge,(O,P)=>{P.position.set(O.x,.02,O.z),P.scale.set(1,1,1),P.rotation.set(0,0,0)},!0,!0),I(R,this._sharedGeo.pebble,this._sharedMat.pebble,(O,P)=>{let F=.7+je(O.tx,O.ty)*.7;P.position.set(O.x,O.y,O.z),P.scale.set(F,F*.65,F),P.rotation.set(je(O.tx,1),je(1,O.ty)*3,0)},!0,!0),S.length){let O=new H({color:a.tree,roughness:.9,flatShading:!0});I(S,this._sharedGeo.bush,O,(P,F)=>{let G=.8+je(P.tx,P.ty)*.6;F.position.set(P.x,P.y,P.z),F.scale.set(G,G*.85,G),F.rotation.set(0,je(P.ty,P.tx)*3,0)},!0,!0)}if(M.length){let O=new di(this._sharedGeo.waterTile,this._sharedMat.water,M.length);O.receiveShadow=!0;for(let P=0;P<M.length;P++){let F=M[P];B.position.set(F.x,F.isDeep?-.22:-.18,F.z),B.scale.set(1,1,1),B.rotation.set(0,0,0),B.updateMatrix(),O.setMatrixAt(P,B.matrix),this.entityCache.animatedWaterBase.push({i:P,x:F.x,z:F.z,baseY:F.isDeep?-.22:-.18})}O.instanceMatrix.needsUpdate=!0,this.waterMesh=O,this.staticGroup.add(O)}let k=l?new H({color:l.wallCol,roughness:.78,flatShading:!0}):this._sharedMat.wall;I(A,this._sharedGeo.wallBlock,k,(O,P)=>{let F=l?l.wallHeight*(.92+je(O.tx,O.ty)*.16):.8+je(O.tx,O.ty)*.65;P.position.set(O.x,1.35*F/2,O.z),P.scale.set(1,F,1),P.rotation.set(0,0,0)},!0,!0);let q=new H({color:a.rock,roughness:.9,flatShading:!0});if(this.rockLowMesh=I(T,this._sharedGeo.rockPass,q,(O,P)=>{P.position.set(O.x,.52,O.z),P.scale.set(1,1,1),P.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!0,!0),this.rockHighMesh=I(E,this._sharedGeo.rockPeak,q,(O,P)=>{P.position.set(O.x,.77,O.z),P.scale.set(1,1,1),P.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!0,!0),E.length&&I(E,this._sharedGeo.pineHigh,this._sharedMat.snowCap,(O,P)=>{P.position.set(O.x-.16,1.62,O.z-.14),P.scale.set(.55,.48,.55),P.rotation.set(0,je(O.ty,O.tx)*Math.PI,0)},!1,!0),v.length){let O=new H({color:a.tree,roughness:.85,flatShading:!0});if(o==="desert"){I(v,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.45,P.z),F.scale.set(.8,1.9,.8),F.rotation.set(.08,je(P.tx,P.ty)*Math.PI,0)},!0,!0);for(let P=0;P<4;P++){let F=P*Math.PI/2;I(v,this._sharedGeo.palmLeaf,O,(G,j)=>{let ce=je(G.tx,G.ty)*Math.PI+F;j.position.set(G.x+Math.sin(ce)*.24,.92,G.z+Math.cos(ce)*.24),j.scale.set(1,1,.4),j.rotation.set(.95,ce,0)},!0,!0)}}else o==="wasteland"||o==="city"?(I(v,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.36,P.z),F.scale.set(1.1,1.5,1.1),F.rotation.set(.12,je(P.tx,P.ty)*Math.PI,0)},!0,!0),I(v,this._sharedGeo.canopyRound,O,(P,F)=>{let G=.72+je(P.tx,P.ty)*.3;F.position.set(P.x,.85,P.z),F.scale.set(G,G*.7,G),F.rotation.set(0,je(P.tx,P.ty)*Math.PI,0)},!0,!0)):o==="jungle"||o==="swamp"?(I(v,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.32,P.z),F.scale.set(1.2,1.35,1.2),F.rotation.set(0,0,0)},!0,!0),I(v,this._sharedGeo.canopyRound,O,(P,F)=>{let G=1+je(P.tx,P.ty)*.3;F.position.set(P.x,.82,P.z),F.scale.set(G*1.1,G*.8,G*1.1),F.rotation.set(0,je(P.tx,P.ty)*Math.PI,0)},!0,!0),I(v,this._sharedGeo.canopyRound,O,(P,F)=>{let G=.68+je(P.ty,P.tx)*.25;F.position.set(P.x+.12,1.15,P.z-.1),F.scale.set(G,G*.8,G),F.rotation.set(0,0,0)},!0,!0)):(I(v,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.24,P.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0),I(v,this._sharedGeo.pineLow,O,(P,F)=>{let G=.9+je(P.tx,P.ty)*.35;F.position.set(P.x,.68,P.z),F.scale.set(G,G,G),F.rotation.set(0,je(P.tx,P.ty)*Math.PI,0)},!0,!0),I(v,this._sharedGeo.pineHigh,O,(P,F)=>{let G=.88+je(P.tx,P.ty)*.35;F.position.set(P.x,1.08,P.z),F.scale.set(G,G,G),F.rotation.set(0,je(P.ty,P.tx)*Math.PI,0)},!0,!0),I(v,this._sharedGeo.pineHigh,O,(P,F)=>{let G=.62+je(P.tx,P.ty)*.2;F.position.set(P.x,1.42,P.z),F.scale.set(G,G,G),F.rotation.set(0,je(P.tx,P.ty)*Math.PI,0)},!0,!0))}for(let O of L){let P=c&&["v","E","X","B"].includes(O.ch)?hh(O.ch,t.dungeonType):this._createPoiProp(O.ch);P.position.set(O.x,0,O.z),this.staticGroup.add(P)}if(h&&Jd(this.staticGroup,this.entityCache,t,i,r,(O,P)=>Qs(t,O,P,i,r,p)),c&&nf(this.staticGroup,this.entityCache,t,i,r,(O,P)=>Qs(t,O,P,i,r,p)),!c&&!h&&typeof window<"u"&&window.TerrainSystem){let O=window.TerrainSystem.getSectorEvents(t);for(let P of O){if(!P||!Qs(t,P.x,P.y,i,r,p)||P.type==="buried_cache"&&P.triggered)continue;let F=P.x-i/2+.5,G=P.y-r/2+.5,j=n[P.y]&&n[P.y][P.x]==="h"?.58:0;if(P.type==="radio_tower"){let ce=new ye,K=new w(new Q(.05,.14,2.2,6),new H({color:9741240,metalness:.4,roughness:.5,flatShading:!0}));K.position.y=1.1,K.castShadow=!0,ce.add(K);let oe=new w(new X(.6,.08,.14),new H({color:6583435,roughness:.6}));oe.position.y=1.65,ce.add(oe);let _e=P.triggered?3800852:2282478,Pe=new w(this._sharedGeo.beacon,new H({color:_e,emissive:_e,emissiveIntensity:1.4,roughness:.2}));Pe.position.y=2.3,ce.add(Pe),this.entityCache.towerLights.push({mesh:Pe,baseY:2.3,phase:P.x+P.y}),ce.position.set(F,j,G),this.staticGroup.add(ce)}else if(P.type==="buried_cache"){let ce=new ye,K=new w(this._sharedGeo.crate,new H({color:10576391,emissive:4333574,emissiveIntensity:.4,roughness:.8,flatShading:!0}));K.position.y=.2,K.rotation.y=.35,K.castShadow=!0,ce.add(K);let oe=new w(this._sharedGeo.beacon,new H({color:16436245,emissive:16436245,emissiveIntensity:1.1}));oe.scale.setScalar(.55),oe.position.y=.62,ce.add(oe),ce.position.set(F,j,G),this.staticGroup.add(ce)}}}if(!c)for(let O=0;O<U.length;O++){let P=U[O],F=new ye;if(P.flyer){let G=new w(new X(.06,.05,.09),new H({color:8702998,emissive:3800852,emissiveIntensity:1.1}));F.add(G)}else{let G=new w(new X(.11,.06,.14),new H({color:7421714,roughness:.5,metalness:.2,flatShading:!0}));F.add(G);let j=new w(new X(.09,.02,.05),new H({color:3800852,emissive:3800852,emissiveIntensity:.6}));j.position.z=-.09,F.add(j)}F.position.set(P.x,P.y,P.z),this.staticGroup.add(F),this.entityCache.ambientBugs.push({mesh:F,cx:P.x,cy:P.y,cz:P.z,flyer:P.flyer,phase:O*1.7})}}_createPoiProp(e){let t=new ye;if(e==="V"){let c=new w(new X(.95,.95,.95),new H({color:4674921,roughness:.65,metalness:.2,flatShading:!0}));c.position.y=.48,c.castShadow=!0,t.add(c);let l=new w(new Q(.38,.38,.14,10),new H({color:15381256,emissive:7421714,emissiveIntensity:.5,roughness:.4,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.5,.46),t.add(l);let h=new w(new X(.24,.08,.08),new H({color:3800852,emissive:3800852,emissiveIntensity:1.4}));return h.position.set(0,.92,.44),t.add(h),t}if(e==="X"||e==="B"){let c=e==="B"?16096779:9584654,l=new w(this._sharedGeo.crate,new H({color:c,roughness:.75,flatShading:!0}));return l.position.y=.22,l.castShadow=!0,t.add(l),t}if(e==="!"||e==="v"||e==="E"){let c=e==="E"?2282478:e==="v"?11032055:16436245,l=new w(this._sharedGeo.beacon,new H({color:c,emissive:c,emissiveIntensity:1,flatShading:!0}));return l.position.y=.55,t.add(l),t}if(e==="N"){let c=new w(new X(.84,.36,.54),new H({color:7877903,roughness:.85,flatShading:!0}));c.position.set(-.08,.3,-.08),c.castShadow=!0,t.add(c);let l=new w(new Q(.28,.28,.8,6,1,!1,0,Math.PI),new H({color:15197668,roughness:.9,flatShading:!0}));l.rotation.z=Math.PI/2,l.position.set(-.08,.48,-.08),l.castShadow=!0,t.add(l);for(let[u,f]of[[-.36,.2],[.2,.2],[-.36,-.36],[.2,-.36]]){let p=new w(new Q(.15,.15,.05,8),new H({color:4528643,roughness:.85}));p.rotation.x=Math.PI/2,p.position.set(u,.15,f),t.add(p)}let h=new w(new nt(.08,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.8}));h.position.set(.38,.54,.14),t.add(h);let d=un(14251782,4528643);return d.position.set(.32,0,.3),d.scale.setScalar(.86),t.add(d),hn("poi:caravan",t,{targetHeight:1.45,baseY:0}),t}let n=e==="O"?959977:e==="Z"?9741240:6583435,i=new w(new X(.86,.98,.86),new H({color:n,roughness:.78,flatShading:!0}));i.position.y=.49,i.castShadow=!0,t.add(i);let r=new H({color:16707722,emissive:16498468,emissiveIntensity:.9});for(let[c,l]of[[-.2,.44],[.2,.44],[-.2,-.44],[.2,-.44]]){let h=new w(new X(.16,.2,.04),r);h.position.set(c,.54,l),t.add(h)}let o=new w(new De(.68,.55,4),new H({color:3359061,roughness:.85,flatShading:!0}));o.rotation.y=Math.PI/4,o.position.y=1.24,o.castShadow=!0,t.add(o);let a=new w(this._sharedGeo.beacon,new H({color:16707722,emissive:16436245,emissiveIntensity:1.1}));return a.scale.setScalar(.5),a.position.y=1.66,t.add(a),t}_buildPlayerGroup(e){return Qn(e)}_buildCompanionGroup(e){return vi(e)}_buildMonsterGroup(e,t){return Wd(e,t)}_buildWandererGroup(e,t){return un(e,t)}_syncDynamicEntities(e){let t=e.state,n=e.MAP_W||50,i=e.MAP_H||50,r=t.currentMap||[],o=(t.dungeonLevel||0)>0,a=!!t.inCityHub,c=a?`city:${t.inCityHub}`:o?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",l=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[c]?window.ExploredCodec.decodeGrid(t.explored[c],n*i):null,h=[],d=[];for(let R=0;R<i;R++){let S=r[R];if(S)for(let L=0;L<n;L++){let U=S[L];U!=="M"&&U!=="W"||Qs(t,L,R,n,i,l)&&(U==="M"?h.push({x:L,y:R}):d.push({x:L,y:R}))}}let u=!a&&typeof e.radWolkenImSektor=="function"?e.radWolkenImSektor():!a&&Array.isArray(t.radClouds)?t.radClouds.filter(R=>R&&R.sektor&&t.sector&&R.sektor.x===t.sector.x&&R.sektor.y===t.sector.y):[],f=!!(!o&&!a&&t.camp&&t.camp.sector&&t.sector&&t.camp.sector.x===t.sector.x&&t.camp.sector.y===t.sector.y),p=t?.equip?.body?.id||t?.equip?.armor?.id||"",x=t?.equip?.head?.id||"",g=t?.equip?.weapon?.id||"",m=t?.companion?.id||"",y=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPosition=="function"?window.CoopSession.getPartnerPosition():null,M=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPing=="function"?window.CoopSession.getPartnerPing():null,_=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getMyPing=="function"?window.CoopSession.getMyPing():null,A=y&&Number.isInteger(y.x)?`${y.x},${y.y}`:"",T=`${M?`${M.x},${M.y}`:""}|${_?`${_.x},${_.y}`:""}`,E=`${p}|${x}|${g}|${m}|${A}|${T}|${f?`${t.camp.x},${t.camp.y}`:""}|M:${h.map(R=>`${R.x},${R.y}`).join(";")}|W:${d.map(R=>`${R.x},${R.y}`).join(";")}|C:${u.map(R=>`${R.x},${R.y},${R.radius}`).join(";")}`;if(E===this.lastDynamicSig&&this.playerGroup)return;if(this.lastDynamicSig=E,this._clearGroup(this.dynamicGroup),this.entityCache.radOrbs=[],this.entityCache.campFlames=[],this.entityCache.monsters=[],this.entityCache.coopPings=[],this.playerGroup=this._buildPlayerGroup(t),this.dynamicGroup.add(this.playerGroup),t.companion&&t.companion.id){let R=this._buildCompanionGroup(t.companion);this.dynamicGroup.add(R),this.entityCache.companions=[R]}else this.entityCache.companions=[];if(y&&Number.isInteger(y.x)&&Number.isInteger(y.y)){let R=un(440020,947344),S=new w(new it(.24,.025,6,16),new H({color:2282478,emissive:2282478,emissiveIntensity:1.6}));S.rotation.x=Math.PI/2,S.position.y=1.05,R.add(S);let L=this._getTileElevationY(r[y.y]&&r[y.y][y.x],o);R.position.set(y.x-n/2+.5,L,y.y-i/2+.5),this.dynamicGroup.add(R)}let v=[M&&Number.isInteger(M.x)&&Number.isInteger(M.y)?{ping:M,col:2282478}:null,_&&Number.isInteger(_.x)&&Number.isInteger(_.y)?{ping:_,col:16638023}:null].filter(Boolean);for(let R of v){let S=new ye,L=this._getTileElevationY(r[R.ping.y]&&r[R.ping.y][R.ping.x],o),U=new w(new en(.28,.42,20),new ke({color:R.col,side:xt,transparent:!0,opacity:.9}));U.rotation.x=-Math.PI/2,U.position.y=.04,S.add(U);let B=new w(new nt(.18,0),new H({color:R.col,emissive:R.col,emissiveIntensity:1.4,flatShading:!0}));B.position.y=.95,S.add(B),S.position.set(R.ping.x-n/2+.5,L,R.ping.y-i/2+.5),this.dynamicGroup.add(S),this.entityCache.coopPings.push({group:S,ring:U,beacon:B})}for(let R of h){let S=this._buildMonsterGroup(R.x,R.y),L=this._getTileElevationY(r[R.y]&&r[R.y][R.x],o);S.position.set(R.x-n/2+.5,L,R.y-i/2+.5),this.dynamicGroup.add(S),this.entityCache.monsters.push({group:S,baseY:L,x:R.x-n/2+.5,z:R.y-i/2+.5,phase:R.x*1.3+R.y})}for(let R of d){let S=this._buildWandererGroup(),L=this._getTileElevationY(r[R.y]&&r[R.y][R.x],o);S.position.set(R.x-n/2+.5,L,R.y-i/2+.5),this.dynamicGroup.add(S)}if(f){let R=new ye,S=new w(new De(.55,.65,4),new H({color:11817737,roughness:.85,flatShading:!0}));S.rotation.y=Math.PI/4,S.position.y=.33,S.castShadow=!0,R.add(S);let L=new w(new nt(.16,0),new H({color:16486972,emissive:16347926,emissiveIntensity:1.8}));L.position.set(.42,.22,.36),R.add(L),this.entityCache.campFlames.push(L);let U=this._getTileElevationY(r[t.camp.y]&&r[t.camp.y][t.camp.x],o),B=t.camp.x-n/2+.5,D=t.camp.y-i/2+.5;R.position.set(B,U,D),this.dynamicGroup.add(R),this.campLight&&(this.campLight.position.set(B+.42,U+.65,D+.36),this.campLight.intensity=2.4)}else this.campLight&&(this.campLight.intensity=0);for(let R of u){let S=Math.max(1.2,Number(R.radius)||2.5),L=new w(this._sharedGeo.orb,new H({color:8702998,emissive:3800852,emissiveIntensity:.75,transparent:!0,opacity:.26,roughness:.2,depthWrite:!1}));L.scale.set(S*1.5,S*.75,S*1.5),L.position.set(R.x-n/2+.5,.45,R.y-i/2+.5),this.dynamicGroup.add(L),this.entityCache.radOrbs.push({mesh:L,baseScale:S,phase:R.x+R.y})}}_syncWeatherParticles(e,t,n="wasteland",i=!1){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){this.entityCache.weatherPts&&(this._clearGroup(this.fxGroup),this.entityCache.weatherPts=null,this.entityCache.stepDust=[]);return}let o=e&&e.kind?e.kind:"clear";if(o==="clear"&&!i){let h=String(n||"").toLowerCase();h.includes("volcan")||h.includes("ash")||h.includes("glow")?o="ash":(h.includes("snow")||h.includes("frost")||h.includes("arctic")||h.includes("ice"))&&(o="snow")}let a=ds(this.qualityTier),c=Math.max(40,Math.round(180*a.particleScale));if(!this.entityCache.weatherPts||this.entityCache.weatherKind!==`${o}:${c}`){this._clearGroup(this.fxGroup),this.entityCache.stepDust=[];let h=new Float32Array(c*3);for(let p=0;p<c;p++)h[p*3]=(je(p,1)-.5)*46,h[p*3+1]=.6+je(p,2)*8.5,h[p*3+2]=(je(p,3)-.5)*46;let d=new Mt;typeof d.setAttribute=="function"&&d.setAttribute("position",new Ct(h,3));let u=new Ni({color:Pd(o),size:o==="rain"?.14:o==="snow"?.22:o==="ash"?.17:.2,transparent:!0,opacity:o==="clear"?.35:o==="snow"?.85:.78}),f=new ji(d,u);this.fxGroup.add(f),this.entityCache.weatherPts=f,this.entityCache.weatherKind=`${o}:${c}`}let l=this.entityCache.weatherPts;if(l&&l.geometry&&l.geometry.attributes&&l.geometry.attributes.position){let h=l.geometry.attributes.position.array,d=o==="rain"?.18:o==="radstorm"?.08:o==="snow"?.032:o==="ash"?.018:.02,u=o==="sandstorm"?.14:o==="radstorm"?.055:.015;for(let f=0;f<h.length;f+=3){let p=o==="snow"||o==="ash"?Math.sin(t*.002+f)*.018:0;h[f]+=u+p,h[f+1]-=d,h[f]>23&&(h[f]=-23),h[f]<-23&&(h[f]=23),h[f+1]<.3&&(h[f+1]=9)}l.geometry.attributes.position.needsUpdate=!0,(o==="clear"||o==="ash")&&(l.rotation.y=t*8e-5)}}_updateStepDust(e,t,n,i){if(!this.fxGroup)return;let r=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"));if(i&&r&&this.entityCache.stepDust.length<14){let o=new w(new Tn(.08,0),new ke({color:10741301,transparent:!0,opacity:.55}));o.position.set(e+(Math.random()-.5)*.25,t+.08,n+(Math.random()-.5)*.25),this.fxGroup.add(o),this.entityCache.stepDust.push({mesh:o,life:1})}for(let o=this.entityCache.stepDust.length-1;o>=0;o--){let a=this.entityCache.stepDust[o];a.life-=.06,a.mesh.position.y+=.014,a.mesh.scale.setScalar(1+(1-a.life)*.8),a.mesh.material&&(a.mesh.material.opacity=Math.max(0,a.life*.55)),a.life<=0&&(this.fxGroup.remove(a.mesh),this.entityCache.stepDust.splice(o,1))}}_updateAmbientSparks(e){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){for(let n of this.entityCache.ambientSparks)this.fxGroup.remove(n.mesh);this.entityCache.ambientSparks=[];return}if(this.entityCache.ambientSparks.length<18){if(this.entityCache.campFlames.length&&this.campLight&&this.campLight.intensity>0&&e%3===0){let n=new w(new nt(.045,0),new ke({color:16486972,transparent:!0,opacity:.9}));n.position.set(this.campLight.position.x+(Math.random()-.5)*.24,this.campLight.position.y-.25,this.campLight.position.z+(Math.random()-.5)*.24),this.fxGroup.add(n),this.entityCache.ambientSparks.push({mesh:n,life:1,vy:.032,drift:(Math.random()-.5)*.01})}else if(this.entityCache.radOrbs.length&&e%5===0){let n=this.entityCache.radOrbs[Math.floor(Math.random()*this.entityCache.radOrbs.length)];if(n&&n.mesh){let i=new w(new nt(.055,0),new ke({color:3800852,transparent:!0,opacity:.78})),r=n.baseScale*.75;i.position.set(n.mesh.position.x+(Math.random()-.5)*r,.28+Math.random()*.4,n.mesh.position.z+(Math.random()-.5)*r),this.fxGroup.add(i),this.entityCache.ambientSparks.push({mesh:i,life:1,vy:.018,drift:(Math.random()-.5)*.015})}}}for(let n=this.entityCache.ambientSparks.length-1;n>=0;n--){let i=this.entityCache.ambientSparks[n];i.life-=.035,i.mesh.position.y+=i.vy,i.mesh.position.x+=i.drift,i.mesh.rotation.y+=.08,i.mesh.material&&(i.mesh.material.opacity=Math.max(0,i.life*.85)),i.life<=0&&(this.fxGroup.remove(i.mesh),this.entityCache.ambientSparks.splice(n,1))}}_updateAtmosphere(e,t,n){let i=e.state,r=(i?.dungeonLevel||0)>0,o=r?ir(i?.dungeonType,i?.dungeonLevel):null,a=cs(i?.currentBiome),c=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("dayNightLighting")),l=typeof t=="number"?t:.5,h=0;if(r)h=.62;else if(c){let x=l*1440;x>=1200||x<360?h=.85:x>=360&&x<480?h=.85-(x-360)/120*.85:x>=1080&&x<1200&&(h=(x-1080)/120*.85)}let d=new Te(o?o.skyCol:a.skyDay),u=new Te(o?o.skyCol:a.skyNight),f=new Te(o?o.skyCol:a.skyDusk),p=h>.45?f.clone().lerp(u,(h-.45)/.4):d.clone().lerp(f,h/.45);if(!r&&n&&n.kind==="radstorm"?p.lerp(new Te(2046481),.5):!r&&n&&n.kind==="sandstorm"&&p.lerp(new Te(6046243),.45),this.scene&&(this.scene.background=p,this.scene.fog&&this.scene.fog.color.copy(p)),this.ambientLight&&(this.ambientLight.intensity=o?o.ambientInt:1.15-h*.72),this.sunLight&&(this.sunLight.intensity=o?o.sunInt:1.35-h*1.15,!r&&this.sunLight.position&&typeof this.sunLight.position.set=="function")){let x=(l-.5)*Math.PI*1.15;this.sunLight.position.set(Math.sin(x)*28,Math.max(12,Math.cos(x)*32),14)}this.flashlight&&(this.flashlight.intensity=r||h>.12?Math.max(.55,h)*4.4:0)}_drawMinimapRadar(e,t){if(!this.radarCtx||!this.radarCanvas||typeof e.drawSectorRadar!="function")return;let n=this.radarCtx;n.clearRect(0,0,this.radarCanvas.width,this.radarCanvas.height);let i=700,r=(this.radarCanvas.width||76)/76,o=e._lastRadarRect;n.save(),r!==1&&typeof n.scale=="function"&&n.scale(r,r),n.translate(-(i-76-14),-36);try{e.drawSectorRadar(n,i,400,t,{cameraYaw:this.orbit.yaw})}catch{}n.restore(),e._lastRadarRect=o}_syncPathPreview(e,t){if(!this.pathGroup)return;let n=e&&e.state;if(!n||!n.currentMap||!n.player)return;let i=e.MAP_W||50,r=e.MAP_H||50,o=n.currentMap,a=(n.dungeonLevel||0)>0,c=typeof window<"u"&&Array.isArray(window.__pipMapPath)&&window.__pipMapPath.length>0?window.__pipMapPath:null,l=c,h=!!c;if(!l&&this._hoverPathTile&&!n.inDialog&&typeof UI<"u"&&typeof UI._findSectorPath=="function"&&(this._hoverPathTile.x!==n.player.x||this._hoverPathTile.y!==n.player.y)){let u=UI._findSectorPath(n.player.x,n.player.y,this._hoverPathTile.x,this._hoverPathTile.y);Array.isArray(u)&&u.length>0&&u.length<=42&&(l=u)}let d=l?`${h?"A":"H"}:${n.player.x},${n.player.y}>${l.map(u=>`${u.x},${u.y}`).join(";")}`:"";if(d!==this._lastPathSig&&(this._lastPathSig=d,this._clearGroup(this.pathGroup),l&&l.length>0)){let u=h?3800852:2282478,f=new ke({color:u,transparent:!0,opacity:h?.9:.65}),p=new nt(h?.11:.085,0);for(let x=0;x<l.length;x++){let g=l[x],m=o[g.y],y=m?m[g.x]:".",M=this._getTileElevationY(y,a)+.18,_=g.x-i/2+.5,A=g.y-r/2+.5,T=new w(p,f);T.position.set(_,M,A),T.userData.baseY=M,T.userData.stepIdx=x,this.pathGroup.add(T)}}if(this.pathGroup.children.length>0)for(let u of this.pathGroup.children){let f=u.userData.stepIdx||0,p=u.userData.baseY??.18;u.position.y=p+Math.sin(t*.008-f*.45)*.04,u.rotation.y=t*.003+f*.3}}sync(e,t,n,i){if(!this.isMounted()||!this.renderer||!this.scene||!this.camera)return!1;let r=e.state;if(!r||!r.currentMap||!r.player)return!1;let o=Date.now(),a=this._computeStaticSignature(e);a!==this.lastStaticSig&&(this.lastStaticSig=a,this._buildStaticTerrain(e)),this._syncDynamicEntities(e),this._syncPathPreview(e,o),this._syncWeatherParticles(i,o,r.currentBiome,(r.dungeonLevel||0)>0),this._updateAtmosphere(e,n,i);let c=e.MAP_W||50,l=e.MAP_H||50,h=r.currentMap,d=(r.dungeonLevel||0)>0,u=t&&typeof t.x=="number"?t.x:r.player.x,f=t&&typeof t.y=="number"?t.y:r.player.y,p=u-c/2+.5,x=f-l/2+.5,g=Math.max(0,Math.min(c-1,Math.round(u))),m=Math.max(0,Math.min(l-1,Math.round(f))),y=h[m]?h[m][g]:".",M=this._getTileElevationY(y,d),_=Math.abs(u-r.player.x)>.02||Math.abs(f-r.player.y)>.02||this.lastPlayerPos.x!==null&&(Math.abs(this.lastPlayerPos.x-u)>.03||Math.abs(this.lastPlayerPos.y-f)>.03);if(this.lastPlayerPos.x=u,this.lastPlayerPos.y=f,this._updateStepDust(p,M,x,_),this._updateAmbientSparks(o),this.targetPulseRing){let I=this.targetPulseState;if(I&&o<I.until&&Math.abs(I.x-r.player.x)+Math.abs(I.y-r.player.y)>0){let k=h[I.y],q=k&&k[I.x],O=this._getTileElevationY(q,d)+.08;this.targetPulseRing.position.set(I.x-c/2+.5,O,I.y-l/2+.5);let P=Math.max(0,(I.until-o)/2e3),F=.8+Math.sin(o*.015)*.25;this.targetPulseRing.scale.set(F,F,1),this.targetPulseRing.material&&(this.targetPulseRing.material.opacity=.35+P*.55),this.targetPulseRing.visible=!0}else this.targetPulseRing.visible=!1,I&&(o>=I.until||I.x===r.player.x&&I.y===r.player.y)&&(this.targetPulseState=null)}if(this.wadeRing)if(y==="~"&&!d){this.wadeRing.visible=!0,this.wadeRing.position.set(p,-.05,x);let I=1+Math.sin(o*.008)*.16;this.wadeRing.scale.set(I,I,1)}else this.wadeRing.visible=!1;if(this.navArrowGroup){let I=typeof Navigation<"u"&&typeof Navigation.richtung=="function"?Navigation.richtung():null,k=typeof Navigation<"u"&&typeof Navigation.angekommen=="function"?Navigation.angekommen():!1;if(I&&!k){let q=I.grad*Math.PI/180,O=Math.sin(q),P=-Math.cos(q);this.navArrowGroup.visible=!0,this.navArrowGroup.position.set(p+O*.95,M+.3+Math.sin(o*.006)*.04,x+P*.95),this.navArrowGroup.rotation.y=-q}else this.navArrowGroup.visible=!1}(this._lastNavYaw===null||Math.abs(this._lastNavYaw-this.orbit.yaw)>.025)&&(this._lastNavYaw=this.orbit.yaw,typeof Navigation<"u"&&typeof Navigation.aktualisiere=="function"&&Navigation.aktualisiere());let A=_?Math.abs(Math.sin(o*.015))*.07:Math.sin(o*.003)*.015;if(this.playerGroup&&(this.playerGroup.position.set(p,M+A,x),this.playerGroup.rotation.y=-(r.player.rot||0),this.playerGroup.userData.legL&&this.playerGroup.userData.legR)){let I=_?Math.sin(o*.02)*.55:0;this.playerGroup.userData.legL.rotation.x=I,this.playerGroup.userData.legR.rotation.x=-I}if(this.entityCache.companions.length){let I=this.entityCache.companions[0],k=I.userData.isBot?Math.sin(o*.005)*.08:0;I.position.set(p-.55,M+k,x+.45),I.rotation.y=-(r.player.rot||0),I.userData.tail&&(I.userData.tail.rotation.y=Math.sin(o*.016)*.45)}if(this.flashlight&&this.flashTarget){let I=r.player.rot||0;this.flashlight.position.set(p,M+.9,x),this.flashTarget.position.set(p+Math.sin(I)*6,M,x-Math.cos(I)*6),this.flashTarget.updateMatrixWorld()}if(this.waterMesh&&this.entityCache.animatedWaterBase.length){let I=new ut;for(let k of this.entityCache.animatedWaterBase){let q=Math.sin(o*.0028+k.x*.7+k.z*.5)*.035;I.position.set(k.x,k.baseY+q,k.z),I.scale.set(1,1,1),I.updateMatrix(),this.waterMesh.setMatrixAt(k.i,I.matrix)}this.waterMesh.instanceMatrix.needsUpdate=!0}for(let I of this.entityCache.towerLights)I.mesh.rotation.y=o*.002+I.phase,I.mesh.position.y=I.baseY+Math.sin(o*.004+I.phase)*.06;for(let I of this.entityCache.radOrbs){let k=1+Math.sin(o*.0025+I.phase)*.08;I.mesh.scale.set(I.baseScale*1.5*k,I.baseScale*.75*k,I.baseScale*1.5*k),I.mesh.rotation.y=o*5e-4}for(let I of this.entityCache.campFlames)I.scale.setScalar(.85+Math.sin(o*.015)*.25),I.rotation.y=o*.004;this.campLight&&this.campLight.intensity>0&&(this.campLight.intensity=2.1+Math.sin(o*.018)*.45);for(let I of this.entityCache.monsters){let k=p-I.x,q=x-I.z,O=k*k+q*q,P=O<20.25,F=P?.065:.035,G=P?.0085:.0038;if(I.group.position.y=I.baseY+Math.abs(Math.sin(o*G+I.phase))*F,O<64?I.group.rotation.y=Math.atan2(-k,-q):I.group.rotation.y=Math.sin(o*8e-4+I.phase)*.55,I.group.userData.wingL&&I.group.userData.wingR){let j=Math.sin(o*(P?.035:.022)+I.phase)*.45;I.group.userData.wingL.rotation.z=j,I.group.userData.wingR.rotation.z=-j}}for(let I of this.entityCache.ambientBugs){let k=o*.003+I.phase,q=I.flyer?.35:.22,O=I.cx+Math.cos(k)*q,P=I.cz+Math.sin(k*1.3)*q,F=I.cy+(I.flyer?Math.sin(k*3.1)*.14:0);I.mesh.position.set(O,F,P),I.mesh.rotation.y=-k}if(this.entityCache.cityRings){for(let I of this.entityCache.cityRings)if(I.gem&&(I.gem.rotation.y=o*.0025+I.phase,I.gem.position.y=I.baseY+Math.sin(o*.004+I.phase)*.1),I.ring){let k=1+Math.sin(o*.0045+I.phase)*.12;I.ring.scale.set(k,k,1)}}if(this.entityCache.cityRadars)for(let I of this.entityCache.cityRadars)I.rotation.y=o*.0011;if(this.entityCache.dungeonPulses)for(let I of this.entityCache.dungeonPulses){let k=.92+Math.sin(o*.0045+I.phase)*.14;I.mesh.scale.y=(I.mesh.geometry?.type==="OctahedronGeometry"?1.55:1)*k,I.mesh.rotation.y=o*.0015+I.phase}if(this.entityCache.dungeonFlames)for(let I of this.entityCache.dungeonFlames)I.mesh.scale.setScalar(.85+Math.sin(o*.016+I.phase)*.25),I.mesh.rotation.y=o*.005;if(this.entityCache.coopPings&&this.entityCache.coopPings.length)for(let I=0;I<this.entityCache.coopPings.length;I++){let k=this.entityCache.coopPings[I],q=1+Math.sin(o*.0055+I)*.18;k.ring&&k.ring.scale.set(q,q,1),k.beacon&&(k.beacon.rotation.y=o*.003,k.beacon.position.y=.95+Math.sin(o*.006+I)*.14)}let T=!!(this.dialogCam.active||r.inDialog&&r.view==="map"&&r._encounterTarget),E=p,v=x,R=this.orbit.yaw,S=this.orbit.pitch,L=this.orbit.distance;if(T){let I=this.dialogCam.targetTx!==null&&this.dialogCam.targetTy!==null?{x:this.dialogCam.targetTx,y:this.dialogCam.targetTy}:r._encounterTarget;if(I&&typeof I.x=="number"&&typeof I.y=="number"){let k=I.x-c/2+.5,q=I.y-l/2+.5;E=(p+k)*.5,v=(x+q)*.5;let O=k-p,P=q-x;O*O+P*P>.01&&(R=Math.atan2(-O,-P)+.55)}this.dialogCam.blend=Math.min(1,this.dialogCam.blend+.12),S=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,L=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend}else this.dialogCam.blend=Math.max(0,this.dialogCam.blend-.12),this.dialogCam.blend>.01&&(S=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,L=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend);this.orbit.targetX+=(E-this.orbit.targetX)*.16,this.orbit.targetZ+=(v-this.orbit.targetZ)*.16;let U=T?this.orbit.yaw+(R-this.orbit.yaw)*this.dialogCam.blend*.35:this.orbit.yaw,B=Math.cos(S)*L,D=Math.sin(S)*L;return this.camera.position.set(this.orbit.targetX+Math.sin(U)*B,M+D,this.orbit.targetZ+Math.cos(U)*B),this.camera.lookAt(this.orbit.targetX,M+(T?.52:.35),this.orbit.targetZ),this.renderer.render(this.scene,this.camera),this._drawMinimapRadar(e,o),!0}focusEncounter(e,t){return this.dialogCam.active=!0,this.dialogCam.targetTx=Number.isFinite(e)?e:null,this.dialogCam.targetTy=Number.isFinite(t)?t:null,!0}clearEncounterFocus(){return this.dialogCam.active=!1,this.dialogCam.targetTx=null,this.dialogCam.targetTy=null,!0}mountWorldMap(){if(typeof document>"u")return!1;let e=document.querySelector(".worldmap-stage");if(!e)return!1;if(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement===e)return this.holo.container.classList.remove("hidden"),this.resizeWorldMap(),!0;this.unmountWorldMap();let t=document.createElement("div");t.id="worldmap-holo-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none bg-[#020a04]";let n;try{n=new Fi({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(p){throw new Error("WorldMap WebGL init failed: "+(p&&p.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.outputColorSpace=gt,n.domElement.id="worldmap-holo-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("div");i.id="worldmap-holo-tooltip",i.className="hidden absolute top-11 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/85 border border-yellow-400/75 rounded text-[11px] font-mono text-yellow-200 pointer-events-none whitespace-nowrap",t.appendChild(i);let r=document.createElement("div");r.className="hidden sm:flex items-center gap-2 absolute bottom-2 right-3 z-10 px-2.5 py-0.5 bg-black/80 border border-cyan-700/70 rounded text-[11px] font-mono text-cyan-300 pointer-events-none",r.textContent="3D-HOLOGRAMM · Ziehen: Drehen · Scrollen: Zoom · Klick: Ziel",t.appendChild(r),e.insertBefore(t,e.querySelector(".worldmap-hud-tl"));let o=new On;o.background=new Te(133637),o.fog=new hi(133637,.011);let a=new _t(42,1,.5,220),c=new Xn(8843180,339478,1.1);o.add(c);let l=new ln(14482663,1.25);l.position.set(-22,32,-18),o.add(l);let h=new ye,d=new ye,u=new ye;h.add(d),h.add(u),o.add(h);let f=new w(new en(1.1,1.38,4),new ke({color:16436245,side:xt}));return f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.visible=!1,o.add(f),this.holo.container=t,this.holo.renderer=n,this.holo.scene=o,this.holo.camera=a,this.holo.rootGroup=h,this.holo.terrainGroup=d,this.holo.markerGroup=u,this.holo.hoverRing=f,this.holo.tooltipEl=i,this.holo.lastSig="",this.holo.mounted=!0,this._bindWorldMapInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.holo.boundResize),this.resizeWorldMap(),this.centerWorldMapOnPlayer(),this._startWorldMapLoop(),!0}unmountWorldMap(){if(this.holo.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.holo.rafId),this.holo.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.holo.boundResize),this.holo.mounted=!1,this.holo.pointer.active.clear(),this.holo.pointer.down=!1,this.holo.pointer.dragging=!1,this.holo.renderer){try{this.holo.renderer.dispose()}catch{}this.holo.renderer=null}this.holo.container&&this.holo.container.id==="worldmap-holo-stage"&&this.holo.container.parentElement&&this.holo.container.parentElement.removeChild(this.holo.container),this.holo.container=null,this.holo.scene=null,this.holo.camera=null,this.holo.terrainGroup=null,this.holo.markerGroup=null,this.holo.tooltipEl=null,this.holo.terrainMesh=null,this.holo.playerBeacon=null,this.holo.caravanPin=null,this.holo.poiMeshes=[],this.holo.radCloudMeshes=[],this.holo.weatherBands=[],this.holo.lastSig=""}resizeWorldMap(){let e=this.holo;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||800,n=e.container.clientHeight||600;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}zoomWorldMap(e){let t=Number(e)||1;return this.holo.orbit.distance=Math.max(12,Math.min(58,this.holo.orbit.distance/t)),this.holo.orbit.distance}centerWorldMapOnPlayer(){let e=typeof Game<"u"&&Game.state&&Game.state.sector?Game.state.sector:{x:4,y:4},t=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.x:25,n=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.y:25,i=typeof Game<"u"&&Game.WORLD_W?Game.WORLD_W:10,r=typeof Game<"u"&&Game.WORLD_H?Game.WORLD_H:10,o=typeof Game<"u"&&Game.MAP_W?Game.MAP_W:50,a=typeof Game<"u"&&Game.MAP_H?Game.MAP_H:50,c=3;this.holo.orbit.targetX=(e.x+t/o-i/2)*c,this.holo.orbit.targetZ=(e.y+n/a-r/2)*c,this.holo.orbit.distance=28}_screenToWorldSector(e,t){let n=this.holo;if(!n.renderer||!n.camera||typeof Game>"u")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new Be((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),n.terrainMesh&&typeof this.raycaster.intersectObject=="function"){let d=this.raycaster.intersectObject(n.terrainMesh,!1);if(d&&d.length>0){let u=d[0].point,f=Game.WORLD_W||10,p=Game.WORLD_H||10,x=Math.floor(u.x/3+f/2),g=Math.floor(u.z/3+p/2);if(x>=0&&x<f&&g>=0&&g<p)return{sx:x,sy:g,point:u}}}let o=new W;if(!this.raycaster.ray.intersectPlane(this.groundPlane,o))return null;let a=Game.WORLD_W||10,c=Game.WORLD_H||10,l=Math.floor(o.x/3+a/2),h=Math.floor(o.z/3+c/2);return l<0||l>=a||h<0||h>=c?null:{sx:l,sy:h,point:o}}_bindWorldMapInput(e){let t=this.holo;e.addEventListener("wheel",i=>{this.isWorldMapMounted()&&(i.preventDefault(),this.zoomWorldMap(i.deltaY<0?1.15:.87))},{passive:!1}),e.addEventListener("pointerdown",i=>{if(!(!this.isWorldMapMounted()||i.button===2)){if(t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let r=[...t.pointer.active.values()];t.pointer.pinchDist=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y),t.pointer.dragging=!0;return}t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY}}),e.addEventListener("pointermove",i=>{if(!this.isWorldMapMounted())return;if(t.pointer.active.has(i.pointerId)&&t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let l=[...t.pointer.active.values()],h=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);if(t.pointer.pinchDist>0){let d=h>t.pointer.pinchDist?1.04:.96;Math.abs(h-t.pointer.pinchDist)>1.5&&this.zoomWorldMap(d)}t.pointer.pinchDist=h,t.pointer.dragging=!0;return}if(t.pointer.down){let l=i.clientX-t.pointer.lastX,h=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.dragging&&(t.orbit.yaw-=l*.008,t.orbit.pitch=Math.max(.28,Math.min(1.38,t.orbit.pitch+h*.006))),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY;return}let r=this._screenToWorldSector(i.clientX,i.clientY);if(!r||!t.hoverRing){t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden");return}let o=Game.WORLD_W||10,a=Game.WORLD_H||10,c=r.point?r.point.y:.4;if(t.hoverRing.position.set((r.sx+.5-o/2)*3,Math.max(.25,c+.2),(r.sy+.5-a/2)*3),t.hoverRing.visible=!0,t.tooltipEl){let l=typeof window<"u"&&window.WorldGen?window.WorldGen:null,h=l&&typeof l.getSectorBiome=="function"?l.getSectorBiome(r.sx,r.sy):"wasteland",d=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(r.sx,r.sy):null,u=Math.max(0,Math.round(c*180));t.tooltipEl.textContent=`[${r.sx}, ${r.sy}] · ${d?d.name:h.toUpperCase()} · ${u} m`,t.tooltipEl.classList.remove("hidden")}});let n=i=>{if(t.pointer.active.delete(i.pointerId),t.pointer.active.size>0){t.pointer.pinchDist=0;return}if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,!r&&i.type==="pointerup"){let o=this._screenToWorldSector(i.clientX,i.clientY);if(!o)return;let a=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(o.sx,o.sy):null;a&&typeof UI<"u"&&typeof UI.promptWorldPoiNavigation=="function"?UI.promptWorldPoiNavigation(a):typeof Navigation<"u"&&typeof Navigation.bestaetigungZeigen=="function"&&(Navigation.marker={x:o.sx,y:o.sy},Navigation.bestaetigungZeigen())}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.active.clear(),t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden")})}_buildWorldMapRelief(e,t){let n=this.holo;this._clearGroup(n.terrainGroup),this._clearGroup(n.markerGroup),n.poiMeshes=[],n.radCloudMeshes=[],n.weatherBands=[],n.playerBeacon=null,n.caravanPin=null;let i=t.state,r=t.WORLD_W||10,o=t.WORLD_H||10,a=t.MAP_W||50,c=t.MAP_H||50,l=r*a,h=o*c,d=100,u=r*3,f=typeof window<"u"&&window.WorldGen?window.WorldGen:null,p=new Qi(u,u,d,d);p.rotateX(-Math.PI/2);let x=p.attributes.position,g=x.count,m=new Float32Array(g*3),y=new Te;for(let U=0;U<g;U++){let B=x.getX(U),D=x.getZ(U),I=B/u+.5,k=D/u+.5,q=Math.max(0,Math.min(l-1,Math.floor(I*l))),O=Math.max(0,Math.min(h-1,Math.floor(k*h))),P=Math.max(0,Math.min(r-1,Math.floor(q/a))),F=Math.max(0,Math.min(o-1,Math.floor(O/c))),G=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(q,O):.35,j=!!(f&&typeof f.isGlobalRiver=="function"&&f.isGlobalRiver(q,O)),ce=j?-.35:Math.pow(Math.max(0,G),1.45)*4.6;x.setY(U,ce);let K=`s:${P},${F}`,oe=!!(i.explored&&i.explored[K]);if(j)y.setHex(oe?959977:805486);else if(oe)if(G>.72)y.setHex(14870768);else if(G>.58)y.setHex(8702998);else{let _e=f&&typeof f.getSectorBiome=="function"?f.getSectorBiome(P,F):"wasteland",Pe=cs(_e);y.setHex(Pe.hill)}else{let _e=.16+G*.55;y.setRGB(.03,_e,.08+G*.12)}m[U*3]=y.r,m[U*3+1]=y.g,m[U*3+2]=y.b}typeof p.setAttribute=="function"&&p.setAttribute("color",new Ct(m,3)),p.computeVertexNormals();let M=new H({vertexColors:!0,roughness:.72,metalness:.12,flatShading:!0}),_=new w(p,M);n.terrainMesh=_,n.terrainGroup.add(_);let A=new ke({color:3800852,wireframe:!0,transparent:!0,opacity:.14}),T=new w(p,A);T.position.y=.02,n.terrainGroup.add(T);let E=new w(new X(u+.8,.7,u+.8),new H({color:339478,emissive:413243,emissiveIntensity:.35,roughness:.8}));E.position.y=-.75,n.terrainGroup.add(E);let v=new Hr(u,r,3800852,1332013);v.position.y=.04,v.material.transparent=!0,v.material.opacity=.25,n.terrainGroup.add(v);let R=(U,B,D=.5,I=.5)=>{let k=Math.max(0,Math.min(l-1,Math.floor((U+D)*a))),q=Math.max(0,Math.min(h-1,Math.floor((B+I)*c))),O=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(k,q):.35,P=Math.pow(Math.max(0,O),1.45)*4.6;return new W((U+D-r/2)*3,P,(B+I-o/2)*3)};if(i.sector&&i.player){let U=R(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),B=new ye,D=new w(new Q(.08,.08,3.2,6),new ke({color:3800852,transparent:!0,opacity:.55}));D.position.y=1.6,B.add(D);let I=new w(new nt(.42,0),new H({color:3800852,emissive:3800852,emissiveIntensity:1.6}));I.position.y=3.2,B.add(I),B.position.copy(U),n.markerGroup.add(B),n.playerBeacon=I}if(e&&typeof e.collectWorldPois=="function"){let U=e.collectWorldPois();for(let B of U){if(B.isSectorHint)continue;let D=R(B.x,B.y,.5,.5),I=B.type==="VAULT"?3718648:B.type==="CAMP"?16486972:16436245,k=new w(new nt(.35,0),new H({color:I,emissive:I,emissiveIntensity:1.3}));k.position.set(D.x,D.y+1.1,D.z),n.markerGroup.add(k);let q=new w(new Q(.04,.04,1,5),new ke({color:I,transparent:!0,opacity:.7}));q.position.set(D.x,D.y+.5,D.z),n.markerGroup.add(q),n.poiMeshes.push({mesh:k,baseY:D.y+1.1})}}if(f&&typeof f.getCaravanRoute=="function"){let U=f.getCaravanRoute();if(Array.isArray(U)&&U.length>1){let B=U.map(k=>{let q=R(k.x,k.y,.5,.5);return q.y+=.35,q}),D=new Mt().setFromPoints(B),I=new zn(D,new Gn({color:16638023,transparent:!0,opacity:.65}));n.markerGroup.add(I)}if(typeof f.getActiveCaravanSector=="function"){let B=f.getActiveCaravanSector(i.worldMinutes||0);if(B){let D=R(B.x,B.y,.5,.5),I=new w(new nt(.32,0),new H({color:16638023,emissive:15381256,emissiveIntensity:1.5}));I.position.set(D.x,D.y+.85,D.z),n.markerGroup.add(I),n.caravanPin=I}}}let S=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null;if(S&&i.sector){let U=R(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),B=R(S.x,S.y,.5,.5);U.y+=.45,B.y+=.45;let D=new Mt().setFromPoints([U,B]);n.markerGroup.add(new zn(D,new Gn({color:2282478})));let I=new W().subVectors(B,U);if(I.length()>.25){let q=new w(new De(.28,.72,6),new H({color:2282478,emissive:2282478,emissiveIntensity:1.4})),O=new W().lerpVectors(U,B,.78);q.position.copy(O),q.quaternion.setFromUnitVectors(new W(0,1,0),I.normalize()),n.markerGroup.add(q)}let k=new w(new en(.65,.9,16),new ke({color:2282478,side:xt}));k.rotation.x=-Math.PI/2,k.position.set(B.x,B.y+.1,B.z),n.markerGroup.add(k)}if(Array.isArray(i.radClouds)&&i.radClouds.length>0){let U=new H({color:8702998,emissive:3800852,emissiveIntensity:.9,transparent:!0,opacity:.42,depthWrite:!1});for(let B of i.radClouds){if(!B||!B.sektor)continue;let D=R(B.sektor.x,B.sektor.y,(B.x||25)/a,(B.y||25)/c),I=Math.max(.32,Math.min(1.1,(Number(B.radius)||2.5)*.16)),k=new w(new Oe(I,10,8),U);k.scale.set(1.25,.55,1.25),k.position.set(D.x,D.y+.55,D.z),n.markerGroup.add(k),n.radCloudMeshes.push({mesh:k,baseScale:1,phase:(B.x||0)+(B.y||0)})}}let L=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(i):null;if(L&&L.kind&&L.kind!=="clear"){let U=L.kind==="radstorm"?8702998:L.kind==="rain"?3718648:14251782,B=new ke({color:U,transparent:!0,opacity:.24,depthWrite:!1});for(let D=0;D<4;D++){let I=new w(new X(u*.46,.22,u*.16),B),k=(D-1.5)*(u*.22);I.position.set((D-1.5)*4.5,5.1+D%2*.55,k),I.rotation.y=-.32,n.markerGroup.add(I),n.weatherBands.push({mesh:I,span:u*.52,speed:.0022+D*4e-4,offset:D*5.2})}}}_startWorldMapLoop(){let e=this.holo,t=()=>{if(!this.isWorldMapMounted()){e.rafId=null;return}this.renderWorldMapFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderWorldMapFrame(){let e=this.holo;if(!this.isWorldMapMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();e.playerBeacon&&(e.playerBeacon.rotation.y=t*.0025,e.playerBeacon.position.y=3.2+Math.sin(t*.004)*.18),e.caravanPin&&(e.caravanPin.rotation.y=-t*.003);for(let r=0;r<e.poiMeshes.length;r++){let o=e.poiMeshes[r];o.mesh.rotation.y=t*.0018+r,o.mesh.position.y=o.baseY+Math.sin(t*.003+r)*.08}for(let r of e.radCloudMeshes){let o=1+Math.sin(t*.0035+r.phase)*.16;r.mesh.scale.set(1.25*o,.55*o,1.25*o),r.mesh.rotation.y=t*8e-4}for(let r of e.weatherBands){let o=r.span||15;r.mesh.position.x=(t*r.speed+r.offset)%(o*2)-o}let n=Math.cos(e.orbit.pitch)*e.orbit.distance,i=Math.sin(e.orbit.pitch)*e.orbit.distance;return e.camera.position.set(e.orbit.targetX+Math.sin(e.orbit.yaw)*n,i,e.orbit.targetZ+Math.cos(e.orbit.yaw)*n),e.camera.lookAt(e.orbit.targetX,.8,e.orbit.targetZ),e.renderer.render(e.scene,e.camera),!0}syncWorldMap(e,t){if(!this.isWorldMapMounted()||!t||!t.state)return!1;let n=t.state,i=typeof window<"u"&&window.WorldGen&&Number.isFinite(Number(window.WorldGen._seed))?Number(window.WorldGen._seed):n.worldSeed||1,r=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null,o=r?`${r.x},${r.y}`:"",a=n.explored?Object.keys(n.explored).length:0,c=typeof window<"u"&&window.WorldGen&&typeof window.WorldGen.getActiveCaravanSector=="function"?window.WorldGen.getActiveCaravanSector(n.worldMinutes||0):null,l=c?`${c.x},${c.y}`:"",h=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(n):null,d=h&&h.kind||"clear",u=Array.isArray(n.radClouds)?n.radClouds.length:0,f=`${i}|${n.sector?.x},${n.sector?.y}|${n.player?.x},${n.player?.y}|${a}|${o}|${l}|${d}|${u}`;return f!==this.holo.lastSig&&(this.holo.lastSig=f,this._buildWorldMapRelief(e,t)),this.renderWorldMapFrame()}mountVats(e){if(typeof document>"u")return!1;let t=document.querySelector(".vats-monster-frame");if(!t)return!1;if(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement===t)return this.vats.container.classList.remove("hidden"),this.resizeVats(),this.syncVatsEnemy(e),!0;this.unmountVats();let n=document.createElement("div");n.id="vats-3d-stage",n.className="absolute inset-0 z-[12] overflow-hidden";let i=ds(this.qualityTier),r;try{r=new Fi({antialias:i.tier!=="low",powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!0})}catch(B){throw new Error("VATS WebGL init failed: "+(B&&B.message))}r.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pixelRatioCap)),r.shadowMap.enabled=i.shadowsEnabled,r.shadowMap.type=qn,r.outputColorSpace=gt,r.domElement.id="vats-3d-canvas",r.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(r.domElement),t.insertBefore(n,t.querySelector("#vats-status-overlay")||null);let o=document.getElementById("enemy-img");o&&o.classList.add("opacity-0");let a=typeof Game<"u"&&Game.state&&Game.state.currentBiome?Game.state.currentBiome:"wasteland",c=cs(a),l=new On,h=new _t(40,1,.2,40),d=new Xn(14482663,339478,1.25);l.add(d);let u=new ln(16776171,1.55);u.position.set(-2.6,4.8,3.2),u.castShadow=i.shadowsEnabled,u.shadow.mapSize.width=i.shadowSize,u.shadow.mapSize.height=i.shadowSize,u.shadow.camera.near=.5,u.shadow.camera.far=15,u.shadow.bias=-.001,l.add(u);let f=new ln(3800852,1.05);f.position.set(2.8,2.2,-2.6),l.add(f);let p=new Pt(2282478,.65,5);p.position.set(0,-.5,1.6),l.add(p);let x=new ye,g=new w(new Q(1.75,1.95,.14,24),new H({color:c.plinth,roughness:.9,flatShading:!0}));g.position.y=-.98,g.receiveShadow=!0,x.add(g);let m=new w(new Q(.84,.98,.16,16),new H({color:413243,emissive:339478,emissiveIntensity:.55,roughness:.45,metalness:.25,flatShading:!0}));m.position.y=-.84,m.receiveShadow=!0,x.add(m);let y=new w(new en(.88,1.04,32),new ke({color:3800852,side:xt,transparent:!0,opacity:.52}));y.rotation.x=-Math.PI/2,y.position.y=-.75,x.add(y);let M=new w(new en(1.36,1.42,32),new ke({color:2282478,side:xt,transparent:!0,opacity:.3}));M.rotation.x=-Math.PI/2,M.position.y=-.89,x.add(M);let _=new Q(.03,.05,.24,6),A=new H({color:3359061,metalness:.4,roughness:.5}),T=new H({color:3800852,emissive:3800852,emissiveIntensity:1.4});for(let B=0;B<4;B++){let D=B*Math.PI/2+Math.PI/4,I=Math.cos(D)*1.48,k=Math.sin(D)*1.48,q=new w(_,A);q.position.set(I,-.79,k),x.add(q);let O=new w(new nt(.04,0),T);O.position.set(I,-.64,k),x.add(O)}let E=new H({color:c.rock,roughness:.88,flatShading:!0});for(let[B,D,I]of[[-1.35,-.85,.24],[1.28,-.95,.28],[.95,-1.32,.19],[-1.05,-1.25,.2]]){let k=new w(new Tn(I,0),E);k.position.set(B,-.86+I*.45,D),k.rotation.set(B,D,.4),k.receiveShadow=!0,k.castShadow=!0,x.add(k)}let v=new w(new it(.24,.016,6,20),new ke({color:16436245,transparent:!0,opacity:.9}));v.visible=!1,x.add(v);let R=new w(new it(.68,.012,6,32),new ke({color:2282478,transparent:!0,opacity:.48}));R.rotation.x=Math.PI/2,R.position.y=-.35,x.add(R);let S=new w(new en(.32,.44,24),new ke({color:2282478,side:xt,transparent:!0,opacity:.65}));S.rotation.x=-Math.PI/2,S.position.set(-.92,-.82,1.05),x.add(S);let L=new w(new it(.42,.025,6,24),new ke({color:3800852,transparent:!0,opacity:.85}));L.rotation.x=Math.PI/2,L.position.set(-.92,-.78,1.05),L.visible=!1,x.add(L),l.add(x);let U=new ye;return l.add(U),this.vats.container=n,this.vats.renderer=r,this.vats.scene=l,this.vats.camera=h,this.vats.sunLight=u,this.vats.stageGroup=x,this.vats.ringMesh=y,this.vats.playerRingMesh=S,this.vats.healRingMesh=L,this.vats.scanRing=R,this.vats.targetBracket=v,this.vats.beamGroup=U,this.vats.camKick=0,this.vats.enemySig="",this.vats.duelPlayerSig="",this.vats.playerAction=null,this.vats.enemyAttackUntil=0,this.vats.playerHealUntil=0,this.vats.mounted=!0,this._bindVatsInput(r.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.vats.boundResize),this.resizeVats(),this.syncVatsPlayer(),e&&this.syncVatsEnemy(e),this.setVatsCameraMode(this.vats.cameraMode||"duel"),this._startVatsLoop(),!0}unmountVats(){if(this.vats.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.vats.rafId),this.vats.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.vats.boundResize),this.vats.mounted=!1,this.vats.pointer.down=!1,this.vats.renderer){try{this.vats.renderer.dispose()}catch{}this.vats.renderer=null}if(this.vats.container&&this.vats.container.id==="vats-3d-stage"&&this.vats.container.parentElement&&this.vats.container.parentElement.removeChild(this.vats.container),typeof document<"u"){let e=document.getElementById("enemy-img");e&&e.classList.remove("opacity-0")}this.vats.container=null,this.vats.scene=null,this.vats.camera=null,this.vats.sunLight=null,this.vats.stageGroup=null,this.vats.enemyGroup=null,this.vats.duelPlayerGroup=null,this.vats.duelCompanionGroup=null,this.vats.duelPlayerSig="",this.vats.playerRingMesh=null,this.vats.healRingMesh=null,this.vats.scanRing=null,this.vats.targetBracket=null,this.vats.beamGroup=null,this.vats.camKick=0,this.vats.playerAction=null,this.vats.enemyAttackUntil=0,this.vats.playerHealUntil=0,this.vats.partMap.clear(),this.vats.enemySig=""}resizeVats(){let e=this.vats;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||320,n=e.container.clientHeight||320;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}_bindVatsInput(e){let t=this.vats;e.addEventListener("pointerdown",i=>{!this.isVatsMounted()||i.button===2||(t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY)}),e.addEventListener("pointermove",i=>{if(!this.isVatsMounted()||!t.pointer.down)return;let r=i.clientX-t.pointer.lastX,o=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.orbit.yaw+=r*.012,t.orbit.pitch=Math.max(-.2,Math.min(.85,t.orbit.pitch+o*.008)),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY});let n=i=>{if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,!r&&i&&i.type==="pointerup"&&t.enemyGroup&&t.camera&&typeof this.raycaster.intersectObjects=="function"){let o=e.getBoundingClientRect();if(o&&o.width>0&&o.height>0){let a=new Be((i.clientX-o.left)/o.width*2-1,-((i.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,t.camera);let c=this.raycaster.intersectObjects(t.enemyGroup.children,!0);if(c&&c.length>0){let l=c[0].object?.userData?.vatsPartKey;if(l&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let h=Combat.bodyParts.findIndex(d=>d.key===l);h>=0&&typeof UI<"u"&&(Combat.selectedPart===h&&typeof UI.triggerVatsAttack=="function"&&typeof Combat.calculateHitChance=="function"?UI.triggerVatsAttack(h,Combat.calculateHitChance(h)):typeof UI.focusVatsPart=="function"&&UI.focusVatsPart(h))}}}}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("wheel",i=>{this.isVatsMounted()&&(i.preventDefault(),t.orbit.distance=Math.max(2.1,Math.min(5.2,t.orbit.distance+(i.deltaY>0?.25:-.25))))},{passive:!1})}_buildVatsEnemyModel(e){let t=Va(e),n=new ye,i=new Map,r=(l,h)=>(h.castShadow=!0,h.receiveShadow=!0,h.userData.vatsPartKey=l,i.has(l)||i.set(l,[]),i.get(l).push(h),h.material&&h.material.emissive&&(h.userData.baseEmissive=h.material.emissive.getHex(),h.userData.baseEmissiveIntensity=h.material.emissiveIntensity||0),h),o=(l,h=339478,d=.22,u=null)=>new H({color:l,emissive:h,emissiveIntensity:d,roughness:u?.roughness??.55,metalness:u?.metalness??.08,transparent:!!u?.transparent,opacity:u?.opacity??1,flatShading:u?.flatShading??!0}),a=(l,h,d,u,f,p,x=339478,g=.22,m=null)=>{let y=new w(h,o(p,x,g,m));return y.position.set(d,u,f),m?.rot&&y.rotation.set(m.rot[0]||0,m.rot[1]||0,m.rot[2]||0),m?.scale&&y.scale.set(m.scale[0]||1,m.scale[1]||1,m.scale[2]||1),n.add(y),r(l,y)},c=(l,h,d,u,f=15680580,p=.042)=>{let x=new Oe(p,8,6);a(l,x,-h,d,u,f,f,1.5),a(l,x,h,d,u,f,f,1.5)};if(t==="radRoach"||t==="radScorpion"||t==="mirelurk"){let l=t==="radScorpion",h=t==="mirelurk",d=l?10033947:h?1013358:7877903,u=l?4524554:h?1265226:4528643,f=l?14427686:h?3003583:10576391;a("shell",new Oe(h?.56:.44,12,8),0,-.24,-.02,u,266760,.2,{scale:[h?1.05:.85,.52,h?1.15:1.32]});for(let x of[-.28,-.04,.2])a("shell",new it(h?.44:.32,.045,6,12,Math.PI),0,-.22,x,f,339478,.22,{rot:[0,0,0]});a("belly",new Q(.28,.34,.85,10),0,-.42,.02,d,339478,.2,{rot:[Math.PI/2,0,0],scale:[1.05,1,.55]}),a("head",new It(.22,1),0,-.26,.54,d,339478,.2,{scale:[1.1,.78,1]}),c("head",.11,-.2,.68,h?16436245:15680580,.045),a("weak",new Oe(.11,8,6),0,-.28,.72,16436245,13273604,.9,{scale:[1.1,.7,.9]});for(let x of[-1,1])a("head",new De(.035,.18,5),x*.12,-.34,.74,16708551,7421714,.2,{rot:[Math.PI/2.2,0,x*-.25]});let p=l?[-.34,-.12,.1,.3]:[-.28,0,.26];for(let x of p)for(let g of[-1,1])a("legs",new Q(.032,.025,.34,6),g*.44,-.34,x,d,339478,.2,{rot:[0,0,g*.9]}),a("legs",new De(.028,.28,5),g*.6,-.52,x,u,339478,.2,{rot:[Math.PI,0,g*.2]});if(!l&&!h)for(let x of[-1,1])a("head",new Q(.012,.02,.56,5),x*.18,-.1,.84,3800852,3800852,.6,{rot:[.9,0,x*.35]});if(l||h)for(let x of[-1,1]){let g=h&&x===1?1.25:1;a("claws",new Q(.055,.048,.36,7),x*.38,-.24,.52,d,339478,.2,{rot:[1.1,x*-.4,0]}),a("claws",new Oe(.14*g,8,6),x*.48,-.18,.74,f,339478,.25,{scale:[.95,.75,1.45]}),a("claws",new De(.055*g,.26,6),x*.43,-.16,.94,16708551,7421714,.2,{rot:[Math.PI/2,0,x*.25]}),a("claws",new De(.045*g,.22,6),x*.54,-.2,.92,16708551,7421714,.2,{rot:[Math.PI/2,0,x*-.2]})}if(l){let x=[[0,-.12,-.52],[0,.08,-.62],[0,.32,-.52],[0,.5,-.3]];for(let[g,m,y]of x)a("stinger",new Oe(.095,8,6),g,m,y,d,339478,.25);a("stinger",new Oe(.13,10,8),0,.58,-.06,16436245,13273604,.95),a("stinger",new De(.055,.3,6),0,.56,.16,16707722,13273604,.85,{rot:[Math.PI/1.85,0,0]})}}else if(t==="bloatfly"||t==="cazador"){let l=t==="cazador",h=l?8330525:4153874,d=l?16347926:10741301;if(a("torso",new Oe(.28,10,8),0,.08,.06,h,339478,.25,{scale:[.92,.85,1.3]}),l)for(let m=0;m<4;m++)a("belly",new Oe(.24-m*.03,10,8),0,.02-m*.06,-.32-m*.18,m%2===0?16347926:1841431,m%2===0?8138002:0,.4);else a("belly",new Oe(.36,12,10),0,-.04,-.4,8702998,3800852,.55,{scale:[.98,.92,1.2]});a("head",new Oe(.19,10,8),0,.14,.48,h,339478,.25),c("sensor",.12,.18,.56,l?16436245:15680580,.085),a("head",new De(.03,.28,5),0,.02,.68,1841431,0,.1,{rot:[Math.PI/1.7,0,0]});let u=l?16486972:14285213,f=l?10105874:3560212,p=new Q(.14,.06,.92,6),x=new Q(.1,.05,.62,6),g=m=>{let y=new ye;y.position.set(m*.22,.18,.08);let M=m*(-Math.PI/2.6);y.rotation.set(.18,m*-.22,M),y.userData.baseRotZ=M;let _=new w(p,o(u,f,.45,{transparent:!0,opacity:.72}));_.position.set(0,.46,0),_.scale.set(1.25,1,.14),y.add(_),r("wings",_);let A=new w(x,o(u,f,.38,{transparent:!0,opacity:.62}));return A.position.set(m*-.06,.3,-.18),A.rotation.x=-.35,A.scale.set(1.15,1,.12),y.add(A),r("wings",A),n.add(y),y};n.userData.wingL=g(-1),n.userData.wingR=g(1);for(let m of[-1,1])a("legs",new Q(.02,.015,.36,5),m*.22,-.22,.22,h,339478,.2,{rot:[.6,0,m*.25]}),a("legs",new Q(.02,.015,.36,5),m*.24,-.25,-.05,h,339478,.2,{rot:[.7,0,m*.3]});a("stinger",new De(.055,.42,6),0,-.18,-.96,d,8736014,.75,{rot:[-Math.PI/2.1,0,0]})}else if(t==="protectron"||t==="sentryBot"){let l=t==="sentryBot",h=l?4674921:9741240,d=1976635,u={metalness:.65,roughness:.35};if(l){a("shell",new Q(.46,.56,.62,8),0,.14,0,h,339478,.15,u),a("torso",new Q(.38,.42,.52,8),0,.12,.05,d,339478,.2,u);for(let f of[-1,1])a("shell",new Oe(.24,8,6),f*.54,.34,0,h,339478,.15,u);a("head",new Q(.24,.28,.26,8),0,.54,.08,d,339478,.2,u),a("sensor",new X(.28,.09,.12),0,.55,.28,15680580,15680580,1.5),a("arms",new Q(.11,.11,.42,8),.62,.12,.16,d,339478,.2,{...u,rot:[Math.PI/2,0,0]});for(let[f,p]of[[0,.05],[-.045,-.03],[.045,-.03]])a("arms",new Q(.024,.024,.56,6),.62+f,.12+p,.48,9741240,0,.1,{...u,rot:[Math.PI/2,0,0]});a("arms",new X(.26,.26,.48),-.62,.16,.22,4153874,339478,.2,u),a("arms",new Q(.045,.045,.06,6),-.56,.2,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("arms",new Q(.045,.045,.06,6),-.68,.12,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("core",new Q(.18,.18,.28,10),0,.22,-.44,3800852,3800852,1.5,{rot:[Math.PI/2,0,0]});for(let[f,p]of[[-.36,.24],[.36,.24],[0,-.34]])a("legs",new Q(.08,.1,.48,6),f,-.42,p,h,339478,.2,u),a("legs",new Q(.15,.15,.14,10),f,-.66,p,1120295,0,.1,{rot:[0,0,Math.PI/2]})}else{a("torso",new Q(.32,.28,.64,12),0,.06,0,h,339478,.2,u),a("shell",new it(.31,.045,6,14),0,.22,0,15381256,7421714,.35,{rot:[Math.PI/2,0,0]}),a("shell",new X(.36,.22,.12),0,.06,.28,d,339478,.25,u),a("sensor",new Oe(.24,12,10),0,.56,.02,12248829,959977,.5,{transparent:!0,opacity:.48,metalness:.2,roughness:.1}),a("sensor",new Oe(.1,8,8),0,.54,.08,3718648,3718648,1.7),a("head",new Q(.25,.26,.12,10),0,.42,.02,d,339478,.2,u);for(let f of[-1,1])a("arms",new Oe(.11,8,6),f*.4,.26,0,d,339478,.2,u),a("arms",new Q(.08,.07,.38,8),f*.44,.06,.12,h,339478,.2,{...u,rot:[-.55,0,0]}),a("arms",new De(.045,.16,5),f*.42,-.1,.32,15680580,10033947,.6,{rot:[Math.PI/2,0,0]});a("core",new Q(.13,.13,.24,8),0,.14,-.32,3800852,3800852,1.4,{rot:[Math.PI/2,0,0]});for(let f of[-1,1])a("legs",new Q(.11,.12,.48,8),f*.19,-.48,0,d,339478,.2,u),a("legs",new X(.22,.1,.32),f*.19,-.72,.06,h,339478,.2,u)}}else if(t==="wildDog"||t==="moleRat"||t==="gecko"||t==="nightstalker"){let l=t==="gecko",h=t==="nightstalker",d=t==="moleRat",u=l?6660877:h?4988309:d?11817737:7877903,f=l?14285213:h?8141549:d?14078929:4528643;if(a("torso",new Q(.2,.24,.78,10),0,-.14,0,u,339478,.2,{rot:[Math.PI/2,0,0],scale:[1,1,.85]}),a("belly",new Oe(.21,8,6),0,-.22,.02,f,339478,.15,{scale:[.9,.65,1.65]}),a("head",new Oe(.19,10,8),0,.08,.48,u,339478,.22),a("head",new Q(.08,.14,.28,8),0,.02,.68,u,339478,.22,{rot:[Math.PI/2,0,0]}),c("head",.09,.14,.6,h?3800852:l?16436245:15680580,.038),d)for(let p of[-1,1])a("head",new X(.04,.12,.03),p*.04,-.08,.8,16708551,7421714,.2);else if(l){a("head",new Q(.32,.2,.04,10),0,.06,.36,16347926,8138002,.45,{rot:[Math.PI/2.3,0,0]});for(let p of[-.25,-.05,.15])a("torso",new De(.05,.18,4),0,.12,p,16436245,7421714,.35)}else if(h)for(let p of[-1,1])a("head",new De(.025,.14,5),p*.06,-.08,.78,16708551,0,.1,{rot:[Math.PI,0,0]}),a("head",new De(.05,.18,4),p*.14,.24,.42,3800852,1467700,.5,{rot:[-.3,0,p*-.4]});else{a("torso",new it(.18,.035,6,12),0,0,.34,14427686,4524554,.35,{rot:[.4,0,0]});for(let p of[-1,1])a("head",new De(.055,.16,4),p*.11,.26,.44,u,339478,.2)}for(let[p,x,g]of[[-.19,.28,"arms"],[.19,.28,"arms"],[-.19,-.28,"legs"],[.19,-.28,"legs"]])a(g,new Q(.065,.05,.44,7),p,-.44,x,u,339478,.2),a(g,new Oe(.075,6,5),p,-.68,x+.04,f,339478,.2,{scale:[1,.6,1.3]});if(a("stinger",new Q(.04,.065,.52,6),0,-.06,-.6,u,339478,.2,{rot:[Math.PI/2.6,0,0]}),h)for(let p=0;p<3;p++)a("stinger",new Oe(.065-p*.01,7,5),0,.06+p*.04,-.84-p*.08,16436245,8736014,.7)}else{let l=t==="deathclaw",h=t==="superMutant",d=t==="yaoGuai",u=t==="gulper",f=t==="centaur",p=t==="ghoul",x=t==="gunner",g=l?8330525:h?5078031:d?7877903:u?1409085:f?10424889:p?9584654:x?3560212:5722958,m=l?4524554:h?4144966:x?3359061:7421714,y=l?1.18:h||d?1.12:1;if(a("torso",new Q(.29*y,.23*y,.62*y,9),0,.08,0,g,339478,.2,{scale:[1.08,1,.72]}),a("belly",new Oe(.24*y,8,6),0,-.14,.06,u?10741301:g,339478,.2,{scale:[1,.85,.8]}),l||d||u)for(let _=0;_<4;_++)a("shell",new De(.06*y,.26*y,5),0,.36-_*.16,-.24-_*.02,l?16708551:m,4524554,.35,{rot:[-.85,0,0]});else!p&&!f&&(a("shell",new X(.56*y,.34*y,.38*y),0,.16,0,m,339478,.18,{metalness:.35,roughness:.55}),a("shell",new Oe(.16*y,8,6),-.34*y,.28,0,m,339478,.2,{metalness:.4}),a("shell",new Oe(.16*y,8,6),.34*y,.28,0,m,339478,.2,{metalness:.4}),t==="raider"&&(a("shell",new De(.035,.2,5),-.4,.44,0,13948120,0,.1,{rot:[0,0,.35]}),a("shell",new De(.035,.2,5),.4,.44,0,13948120,0,.1,{rot:[0,0,-.35]})));let M=.56*y;if(l){a("head",new It(.21,1),0,M,.1,g,4524554,.3,{scale:[.95,.9,1.3]}),a("head",new X(.18,.08,.22),0,M-.1,.24,m,0,.1),c("head",.09,M+.04,.26,15680580,.042);for(let _ of[-1,1])a("head",new De(.055,.44,6),_*.22,M+.22,-.06,16708551,7421714,.25,{rot:[.55,0,_*-.45]}),a("head",new De(.025,.1,4),_*.06,M-.06,.34,16777215,0,.1,{rot:[Math.PI,0,0]})}else if(d){a("head",new Oe(.22,10,8),0,M-.04,.14,g,339478,.2),a("head",new Q(.1,.14,.22,8),0,M-.1,.32,4528643,0,.1,{rot:[Math.PI/2,0,0]}),c("head",.09,M,.28,15680580,.04);for(let _ of[-1,1])a("head",new Oe(.06,6,5),_*.17,M+.14,.1,g,339478,.2)}else if(u){a("head",new Oe(.25,10,8),0,M-.04,.14,g,1332013,.35,{scale:[1.35,.72,1.15]}),c("head",.18,M+.04,.24,16436245,.052);for(let _ of[-1,1])a("head",new De(.05,.18,4),_*.34,M-.04,.04,10741301,3800852,.6,{rot:[0,0,_*-1.2]})}else if(f){a("head",new It(.22,1),0,M-.06,.12,12456508,4982041,.35,{scale:[1.2,.9,1]}),c("head",.1,M,.26,16436245,.045);for(let _ of[-.08,0,.08])a("head",new Q(.025,.015,.36,5),_,M-.24,.28,16007006,8917815,.4,{rot:[.8,0,_*2]})}else{let _=h?6660877:p?10576391:14078929;a("head",new Oe(.18*y,10,8),0,M,.04,_,339478,.2),x||t==="raider"?(a("head",new Oe(.2,10,8,0,Math.PI*2,0,Math.PI*.55),0,M+.02,.04,x?1976635:5722958,339478,.2),a("head",new X(.22,.08,.12),0,M+.01,.18,x?3718648:15680580,x?165063:10033947,1.1)):c("head",.075*y,M+.02,.19*y,p?3800852:16707722,.036)}for(let _ of[-1,1])if(a("arms",new Q(.095*y,.08*y,.46*y,8),_*.4*y,.08,.06,g,339478,.2,{rot:[-.25,0,_*.12]}),l||d){a("claws",new Oe(.11*y,7,5),_*.43*y,-.18,.16,g,339478,.2);for(let A of[-.06,0,.06])a("claws",new De(.026*y,.28*y,5),_*.43*y+A,-.26,.28,16708551,7421714,.3,{rot:[Math.PI/2.2,0,0]})}else a("claws",new Oe(.09*y,7,5),_*.42*y,-.16,.16,g,339478,.2);if(t==="raider"||x||h){let _=h?.72:.54;a("arms",new X(.09,.12,_),.42*y,-.1,.38,2565930,0,.1,{metalness:.6,roughness:.4}),x&&a("arms",new X(.05,.05,.16),.42*y,-.06,.6,3718648,3718648,1.4)}f&&a("arms",new Q(.05,.04,.38,6),.18,.24,.26,12456508,4982041,.3,{rot:[.9,0,-.4]});for(let _ of[-1,1])a("legs",new Q(.11*y,.09*y,.52*y,8),_*.17*y,-.46,0,3359061,339478,.2),a("legs",new X(.18*y,.11,.28*y),_*.17*y,-.72,.05,1976635,0,.15)}if(e&&(e.isBoss||e.isLegendary)){let l=e.isBoss?15680580:16436245,h=new w(new it(.46,.025,6,24),new ke({color:l,transparent:!0,opacity:.85}));h.rotation.x=Math.PI/2,h.position.y=.92,n.add(h)}return{group:n,partMap:i}}syncVatsEnemy(e){if(!this.isVatsMounted()||!this.vats.stageGroup||!e)return!1;let t=`${e.id||""}|${e.name||""}|${e.isBoss?1:0}|${e.isLegendary?1:0}`;if(t!==this.vats.enemySig){this.vats.enemySig=t,this.vats.enemyGroup&&this.vats.stageGroup.remove(this.vats.enemyGroup);let n=this._buildVatsEnemyModel(e);this.vats.enemyGroup=n.group,this.vats.partMap=n.partMap,this.vats.stageGroup.add(n.group);let i=Va(e);hn(`enemy:${e.id||i}`,n.group,{targetHeight:1.48,baseY:-.76})||hn(`enemy:${i}`,n.group,{targetHeight:1.48,baseY:-.76}),this.setVatsPartFocus(this.vats.focusedPart||"torso")}return this.syncVatsPlayer(),!0}syncVatsPlayer(){let e=this.vats;if(!this.isVatsMounted()||!e.stageGroup)return!1;let t=typeof Game<"u"&&Game.state?Game.state:null,n=t?.equip?.head?.id||"",i=t?.equip?.body?.id||t?.equip?.armor?.id||"",r=t?.equip?.weapon?.id||"",o=t?.companion?.id||"",a=`${n}|${i}|${r}|${o}`;if(a!==e.duelPlayerSig||!e.duelPlayerGroup){e.duelPlayerSig=a,e.duelPlayerGroup&&e.stageGroup.remove(e.duelPlayerGroup),e.duelCompanionGroup&&e.stageGroup.remove(e.duelCompanionGroup);let l=Qn(t||{equip:{}});if(l.scale.setScalar(1.08),l.position.set(-.92,-.82,1.05),l.rotation.y=Math.PI-.62,e.stageGroup.add(l),e.duelPlayerGroup=l,e.duelCompanionGroup=null,t&&t.companion&&t.companion.id){let h=vi(t.companion);h.position.set(-1.38,-.82,.56),h.rotation.y=Math.PI-.52,e.stageGroup.add(h),e.duelCompanionGroup=h}}let c=e.cameraMode==="duel";return e.duelPlayerGroup&&(e.duelPlayerGroup.visible=c),e.duelCompanionGroup&&(e.duelCompanionGroup.visible=c),e.playerRingMesh&&(e.playerRingMesh.visible=c),!0}getVatsCameraMode(){return this.vats.cameraMode==="vats"?"vats":"duel"}setVatsCameraMode(e){let t=this.vats,n=e==="vats"?"vats":"duel";t.cameraMode=n;let i=n==="duel";return t.duelPlayerGroup&&(t.duelPlayerGroup.visible=i),t.duelCompanionGroup&&(t.duelCompanionGroup.visible=i),t.playerRingMesh&&(t.playerRingMesh.visible=i),t.pointer.down||(t.orbit.yaw=i?-.58:.35,t.orbit.pitch=i?.24:.25),n}triggerEnemyCounterHit(){let e=this.vats;if(!this.isVatsMounted())return!1;if(e.enemyAttackUntil=Date.now()+340,e.camKick=.24,e.hitShake=Math.max(e.hitShake||0,.45),e.beamGroup&&e.cameraMode==="duel"){this._clearGroup(e.beamGroup);let t=new w(new it(.32,.03,6,16,Math.PI*.9),new ke({color:15680580,transparent:!0,opacity:.92}));t.position.set(-.88,-.15,.98),t.rotation.z=-.35,e.beamGroup.add(t),setTimeout(()=>{e.beamGroup&&this._clearGroup(e.beamGroup)},220)}return!0}triggerPlayerHeal(){let e=this.vats;return this.isVatsMounted()?(e.playerHealUntil=Date.now()+650,!0):!1}_getMeshWorldPoint(e,t){let n=t||new W;if(e&&typeof e.getWorldPosition=="function")return e.getWorldPosition(n),n;let i=e&&e.position?e.position:{x:0,y:0,z:0};return typeof n.set=="function"?n.set(Number(i.x)||0,Number(i.y)||0,Number(i.z)||0):(n.x=Number(i.x)||0,n.y=Number(i.y)||0,n.z=Number(i.z)||0),n}_resolveVatsPartFocusPoint(e){let t=this.vats;if(!t.partMap)return null;let n=t.partMap.get(e);if(!n||!n.length)return null;t.enemyGroup&&typeof t.enemyGroup.updateMatrixWorld=="function"&&t.enemyGroup.updateMatrixWorld(!0);let i=n.map(h=>this._getMeshWorldPoint(h,new W));if(i.length===1)return i[0];let r=1/0,o=-1/0;for(let h of i)h.x<r&&(r=h.x),h.x>o&&(o=h.x);if(o-r>.45&&["wings","arms","claws","legs"].includes(e)){let h=t.camera&&t.camera.position?t.camera.position:{x:0,y:0,z:3},d=i.filter(p=>p.x<0),u=i.filter(p=>p.x>=0),f=p=>{let x={x:0,y:0,z:0};for(let m of p)x.x+=m.x,x.y+=m.y,x.z+=m.z;let g=p.length||1;return x.x/=g,x.y/=g,x.z/=g,x};if(d.length&&u.length){let p=f(d),x=f(u),g=Math.hypot(p.x-(h.x||0),p.y-(h.y||0),p.z-(h.z||0)),y=Math.hypot(x.x-(h.x||0),x.y-(h.y||0),x.z-(h.z||0))<=g+.08?x:p;return new W(y.x,y.y,y.z)}}let a=0,c=0,l=0;for(let h of i)a+=h.x,c+=h.y,l+=h.z;return new W(a/i.length,c/i.length,l/i.length)}getVatsProjectedAnchors(e){let t=this.vats;if(!this.isVatsMounted()||!t.camera||!t.camera.matrixWorldInverse?.elements||!t.camera.projectionMatrix?.elements||!t.partMap||!Array.isArray(e)||typeof W!="function")return null;let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=this._resolveVatsPartFocusPoint(r&&r.key);if(!o||typeof o.project!="function"){n.push(null);continue}let a=o.clone().project(t.camera);if(!Number.isFinite(a.x)||!Number.isFinite(a.y)){n.push(null);continue}let c=Math.max(8,Math.min(92,Math.round((a.x+1)*.5*1e3)/10)),l=Math.max(8,Math.min(92,Math.round((1-a.y)*.5*1e3)/10));n.push({idx:i,ax:c,ay:l})}return n}setVatsPartFocus(e){let t=this.vats;if(t.focusedPart=e||"torso",!t.partMap)return;let n=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,i=Array.isArray(n?.crippledParts)?n.crippledParts:[];for(let[r,o]of t.partMap.entries()){let a=r===t.focusedPart,c=i.includes(r);for(let l of o)!l.material||!l.material.emissive||(a?(l.material.emissive.setHex(16436245),l.material.emissiveIntensity=1.25):c?(l.material.emissive.setHex(14427686),l.material.emissiveIntensity=.85):(l.material.emissive.setHex(l.userData.baseEmissive??339478),l.material.emissiveIntensity=l.userData.baseEmissiveIntensity??.22))}if(t.targetBracket){let r=this._resolveVatsPartFocusPoint(t.focusedPart);r?(t.targetBracket.position.set(r.x,r.y,r.z+.14),t.targetBracket.visible=!0):t.targetBracket.visible=!1}}triggerVatsHit(e,t,n){let i=this.vats;if(!this.isVatsMounted())return!1;if(i.playerAction={kind:e,outcome:t,until:Date.now()+340},t!=="miss"&&(i.hitShake=t==="crit"?1:.6,i.hitFlash=1,i.camKick=t==="crit"?.42:.22),i.beamGroup){this._clearGroup(i.beamGroup);let r=this._resolveVatsPartFocusPoint(n||i.focusedPart)||new W(0,.1,0),o=i.cameraMode==="duel",a=o?new W(-.64,-.18,.78):new W(r.x,r.y,r.z+2.1),c=r.clone().sub(a),l=Math.max(.4,c.length()),h=a.clone().addScaledVector(c,.5),d=u=>{typeof u.lookAt=="function"?(u.position.copy(h),u.lookAt(r),u.rotateX(Math.PI/2)):(u.position.set(r.x,r.y,r.z+1.05),u.rotation.x=Math.PI/2)};if(t==="miss"){let u=new w(new Q(.018,.025,Math.min(2.6,l),6),new ke({color:9741240,transparent:!0,opacity:.75}));u.position.set(r.x+.42,r.y+.28,r.z+.9),u.rotation.set(Math.PI/2,0,-.28),i.beamGroup.add(u)}else if(e==="flame")for(let u=0;u<3;u++){let f=u===0?16707722:u===1?16347926:14427686,p=new w(new De(.14+u*.08,Math.max(1,l-u*.2),7),new ke({color:f,transparent:!0,opacity:.85-u*.15}));o&&typeof p.lookAt=="function"?(p.position.copy(h),p.lookAt(r),p.rotateX(-Math.PI/2)):(p.position.set(r.x,r.y,r.z+.75-u*.15),p.rotation.x=-Math.PI/2),i.beamGroup.add(p)}else if(e==="emp"){let u=new w(new Q(.032,.032,l,6),new ke({color:2282478}));d(u),i.beamGroup.add(u);for(let f of[.26,.42]){let p=new w(new it(f,.024,6,16),new ke({color:3718648,transparent:!0,opacity:.9}));p.position.copy(r),i.beamGroup.add(p)}}else if(e==="melee"){let u=new w(new it(.36,.035,6,14,Math.PI*.85),new ke({color:t==="crit"?16436245:16317180}));u.position.set(r.x,r.y,r.z+.16),u.rotation.z=-Math.PI*.2,i.beamGroup.add(u)}else{let u=e==="plasma"?3800852:e==="laser"?15680580:16436245,f=e==="plasma"?.05:e==="laser"?.022:.028,p=new w(new Q(f,f*1.2,l,6),new ke({color:u}));d(p),i.beamGroup.add(p);let x=new w(new nt(t==="crit"?.26:.16,0),new ke({color:t==="crit"?16436245:u,transparent:!0,opacity:.92}));x.position.copy(r),i.beamGroup.add(x)}if(t==="crit"){let u=new w(new en(.45,.72,24),new ke({color:16436245,side:xt,transparent:!0,opacity:.92}));u.rotation.x=-Math.PI/2,u.position.set(0,-.73,0),i.beamGroup.add(u)}setTimeout(()=>{i.beamGroup&&this._clearGroup(i.beamGroup)},220)}return!0}_startVatsLoop(){let e=this.vats,t=()=>{if(!this.isVatsMounted()){e.rafId=null;return}this.renderVatsFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderVatsFrame(){let e=this.vats;if(!this.isVatsMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now(),n=e.cameraMode==="duel",i=e.enemyAttackUntil>t?Math.sin((e.enemyAttackUntil-t)/340*Math.PI):0,r=e.playerAction&&e.playerAction.until>t?Math.sin((e.playerAction.until-t)/340*Math.PI):0;if(e.enemyGroup){!e.pointer.down&&!n&&(e.orbit.yaw+=.004);let d=0;e.hitShake>.02?(d=Math.sin(t*.08)*e.hitShake*.12,e.hitShake*=.85):e.hitShake=0;let u=n?.2:0,f=n?-.22:0;if(e.enemyGroup.position.set(u+d-i*.34,Math.sin(t*.003)*.03+i*.06,f+i*.38),e.enemyGroup.rotation.y=n?-.58:0,e.enemyGroup.userData.wingL&&e.enemyGroup.userData.wingR){let p=Math.sin(t*.03)*.28,x=e.enemyGroup.userData.wingL.userData?.baseRotZ??Math.PI/2.6,g=e.enemyGroup.userData.wingR.userData?.baseRotZ??-Math.PI/2.6;e.enemyGroup.userData.wingL.rotation.z=x+p,e.enemyGroup.userData.wingR.rotation.z=g-p}}if(e.duelPlayerGroup&&(e.duelPlayerGroup.visible=n,n)){let d=e.playerAction?.kind==="melee"?r*.42:r*.12;e.duelPlayerGroup.position.set(-.92+d-i*.06,-.82+Math.sin(t*.0035)*.018,1.05-d+i*.06)}if(e.duelCompanionGroup&&(e.duelCompanionGroup.visible=n,n)){let d=e.duelCompanionGroup.userData?.isBot?Math.sin(t*.005)*.07:0;e.duelCompanionGroup.position.y=-.82+d,e.duelCompanionGroup.userData?.tail&&(e.duelCompanionGroup.userData.tail.rotation.y=Math.sin(t*.015)*.4)}if(e.playerRingMesh&&(e.playerRingMesh.visible=n,n&&(e.playerRingMesh.rotation.z=-t*.0014,e.playerRingMesh.material&&e.playerRingMesh.material.color&&e.playerRingMesh.material.color.setHex(i>.1?15680580:2282478))),e.healRingMesh)if(e.playerHealUntil>t&&n){let d=1-(e.playerHealUntil-t)/650;e.healRingMesh.visible=!0,e.healRingMesh.position.set(-.92,-.78+d*1.15,1.05),e.healRingMesh.scale.setScalar(1+d*.25),e.healRingMesh.material&&(e.healRingMesh.material.opacity=Math.max(0,.9-d*.85))}else e.healRingMesh.visible=!1;if(e.ringMesh){e.ringMesh.position.set(n?.2:0,-.75,n?-.22:0),e.ringMesh.rotation.z=t*.0012;let d=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,u=Number(d?.bleedTurns||0)>0;e.ringMesh.material&&e.ringMesh.material.color&&(e.ringMesh.material.color.setHex(u?15680580:3800852),e.ringMesh.material.opacity=u?.55+Math.sin(t*.012)*.25:.52)}if(e.hitFlash>.02){e.hitFlash*=.82;let d=e.partMap?e.partMap.get(e.focusedPart||"torso"):null;if(d)for(let u of d)u.material&&u.material.emissive&&(u.material.emissive.setHex(16777215),u.material.emissiveIntensity=1.25+e.hitFlash*1.4)}else e.hitFlash>0&&(e.hitFlash=0,this.setVatsPartFocus(e.focusedPart||"torso"));if(e.scanRing){let d=Math.sin(t*.0024)*.5+.5;e.scanRing.position.set(n?.2:0,-.62+d*1.28,n?-.22:0),e.scanRing.material&&(e.scanRing.material.opacity=.28+Math.sin(t*.006)*.18)}e.camKick>.008?e.camKick*=.84:e.camKick=0;let o=Math.max(1.85,e.orbit.distance-e.camKick),a=Math.cos(e.orbit.pitch)*o,c=Math.sin(e.orbit.pitch)*o,l=n&&!e.pointer.down?Math.sin(t*55e-5)*.05:0,h=e.orbit.yaw+l;if(e.camera.position.set(Math.sin(h)*a,c+.1,Math.cos(h)*a),e.camera.lookAt(n?-.18:0,n?-.08:0,n?.18:0),e.camera&&typeof e.camera.updateMatrixWorld=="function"&&e.camera.updateMatrixWorld(!0),e.targetBracket&&e.targetBracket.visible){let d=this._resolveVatsPartFocusPoint(e.focusedPart||"torso");if(d){let f=Number(e.camera.position.x)||0,p=Number(e.camera.position.y)||0,x=Number(e.camera.position.z)||0,g=f-d.x,m=p-d.y,y=x-d.z,M=Math.hypot(g,m,y)||1;e.targetBracket.position.set(d.x+g/M*.16,d.y+m/M*.16,d.z+y/M*.16)}let u=.92+Math.sin(t*.008)*.12;e.targetBracket.scale.setScalar(u),typeof e.targetBracket.lookAt=="function"&&e.targetBracket.lookAt(e.camera.position)}if(typeof UI<"u"&&typeof UI.updateVats3dAnchors=="function"&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let d=this.getVatsProjectedAnchors(Combat.bodyParts);d&&UI.updateVats3dAnchors(d)}return e.renderer.render(e.scene,e.camera),!0}mountScene(e,t,n={}){if(typeof document>"u"||!e)return!1;let i=this.sceneStage;if(i.mounted&&i.container===e&&i.renderer)return this.syncScene(t,n);this.unmountScene();let r=document.createElement("canvas");r.id="scene-3d-canvas",r.className="w-full h-full block cursor-grab active:cursor-grabbing";let o=ds(this.qualityTier),a;try{a=Ya(r,o.tier)}catch{return!1}let c=new On,l=t==="ghost_city"||n.cityId==="ghost_city",h=l?721940:397322;c.background=new Te(h),c.fog=new hi(h,l?.065:.032);let d=Math.max(240,e.clientWidth||440),u=Math.max(140,e.clientHeight||200),f=new _t(44,d/u,.1,80),p=new Xn(l?12616956:12318672,988970,.95);c.add(p);let x=new ln(l?14202110:16708551,1.35);x.position.set(4.5,8.5,5.5),x.castShadow=o.shadowsEnabled,x.shadow&&x.shadow.mapSize&&x.shadow.mapSize.set(o.shadowSize,o.shadowSize),c.add(x);let g=new ye;c.add(g);let m=document.createElement("div");return m.id="scene-3d-hover-label",m.className="hidden absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 bg-black/85 border border-[#39ff14]/80 rounded text-[11px] font-mono text-[#39ff14] pointer-events-none whitespace-nowrap shadow-[0_0_8px_rgba(57,255,20,0.3)]",e.innerHTML="",e.appendChild(r),e.appendChild(m),a.setSize(d,u,!1),i.mounted=!0,i.container=e,i.renderer=a,i.scene=c,i.camera=f,i.sunLight=x,i.rootGroup=g,i.hoverBadge=m,i.kind=t,i.sig="",i.orbitYawOffset=0,this._bindSceneInput(r),typeof window<"u"&&window.addEventListener("resize",i.boundResize),this.syncScene(t,n,!0),this._startSceneLoop(),!0}_findTownInteractiveAt(e,t){let n=this.sceneStage;if(!n.mounted||!n.renderer||!n.camera||!n.rootGroup||n.kind!=="town"&&n.kind!=="ghost_city")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new Be((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),typeof this.raycaster.intersectObjects!="function")return null;let o=this.raycaster.intersectObjects(n.rootGroup.children,!0);for(let a of o){let c=a.object;for(;c&&c!==n.rootGroup;){if(c.userData&&c.userData.townAction)return{townAction:c.userData.townAction,townLabel:c.userData.townLabel||c.userData.townAction};c=c.parent}}return null}_bindSceneInput(e){let t=this.sceneStage,n=a=>{t.hoverBadge&&(a&&a.townLabel?(t.hoverBadge.textContent=`🏛️ ${a.townLabel} · KLICKEN`,t.hoverBadge.classList.remove("hidden"),e.style.cursor="pointer"):(t.hoverBadge.classList.add("hidden"),e.style.cursor=t.pointer.down?"grabbing":"grab"))},i=(a,c)=>{t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=a,t.pointer.startY=c,t.pointer.lastX=a,t.pointer.lastY=c},r=(a,c)=>{if(!t.pointer.down){(t.kind==="town"||t.kind==="ghost_city")&&n(this._findTownInteractiveAt(a,c));return}let l=a-t.pointer.lastX;Math.hypot(a-t.pointer.startX,c-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.lastX=a,t.pointer.lastY=c,t.pointer.dragging&&(t.hoverBadge&&t.hoverBadge.classList.add("hidden"),t.kind==="char"?t.orbitYawOffset-=l*.012:t.orbitYawOffset=Math.max(-1.6,Math.min(1.6,t.orbitYawOffset-l*.009)))},o=a=>{let c=t.pointer.dragging,l=t.pointer.down;if(t.pointer.down=!1,t.pointer.dragging=!1,l&&!c&&a&&(t.kind==="town"||t.kind==="ghost_city")){let h=this._findTownInteractiveAt(a.clientX,a.clientY);h&&h.townAction&&typeof UI<"u"&&typeof UI.openTownBuildingAction=="function"&&UI.openTownBuildingAction(h.townAction)}};e.addEventListener("pointerdown",a=>i(a.clientX,a.clientY)),e.addEventListener("pointermove",a=>r(a.clientX,a.clientY)),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1,t.hoverBadge&&t.hoverBadge.classList.add("hidden")})}resizeScene(){let e=this.sceneStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(240,e.container.clientWidth||440),n=Math.max(140,e.container.clientHeight||200);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}syncScene(e,t={},n=!1){let i=this.sceneStage;if(!i.mounted||!i.rootGroup||!i.scene)return!1;let r=typeof Game<"u"&&Game.state?Game.state:null,o=e==="char"&&t.previewState?t.previewState:r,a=t.cityId||o?.currentCityId||"rusty_springs",c=t.subView||(e==="camp"?"main":e),l=Number(t.campLevel||o?.camp?.level||1),h=t.cookMethod||"grill",d=!!t.cookingActive,u=t.biome||o?.currentBiome||"wasteland",f=o?.equip?.body?.id||o?.equip?.armor?.id||"",p=o?.equip?.head?.id||"",x=o?.equip?.arms?.id||"",g=o?.equip?.legs?.id||"",m=o?.equip?.feet?.id||"",y=o?.equip?.back?.id||"",M=o?.equip?.weapon?.id||"",_=o?.companion?.id||"",A=e==="ghost_city"||a==="ghost_city",T=A?721940:e==="char"||e==="minigame"?200965:397322;i.scene.background&&typeof i.scene.background.setHex=="function"&&i.scene.background.setHex(T),i.scene.fog&&i.scene.fog.color&&typeof i.scene.fog.color.setHex=="function"&&(i.scene.fog.color.setHex(T),i.scene.fog.density=A?.065:e==="char"||e==="minigame"?.02:.032);let E=e==="minigame"?String(t.minigameType||"hacking"):"",v=e==="minigame"?Number(t.mgState?.digits||t.mgState?.guess?.length||0):0,R=t.preset?String(t.preset):"",S=e==="minigame"?`minigame|${E}|${v}`:`${e}|${a}|${c}|${l}|${h}|${d?1:0}|${u}|${p}|${f}|${x}|${g}|${m}|${y}|${M}|${_}|${R}`;S!==i.sig?(i.sig=S,i.kind=e,e==="minigame"?i.anim=of(i.rootGroup,{minigameType:E,mgState:t.mgState}):e==="char"?i.anim=jd(i.rootGroup,t,o):e==="camp"?i.anim=Kd(i.rootGroup,{biome:u,campLevel:l,subView:c,cookMethod:h,cookingActive:d},r):i.anim=$d(i.rootGroup,{cityId:A?"ghost_city":a,subView:c},r)):e==="minigame"&&i.anim&&typeof i.anim.updateState=="function"&&i.anim.updateState(t.mgState);let L=lh(e,{cityId:A?"ghost_city":a,subView:c});return i.desiredLook.set(L.look[0],L.look[1],L.look[2]),i.desiredOffset.set(L.offset[0],L.offset[1],L.offset[2]),n&&i.camera&&(i.lookTarget.copy(i.desiredLook),i.camera.position.copy(i.desiredLook).add(i.desiredOffset),i.camera.lookAt(i.lookTarget)),!0}_startSceneLoop(){let e=this.sceneStage;if(e.rafId)return;let t=()=>{if(!e.mounted){e.rafId=null;return}this.renderSceneFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderSceneFrame(){let e=this.sceneStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=e.anim;if(n){if(Array.isArray(n.flames))for(let h of n.flames){let d=Math.sin(t*.001*h.speed);h.mesh.scale.set(1+d*.14,1+Math.cos(t*.0014*h.speed)*.2,1-d*.12),h.mesh.position.y=h.baseY+d*.03}if(Array.isArray(n.embers))for(let h of n.embers){let d=(t*8e-4+h.phase)%1;h.mesh.position.y=.32+d*1.15,h.mesh.position.x=h.baseX+Math.sin(t*.003+h.phase)*.08,h.mesh.position.z=h.baseZ+Math.cos(t*.0028+h.phase)*.08}if(n.fireLight&&(n.fireLight.intensity=2.8+Math.sin(t*.012)*.55+Math.cos(t*.019)*.35),n.radarDish&&(n.radarDish.rotation.y=t*9e-4),Array.isArray(n.beacons))for(let h of n.beacons){h.rotation.y=t*.002;let d=.92+Math.sin(t*.006)*.14;h.scale.setScalar(d)}if(Array.isArray(n.spores))for(let h of n.spores)h.mesh.position.y=h.baseY+Math.sin(t*.0018+h.phase)*.25;if(n.scanBar&&(n.scanBar.position.x=-.25+Math.sin(t*.0025)*.55),n.sparkCore&&(n.sparkCore.scale.setScalar(.8+Math.abs(Math.sin(t*.02))*.75),n.sparkCore.rotation.y=t*.01),Array.isArray(n.companions))for(let h of n.companions)h.userData?.tail&&(h.userData.tail.rotation.y=Math.sin(t*.01)*.4),h.userData?.isBot&&(h.position.y=Math.sin(t*.004)*.08);n.kind==="char"&&(n.scanBeam&&(n.scanBeam.position.y=.2+(Math.sin(t*.0022)+1)*.5*1.15),n.scanRing&&(n.scanRing.rotation.z=t*.0012),n.player&&(n.player.position.y=Math.sin(t*.0025)*.025),n.companion&&(n.companion.userData?.tail&&(n.companion.userData.tail.rotation.y=Math.sin(t*.01)*.4),n.companion.userData?.isBot&&(n.companion.position.y=Math.sin(t*.004)*.08))),n.kind==="minigame"&&n.rolling&&Array.isArray(n.diceMeshes)&&n.diceMeshes.forEach((h,d)=>{h.rotation.x=t*.014+d*1.1,h.rotation.y=t*.018+d*.7,h.position.y=.46+Math.abs(Math.sin(t*.01+d))*.35})}e.lookTarget.lerp(e.desiredLook,.12);let i=e.orbitYawOffset+Math.sin(t*35e-5)*.07,r=Math.cos(i),o=Math.sin(i),a=e.desiredOffset.x*r+e.desiredOffset.z*o,c=-e.desiredOffset.x*o+e.desiredOffset.z*r,l=new W(e.lookTarget.x+a,e.lookTarget.y+e.desiredOffset.y,e.lookTarget.z+c);return e.camera.position.lerp(l,.12),e.camera.lookAt(e.lookTarget),e.renderer.render(e.scene,e.camera),!0}unmountScene(){let e=this.sceneStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.sunLight=null,e.hoverBadge=null,e.rootGroup=null,e.anim=null,e.sig="",e.pointer.down=!1,e.pointer.dragging=!1}mountVault(e){if(typeof document>"u"||!e)return!1;this.unmountVault();let t=document.createElement("canvas");t.id="vault-3d-canvas",t.className="absolute inset-0 w-full h-full block z-[2] pointer-events-none";let n;try{n=Ya(t)}catch{return!1}let i=new On;i.background=new Te(264454),i.fog=new hi(264454,.055);let r=Math.max(320,e.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),o=Math.max(240,e.clientHeight||(typeof window<"u"?window.innerHeight:480)||480),a=new _t(48,r/o,.1,60);a.position.set(0,.3,6.2),i.add(new Xn(8843180,988970,.85));let c=new ln(16707722,1.3);c.position.set(3,5,6),i.add(c);let l=Zd(i);e.appendChild(t),n.setSize(r,o,!1);let h=this.vaultStage;h.mounted=!0,h.container=e,h.renderer=n,h.scene=i,h.camera=a,h.parts=l,h.startedAt=typeof performance<"u"&&performance.now?performance.now():Date.now(),typeof window<"u"&&window.addEventListener("resize",h.boundResize),this.renderVaultFrame();let d=()=>{if(!h.mounted){h.rafId=null;return}this.renderVaultFrame(),typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d))};return typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d)),!0}resizeVault(){let e=this.vaultStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(320,e.container.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),n=Math.max(240,e.container.clientHeight||(typeof window<"u"?window.innerHeight:480)||480);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderVaultFrame(){let e=this.vaultStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera||!e.parts)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=Math.max(0,(t-e.startedAt)/1e3),i=n<.7?Math.sin(n*42)*.035:0,r=Math.max(0,Math.min(1,(n-.65)/2.7)),o=r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2;e.parts.doorPivot.position.x=-o*3.15+i,e.parts.doorPivot.position.z=.15+Math.sin(r*Math.PI)*.35,e.parts.doorPivot.rotation.z=o*2.15;let a=Math.max(0,Math.min(1,(n-1.9)/2.8)),c=a*a*(3-2*a);return e.camera.position.set(i*.5,.3-c*.1,6.2-c*8.4),e.camera.lookAt(0,.2,-5),e.parts.warnLight&&(e.parts.warnLight.intensity=2+Math.max(0,Math.sin(n*9))*3.2),e.renderer.render(e.scene,e.camera),!0}unmountVault(){let e=this.vaultStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}let t=document.getElementById("vault-3d-canvas");t&&t.parentElement&&t.parentElement.removeChild(t),e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.parts=null}isPreviewMounted(){let e=this.previewStage;return!!(e.mounted&&e.container&&e.container.parentElement)}mountPreview(e,t,n=null){if(typeof document>"u"||!e||!t)return!1;this.unmountPreview();let i=document.createElement("canvas");i.id="preview-3d-canvas",i.className="w-full h-full block cursor-grab active:cursor-grabbing";let r;try{r=Ya(i)}catch{return!1}let o=new On;o.background=new Te(200965),o.fog=new hi(200965,.04);let a=Math.max(160,e.clientWidth||220),c=Math.max(130,e.clientHeight||160),l=new _t(40,a/c,.1,40);o.add(new Xn(8843180,988970,1.05));let h=new ln(16708551,1.45);h.position.set(2.5,4.5,3.5),o.add(h);let d=new ln(3800852,.55);d.position.set(-3,2,-3),o.add(d);let u=new ye;o.add(u);let f;if(t.__dungeonPortal)f=sf(u,t.dungeonType);else if(t.__caravanPreview)f=ef(u);else if(t.__monsterPreview){let M=t.isApex?16096779:t.isBoss?15680580:3800852,_=new ye,A=new w(new Q(.85,.98,.14,16),new H({color:465420,roughness:.72,metalness:.25,flatShading:!0}));A.position.y=-.58,_.add(A);let T=new w(new it(.82,.024,8,24),new H({color:M,emissive:M,emissiveIntensity:1.6}));T.rotation.x=Math.PI/2,T.position.y=-.49,_.add(T);let v=this._buildVatsEnemyModel({id:t.enemyId||"raider",name:t.name||""})?.group||new ye;try{let L=new kt().setFromObject(v),U=new W,B=new W;L.getSize(U),L.getCenter(B);let I=1.18/Math.max(.5,U.x,U.y,U.z);v.scale.setScalar(I),v.position.set(-B.x*I,-L.min.y*I-.5,-B.z*I)}catch{v.scale.setScalar(.55),v.position.set(0,-.48,0)}let R=new ye;R.add(v);let S=Va({id:t.enemyId||"raider",name:t.name||""});hn(`enemy:${t.enemyId||S}`,R,{targetHeight:1.18,baseY:-.5})||hn(`enemy:${S}`,R,{targetHeight:1.18,baseY:-.5}),_.add(R),u.add(_),f={kind:"monster",turntable:_,itemMesh:R,staticY:!0}}else f=Qd(u,t,n);e.innerHTML="",e.appendChild(i),r.setSize(a,c,!1);let p=this.previewStage;p.mounted=!0,p.container=e,p.renderer=r,p.scene=o,p.camera=l,p.rootGroup=u,p.anim=f,p.orbitYaw=.45,p.orbitPitch=.25,p.sig=`${t.id||t.name||""}|${n?.upgradeLevel||0}|${n?.props?.modCount||0}`;let x=(M,_)=>{p.pointer.down=!0,p.pointer.lastX=M,p.pointer.lastY=_},g=(M,_)=>{if(!p.pointer.down)return;let A=M-p.pointer.lastX,T=_-p.pointer.lastY;p.pointer.lastX=M,p.pointer.lastY=_,p.orbitYaw-=A*.015,p.orbitPitch=Math.max(-.45,Math.min(.85,p.orbitPitch+T*.01))},m=()=>{p.pointer.down=!1};i.addEventListener("pointerdown",M=>x(M.clientX,M.clientY)),i.addEventListener("pointermove",M=>g(M.clientX,M.clientY)),i.addEventListener("pointerup",m),i.addEventListener("pointercancel",m),i.addEventListener("pointerleave",m),typeof window<"u"&&window.addEventListener("resize",p.boundResize),this.renderPreviewFrame();let y=()=>{if(!p.mounted){p.rafId=null;return}this.renderPreviewFrame(),typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y))};return typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y)),!0}resizePreview(){let e=this.previewStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(160,e.container.clientWidth||220),n=Math.max(130,e.container.clientHeight||160);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderPreviewFrame(){let e=this.previewStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now();e.anim&&e.anim.itemMesh&&(e.anim.staticY||(e.anim.itemMesh.position.y=.08+Math.sin(t*.0028)*.04),e.pointer.down||(e.anim.itemMesh.rotation.y=t*.0011));let n=2.25,i=Math.cos(e.orbitPitch);return e.camera.position.set(Math.sin(e.orbitYaw)*i*n,Math.sin(e.orbitPitch)*n+.12,Math.cos(e.orbitYaw)*i*n),e.camera.lookAt(0,.02,0),e.renderer.render(e.scene,e.camera),!0}unmountPreview(){let e=this.previewStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}};window.World3DEngine=new uh;})();
