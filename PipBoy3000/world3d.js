(()=>{var Yo="187";var uu=0,Nl=1,du=2;var qn=1,fu=2,Xs=3,Yn=0,sn=1,dt=2,is=0,qs=1,Ul=2,Bl=3,Fl=4,pu=5;var ss=100,mu=101,gu=102,xu=103,yu=104,Eu=200,Mu=201,_u=202,vu=203,Ol=204,Gl=205,wu=206,Su=207,Tu=208,bu=209,Ru=210,Au=211,Cu=212,Iu=213,Pu=214,vo=0,wo=1,So=2,As=3,To=4,bo=5,Ro=6,Ao=7,zl=0,Lu=1,Hu=2,Kn=0,kl=1,Vl=2,Wl=3,Xl=4,ql=5,Yl=6,Kl=7,vl="attached",Du="detached",$l=300,rs=301,Ys=302,Ko=303,$o=304,Hi=1e3,wn=1001,Cs=1002,Rt=1003,Zo=1004;var os=1005;var Dt=1006,Ks=1007;var bn=1008;var hn=1009,Zl=1010,Jl=1011,$s=1012,Jo=1013,Hn=1014,xn=1015,Dn=1016,jo=1017,Qo=1018,as=1020,jl=35902,Ql=35899,ec=1021,tc=1022,Rn=1023,li=1026,Mi=1027,ea=1028,ta=1029,Fi=1030,na=1031;var ia=1033,Dr=33776,Nr=33777,Ur=33778,Br=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37488,da=37489,Fr=37490,fa=37491,pa=37808,ma=37809,ga=37810,xa=37811,ya=37812,Ea=37813,Ma=37814,_a=37815,va=37816,wa=37817,Sa=37818,Ta=37819,ba=37820,Ra=37821,Aa=36492,Ca=36494,Ia=36495,Pa=36283,La=36284,Or=36285,Ha=36286;var Zi=2300,Ji=2301,Mo=2302,wl=2303,Sl=2400,Tl=2401,bl=2402,Nu=2500;var nc=0,Gr=1,Zs=2,Uu=3200;var Da=0,Bu=1,_i="",xt="srgb",tn="srgb-linear",gr="linear",at="srgb";var _o=7680;var Fu=519,Ou=512,Gu=513,zu=514,ic=515,ku=516,Vu=517,sc=518,rc=519,oc=35044;var ac="300 es",Sn=2e3,Is=2001;function ff(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wu(){let s=Ps("canvas");return s.style.display="block",s}var wh={},Ls=null;function xr(...s){let e="THREE."+s.shift();Ls?Ls("log",e,...s):console.log(e,...s)}function Xu(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pe(...s){s=Xu(s);let e="THREE."+s.shift();if(Ls)Ls("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=Xu(s);let e="THREE."+s.shift();if(Ls)Ls("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function $i(...s){let e=s.join(" ");e in wh||(wh[e]=!0,Pe(...s))}function qu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu={[vo]:vo,[So]:Ro,[To]:To,[As]:bo,[wo]:wo,[Ro]:So,[Ao]:Ao,[bo]:As},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,pr=Math.PI/180,ji=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function lc(s,e){return(s%e+e)%e}function mf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function gf(s,e,t){return s!==e?(t-s)/(e-s):0}function mr(s,e,t){return(1-t)*s+t*e}function xf(s,e,t,n){return mr(s,e,1-Math.exp(-t*n))}function yf(s,e=1){return e-Math.abs(lc(s,e*2)-e)}function Ef(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _f(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vf(s,e){return s+Math.random()*(e-s)}function wf(s){return s*(.5-Math.random())}function Sf(s){s!==void 0&&(Sh=s);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tf(s){return s*pr}function bf(s){return s*ji}function Rf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Af(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cf(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Na(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hc(s,e){if(e.constructor===Float32Array)return s;let t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function uc(s,e){if(e.constructor===Float32Array)return s;let t=Na(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Ua={DEG2RAD:pr,RAD2DEG:ji,generateUUID:$n,clamp:Qe,euclideanModulo:lc,mapLinear:mf,inverseLerp:gf,lerp:mr,damp:xf,pingpong:yf,smoothstep:Ef,smootherstep:Mf,randInt:_f,randFloat:vf,randFloatSpread:wf,seededRandom:Sf,degToRad:Tf,radToDeg:bf,isPowerOfTwo:Rf,ceilPowerOfTwo:Af,floorPowerOfTwo:cc,setQuaternionFromProperEuler:Cf,normalize:uc,denormalize:hc},gc=class gc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gc.prototype.isVector2=!0;var Be=gc,mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*x;g<0&&(u=-u,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,a=Math.sin(a*y)/_,c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+p*a,d=d*m+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-a*f,e[t+2]=l*p+h*f+a*u-c*d,e[t+3]=h*p-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xc=class xc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;var q=xc,ja=new q,Th=new mn,yc=class yc{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],_=i[4],M=i[7],A=i[2],S=i[5],E=i[8];return r[0]=o*x+a*y+c*A,r[3]=o*g+a*_+c*S,r[6]=o*m+a*M+c*E,r[1]=l*x+h*y+d*A,r[4]=l*g+h*_+d*S,r[7]=l*m+h*M+d*E,r[2]=u*x+f*y+p*A,r[5]=u*g+f*_+p*S,r[8]=u*m+f*M+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yc.prototype.isMatrix3=!0;var ze=yc,Qa=new ze,bh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function If(){let s={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[tn]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:bh,fromXYZ:Rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:bh,fromXYZ:Rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var Je=If();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Co=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Ps("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pf=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(el(i[o].image)):r.push(el(i[o]))}else r=el(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function el(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Co.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var Lf=0,tl=new q,zt=class s extends Fn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=wn,i=wn,r=Dt,o=bn,a=Rn,c=hn,l=s.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=$n(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=$l;zt.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(f+1)/2,A=(m+1)/2,S=(h+u)/4,E=(d+x)/4,w=(p+g)/4;return _>M&&_>A?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=E/n):M>A?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=w/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=E/r,i=w/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var ht=Ec,Io=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qo=class qo{constructor(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g)}set(e,t,n,i,r,o,a,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;t[0]=u+x*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*c,f=o*l,p=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,Df)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(n,dn),bi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(n,dn)),bi.normalize(),Kr.crossVectors(dn,bi),i[0]=bi.x,i[4]=Kr.x,i[8]=dn.x,i[1]=bi.y,i[5]=Kr.y,i[9]=dn.y,i[2]=bi.z,i[6]=Kr.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],M=n[11],A=n[15],S=i[0],E=i[4],w=i[8],b=i[12],T=i[1],D=i[5],B=i[9],V=i[13],H=i[2],I=i[6],O=i[10],W=i[14],U=i[3],P=i[7],F=i[11],G=i[15];return r[0]=o*S+a*T+c*H+l*U,r[4]=o*E+a*D+c*I+l*P,r[8]=o*w+a*B+c*O+l*F,r[12]=o*b+a*V+c*W+l*G,r[1]=h*S+d*T+u*H+f*U,r[5]=h*E+d*D+u*I+f*P,r[9]=h*w+d*B+u*O+f*F,r[13]=h*b+d*V+u*W+f*G,r[2]=p*S+x*T+g*H+m*U,r[6]=p*E+x*D+g*I+m*P,r[10]=p*w+x*B+g*O+m*F,r[14]=p*b+x*V+g*W+m*G,r[3]=y*S+_*T+M*H+A*U,r[7]=y*E+_*D+M*I+A*P,r[11]=y*w+_*B+M*O+A*F,r[15]=y*b+_*V+M*W+A*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=c*f-l*u,_=a*f-l*d,M=a*u-c*d,A=o*f-l*h,S=o*u-c*h,E=o*d-a*h;return t*(x*y-g*_+m*M)-n*(p*y-g*A+m*S)+i*(p*_-x*A+m*E)-r*(p*M-x*S+g*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*a-n*o,_=t*c-i*o,M=t*l-r*o,A=n*c-i*a,S=n*l-r*a,E=i*l-r*c,w=h*x-d*p,b=h*g-u*p,T=h*m-f*p,D=d*g-u*x,B=d*m-f*x,V=u*m-f*g,H=y*V-_*B+M*D+A*T-S*b+E*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/H;return e[0]=(a*V-c*B+l*D)*I,e[1]=(i*B-n*V-r*D)*I,e[2]=(x*E-g*S+m*A)*I,e[3]=(u*S-d*E-f*A)*I,e[4]=(c*T-o*V-l*b)*I,e[5]=(t*V-i*T+r*b)*I,e[6]=(g*M-p*E-m*_)*I,e[7]=(h*E-u*M+f*_)*I,e[8]=(o*B-a*T+l*w)*I,e[9]=(n*T-t*B-r*w)*I,e[10]=(p*S-x*M+m*y)*I,e[11]=(d*M-h*S-f*y)*I,e[12]=(a*b-o*D-c*w)*I,e[13]=(t*D-n*b+i*w)*I,e[14]=(x*_-p*A-g*y)*I,e[15]=(h*A-d*_+u*y)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,p=r*d,x=o*h,g=o*d,m=a*d,y=c*l,_=c*h,M=c*d,A=n.x,S=n.y,E=n.z;return i[0]=(1-(x+m))*A,i[1]=(f+M)*A,i[2]=(p-_)*A,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(u+m))*S,i[6]=(g+y)*S,i[7]=0,i[8]=(p+_)*E,i[9]=(g-y)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ps.set(i[0],i[1],i[2]).length(),a=ps.set(i[4],i[5],i[6]).length(),c=ps.set(i[8],i[9],i[10]).length();r<0&&(o=-o),In.copy(this);let l=1/o,h=1/a,d=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=Sn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Sn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Is)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Sn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Sn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Is)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qo.prototype.isMatrix4=!0;var Xe=qo,ps=new q,In=new Xe,Hf=new q(0,0,0),Df=new q(1,1,1),bi=new q,Kr=new q,dn=new q,Ah=new Xe,Ch=new mn,ci=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,Ih=new q,ms=new mn,ti=new Xe,$r=new q,rr=new q,Uf=new q,Bf=new mn,Ph=new q(1,0,0),Lh=new q(0,1,0),Hh=new q(0,0,1),Dh={type:"added"},Ff={type:"removed"},gs={type:"childadded",child:null},nl={type:"childremoved",child:null},ut=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new q,t=new ci,n=new mn,i=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ze}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$r.copy(e):$r.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(rr,$r,this.up):ti.lookAt($r,rr,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(ti),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),gs.child=e,this.dispatchEvent(gs),gs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ff),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new q(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function il(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=lc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=il(o,r,e+1/3),this.g=il(o,r,e),this.b=il(o,r,e-1/3)}return Je.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return Je.workingToColorSpace(Zt.copy(this),e),Math.round(Qe(Zt.r*255,0,255))*65536+Math.round(Qe(Zt.g*255,0,255))*256+Math.round(Qe(Zt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,r=Zt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=xt){Je.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Zr);let n=mr(Ri.h,Zr.h,t),i=mr(Ri.s,Zr.s,t),r=mr(Ri.l,Zr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Te;Te.NAMES=Ku;var hi=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var On=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new q,ni=new q,sl=new q,ii=new q,xs=new q,ys=new q,Nh=new q,rl=new q,ol=new q,al=new q,ll=new ht,cl=new ht,hl=new ht,Li=class s{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Pn.subVectors(i,t),ni.subVectors(n,t),sl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ni),c=Pn.dot(sl),l=ni.dot(ni),h=ni.dot(sl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(o,ii.y),c.addScaledVector(a,ii.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),ni.subVectors(e,t),Pn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;xs.subVectors(i,n),ys.subVectors(r,n),rl.subVectors(e,n);let c=xs.dot(rl),l=ys.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,i);let h=xs.dot(ol),d=ys.dot(ol);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(xs,o);al.subVectors(e,r);let f=xs.dot(al),p=ys.dot(al);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ys,a);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Nh.subVectors(r,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(Nh,a);let m=1/(g+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kt=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),jr.subVectors(this.max,or),Es.subVectors(e.a,or),Ms.subVectors(e.b,or),_s.subVectors(e.c,or),Ai.subVectors(Ms,Es),Ci.subVectors(_s,Ms),Xi.subVectors(Es,_s);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!ul(t,Es,Ms,_s,jr)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Es,Ms,_s,jr))?!1:(Qr.crossVectors(Ai,Ci),t=[Qr.x,Qr.y,Qr.z],ul(t,Es,Ms,_s,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new q,new q,new q,new q,new q,new q,new q,new q],Ln=new q,Jr=new kt,Es=new q,Ms=new q,_s=new q,Ai=new q,Ci=new q,Xi=new q,or=new q,jr=new q,Qr=new q,qi=new q;function ul(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qi.fromArray(s,r);let a=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var It=new q,eo=new Be,Gf=0,bt=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Na(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uc(e,this.array)}};var Er=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zf=new kt,ar=new q,dl=new q,on=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(dl)),this.expandByPoint(ar.copy(e.center).sub(dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kf=0,vn=new Xe,fl=new ut,vs=new q,fn=new kt,lr=new kt,Gt=new q,yt=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ff(e)?Mr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(fn.min,lr.min),fn.expandByPoint(Gt),Gt.addVectors(fn.max,lr.max),fn.expandByPoint(Gt)):(fn.expandByPoint(lr.min),fn.expandByPoint(lr.max))}fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gt.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Gt.add(vs)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let b=0;b<n.count;b++)a[b]=new q,c[b]=new q;let h=new q,d=new q,u=new q,f=new Be,p=new Be,x=new Be,g=new q,m=new q;function y(b,T,D){l[b]=l[T]=l[D]=1,h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,b),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(B),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(B),a[b].add(g),a[T].add(g),a[D].add(g),c[b].add(m),c[T].add(m),c[D].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let b=0,T=_.length;b<T;++b){let D=_[b],B=D.start,V=D.count;for(let H=B,I=B+V;H<I;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new q,A=new q,S=new q,E=new q;function w(b){S.fromBufferAttribute(i,b),E.copy(S);let T=a[b];M.copy(T),M.sub(S.multiplyScalar(S.dot(T))).normalize(),A.crossVectors(E,T);let B=A.dot(c[b])<0?-1:1;o.setXYZW(b,M.x,M.y,M.z,B)}for(let b=0,T=n.count;b<T;++b)l[b]&&w(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,d=new q;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new bt(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new q,Bs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Na(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uc(e,this.data.array)}},pl=new q,Vf=new q,Wf=new ze,pn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pl.subVectors(n,t).cross(Vf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(pl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wf.getNormalMatrix(e),i=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xf=0,an=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=qs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Gl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new q,ml=new q,to=new q,no=new q,Di=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ml.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),no.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=no.dot(this.direction),c=-no.dot(to),l=no.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*c-a,u=o*a-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ml).addScaledVector(to,u),f}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),i=ri.dot(ri)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,_=n.z-o.z,M=Math.abs(c),A=Math.abs(l),S=Math.abs(h),E,w,b,T,D,B,V,H,I,O,W,U;if(M>=A&&M>=S?(b=c,B=d,I=p,U=m,c>=0?(E=l,w=h,T=u,D=f,V=x,H=g,O=y,W=_):(E=h,w=l,T=f,D=u,V=g,H=x,O=_,W=y)):A>=S?(b=l,B=u,I=x,U=y,l>=0?(E=h,w=c,T=f,D=d,V=g,H=p,O=_,W=m):(E=c,w=h,T=d,D=f,V=p,H=g,O=m,W=_)):(b=h,B=f,I=g,U=_,h>=0?(E=c,w=l,T=d,D=u,V=p,H=x,O=m,W=y):(E=l,w=c,T=u,D=d,V=x,H=p,O=y,W=m)),b===0)return null;let P=E/b,F=w/b,G=1/b,j=T-P*B,ae=D-F*B,K=V-P*I,oe=H-F*I,_e=O-P*U,Ie=W-F*U,Me=_e*oe-Ie*K,ke=j*Ie-ae*_e,At=K*ae-oe*j;if(i){if(Me<0||ke<0||At<0)return null}else if((Me<0||ke<0||At<0)&&(Me>0||ke>0||At>0))return null;let Ue=Me+ke+At;if(Ue===0)return null;let lt=G*(Me*B+ke*I+At*U);return(Ue>0?lt<0:lt>0)?null:this.at(lt/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bh=new Xe,Yi=new Di,io=new on,Fh=new q,so=new q,ro=new q,oo=new q,gl=new q,ao=new q,Oh=new q,lo=new q,v=class extends ut{constructor(e=new yt,t=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(gl.fromBufferAttribute(d,e),o?ao.addScaledVector(gl,h):ao.addScaledVector(gl.sub(t),h))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(io.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(io,Fh)===null||Yi.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=_;M<A;M+=3){let S=a.getX(M),E=a.getX(M+1),w=a.getX(M+2);i=co(this,m,e,n,l,h,d,S,E,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),M=a.getX(g+2);i=co(this,o,e,n,l,h,d,y,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,A=_;M<A;M+=3){let S=M,E=M+1,w=M+2;i=co(this,m,e,n,l,h,d,S,E,w),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,M=g+2;i=co(this,o,e,n,l,h,d,y,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function qf(s,e,t,n,i,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Yn,a),c===null)return null;lo.copy(a),lo.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:s}}function co(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,so),s.getVertexPosition(c,ro),s.getVertexPosition(l,oo);let h=qf(s,e,t,n,so,ro,oo,Oh);if(h){let d=new q;Li.getBarycoord(Oh,so,ro,oo,d),i&&(h.uv=Li.getInterpolatedAttribute(i,a,c,l,d,new Be)),r&&(h.uv1=Li.getInterpolatedAttribute(r,a,c,l,d,new Be)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,c,l,d,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new q,materialIndex:0};Li.getNormal(so,ro,oo,u.normal),h.face=u,h.barycoord=d}return h}var cr=new ht,Gh=new ht,zh=new ht,Yf=new ht,kh=new Xe,ho=new q,xl=new on,Vh=new Xe,yl=new Di,_r=class extends v{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingBox.expandByPoint(ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new on),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ho),this.boundingSphere.expandByPoint(ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),e.ray.intersectsSphere(xl)!==!1&&(Vh.copy(i).invert(),yl.copy(e.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Gh.fromBufferAttribute(i.attributes.skinIndex,e),zh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(cr.copy(t),t.set(0,0,0,0)):(cr.set(t.x,t.y,t.z,1),t.set(0,0,0)),cr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=zh.getComponent(r);if(o!==0){let a=Gh.getComponent(r);kh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yf.copy(cr).applyMatrix4(kh),o)}}return t.isVector4&&(t.w=cr.w),t.applyMatrix4(this.bindMatrixInverse)}},Fs=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Os=class extends zt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Rt,h=Rt,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wh=new Xe,Kf=new Xe,vr=class s{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Kf;Wh.multiplyMatrices(a,t[r]),Wh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Os(t,e,e,Rn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Pe("Skeleton: No bone found with UUID:",r),o=new Fs),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ui=class extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Xe,Xh=new Xe,uo=[],qh=new kt,$f=new Xe,hr=new v,ur=new on,di=class extends v{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),qh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ur.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ws),Xh.multiplyMatrices(n,ws),hr.matrixWorld=Xh,hr.raycast(e,uo);for(let o=0,a=uo.length;o<a;o++){let c=uo[o];c.instanceId=r,c.object=this,t.push(c)}uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(i*this.count),i,this.count,ea,xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ki=new on,Zf=new Be(.5,.5),fo=new q,Ni=class{constructor(e=new pn,t=new pn,n=new pn,i=new pn,r=new pn,o=new pn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],M=r[14],A=r[15];if(i[0].setComponents(l-o,f-h,m-p,A-y).normalize(),i[1].setComponents(l+o,f+h,m+p,A+y).normalize(),i[2].setComponents(l+a,f+d,m+x,A+_).normalize(),i[3].setComponents(l-a,f-d,m-x,A-_).normalize(),n)i[4].setComponents(c,u,g,M).normalize(),i[5].setComponents(l-c,f-u,m-g,A-M).normalize();else if(i[4].setComponents(l-c,f-u,m-g,A-M).normalize(),t===Sn)i[5].setComponents(l+c,f+u,m+g,A+M).normalize();else if(t===Is)i[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=Zf.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fo.x=i.normal.x>0?e.max.x:e.min.x,fo.y=i.normal.y>0?e.max.y:e.min.y,fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new Xe,Lo=class s{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ni),n[i].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ni),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Gn=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ho=new q,Do=new q,Kh=new Xe,dr=new Di,po=new on,El=new q,$h=new q,zn=class extends ut{constructor(e=new yt,t=new Gn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ho.fromBufferAttribute(t,i-1),Do.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ho.distanceTo(Do);e.setAttribute("lineDistance",new rt(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Kh.copy(i).invert(),dr.copy(e.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),y=h.getX(x+1),_=mo(this,e,dr,c,m,y,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=mo(this,e,dr,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=mo(this,e,dr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=mo(this,e,dr,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mo(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ho.fromBufferAttribute(a,i),Do.fromBufferAttribute(a,r),t.distanceSqToSegment(Ho,Do,El,$h)>n)return;El.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(El);if(!(l<e.near||l>e.far))return{distance:l,point:$h.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Zh=new q,Jh=new q,Gs=class extends zn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Zh.fromBufferAttribute(t,i),Jh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zh.distanceTo(Jh);e.setAttribute("lineDistance",new rt(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wr=class extends zn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fi=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jh=new Xe,Rl=new Di,go=new on,xo=new q,Ui=class extends ut{constructor(e=new yt,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(i),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;jh.copy(i).invert(),Rl.copy(e.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let g=l.getX(p);xo.fromBufferAttribute(d,g),Qh(xo,g,c,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)xo.fromBufferAttribute(d,p),Qh(xo,p,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qh(s,e,t,n,i,r,o){let a=Rl.distanceSqToPoint(s);if(a<t){let c=new q;Rl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sr=class extends zt{constructor(e=[],t=rs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var pi=class extends zt{constructor(e,t,n=Hn,i,r,o,a=Rt,c=Rt,l,h=li,d=1){if(h!==li&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends pi{constructor(e,t=Hn,n=rs,i,r,o=Rt,a=Rt,c,l=li){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},k=class s extends yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2));function p(x,g,m,y,_,M,A,S,E,w,b){let T=M/E,D=A/w,B=M/2,V=A/2,H=S/2,I=E+1,O=w+1,W=0,U=0,P=new q;for(let F=0;F<O;F++){let G=F*D-V;for(let j=0;j<I;j++){let ae=j*T-B;P[x]=ae*y,P[g]=G*_,P[m]=H,l.push(P.x,P.y,P.z),P[x]=0,P[g]=0,P[m]=S>0?1:-1,h.push(P.x,P.y,P.z),d.push(j/E),d.push(1-F/w),W+=1}}for(let F=0;F<w;F++)for(let G=0;G<E;G++){let j=u+G+I*F,ae=u+G+I*(F+1),K=u+(G+1)+I*(F+1),oe=u+(G+1)+I*F;c.push(j,ae,oe),c.push(ae,K,oe),U+=6}a.addGroup(f,U,b),f+=U,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Q=class s extends yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(f,2));function y(){let M=new q,A=new q,S=0,E=(t-e)/n;for(let w=0;w<=r;w++){let b=[],T=w/r,D=T*(t-e)+e;for(let B=0;B<=i;B++){let V=B/i,H=V*c+a,I=Math.sin(H),O=Math.cos(H);A.x=D*I,A.y=-T*n+g,A.z=D*O,d.push(A.x,A.y,A.z),M.set(I,E,O).normalize(),u.push(M.x,M.y,M.z),f.push(V,1-T),b.push(p++)}x.push(b)}for(let w=0;w<i;w++)for(let b=0;b<r;b++){let T=x[b][w],D=x[b+1][w],B=x[b+1][w+1],V=x[b][w+1];(e>0||b!==0)&&(h.push(T,D,V),S+=3),(t>0||b!==r-1)&&(h.push(D,B,V),S+=3)}l.addGroup(m,S,0),m+=S}function _(M){let A=p,S=new Be,E=new q,w=0,b=M===!0?e:t,T=M===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,g*T,0),u.push(0,T,0),f.push(.5,.5),p++;let D=p;for(let B=0;B<=i;B++){let H=B/i*c+a,I=Math.cos(H),O=Math.sin(H);E.x=b*O,E.y=g*T,E.z=b*I,d.push(E.x,E.y,E.z),u.push(0,T,0),S.x=I*.5+.5,S.y=O*.5*T+.5,f.push(S.x,S.y),p++}for(let B=0;B<i;B++){let V=A+B,H=D+B;M===!0?h.push(H,H+1,V):h.push(H+1,H,V),w+=3}l.addGroup(m,w,M===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},He=class s extends Q{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class s extends yt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new q,M=new q,A=new q;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],M),f(t[S+2],A),c(_,M,A,y)}function c(y,_,M,A){let S=A+1,E=[];for(let w=0;w<=S;w++){E[w]=[];let b=y.clone().lerp(M,w/S),T=_.clone().lerp(M,w/S),D=S-w;for(let B=0;B<=D;B++)B===0&&w===S?E[w][B]=b:E[w][B]=b.clone().lerp(T,B/D)}for(let w=0;w<S;w++)for(let b=0;b<2*(S-w)-1;b++){let T=Math.floor(b/2);b%2===0?(u(E[w][T+1]),u(E[w+1][T]),u(E[w][T])):(u(E[w][T+1]),u(E[w+1][T+1]),u(E[w+1][T]))}}function l(y){let _=new q;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let y=new q;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(M,1-A)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let _=o[y+0],M=o[y+2],A=o[y+4],S=Math.max(_,M,A),E=Math.min(_,M,A);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,_){let M=y*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function p(){let y=new q,_=new q,M=new q,A=new q,S=new Be,E=new Be,w=new Be;for(let b=0,T=0;b<r.length;b+=9,T+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),S.set(o[T+0],o[T+1]),E.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),A.copy(y).add(_).add(M).divideScalar(3);let D=g(A);x(S,T+0,y,D),x(E,T+2,_,D),x(w,T+4,M,D)}}function x(y,_,M,A){A<0&&y.x===1&&(o[_]=y.x-1),M.x===0&&M.z===0&&(o[_]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Tn=class s extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Pt=class s extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ye=class s extends zs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Qi=class s extends yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*u-o;for(let _=0;_<l;_++){let M=_*d-r;p.push(M,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,M=y+l*(m+1),A=y+1+l*(m+1),S=y+1+l*m;f.push(_,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Xt=class s extends yt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=e,u=(t-e)/i,f=new q,p=new Be;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,M=y+n+1,A=y+n+2,S=y+1;a.push(_,M,S),a.push(M,A,S)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ge=class s extends yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new q,u=new q,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,M=o+_*a,A=e*Math.cos(M),S=Math.sqrt(e*e-A*A),E=0;m===0&&o===0?E=.5/t:m===n&&c===Math.PI&&(E=-.5/t);for(let w=0;w<=t;w++){let b=w/t,T=i+b*r;d.x=-S*Math.cos(T),d.y=A,d.z=S*Math.sin(T),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(b+E,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],M=h[m][y],A=h[m+1][y],S=h[m+1][y+1];(m!==0||o>0)&&f.push(_,M,S),(m!==n-1||c<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var et=class s extends yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],u=new q,f=new q,p=new q;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let m=0;m<=i;m++){let y=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let m=(i+1)*x+g-1,y=(i+1)*(x-1)+g-1,_=(i+1)*(x-1)+g,M=(i+1)*x+g;c.push(m,y,M),c.push(y,_,M)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(eu(i))i.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(eu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Jt(s){let e={};for(let t=0;t<s.length;t++){let n=ls(s[t]);for(let i in n)e[i]=n[i]}return e}function eu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jf(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var $u={clone:ls,merge:Jt},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},L=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Da,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends L{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uo=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ep(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function tu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function tp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Vn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Vn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,a=2*t-n;break;case bl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,c=2*n-t;break;case bl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,M=f*g-f*x;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+y*o[l+A]+_*o[c+A]+M*o[d+A];return r}},Oo=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Go=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},zo=class extends Vn{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),x=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[l+p],g=o[c+p],m=f*u+p*2,y=d[m],_=d[m+1],M=e*u+p*2,A=h[M],S=h[M+1],E=ip(n,t,y,A,i);r[p]=Zu(E,x,_,S,g)}return r}};function Zu(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function np(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ip(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Zu(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let c=np(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pi(t,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),fr(e.settings)&&(n.settings={inTangents:Pi(e.settings.inTangents,Array),outTangents:Pi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zi:t=this.InterpolantFactoryMethodDiscrete;break;case Ji:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;fr(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;fr(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Fe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&pf(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,fr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function nu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function iu(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=Ji;var mi=class extends ln{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Zi;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Rr.prototype.ValueTypeName="color";var gi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};gi.prototype.ValueTypeName="number";var ko=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends ln{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Zi;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends ln{constructor(e,t,n,i){super(e,t,n,i)}};Bi.prototype.ValueTypeName="vector";var Ar=class{constructor(e="",t=-1,n=[],i=Nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(rp(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=ep(c);c=tu(c,1,h),l=tu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return Bi;case"color":return Rr;case"quaternion":return xi;case"bool":case"boolean":return mi;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function rp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sp(s.type);if(s.times===void 0){let n=[],i=[];tp(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),fr(s.settings)&&(t.settings={inTangents:Pi(s.settings.inTangents,Float32Array),outTangents:Pi(s.settings.outTangents,Float32Array)}),t}var Bn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(su(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!su(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function su(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ju=new Vo,Wn=class{constructor(e){this.manager=e!==void 0?e:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var oi={},Al=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends Wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(oi[e]!==void 0){oi[e].push({onLoad:t,onProgress:n,onError:i});return}oi[e]=[],oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=oi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,g=new ReadableStream({start(m){y();function y(){d.read().then(({done:_,value:M})=>{if(_)m.close();else{x+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,E=h.length;S<E;S++){let w=h[S];w.onProgress&&w.onProgress(A)}m.enqueue(M),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Al(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Bn.add(`file:${e}`,l);let h=oi[e];delete oi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=oi[e];if(h===void 0)throw this.manager.itemError(e),l;delete oi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ss=new WeakMap,Wo=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Ss.get(o);d===void 0&&(d=[],Ss.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=Ps("img");function c(){h(),t&&t(this);let d=Ss.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ss.delete(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),Bn.remove(`image:${e}`);let u=Ss.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Ss.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Cr=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new zt,o=new Wo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},es=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xn=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ml=new Xe,ru=new q,ou=new q,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(ru),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yo=new q,Eo=new mn,Un=new q,Ir=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yo,Eo,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,Un.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yo,Eo,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Eo,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ii=new q,au=new Be,lu=new Be,_t=class extends Ir{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,au,lu),t.subVectors(lu,au)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cl=class extends Vs{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ts=class extends es{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Il=class extends Vs{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0}},Tt=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends Ir{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends Vs{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cn=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Pl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ei=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _l=new WeakMap,Pr=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Bn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{_l.has(o)===!0?(i&&i(_l.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),_l.set(c,l),Bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ts=-90,bs=1,Ws=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Ts,bs,e,t);i.layers=this.layers,this.add(i);let r=new _t(Ts,bs,e,t);r.layers=this.layers,this.add(r);let o=new _t(Ts,bs,e,t);o.layers=this.layers,this.add(o);let a=new _t(Ts,bs,e,t);a.layers=this.layers,this.add(a);let c=new _t(Ts,bs,e,t);c.layers=this.layers,this.add(c);let l=new _t(Ts,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",op=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",ap="[^"+fc.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",pc),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(op,"")}static parseTrackName(e){let t=dp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ll;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var cu=new Xe,Lr=class{constructor(e,t,n=0,i=1/0){this.ray=new Di(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cu),this}intersectObject(e,t=!0,n=[]){return Hl(e,this,n,t),n.sort(hu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Hl(e[i],this,n,t);return n.sort(hu),n}};function hu(s,e){return s.distance-e.distance}function Hl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Hl(r[o],e,t,!0)}}var Mc=class Mc{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Mc.prototype.isMatrix2=!0;var Dl=Mc;var Hr=class extends Gs{constructor(e=10,t=10,n=4473924,i=8947848){n=new Te(n),i=new Te(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let u=0,f=0,p=-a;u<=t;u++,p+=o){c.push(-a,0,p,a,0,p),c.push(p,0,-a,p,0,a);let x=u===r?n:i;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let h=new yt;h.setAttribute("position",new rt(c,3)),h.setAttribute("color",new rt(l,3));let d=new Gn({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function mc(s,e,t,n){let i=pp(n);switch(t){case ec:return s*e;case ea:return s*e/i.components*i.byteLength;case ta:return s*e/i.components*i.byteLength;case Fi:return s*e*2/i.components*i.byteLength;case na:return s*e*2/i.components*i.byteLength;case tc:return s*e*3/i.components*i.byteLength;case Rn:return s*e*4/i.components*i.byteLength;case ia:return s*e*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ra:case aa:return Math.max(s,16)*Math.max(e,8)/4;case sa:case oa:return Math.max(s,8)*Math.max(e,8)/2;case la:case ca:case ua:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ha:case Fr:case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Ca:case Ia:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pa:case La:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Or:case Ha:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pp(s){switch(s){case hn:case Zl:return{byteLength:1,components:1};case $s:case Jl:case Dn:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case Hn:case Jo:case xn:return{byteLength:4,components:1};case jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);function Ed(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mp(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ip=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,km=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:yp,alphamap_pars_fragment:Ep,alphatest_fragment:Mp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:wp,batching_pars_vertex:Sp,batching_vertex:Tp,begin_vertex:bp,beginnormal_vertex:Rp,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Dp,color_fragment:Np,color_pars_fragment:Up,color_pars_vertex:Bp,color_vertex:Fp,common:Op,defaultnormal_vertex:Gp,displacementmap_pars_vertex:zp,displacementmap_vertex:kp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:$p,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:a0,envmap_vertex:Jp,fog_vertex:jp,fog_pars_vertex:Qp,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:_0,map_fragment:v0,map_pars_fragment:w0,map_particle_fragment:S0,map_particle_pars_fragment:T0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:R0,morphinstance_vertex:A0,morphcolor_vertex:C0,morphnormal_vertex:I0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:H0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:B0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:k0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:K0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:om,tonemapping_fragment:am,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:hm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:xm,backgroundCube_frag:ym,cube_vert:Em,cube_frag:Mm,depth_vert:_m,depth_frag:vm,distance_vert:wm,distance_frag:Sm,equirect_vert:Tm,equirect_frag:bm,linedashed_vert:Rm,linedashed_frag:Am,meshbasic_vert:Cm,meshbasic_frag:Im,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Hm,meshmatcap_frag:Dm,meshnormal_vert:Nm,meshnormal_frag:Um,meshphong_vert:Bm,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:Gm,meshtoon_vert:zm,meshtoon_frag:km,points_vert:Vm,points_frag:Wm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Km},we={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Jn={basic:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Te(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([we.points,we.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([we.common,we.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([we.sprite,we.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Jt([we.common,we.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Jt([we.lights,we.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Jn.physical={uniforms:Jt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Ba={r:0,b:0,g:0},$m=new Xe,Md=new ze;Md.set(-1,0,0,0,1,0,0,0,1);function Zm(s,e,t,n,i,r){let o=new Te(0),a=i===!0?0:1,c,l,h=null,d=0,u=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let M=y.backgroundBlurriness>0;_=e.get(_,M)}return _}function p(y){let _=!1,M=f(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),_=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(y,_){let M=f(_);M&&M.isCubeTexture?(l===void 0&&(l=new v(new k(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ls(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(_.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Md),l.material.toneMapped=Je.getTransfer(M.colorSpace)!==at,(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new v(new Qi(2,2),new kn({name:"BackgroundMaterial",uniforms:ls(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(M.colorSpace)!==at,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,_){y.getRGB(Ba,dc(s)),t.buffers.color.setClear(Ba.r,Ba.g,Ba.b,_,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Jm(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(D,B,V,H,I){let O=!1,W=d(D,H,V,B);r!==W&&(r=W,l(r.object)),O=f(D,H,V,I),O&&p(D,H,V,I),I!==null&&e.update(I,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(D,B,V,H),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,B,V,H){let I=H.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let W=D.isInstancedMesh===!0?D.id:0,U=O[W];U===void 0&&(U={},O[W]=U);let P=U[V.id];P===void 0&&(P={},U[V.id]=P);let F=P[I];return F===void 0&&(F=u(c()),P[I]=F),F}function u(D){let B=[],V=[],H=[];for(let I=0;I<t;I++)B[I]=0,V[I]=0,H[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,B,V,H){let I=r.attributes,O=B.attributes,W=0,U=V.getAttributes();for(let P in U)if(U[P].location>=0){let G=I[P],j=O[P];if(j===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),G===void 0||G.attribute!==j||j&&G.data!==j.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function p(D,B,V,H){let I={},O=B.attributes,W=0,U=V.getAttributes();for(let P in U)if(U[P].location>=0){let G=O[P];G===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(G=D.instanceColor));let j={};j.attribute=G,G&&G.data&&(j.data=G.data),I[P]=j,W++}r.attributes=I,r.attributesNum=W,r.index=H}function x(){let D=r.newAttributes;for(let B=0,V=D.length;B<V;B++)D[B]=0}function g(D){m(D,0)}function m(D,B){let V=r.newAttributes,H=r.enabledAttributes,I=r.attributeDivisors;V[D]=1,H[D]===0&&(s.enableVertexAttribArray(D),H[D]=1),I[D]!==B&&(s.vertexAttribDivisor(D,B),I[D]=B)}function y(){let D=r.newAttributes,B=r.enabledAttributes;for(let V=0,H=B.length;V<H;V++)B[V]!==D[V]&&(s.disableVertexAttribArray(V),B[V]=0)}function _(D,B,V,H,I,O,W){W===!0?s.vertexAttribIPointer(D,B,V,I,O):s.vertexAttribPointer(D,B,V,H,I,O)}function M(D,B,V,H){x();let I=H.attributes,O=V.getAttributes(),W=B.defaultAttributeValues;for(let U in O){let P=O[U];if(P.location>=0){let F=I[U];if(F===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let G=F.normalized,j=F.itemSize,ae=e.get(F);if(ae===void 0)continue;let K=ae.buffer,oe=ae.type,_e=ae.bytesPerElement,Ie=oe===s.INT||oe===s.UNSIGNED_INT||F.gpuType===Jo;if(F.isInterleavedBufferAttribute){let Me=F.data,ke=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,At=F.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ue=0;Ue<P.locationSize;Ue++)m(P.location+Ue,Me.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<P.locationSize;Ue++)g(P.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ue=0;Ue<P.locationSize;Ue++)_(P.location+Ue,j/P.locationSize,oe,G,ke*_e,(At+j/P.locationSize*Ue)*_e,Ie)}else{if(F.isInstancedBufferAttribute){for(let Me=0;Me<P.locationSize;Me++)m(P.location+Me,F.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Me=0;Me<P.locationSize;Me++)g(P.location+Me);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Me=0;Me<P.locationSize;Me++)_(P.location+Me,j/P.locationSize,oe,G,j*_e,j/P.locationSize*Me*_e,Ie)}}else if(W!==void 0){let G=W[U];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(P.location,G);break;case 3:s.vertexAttrib3fv(P.location,G);break;case 4:s.vertexAttrib4fv(P.location,G);break;default:s.vertexAttrib1fv(P.location,G)}}}}y()}function A(){b();for(let D in n){let B=n[D];for(let V in B){let H=B[V];for(let I in H){let O=H[I];for(let W in O)h(O[W].object),delete O[W];delete H[I]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let V in B){let H=B[V];for(let I in H){let O=H[I];for(let W in O)h(O[W].object),delete O[W];delete H[I]}}delete n[D.id]}function E(D){for(let B in n){let V=n[B];for(let H in V){let I=V[H];if(I[D.id]===void 0)continue;let O=I[D.id];for(let W in O)h(O[W].object),delete O[W];delete I[D.id]}}}function w(D){for(let B in n){let V=n[B],H=D.isInstancedMesh===!0?D.id:0,I=V[H];if(I!==void 0){for(let O in I){let W=I[O];for(let U in W)h(W[U].object),delete W[U];delete I[O]}delete V[H],Object.keys(V).length===0&&delete n[B]}}}function b(){T(),o=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function jm(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Rn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let w=E===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==hn&&E!==xn&&!w&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Pe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:S}}function eg(s){let e=this,t=null,n=0,i=!1,r=!1,o=new pn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:n,_=y*4,M=m.clippingState||null;c.value=M,M=h(p,u,_,f);for(let A=0;A!==_;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=f;_!==x;++_,M+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Vr=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new k(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:is});r.uniforms.tEquirect.value=t;let o=new v(i,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=Dt),new Ws(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ju=256,tg=3,ng=20,_d=256,vd=16,ig=3,sg=new q,rg=new Te,Oa=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new v(new k(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=sg}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(rg));let g=new Ws(n,i,h);return g.position.copy(a),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ju,cc(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ys?this._setSize(e.image.length===0?ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qu(e,!1,!1),n=Math.log2(e)-tg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rs||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=og(),this._integrationMaterial=ag());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-ig)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(_d*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Qu(s,e,t){return new Vr(s,{minFilter:bn,generateMipmaps:e,type:Dn,colorSpace:tn,depthBuffer:t})}function Wr(s,e,t){return new kn({name:s,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:sn,blending:is,depthTest:!1,depthWrite:!1})}function og(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ag(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function lg(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function cg(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ko||f===$o)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Vr(p.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ko||f===$o,x=f===rs||f===Ys;if(p||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Oa(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&c(y)?(n===null&&(n=new Oa(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ko?u.mapping=rs:f===$o&&(u.mapping=Ys),u}function c(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function hg(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&$i("WebGLRenderer: "+n+" extension not supported."),i}}}function ug(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],s.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?Mr:Er,M=new _(Math.ceil(y/3)*6,1),A=M.array;if(x!==null){let E=x.array;m=x.version;for(let w=0,b=0;w<y;w+=3){let T=E[w+0],D=E[w+1],B=E[w+2];A[b++]=T,A[b++]=D,A[b++]=D,A[b++]=B,A[b++]=B,A[b++]=T}}else{m=g.version;for(let E=0,w=0;E<y;E+=3){let b=E+0,T=E+1,D=E+2;A[w++]=b,A[w++]=T,A[w++]=T,A[w++]=D,A[w++]=D,A[w++]=b}}M.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function dg(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function fg(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function pg(s,e,t){let n=new WeakMap,i=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=a.attributes.position.count*_,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*A*4*d),E=new yr(S,M,A,d);E.type=xn,E.needsUpdate=!0;let w=_*4;for(let T=0;T<d;T++){let D=g[T],B=m[T],V=y[T],H=M*A*4*T;for(let I=0;I<D.count;I++){let O=I*w;f===!0&&(i.fromBufferAttribute(D,I),S[H+O+0]=i.x,S[H+O+1]=i.y,S[H+O+2]=i.z,S[H+O+3]=0),p===!0&&(i.fromBufferAttribute(B,I),S[H+O+4]=i.x,S[H+O+5]=i.y,S[H+O+6]=i.z,S[H+O+7]=0),x===!0&&(i.fromBufferAttribute(V,I),S[H+O+8]=i.x,S[H+O+9]=i.y,S[H+O+10]=i.z,S[H+O+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:E,size:new Be(M,A)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function mg(s,e,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var gg={[kl]:"LINEAR_TONE_MAPPING",[Vl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function xg(s,e,t,n,i,r){let o=new gn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new yt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new v(h,d),f=new ns(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,_=[],M=!1;this.setSize=function(A,S){o.setSize(A,S),a!==null&&a.setSize(A,S),c!==null&&c.setSize(A,S);for(let E=0;E<_.length;E++){let w=_[E];w.setSize&&w.setSize(A,S)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let S=o.width,E=o.height;_.length>0&&a===null&&(a=new gn(S,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(S,E,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&_.some(b=>b.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new pi(S,E),r===!0&&(l.format=Mi,l.type=as)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let b=0;b<_.length;b++){let T=_[b];T.setSize&&T.setSize(S,E),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(A,S){if(g||A.toneMapping===Kn&&_.length===0)return!1;if(y=S,S!==null){let E=S.width,w=S.height;(o.width!==E||o.height!==w)&&this.setSize(E,w)}return M===!1&&A.setRenderTarget(o),m=A.toneMapping,A.toneMapping=Kn,!0},this.hasRenderPass=function(){return M},this.end=function(A,S){A.toneMapping=m,g=!0;let E=o,w=a;for(let b=0;b<_.length;b++){let T=_[b];T.enabled!==!1&&(T.render(A,w,E,S),T.needsSwap!==!1&&(E=w,w=w===a?c:a))}if(p!==A.outputColorSpace||x!==A.toneMapping){p=A.outputColorSpace,x=A.toneMapping,d.defines={},Je.getTransfer(p)===at&&(d.defines.SRGB_TRANSFER="");let b=gg[x];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,A.setRenderTarget(y),A.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var wd=new zt,Sd=new pi(1,1),Td=new Tr(1),bd=new yr,Rd=new Po,Ad=new Sr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=nd[i];if(r===void 0&&(r=new Float32Array(i),nd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ga(s,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function yg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Eg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function Mg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function _g(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function vg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;od.set(n),s.uniformMatrix2fv(this.addr,!1,od),Ut(t,n)}}function wg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;rd.set(n),s.uniformMatrix3fv(this.addr,!1,rd),Ut(t,n)}}function Sg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;sd.set(n),s.uniformMatrix4fv(this.addr,!1,sd),Ut(t,n)}}function Tg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function Ag(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function Cg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ig(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Pg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function za(s){return s.version===0&&(s.compareFunction=rc,s.needsUpdate=!0),s}function Hg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=za(Sd):r=wd,t.setTexture2D(e||r,i)}function Dg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rd,i)}function Ng(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=za(Td):r=Ad,t.setTextureCube(e||r,i)}function Ug(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bd,i)}function Bg(s){switch(s){case 5126:return yg;case 35664:return Eg;case 35665:return Mg;case 35666:return _g;case 35674:return vg;case 35675:return wg;case 35676:return Sg;case 5124:case 35670:return Tg;case 35667:case 35671:return bg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ag;case 5125:return Cg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}function Fg(s,e){s.uniform1fv(this.addr,e)}function Og(s,e){let t=js(e,this.size,2);s.uniform2fv(this.addr,t)}function Gg(s,e){let t=js(e,this.size,3);s.uniform3fv(this.addr,t)}function zg(s,e){let t=js(e,this.size,4);s.uniform4fv(this.addr,t)}function kg(s,e){let t=js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Vg(s,e){let t=js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Wg(s,e){let t=js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Xg(s,e){s.uniform1iv(this.addr,e)}function qg(s,e){s.uniform2iv(this.addr,e)}function Yg(s,e){s.uniform3iv(this.addr,e)}function Kg(s,e){s.uniform4iv(this.addr,e)}function $g(s,e){s.uniform1uiv(this.addr,e)}function Zg(s,e){s.uniform2uiv(this.addr,e)}function Jg(s,e){s.uniform3uiv(this.addr,e)}function jg(s,e){s.uniform4uiv(this.addr,e)}function Qg(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=za(Sd):o=wd;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function ex(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rd,r[o])}function tx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=za(Td):o=Ad;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function nx(s,e,t){let n=this.cache,i=e.length,r=Ga(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||bd,r[o])}function ix(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return Gg;case 35666:return zg;case 35674:return kg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Kg;case 5125:return $g;case 36294:return Zg;case 36295:return Jg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bg(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}},Tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function sx(s,e,t){let n=s.name,i=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),o=_c.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ad(t,l===void 0?new wc(a,s,e):new Sc(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Tc(a),ad(t,d)),t=d}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);sx(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function ld(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var rx=37297,ox=0;function ax(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cd=new ze;function lx(s){Je._getMatrix(cd,Je.workingColorSpace,s);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(s)){case gr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ax(s.getShaderSource(e),a)}else return r}function cx(s,e){let t=lx(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[kl]:"Linear",[Vl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Kl]:"Neutral",[ql]:"Custom"};function ux(s,e){let t=hx[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fa=new q;function dx(){Je.getLuminanceCoefficients(Fa);let s=Fa.x.toFixed(4),e=Fa.y.toFixed(4),t=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function px(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function kr(s){return s!==""}function ud(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(s){return s.replace(gx,xx)}function xx(s,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(t)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(s){return s.replace(yx,Ex)}function Ex(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Mx={[qn]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function _x(s){return Mx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[Ys]:"ENVMAP_MODE_REFRACTION"};function wx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sx={[zl]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Tx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[s.combine]||"ENVMAP_BLENDING_NONE"}function bx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_x(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wx(t),d=Tx(t),u=fx(t),f=px(r),p=i.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(x=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Kn?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=bc(o),o=ud(o,t),o=dd(o,t),a=bc(a),a=ud(a,t),a=dd(a,t),o=fd(o),a=fd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,_=m+g+a,M=ld(i,i.VERTEX_SHADER,y),A=ld(i,i.FRAGMENT_SHADER,_);i.attachShader(p,M),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(T){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",B=i.getShaderInfoLog(M)||"",V=i.getShaderInfoLog(A)||"",H=D.trim(),I=B.trim(),O=V.trim(),W=!0,U=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,A);else{let P=hd(i,M,"vertex"),F=hd(i,A,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+P+`
`+F)}else H!==""?Pe("WebGLProgram: Program Info Log:",H):(I===""||O==="")&&(U=!1);U&&(T.diagnostics={runnable:W,programLog:H,vertexShader:{log:I,prefix:x},fragmentShader:{log:O,prefix:g}})}i.deleteShader(M),i.deleteShader(A),E=new Js(i,p),w=mx(i,p)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(p,rx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ox++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var Rx=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Ax(s){return s===Fi||s===Fr||s===Or}function Cx(s,e,t,n,i,r){let o=new Ds,a=new Rc,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,w,b,T,D,B){let V=T.fog,H=D.geometry,I=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?T.environment:null,O=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,W=e.get(E.envMap||I,O),U=u[E.type],P=n.precision;E.precision!==null&&(P=n.getMaxPrecision(E.precision),P!==E.precision&&Pe("WebGLProgram.getParameters:",E.precision,"not supported, using",P,"instead."));let F=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,G=F!==void 0?F.length:0,j=0;H.morphAttributes.position!==void 0&&(j=1),H.morphAttributes.normal!==void 0&&(j=2),H.morphAttributes.color!==void 0&&(j=3);let ae,K,oe,_e;if(U){let ve=Jn[U];ae=ve.vertexShader,K=ve.fragmentShader}else{ae=E.vertexShader,K=E.fragmentShader;let ve=a.getVertexShaderStage(E),ct=a.getFragmentShaderStage(E);a.update(E,ve,ct),oe=ve.id,_e=ct.id}let Ie=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,At=D.isBatchedMesh===!0,Ue=!!E.map,lt=!!E.matcap,ft=!!W,tt=ft&&W.isPMREMTexture===!0,Vt=!!E.aoMap,Lt=!!E.lightMap,rn=!!E.bumpMap&&E.wireframe===!1,vt=!!E.normalMap,Nn=!!E.displacementMap,Bt=!!E.emissiveMap,yn=!!E.metalnessMap,En=!!E.roughnessMap,Mn=E.anisotropy>0,Y=E.clearcoat>0,_n=E.diffuseRoughness>0,Et=E.dispersion>0,Mt=E.retroreflectivity>0,Ee=E.iridescence>0,Ht=E.sheen>0,Ne=E.transmission>0,Ve=Mn&&!!E.anisotropyMap,N=Y&&!!E.clearcoatMap,R=Y&&!!E.clearcoatNormalMap,Z=Y&&!!E.clearcoatRoughnessMap,le=_n&&!!E.diffuseRoughnessMap,re=Ee&&!!E.iridescenceMap,ue=Ee&&!!E.iridescenceThicknessMap,xe=Ht&&!!E.sheenColorMap,ne=Ht&&!!E.sheenRoughnessMap,ie=!!E.specularMap,pe=!!E.specularColorMap,z=!!E.specularIntensityMap,se=Ne&&!!E.transmissionMap,te=Ne&&!!E.thicknessMap,me=!!E.gradientMap,he=!!E.alphaMap,de=E.alphaTest>0,Le=!!E.alphaHash,Ke=!!E.extensions,ce=Kn;E.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ce=s.toneMapping);let De=tt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,qe={shaderID:U,shaderType:E.type,shaderName:E.name,vertexShader:ae,fragmentShader:K,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:P,batching:At,batchingColor:At&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,outputColorSpace:Ie===null?s.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:lt,envMap:ft,envMapMode:ft&&W.mapping,envMapPMREM:tt,envMapMaxLod:tt?De.length-1:null,envMapSize:tt?De[0].width:null,aoMap:Vt,lightMap:Lt,bumpMap:rn,normalMap:vt,displacementMap:Nn,emissiveMap:Bt,normalMapObjectSpace:vt&&E.normalMapType===Bu,normalMapTangentSpace:vt&&E.normalMapType===Da,packedNormalMap:vt&&E.normalMapType===Da&&Ax(E.normalMap.format),metalnessMap:yn,roughnessMap:En,anisotropy:Mn,anisotropyMap:Ve,clearcoat:Y,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:_n,diffuseRoughnessMap:le,dispersion:Et,retroreflection:Mt,iridescence:Ee,iridescenceMap:re,iridescenceThicknessMap:ue,sheen:Ht,sheenColorMap:xe,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:pe,specularIntensityMap:z,transmission:Ne,transmissionMap:se,thicknessMap:te,gradientMap:me,opaque:E.transparent===!1&&E.blending===qs&&E.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Le,combine:E.combine,mapUv:Ue&&f(E.map.channel),aoMapUv:Vt&&f(E.aoMap.channel),lightMapUv:Lt&&f(E.lightMap.channel),bumpMapUv:rn&&f(E.bumpMap.channel),normalMapUv:vt&&f(E.normalMap.channel),displacementMapUv:Nn&&f(E.displacementMap.channel),emissiveMapUv:Bt&&f(E.emissiveMap.channel),metalnessMapUv:yn&&f(E.metalnessMap.channel),roughnessMapUv:En&&f(E.roughnessMap.channel),anisotropyMapUv:Ve&&f(E.anisotropyMap.channel),clearcoatMapUv:N&&f(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(E.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(E.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(E.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(E.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(E.sheenRoughnessMap.channel),specularMapUv:ie&&f(E.specularMap.channel),specularColorMapUv:pe&&f(E.specularColorMap.channel),specularIntensityMapUv:z&&f(E.specularIntensityMap.channel),transmissionMapUv:se&&f(E.transmissionMap.channel),thicknessMapUv:te&&f(E.thicknessMap.channel),alphaMapUv:he&&f(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||Mn),vertexNormals:!!H.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Ue||he),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||H.attributes.normal===void 0&&vt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:j,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&Je.getTransfer(E.map.colorSpace)===at,decodeVideoTextureEmissive:Bt&&E.emissiveMap.isVideoTexture===!0&&Je.getTransfer(E.emissiveMap.colorSpace)===at,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===dt,flipSided:E.side===sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ke&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&E.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function x(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let b in E.defines)w.push(b),w.push(E.defines[b]);return E.isRawShaderMaterial===!1&&(g(w,E),m(w,E),w.push(s.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function g(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapPMREM),E.push(w.envMapMaxLod),E.push(w.envMapSize),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.diffuseRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.numSunLights),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numSunLightShadows),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.numLightProbeGrids),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function m(E,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function y(E){let w=u[E.type],b;if(w){let T=Jn[w];b=$u.clone(T.uniforms)}else b=E.uniforms;return b}function _(E,w){let b=h.get(w);return b!==void 0?++b.usedTimes:(b=new bx(s,w,E,i),l.push(b),h.set(w,b)),b}function M(E){if(--E.usedTimes===0){let w=l.indexOf(E);l[w]=l[l.length-1],l.pop(),h.delete(E.cacheKey),E.destroy()}}function A(E){a.remove(E)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:S}}function Ix(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Px(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function md(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,g,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function c(u,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let _=a(u,f,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?i.push(_):t.push(_)}function l(u,f,p,x,g,m){let y=a(u,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Px),n.length>1&&n.sort(f||md),i.length>1&&i.sort(f||md)}function d(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:d,sort:h}}function Lx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new gd,s.set(n,[o])):i>=r.length?(o=new gd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Hx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Te};break;case"SpotLight":t={position:new q,direction:new q,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function Dx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Nx=0;function Ux(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Bx(s){let e=new Hx,t=Dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let i=new q,r=new Xe,o=new Xe;function a(l){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,_=0,M=0,A=0,S=0,E=0,w=0,b=0,T=0;l.sort(Ux);for(let B=0,V=l.length;B<V;B++){let H=l[B],I=H.color,O=H.intensity,W=H.distance,U=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Fi?U=H.shadow.map.texture:U=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=I.r*O,d+=I.g*O,u+=I.b*O;else if(H.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(H.sh.coefficients[P],O);T++}else if(H.isSunLight){let P=e.get(H);if(P.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let F=H.shadow,G=t.get(H);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=U;let j=F.getViewportCount();for(let ae=0;ae<j;ae++)n.sunShadowMatrix[x+ae]=F.getMatrix(ae),n.sunShadowCascade[x+ae]=F._cascadeData[ae];x+=j,p++}n.sun[f]=P,f++}else if(H.isDirectionalLight){let P=e.get(H);if(P.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let F=H.shadow,G=t.get(H);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=H.shadow.matrix,A++}n.directional[g]=P,g++}else if(H.isSpotLight){let P=e.get(H);P.position.setFromMatrixPosition(H.matrixWorld),P.color.copy(I).multiplyScalar(O),P.distance=W,P.coneCos=Math.cos(H.angle),P.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),P.decay=H.decay,n.spot[y]=P;let F=H.shadow;if(H.map&&(n.spotLightMap[w]=H.map,w++,F.updateMatrices(H),H.castShadow&&b++),n.spotLightMatrix[y]=F.matrix,H.castShadow){let G=t.get(H);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=U,E++}y++}else if(H.isRectAreaLight){let P=e.get(H);P.color.copy(I).multiplyScalar(O),P.halfWidth.set(H.width*.5,0,0),P.halfHeight.set(0,H.height*.5,0),n.rectArea[_]=P,_++}else if(H.isPointLight){let P=e.get(H);if(P.color.copy(H.color).multiplyScalar(H.intensity),P.distance=H.distance,P.decay=H.decay,H.castShadow){let F=H.shadow,G=t.get(H);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=H.shadow.matrix,S++}n.point[m]=P,m++}else if(H.isHemisphereLight){let P=e.get(H);P.skyColor.copy(H.color).multiplyScalar(O),P.groundColor.copy(H.groundColor).multiplyScalar(O),n.hemi[M]=P,M++}}_>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==y||D.rectAreaLength!==_||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==A||D.numPointShadows!==S||D.numSpotShadows!==E||D.numSpotMaps!==w||D.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=y,D.rectAreaLength=_,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=A,D.numPointShadows=S,D.numSpotShadows=E,D.numSpotMaps=w,D.numLightProbes=T,n.version=Nx++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let M=l[y];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function xd(s){let e=new Bx(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Fx(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new xd(s),e.set(i,[a])):r>=o.length?(a=new xd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,zx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],kx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],yd=new Xe,zr=new q,vc=new q;function Vx(s,e,t){let n=new Ni,i=new Be,r=new Be,o=new ht,a=new Uo,c=new Bo,l={},h=t.maxTextureSize,d={[Yn]:sn,[sn]:Yn,[dt]:dt},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Ox,fragmentShader:Gx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new v(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qn;let m=this.type;this.render=function(S,E,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===fu&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qn);let b=s.getRenderTarget(),T=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),B=s.state;B.setBlending(is),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=m!==this.type;V&&E.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(I=>I.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,I=S.length;H<I;H++){let O=S[H],W=O.shadow;if(W===void 0){Pe("WebGLShadowMap:",O,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let U=W.getFrameExtents();i.multiply(U),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,W.mapSize.y=r.y));let P=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=P,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Xs){if(O.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new gn(i.x,i.y,{format:Fi,type:Dn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),W.map.texture.name=O.name+".shadowMap",W.map.depthTexture=new pi(i.x,i.y,xn),W.map.depthTexture.name=O.name+".shadowMapDepth",W.map.depthTexture.format=li,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Rt,W.map.depthTexture.magFilter=Rt}else O.isPointLight?(W.map=new Vr(i.x),W.map.depthTexture=new Tr(i.x,Hn)):(W.map=new gn(i.x,i.y),W.map.depthTexture=new pi(i.x,i.y,Hn)),W.map.depthTexture.name=O.name+".shadowMap",W.map.depthTexture.format=li,this.type===qn?(W.map.depthTexture.compareFunction=P?sc:ic,W.map.depthTexture.minFilter=Dt,W.map.depthTexture.magFilter=Dt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Rt,W.map.depthTexture.magFilter=Rt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let F=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();O.isPointLight!==!0&&W.updateMatrices(O,w);let G=W.camera.layers.mask&4294967294?W.camera.layers:w.layers;for(let j=0;j<F;j++){let ae=W.getCamera(j);if(O.isPointLight){let K=W.camera,oe=W.matrix,_e=O.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),zr.setFromMatrixPosition(O.matrixWorld),K.position.copy(zr),vc.copy(K.position),vc.add(zx[j]),K.up.copy(kx[j]),K.lookAt(vc),K.updateMatrixWorld(),oe.makeTranslation(-zr.x,-zr.y,-zr.z),yd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(yd,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,j),s.clear();else{j===0&&(s.setRenderTarget(W.map),s.clear());let K=W.getViewport(j);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(o)}n=W.getFrustum(j),M(E,w,ae,O,G,this.type)}W.isPointLightShadow!==!0&&this.type===Xs&&y(W,w),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,T,D)};function y(S,E){let w=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(i.x,i.y,{format:Fi,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,w,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,w,f,x,null)}function _(S,E,w,b){let T=null,D=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)T=D;else if(T=w.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=T.uuid,V=E.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let I=H[V];I===void 0&&(I=T.clone(),H[V]=I,E.addEventListener("dispose",A)),T=I}if(T.visible=E.visible,T.wireframe=E.wireframe,b===Xs?T.side=E.shadowSide!==null?E.shadowSide:E.side:T.side=E.shadowSide!==null?E.shadowSide:d[E.side],T.alphaMap=E.alphaMap,T.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,T.map=E.map,T.clipShadows=E.clipShadows,T.clippingPlanes=E.clippingPlanes,T.clipIntersection=E.clipIntersection,T.displacementMap=E.displacementMap,T.displacementScale=E.displacementScale,T.displacementBias=E.displacementBias,T.wireframeLinewidth=E.wireframeLinewidth,T.linewidth=E.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=s.properties.get(T);B.light=w}return T}function M(S,E,w,b,T,D){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let H=e.update(S),I=S.material;if(Array.isArray(I)){let O=H.groups;for(let W=0,U=O.length;W<U;W++){let P=O[W],F=I[P.materialIndex];if(F&&F.visible){let G=_(S,F,b,D);S.onBeforeShadow(s,S,E,w,H,G,P),s.renderBufferDirect(w,null,H,G,S,P),S.onAfterShadow(s,S,E,w,H,G,P)}}}else if(I.visible){let O=_(S,I,b,D);S.onBeforeShadow(s,S,E,w,H,O,null),s.renderBufferDirect(w,null,H,O,S,null),S.onAfterShadow(s,S,E,w,H,O,null)}}let V=S.children;for(let H=0,I=V.length;H<I;H++)M(V[H],E,w,b,T,D)}function A(S){S.target.removeEventListener("dispose",A);for(let w in l){let b=l[w],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function Wx(s,e){function t(){let z=!1,se=new ht,te=null,me=new ht(0,0,0,0);return{setMask:function(he){te!==he&&!z&&(s.colorMask(he,he,he,he),te=he)},setLocked:function(he){z=he},setClear:function(he,de,Le,Ke,ce){ce===!0&&(he*=Ke,de*=Ke,Le*=Ke),se.set(he,de,Le,Ke),me.equals(se)===!1&&(s.clearColor(he,de,Le,Ke),me.copy(se))},reset:function(){z=!1,te=null,me.set(-1,0,0,0)}}}function n(){let z=!1,se=!1,te=null,me=null,he=null;return{setReversed:function(de){if(se!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),se=de;let Ke=he;he=null,this.setClear(Ke)}},getReversed:function(){return se},setTest:function(de){de?Me(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(de){te!==de&&!z&&(s.depthMask(de),te=de)},setFunc:function(de){if(se&&(de=Yu[de]),me!==de){switch(de){case vo:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case To:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=de}},setLocked:function(de){z=de},setClear:function(de){he!==de&&(he=de,se&&(de=1-de),s.clearDepth(de))},reset:function(){z=!1,te=null,me=null,he=null,se=!1}}}function i(){let z=!1,se=null,te=null,me=null,he=null,de=null,Le=null,Ke=null,ce=null;return{setTest:function(De){z||(De?Me(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(De){se!==De&&!z&&(s.stencilMask(De),se=De)},setFunc:function(De,qe,ve){(te!==De||me!==qe||he!==ve)&&(s.stencilFunc(De,qe,ve),te=De,me=qe,he=ve)},setOp:function(De,qe,ve){(de!==De||Le!==qe||Ke!==ve)&&(s.stencilOp(De,qe,ve),de=De,Le=qe,Ke=ve)},setLocked:function(De){z=De},setClear:function(De){ce!==De&&(s.clearStencil(De),ce=De)},reset:function(){z=!1,se=null,te=null,me=null,he=null,de=null,Le=null,Ke=null,ce=null}}}let r=new t,o=new n,a=new i,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,_=null,M=null,A=null,S=null,E=null,w=new Te(0,0,0),b=0,T=!1,D=null,B=null,V=null,H=null,I=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,U=0,P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),W=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),W=U>=2);let F=null,G={},j=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),K=new ht().fromArray(j),oe=new ht().fromArray(ae);function _e(z,se,te,me){let he=new Uint8Array(4),de=s.createTexture();s.bindTexture(z,de),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<te;Le++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(se+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return de}let Ie={};Ie[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Ie[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ie[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(s.DEPTH_TEST),o.setFunc(As),rn(!1),vt(Nl),Me(s.CULL_FACE),Vt(is);function Me(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function ke(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function At(z,se){return u[z]!==se?(s.bindFramebuffer(z,se),u[z]=se,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=se),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Ue(z,se){let te=p,me=!1;if(z){te=f.get(se),te===void 0&&(te=[],f.set(se,te));let he=z.textures;if(te.length!==he.length||te[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Le=he.length;de<Le;de++)te[de]=s.COLOR_ATTACHMENT0+de;te.length=he.length,me=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,me=!0);me&&s.drawBuffers(te)}function lt(z){return x!==z?(s.useProgram(z),x=z,!0):!1}let ft={[ss]:s.FUNC_ADD,[mu]:s.FUNC_SUBTRACT,[gu]:s.FUNC_REVERSE_SUBTRACT};ft[xu]=s.MIN,ft[yu]=s.MAX;let tt={[Eu]:s.ZERO,[Mu]:s.ONE,[_u]:s.SRC_COLOR,[Ol]:s.SRC_ALPHA,[Ru]:s.SRC_ALPHA_SATURATE,[Tu]:s.DST_COLOR,[wu]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[Gl]:s.ONE_MINUS_SRC_ALPHA,[bu]:s.ONE_MINUS_DST_COLOR,[Su]:s.ONE_MINUS_DST_ALPHA,[Au]:s.CONSTANT_COLOR,[Cu]:s.ONE_MINUS_CONSTANT_COLOR,[Iu]:s.CONSTANT_ALPHA,[Pu]:s.ONE_MINUS_CONSTANT_ALPHA};function Vt(z,se,te,me,he,de,Le,Ke,ce,De){if(z===is){g===!0&&(ke(s.BLEND),g=!1);return}if(g===!1&&(Me(s.BLEND),g=!0),z!==pu){if(z!==m||De!==T){if((y!==ss||A!==ss)&&(s.blendEquation(s.FUNC_ADD),y=ss,A=ss),De)switch(z){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ul:s.blendFunc(s.ONE,s.ONE);break;case Bl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",z);break}else switch(z){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ul:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bl:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",z);break}_=null,M=null,S=null,E=null,w.set(0,0,0),b=0,m=z,T=De}return}he=he||se,de=de||te,Le=Le||me,(se!==y||he!==A)&&(s.blendEquationSeparate(ft[se],ft[he]),y=se,A=he),(te!==_||me!==M||de!==S||Le!==E)&&(s.blendFuncSeparate(tt[te],tt[me],tt[de],tt[Le]),_=te,M=me,S=de,E=Le),(Ke.equals(w)===!1||ce!==b)&&(s.blendColor(Ke.r,Ke.g,Ke.b,ce),w.copy(Ke),b=ce),m=z,T=!1}function Lt(z,se){z.side===dt?ke(s.CULL_FACE):Me(s.CULL_FACE);let te=z.side===sn;se&&(te=!te),rn(te),z.blending===qs&&z.transparent===!1?Vt(is):Vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let me=z.stencilWrite;a.setTest(me),me&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function rn(z){D!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),D=z)}function vt(z){z!==uu?(Me(s.CULL_FACE),z!==B&&(z===Nl?s.cullFace(s.BACK):z===du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),B=z}function Nn(z){z!==V&&(W&&s.lineWidth(z),V=z)}function Bt(z,se,te){z?(Me(s.POLYGON_OFFSET_FILL),(H!==se||I!==te)&&(H=se,I=te,o.getReversed()&&(se=-se,te=-te),s.polygonOffset(se,te))):ke(s.POLYGON_OFFSET_FILL)}function yn(z){z?Me(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function En(z){z===void 0&&(z=s.TEXTURE0+O-1),F!==z&&(s.activeTexture(z),F=z)}function Mn(z,se,te){te===void 0&&(F===null?te=s.TEXTURE0+O-1:te=F);let me=G[te];me===void 0&&(me={type:void 0,texture:void 0},G[te]=me),(me.type!==z||me.texture!==se)&&(F!==te&&(s.activeTexture(te),F=te),s.bindTexture(z,se||Ie[z]),me.type=z,me.texture=se)}function Y(){let z=G[F];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _n(){try{s.compressedTexImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Mt(){try{s.texSubImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ee(){try{s.texSubImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Ve(){try{s.texStorage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function N(){try{s.texStorage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function R(){try{s.texImage2D(...arguments)}catch(z){Fe("WebGLState:",z)}}function Z(){try{s.texImage3D(...arguments)}catch(z){Fe("WebGLState:",z)}}function le(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function re(z,se){d[z]!==se&&(s.pixelStorei(z,se),d[z]=se)}function ue(z){K.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),K.copy(z))}function xe(z){oe.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ne(z,se){let te=l.get(se);te===void 0&&(te=new WeakMap,l.set(se,te));let me=te.get(z);me===void 0&&(me=s.getUniformBlockIndex(se,z.name),s.uniformBlockBinding(se,me,me),te.set(z,me))}function ie(z,se,te){let he=l.get(se).get(z);c[he]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,te),c[he]=te)}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,G={},u={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,_=null,M=null,A=null,S=null,E=null,w=new Te(0,0,0),b=0,T=!1,D=null,B=null,V=null,H=null,I=null,K.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:ke,bindFramebuffer:At,drawBuffers:Ue,useProgram:lt,setBlending:Vt,setMaterial:Lt,setFlipSided:rn,setCullFace:vt,setLineWidth:Nn,setPolygonOffset:Bt,setScissorTest:yn,activeTexture:En,bindTexture:Mn,unbindTexture:Y,compressedTexImage2D:_n,compressedTexImage3D:Et,texImage2D:R,texImage3D:Z,pixelStorei:re,getParameter:le,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ve,texStorage3D:N,texSubImage2D:Mt,texSubImage3D:Ee,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Ne,scissor:ue,viewport:xe,reset:pe}}function Xx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,R){return g?new OffscreenCanvas(N,R):Ps("canvas")}function y(N,R,Z){let le=1,re=Ve(N);if((re.width>Z||re.height>Z)&&(le=Z/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(le*re.width),xe=Math.floor(le*re.height);u===void 0&&(u=m(ue,xe));let ne=R?m(ue,xe):u;return ne.width=ue,ne.height=xe,ne.getContext("2d").drawImage(N,0,0,ue,xe),Pe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ue+"x"+xe+")."),ne}else return"data"in N&&Pe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function _(N){return N.generateMipmaps}function M(N){s.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,R,Z,le,re,ue=!1){if(N!==null){if(s[N]!==void 0)return s[N];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=R;if(R===s.RED&&(Z===s.FLOAT&&(ne=s.R32F),Z===s.HALF_FLOAT&&(ne=s.R16F),Z===s.UNSIGNED_BYTE&&(ne=s.R8),Z===s.UNSIGNED_SHORT&&xe&&(ne=xe.R16_EXT),Z===s.SHORT&&xe&&(ne=xe.R16_SNORM_EXT)),R===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.R8UI),Z===s.UNSIGNED_SHORT&&(ne=s.R16UI),Z===s.UNSIGNED_INT&&(ne=s.R32UI),Z===s.BYTE&&(ne=s.R8I),Z===s.SHORT&&(ne=s.R16I),Z===s.INT&&(ne=s.R32I)),R===s.RG&&(Z===s.FLOAT&&(ne=s.RG32F),Z===s.HALF_FLOAT&&(ne=s.RG16F),Z===s.UNSIGNED_BYTE&&(ne=s.RG8),Z===s.UNSIGNED_SHORT&&xe&&(ne=xe.RG16_EXT),Z===s.SHORT&&xe&&(ne=xe.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RG16UI),Z===s.UNSIGNED_INT&&(ne=s.RG32UI),Z===s.BYTE&&(ne=s.RG8I),Z===s.SHORT&&(ne=s.RG16I),Z===s.INT&&(ne=s.RG32I)),R===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),Z===s.UNSIGNED_INT&&(ne=s.RGB32UI),Z===s.BYTE&&(ne=s.RGB8I),Z===s.SHORT&&(ne=s.RGB16I),Z===s.INT&&(ne=s.RGB32I)),R===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ne=s.RGBA32UI),Z===s.BYTE&&(ne=s.RGBA8I),Z===s.SHORT&&(ne=s.RGBA16I),Z===s.INT&&(ne=s.RGBA32I)),R===s.RGB&&(Z===s.UNSIGNED_SHORT&&xe&&(ne=xe.RGB16_EXT),Z===s.SHORT&&xe&&(ne=xe.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),R===s.RGBA){let ie=ue?gr:Je.getTransfer(re);Z===s.FLOAT&&(ne=s.RGBA32F),Z===s.HALF_FLOAT&&(ne=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ne=ie===at?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&xe&&(ne=xe.RGBA16_EXT),Z===s.SHORT&&xe&&(ne=xe.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function E(N,R){let Z;return N?R===null||R===Hn||R===as?Z=s.DEPTH24_STENCIL8:R===xn?Z=s.DEPTH32F_STENCIL8:R===$s&&(Z=s.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Hn||R===as?Z=s.DEPTH_COMPONENT24:R===xn?Z=s.DEPTH_COMPONENT32F:R===$s&&(Z=s.DEPTH_COMPONENT16),Z}function w(N,R){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==Rt&&N.minFilter!==Dt?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function b(N){let R=new WeakRef(N);n.get(N).__ref=R,p.add(R),x.register(N,R,R)}function T(N){let R=n.get(N).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function D(N){V(N.target)}function B(N){H(N.target)}function V(N){N.removeEventListener("dispose",D),T(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function H(N){N.removeEventListener("dispose",B),T(N),U(N)}function I(){for(let N of p){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?H(R):V(R))}p.clear(),d.clear()}function O(N){let R=n.get(N);if(R.__webglInit===void 0)return;let Z=N.source,le=f.get(Z);if(le){let re=le[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&W(N),Object.keys(le).length===0&&f.delete(Z)}n.remove(N)}function W(N){let R=n.get(N);s.deleteTexture(R.__webglTexture);let Z=N.source,le=f.get(Z);delete le[R.__cacheKey],o.memory.textures--}function U(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&V(Z),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let ue=0;ue<R.__webglFramebuffer[re].length;ue++)s.deleteFramebuffer(R.__webglFramebuffer[re][ue]);else s.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)s.deleteFramebuffer(R.__webglFramebuffer[re]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let le=N.textures;for(let re=0,ue=le.length;re<ue;re++){let xe=n.get(le[re]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),o.memory.textures--),n.remove(le[re])}n.remove(N)}let P=0;function F(){P=0}function G(){return P}function j(N){P=N}function ae(){let N=P;return N>=i.maxTextures&&Pe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),P+=1,N}function K(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function oe(N,R){let Z=n.get(N);if(N.isVideoTexture&&Ht(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let le=N.image;if(le===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Z,N,R);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+R)}function _e(N,R){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Lt(Z,N,R);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+R)}function Ie(N,R){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Lt(Z,N,R);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+R)}function Me(N,R){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){rn(Z,N,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+R)}let ke={[Hi]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[Cs]:s.MIRRORED_REPEAT},At={[Rt]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[os]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[Ks]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},Ue={[Ou]:s.NEVER,[rc]:s.ALWAYS,[Gu]:s.LESS,[ic]:s.LEQUAL,[zu]:s.EQUAL,[sc]:s.GEQUAL,[ku]:s.GREATER,[Vu]:s.NOTEQUAL};function lt(N,R){if(R.type===xn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Dt||R.magFilter===Ks||R.magFilter===os||R.magFilter===bn||R.minFilter===Dt||R.minFilter===Ks||R.minFilter===os||R.minFilter===bn)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ke[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ke[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ke[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,At[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,At[R.minFilter]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Ue[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Rt||R.minFilter!==os&&R.minFilter!==bn||R.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ft(N,R){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",D),b(R));let le=R.source,re=f.get(le);re===void 0&&(re={},f.set(le,re));let ue=K(R);if(ue!==N.__cacheKey){re[ue]===void 0&&(re[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),re[ue].usedTimes++;let xe=re[N.__cacheKey];xe!==void 0&&(re[N.__cacheKey].usedTimes--,xe.usedTimes===0&&W(R)),N.__cacheKey=ue,N.__webglTexture=re[ue].texture}return Z}function tt(N,R,Z){return Math.floor(Math.floor(N/Z)/R)}function Vt(N,R,Z,le){let ue=N.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,Z,le,R.data);else{ue.sort((z,se)=>z.start-se.start);let xe=0;for(let z=1;z<ue.length;z++){let se=ue[xe],te=ue[z],me=se.start+se.count,he=tt(te.start,R.width,4),de=tt(se.start,R.width,4);te.start<=me+1&&he===de&&tt(te.start+te.count-1,R.width,4)===he?se.count=Math.max(se.count,te.start+te.count-se.start):(++xe,ue[xe]=te)}ue.length=xe+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let z=0,se=ue.length;z<se;z++){let te=ue[z],me=Math.floor(te.start/4),he=Math.ceil(te.count/4),de=me%R.width,Le=Math.floor(me/R.width),Ke=he,ce=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,de,Le,Ke,ce,Z,le,R.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,pe)}}function Lt(N,R,Z){let le=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(le=s.TEXTURE_3D);let re=ft(N,R),ue=R.source;t.bindTexture(le,N.__webglTexture,s.TEXTURE0+Z);let xe=n.get(ue);if(ue.version!==xe.__version||re===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ce=Je.getPrimaries(Je.workingColorSpace),De=R.colorSpace===_i?null:Je.getPrimaries(R.colorSpace),qe=R.colorSpace===_i||ce===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let ie=y(R.image,!1,i.maxTextureSize);ie=Ne(R,ie);let pe=r.convert(R.format,R.colorSpace),z=r.convert(R.type),se=S(R.internalFormat,pe,z,R.normalized,R.colorSpace,R.isVideoTexture);lt(le,R);let te,me=R.mipmaps,he=R.isVideoTexture!==!0,de=xe.__version===void 0||re===!0,Le=ue.dataReady,Ke=w(R,ie);if(R.isDepthTexture)se=E(R.format===Mi,R.type),de&&(he?t.texStorage2D(s.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,pe,z,null));else if(R.isDataTexture)if(me.length>0){he&&de&&t.texStorage2D(s.TEXTURE_2D,Ke,se,me[0].width,me[0].height);for(let ce=0,De=me.length;ce<De;ce++)te=me[ce],he?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,pe,z,te.data):t.texImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,pe,z,te.data);R.generateMipmaps=!1}else he?(de&&t.texStorage2D(s.TEXTURE_2D,Ke,se,ie.width,ie.height),Le&&Vt(R,ie,pe,z)):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,pe,z,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){he&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,se,me[0].width,me[0].height,ie.depth);for(let ce=0,De=me.length;ce<De;ce++)if(te=me[ce],R.format!==Rn)if(pe!==null)if(he){if(Le)if(R.layerUpdates.size>0){let qe=mc(te.width,te.height,R.format,R.type);for(let ve of R.layerUpdates){let ct=te.data.subarray(ve*qe/te.data.BYTES_PER_ELEMENT,(ve+1)*qe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,ve,te.width,te.height,1,pe,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,pe,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,se,te.width,te.height,ie.depth,0,te.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,ie.depth,pe,z,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,se,te.width,te.height,ie.depth,0,pe,z,te.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{he&&de&&t.texStorage2D(s.TEXTURE_2D,Ke,se,me[0].width,me[0].height);for(let ce=0,De=me.length;ce<De;ce++)te=me[ce],R.format!==Rn?pe!==null?he?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,te.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,te.width,te.height,pe,z,te.data):t.texImage2D(s.TEXTURE_2D,ce,se,te.width,te.height,0,pe,z,te.data)}else if(R.isDataArrayTexture)if(he){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,se,ie.width,ie.height,ie.depth),Le)if(R.layerUpdates.size>0){let ce=mc(ie.width,ie.height,R.format,R.type);for(let De of R.layerUpdates){let qe=ie.data.subarray(De*ce/ie.data.BYTES_PER_ELEMENT,(De+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,De,ie.width,ie.height,1,pe,z,qe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,z,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,pe,z,ie.data);else if(R.isData3DTexture)he?(de&&t.texStorage3D(s.TEXTURE_3D,Ke,se,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,z,ie.data)):t.texImage3D(s.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,pe,z,ie.data);else if(R.isFramebufferTexture){if(de)if(he)t.texStorage2D(s.TEXTURE_2D,Ke,se,ie.width,ie.height);else{let ce=ie.width,De=ie.height;for(let qe=0;qe<Ke;qe++)t.texImage2D(s.TEXTURE_2D,qe,se,ce,De,0,pe,z,null),ce>>=1,De>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){let ce=s.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ie.parentNode!==ce){ce.appendChild(ie),d.add(R),ce.onpaint=De=>{let qe=De.changedElements;for(let ve of d)qe.includes(ve.image)&&(ve.needsUpdate=!0)},ce.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{let qe=s.RGBA,ve=s.RGBA,ct=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qe,ve,ct,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&de){let ce=Ve(me[0]);t.texStorage2D(s.TEXTURE_2D,Ke,se,ce.width,ce.height)}for(let ce=0,De=me.length;ce<De;ce++)te=me[ce],he?Le&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,pe,z,te):t.texImage2D(s.TEXTURE_2D,ce,se,pe,z,te);R.generateMipmaps=!1}else if(he){if(de){let ce=Ve(ie);t.texStorage2D(s.TEXTURE_2D,Ke,se,ce.width,ce.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,z,ie)}else t.texImage2D(s.TEXTURE_2D,0,se,pe,z,ie);_(R)&&R.mipmapsAutoUpdate===!0&&M(le),xe.__version=ue.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function rn(N,R,Z){if(R.image.length!==6)return;let le=ft(N,R),re=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Z);let ue=n.get(re);if(re.version!==ue.__version||le===!0){t.activeTexture(s.TEXTURE0+Z);let xe=Je.getPrimaries(Je.workingColorSpace),ne=R.colorSpace===_i?null:Je.getPrimaries(R.colorSpace),ie=R.colorSpace===_i||xe===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let pe=R.isCompressedTexture||R.image[0].isCompressedTexture,z=R.image[0]&&R.image[0].isDataTexture,se=[];for(let ve=0;ve<6;ve++)!pe&&!z?se[ve]=y(R.image[ve],!0,i.maxCubemapSize):se[ve]=z?R.image[ve].image:R.image[ve],se[ve]=Ne(R,se[ve]);let te=se[0],me=r.convert(R.format,R.colorSpace),he=r.convert(R.type),de=S(R.internalFormat,me,he,R.normalized,R.colorSpace),Le=R.isVideoTexture!==!0,Ke=ue.__version===void 0||le===!0,ce=re.dataReady,De=w(R,te);lt(s.TEXTURE_CUBE_MAP,R);let qe;if(R.isDepthTexture){if(de=E(R.format===Mi,R.type),Ke)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,te.width,te.height);else for(let ve=0;ve<6;ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,te.width,te.height,0,me,he,null)}else if(pe){Le&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,de,te.width,te.height);for(let ve=0;ve<6;ve++){qe=se[ve].mipmaps;for(let ct=0;ct<qe.length;ct++){let Ft=qe[ct];R.format!==Rn?me!==null?Le?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct,0,0,Ft.width,Ft.height,me,Ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct,de,Ft.width,Ft.height,0,Ft.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct,0,0,Ft.width,Ft.height,me,he,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct,de,Ft.width,Ft.height,0,me,he,Ft.data)}}}else{if(qe=R.mipmaps,Le&&Ke){qe.length>0&&De++;let ve=Ve(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,de,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(z){Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,se[ve].width,se[ve].height,me,he,se[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,se[ve].width,se[ve].height,0,me,he,se[ve].data);for(let ct=0;ct<qe.length;ct++){let Si=qe[ct].image[ve].image;Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct+1,0,0,Si.width,Si.height,me,he,Si.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct+1,de,Si.width,Si.height,0,me,he,Si.data)}}else{Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me,he,se[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,me,he,se[ve]);for(let ct=0;ct<qe.length;ct++){let Ft=qe[ct];Le?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct+1,0,0,me,he,Ft.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ct+1,de,me,he,Ft.image[ve])}}}_(R)&&R.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ue.__version=re.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function vt(N,R,Z,le,re,ue){let xe=r.convert(Z.format,Z.colorSpace),ne=r.convert(Z.type),ie=S(Z.internalFormat,xe,ne,Z.normalized,Z.colorSpace),pe=n.get(R),z=n.get(Z);if(z.__renderTarget=R,!pe.__hasExternalTextures){let se=Math.max(1,R.width>>ue),te=Math.max(1,R.height>>ue);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ue,ie,se,te,R.depth,0,xe,ne,null):t.texImage2D(re,ue,ie,se,te,0,xe,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Ee(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,re,z.__webglTexture,0,Mt(R)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,re,z.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Nn(N,R,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){let le=R.depthTexture,re=le&&le.isDepthTexture?le.type:null,ue=E(R.stencilBuffer,re),xe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ee(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(R),ue,R.width,R.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(R),ue,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,N)}else{let le=R.textures;for(let re=0;re<le.length;re++){let ue=le[re],xe=r.convert(ue.format,ue.colorSpace),ne=r.convert(ue.type),ie=S(ue.internalFormat,xe,ne,ue.normalized,ue.colorSpace);Ee(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt(R),ie,R.width,R.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt(R),ie,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ie,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(N,R,Z){let le=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(R.depthTexture);re.__renderTarget=R;let ue=le?R.depthTexture.image[0]:R.depthTexture.image;(!re.__webglTexture||ue.width!==R.width||ue.height!==R.height)&&(ue.width=R.width,ue.height=R.height,R.depthTexture.needsUpdate=!0),le?Me(R.depthTexture,0):oe(R.depthTexture,0);let xe=re.__webglTexture,ne=Mt(R),ie=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,pe=R.depthTexture.format===Mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===li)Ee(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ie,xe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ie,xe,0);else if(R.depthTexture.format===Mi)Ee(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ie,xe,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,pe,ie,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(N){let R=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let le=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),le){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=le}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let le=0;le<6;le++)Bt(R.__webglFramebuffer[le],N,le);else N.texture.mipmaps.length>0?Bt(R.__webglFramebuffer[0],N,0):Bt(R.__webglFramebuffer,N,0);else if(Z){R.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[le]),R.__webglDepthbuffer[le]===void 0)R.__webglDepthbuffer[le]=s.createRenderbuffer(),Nn(R.__webglDepthbuffer[le],N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ue)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Nn(R.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function En(N,R,Z){let le=n.get(N);R!==void 0&&vt(le.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&yn(N)}function Mn(N){let R=N.texture,Z=n.get(N),le=n.get(R);N.addEventListener("dispose",B),b(N);let re=N.textures,ue=N.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=R.version,o.memory.textures++),ue){Z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(R.mipmaps.length>0){Z.__webglFramebuffer[ne]=[];for(let ie=0;ie<R.mipmaps.length;ie++)Z.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else Z.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ne=0;ne<R.mipmaps.length;ne++)Z.__webglFramebuffer[ne]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ne=0,ie=re.length;ne<ie;ne++){let pe=n.get(re[ne]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&Ee(N)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];Z.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ne]);let pe=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),se=S(ie.internalFormat,pe,z,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),te=Mt(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,se,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Nn(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),lt(s.TEXTURE_CUBE_MAP,R);for(let ne=0;ne<6;ne++)if(R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)vt(Z.__webglFramebuffer[ne][ie],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else vt(Z.__webglFramebuffer[ne],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(R)?M(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ne=0,ie=re.length;ne<ie;ne++){let pe=re[ne],z=n.get(pe),se=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,z.__webglTexture),lt(se,pe),vt(Z.__webglFramebuffer,N,pe,s.COLOR_ATTACHMENT0+ne,se,0),_(pe)&&M(se)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ne=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,le.__webglTexture),lt(ne,R),R.mipmaps.length>0)for(let ie=0;ie<R.mipmaps.length;ie++)vt(Z.__webglFramebuffer[ie],N,R,s.COLOR_ATTACHMENT0,ne,ie);else vt(Z.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,ne,0);_(R)?M(ne):R.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&yn(N)}function Y(N){let R=N.textures;for(let Z=0,le=R.length;Z<le;Z++){let re=R[Z];if(_(re)&&re.mipmapsAutoUpdate===!0){let ue=A(N),xe=n.get(re).__webglTexture;t.bindTexture(ue,xe),M(ue),t.unbindTexture()}}}let _n=[];function Et(N){if(N.samples>0){if(Ee(N)===!1){let R=N.textures,Z=N.width,le=N.height,re=s.COLOR_BUFFER_BIT,ue=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(N),ne=R.length>1;if(ne)for(let pe=0;pe<R.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<R.length;pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let z=n.get(R[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,Z,le,0,0,Z,le,re,s.NEAREST),c===!0&&(_n.length=0,_n.push(s.COLOR_ATTACHMENT0+pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_n.push(ue),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let pe=0;pe<R.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let z=n.get(R[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Mt(N){return Math.min(i.maxSamples,N.samples)}function Ee(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ht(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Ne(N,R){let Z=N.colorSpace,le=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==tn&&Z!==_i&&(Je.getTransfer(Z)===at?(le!==Rn||re!==hn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",Z)),R}function Ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=_e,this.setTexture3D=Ie,this.setTextureCube=Me,this.rebindTextures=En,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ee,this.dispose=I}function qx(s,e){function t(n,i=_i){let r,o=Je.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===jo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ql)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return s.BYTE;if(n===Jl)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===Jo)return s.INT;if(n===Hn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===ec)return s.ALPHA;if(n===tc)return s.RGB;if(n===Rn)return s.RGBA;if(n===li)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===ea)return s.RED;if(n===ta)return s.RED_INTEGER;if(n===Fi)return s.RG;if(n===na)return s.RG_INTEGER;if(n===ia)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Br)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha||n===ua||n===da||n===Fr||n===fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ua)return r.COMPRESSED_R11_EAC;if(n===da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pa||n===ma||n===ga||n===xa||n===ya||n===Ea||n===Ma||n===_a||n===va||n===wa||n===Sa||n===Ta||n===ba||n===Ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Ca||n===Ia)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pa||n===La||n===Or||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:Yx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new v(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Fn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Cc,m={},y=t.getContextAttributes(),_=null,M=null,A=[],S=[],E=new Be,w=null,b=null,T=new _t;T.viewport=new ht;let D=new _t;D.viewport=new ht;let B=[T,D],V=new Xo,H=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=A[K];return oe===void 0&&(oe=new Ns,A[K]=oe),oe.getHandSpace()};function O(K){let oe=S.indexOf(K.inputSource);if(oe===-1)return;let _e=A[oe];_e!==void 0&&(_e.update(K.inputSource,K.frame,l||o),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",U);for(let K=0;K<A.length;K++){let oe=S[K];oe!==null&&(S[K]=null,A[K].disconnect(oe))}H=null,I=null,g.reset();for(let K in m)delete m[K];if(e.setRenderTarget(_),f=null,u=null,d=null,i=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),b!==null){let K=b.camera;K.fov=b.fov,K.zoom=b.zoom,K.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",W),i.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ie=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Mi:li,Ie=y.stencil?as:Hn);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ke),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new gn(u.textureWidth,u.textureHeight,{format:Rn,type:hn,depthTexture:new pi(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new gn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(K){for(let oe=0;oe<K.removed.length;oe++){let _e=K.removed[oe],Ie=S.indexOf(_e);Ie>=0&&(S[Ie]=null,A[Ie].disconnect(_e))}for(let oe=0;oe<K.added.length;oe++){let _e=K.added[oe],Ie=S.indexOf(_e);if(Ie===-1){for(let ke=0;ke<A.length;ke++)if(ke>=S.length){S.push(_e),Ie=ke;break}else if(S[ke]===null){S[ke]=_e,Ie=ke;break}if(Ie===-1)break}let Me=A[Ie];Me&&Me.connect(_e)}}function P(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let oe=K.near,_e=K.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),V.near=D.near=T.near=oe,V.far=D.far=T.far=_e,(H!==V.near||I!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),H=V.near,I=V.far),V.layers.mask=K.layers.mask|6,T.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let Ie=K.parent,Me=V.cameras;P(V,Ie);for(let ke=0;ke<Me.length;ke++)P(Me[ke],Ie);V.projectionMatrix.copy(T.projectionMatrix),V.projectionMatrixInverse.copy(T.projectionMatrixInverse),b===null&&K.isPerspectiveCamera&&(b={camera:K,fov:K.fov,zoom:K.zoom}),F(K,V,Ie)};function F(K,oe,_e){_e===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ji*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let G=null;function j(K,oe){if(h=oe.getViewerPose(l||o),p=oe,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ie=!1;_e.length!==V.cameras.length&&(V.cameras.length=0,Ie=!0);for(let Ue=0;Ue<_e.length;Ue++){let lt=_e[Ue],ft=null;if(f!==null)ft=f.getViewport(lt);else{let Vt=d.getViewSubImage(u,lt);ft=Vt.viewport,Ue===0&&(e.setRenderTargetTextures(M,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(M))}let tt=B[Ue];tt===void 0&&(tt=new _t,tt.layers.enable(Ue),tt.viewport=new ht,B[Ue]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(ft.x,ft.y,ft.width,ft.height),Ue===0&&(V.matrix.copy(tt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ie===!0&&V.cameras.push(tt)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ue=d.getDepthInformation(_e[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,i.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<_e.length;Ue++){let lt=_e[Ue].camera;if(lt){let ft=m[lt];ft||(ft=new br,m[lt]=ft);let tt=d.getCameraImage(lt);ft.sourceTexture=tt}}}}for(let _e=0;_e<A.length;_e++){let Ie=S[_e],Me=A[_e];Ie!==null&&Me!==void 0&&Me.update(Ie,oe,l||o)}G&&G(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let ae=new Ed;ae.setAnimationLoop(j),this.setAnimationLoop=function(K){G=K},this.dispose=function(){}}},$x=new Xe,Cd=new ze;Cd.set(-1,0,0,0,1,0,0,0,1);function Zx(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,dc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,M=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Jx(s,e,t,n){let i={},r={};function o(y,_){let M=_.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,_){let M=i[y.id];M===void 0&&(p(y),M=c(y),i[y.id]=M,y.addEventListener("dispose",g));let A=_.program;n.updateUBOMapping(y,A);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let _=s.createBuffer(),M=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(y){let _=i[y.id],M=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,E=M.length;S<E;S++){let w=M[S];if(Array.isArray(w))for(let b=0,T=w.length;b<T;b++)h(w[b],S,b,A);else h(w,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,_,M,A){if(u(y,_,M,A)===!0){let S=y.__offset,E=y.value;if(Array.isArray(E)){let w=0;for(let b=0;b<E.length;b++){let T=E[b],D=x(T,!0);d(T,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(E,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function d(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function u(y,_,M,A){let S=y.value,E=_+"_"+M;if(Array.isArray(S)){A[E]===void 0&&(A[E]=[]);let w=A[E],b=!1;for(let T=0;T<S.length;T++)f(S[T],w,T)===!0&&(b=!0);return b}return f(S,A,E)}function f(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let A=_[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let _=y.uniforms,M=0,A=16;for(let E=0,w=_.length;E<w;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let T=0,D=b.length;T<D;T++){let B=b[T],V=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(_[E])||Array.isArray(B.value),I=M;for(let W=0,U=V.length;W<U;W++){let P=V[W],F=x(P,H),G=M%A,j=G%F.boundary,ae=G+j;M+=j,ae!==0&&A-ae<F.storage&&(M+=A-ae),W===0&&(I=M),M+=F.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((M-I)/Float32Array.BYTES_PER_ELEMENT),B.__offset=I}}let S=M%A;return S>0&&(M+=A-S),y.__size=M,y.__cache={},this}function x(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let _=y.target;_.removeEventListener("dispose",g),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:o,update:a,dispose:m}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function Qx(){return Zn===null&&(Zn=new Os(jx,16,16,Fi,Dn),Zn.name="DFG_LUT",Zn.minFilter=Dt,Zn.magFilter=Dt,Zn.wrapS=wn,Zn.wrapT=wn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Oi=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,g=new Set([ia,na,ta]),m=new Set([hn,Hn,$s,as,jo,Qo]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,S=null,E=[],w=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,B=null,V=null,H=null,I=null;this._outputColorSpace=xt;let O=0,W=0,U=null,P=-1,F=null,G=new ht,j=new ht,ae=null,K=new Te(0),oe=0,_e=t.width,Ie=t.height,Me=1,ke=null,At=null,Ue=new ht(0,0,_e,Ie),lt=new ht(0,0,_e,Ie),ft=!1,tt=new Ni,Vt=new Lo,Lt=!1,rn=!1,vt=new Xe,Nn=new q,Bt=new ht,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function Mn(){return U===null?Me:1}let Y=n;function _n(C,X){return t.getContext(C,X)}let Et,Mt,Ee,Ht,Ne,Ve,N,R,Z,le,re,ue,xe,ne,ie,pe,z,se,te,me,he,de,Le;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),Y===null){let X="webgl2";if(Y=_n(X,C),Y===null)throw _n(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(C){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe("WebGLRenderer: "+C.message),C}function Ke(){Et=new hg(Y),Et.init(),he=new qx(Y,Et),Mt=new Qm(Y,Et,e,he),Ee=new Wx(Y,Et),Mt.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),V=Y.createFramebuffer(),H=Y.createFramebuffer(),I=Y.createFramebuffer(),Ht=new fg(Y),Ne=new Ix,Ve=new Xx(Y,Et,Ee,Ne,Mt,he,Ht),N=new cg(T),R=new mp(Y),de=new Jm(Y,R),Z=new ug(Y,R,Ht,de),le=new mg(Y,Z,R,de,Ht),se=new pg(Y,Mt,Ve),ie=new eg(Ne),re=new Cx(T,N,Et,Mt,de,ie),ue=new Zx(T,Ne),xe=new Lx,ne=new Fx(Et),z=new Zm(T,N,Ee,le,p,c),pe=new Vx(T,le,Mt),Le=new Jx(Y,Ht,Mt,Ee),te=new jm(Y,Et,Ht),me=new dg(Y,Et,Ht),Ht.programs=re.programs,T.capabilities=Mt,T.extensions=Et,T.properties=Ne,T.renderLists=xe,T.shadowMap=pe,T.state=Ee,T.info=Ht}x!==hn&&(b=new xg(x,t.width,t.height,a,i,r));let ce=new Ic(T,Y);this.xr=ce,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=Et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C!==void 0&&(Me=C,this.setSize(_e,Ie,!1))},this.getSize=function(C){return C.set(_e,Ie)},this.setSize=function(C,X,ee=!0){if(ce.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=C,Ie=X,t.width=Math.floor(C*Me),t.height=Math.floor(X*Me),ee===!0&&(t.style.width=C+"px",t.style.height=X+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(_e*Me,Ie*Me).floor()},this.setDrawingBufferSize=function(C,X,ee){_e=C,Ie=X,Me=ee,t.width=Math.floor(C*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(x===hn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,X,ee,$){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,X,ee,$),Ee.viewport(G.copy(Ue).multiplyScalar(Mn()).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,X,ee,$){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,X,ee,$),Ee.scissor(j.copy(lt).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){Ee.setScissorTest(ft=C)},this.setOpaqueSort=function(C){ke=C},this.setTransparentSort=function(C){At=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ee=!0){let $=0;if(C){let J=!1;if(U!==null){let ye=U.texture.format;J=g.has(ye)}if(J){let ye=U.texture.type,be=m.has(ye),ge=z.getClearColor(),Se=z.getClearAlpha(),Ce=ge.r,We=ge.g,nt=ge.b;be?(y[0]=Ce,y[1]=We,y[2]=nt,y[3]=Se,Y.clearBufferuiv(Y.COLOR,0,y)):(_[0]=Ce,_[1]=We,_[2]=nt,_[3]=Se,Y.clearBufferiv(Y.COLOR,0,_))}else $|=Y.COLOR_BUFFER_BIT}X&&($|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),z.dispose(),xe.dispose(),ne.dispose(),Ve.dispose(),Ne.dispose(),N.dispose(),le.dispose(),Z.dispose(),de.dispose(),Le.dispose(),re.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",fh),ce.removeEventListener("sessionend",ph),ki.stop()};function De(C){C.preventDefault(),xr("WebGLRenderer: Context Lost."),D=!0}function qe(){xr("WebGLRenderer: Context Restored."),D=!1;let C=Ht.autoReset,X=pe.enabled,ee=pe.autoUpdate,$=pe.needsUpdate,J=pe.type;Ke(),Ht.autoReset=C,pe.enabled=X,pe.autoUpdate=ee,pe.needsUpdate=$,pe.type=J}function ve(C){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let X=C.target;X.removeEventListener("dispose",ct),Ft(X)}function Ft(C){Si(C),Ne.remove(C)}function Si(C){let X=Ne.get(C).programs;X!==void 0&&(X.forEach(function(ee){re.releaseProgram(ee)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ee,$,J,ye){X===null&&(X=yn);let be=J.isMesh&&J.matrixWorld.determinantAffine()<0,ge=hf(C,X,ee,$,J);Ee.setMaterial($,be);let Se=ee.index,Ce=1;if($.wireframe===!0){if(Se=Z.getWireframeAttribute(ee),Se===void 0)return;Ce=2}let We=ee.drawRange,nt=ee.attributes.position,Re=We.start*Ce,it=(We.start+We.count)*Ce;ye!==null&&(Re=Math.max(Re,ye.start*Ce),it=Math.min(it,(ye.start+ye.count)*Ce)),Se!==null?(Re=Math.max(Re,0),it=Math.min(it,Se.count)):nt!=null&&(Re=Math.max(Re,0),it=Math.min(it,nt.count));let Ct=it-Re;if(Ct<0||Ct===1/0)return;de.setup(J,$,ge,ee,Se);let gt,pt=te;if(Se!==null&&(gt=R.get(Se),pt=me,pt.setIndex(gt)),J.isMesh)$.wireframe===!0?(Ee.setLineWidth($.wireframeLinewidth*Mn()),pt.setMode(Y.LINES)):pt.setMode(Y.TRIANGLES);else if(J.isLine){let Yt=$.linewidth;Yt===void 0&&(Yt=1),Ee.setLineWidth(Yt*Mn()),J.isLineSegments?pt.setMode(Y.LINES):J.isLineLoop?pt.setMode(Y.LINE_LOOP):pt.setMode(Y.LINE_STRIP)}else J.isPoints?pt.setMode(Y.POINTS):J.isSprite&&pt.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Yt=J._multiDrawStarts,Ae=J._multiDrawCounts,Qt=J._multiDrawCount,ot=Se?R.get(Se).bytesPerElement:1,Vi=Ne.get($).currentProgram.getUniforms();for(let Kt=0;Kt<Qt;Kt++)Vi.setValue(Y,"_gl_DrawID",Kt),pt.render(Yt[Kt]/ot,Ae[Kt])}else if(J.isInstancedMesh)pt.renderInstances(Re,Ct,J.count);else if(ee.isInstancedBufferGeometry){let Yt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ae=Math.min(ee.instanceCount,Yt);pt.renderInstances(Re,Ct,Ae)}else pt.render(Re,Ct)};function dh(C,X,ee,$){B!==null&&C.isNodeMaterial&&B.setObject($,C),Lt===!0&&ie.setState(C,ee,!1),C.transparent===!0&&C.side===dt&&C.forceSinglePass===!1?(C.side=sn,C.needsUpdate=!0,sr(C,X,$),C.side=Yn,C.needsUpdate=!0,sr(C,X,$),C.side=dt):sr(C,X,$)}this.compile=function(C,X,ee=null){ee===null&&(ee=C),B!==null&&B.renderStart(C,X,ee),S=ne.get(ee),S.init(X),w.push(S),ee.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),C!==ee&&C.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),rn=this.localClippingEnabled,Lt=ie.init(this.clippingPlanes,rn),Lt===!0&&ie.setGlobalState(this.clippingPlanes,X),B!==null&&pe.render(S.state.shadowsArray,ee,X);let $=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let be=0;be<ye.length;be++){let ge=ye[be];dh(ge,ee,X,J),$.add(ge)}else dh(ye,ee,X,J),$.add(ye)}),S=w.pop(),B!==null&&B.renderEnd(),$},this.compileAsync=function(C,X,ee=null){let $=this.compile(C,X,ee);return new Promise(J=>{function ye(){if($.forEach(function(be){let Se=Ne.get(be).currentProgram;(Se===void 0||Se.isReady())&&$.delete(be)}),$.size===0){J(C);return}setTimeout(ye,10)}Et.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Za=null;function lf(C){Za&&Za(C)}function fh(){ki.stop()}function ph(){ki.start()}let ki=new Ed;ki.setAnimationLoop(lf),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(C){Za=C,ce.setAnimationLoop(C),C===null?ki.stop():ki.start()},ce.addEventListener("sessionstart",fh),ce.addEventListener("sessionend",ph),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(C,X);let ee=ce.enabled===!0&&ce.isPresenting===!0,$=b!==null&&(U===null||ee)&&b.begin(T,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(X),X=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,X,U),S=ne.get(C,w.length),S.init(X),S.state.textureUnits=Ve.getTextureUnits(),w.push(S),vt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Vt.setFromArrayCamera(X):tt.setFromProjectionMatrix(vt,Sn,X.reversedDepth),rn=this.localClippingEnabled,Lt=ie.init(this.clippingPlanes,rn),A=xe.get(C,E.length),A.init(),E.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let be=T.xr.getDepthSensingMesh();be!==null&&Ja(be,X,-1/0,T.sortObjects)}Ja(C,X,0,T.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),T.sortObjects===!0&&A.sort(ke,At),En=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,En&&z.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ie.beginShadows();let J=S.state.shadowsArray;if(pe.render(J,C,X),Lt===!0&&ie.endShadows(),($&&b.hasRenderPass())===!1){let be=A.opaque,ge=A.transmissive;if(S.setupLights(),X.isArrayCamera){let Se=X.cameras;if(ge.length>0)for(let Ce=0,We=Se.length;Ce<We;Ce++){let nt=Se[Ce];gh(be,ge,C,nt)}En&&z.render(C);for(let Ce=0,We=Se.length;Ce<We;Ce++){let nt=Se[Ce];mh(A,C,nt,nt.viewport)}}else ge.length>0&&gh(be,ge,C,X),En&&z.render(C),mh(A,C,X)}U!==null&&W===0&&(Ve.updateMultisampleRenderTarget(U),Ve.updateRenderTargetMipmap(U)),$&&b.end(T),C.isScene===!0&&C.onAfterRender(T,C,X),de.resetDefaultState(),P=-1,F=null,w.pop(),w.length>0?(S=w[w.length-1],Ve.setTextureUnits(S.state.textureUnits),Lt===!0&&ie.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?A=E[E.length-1]:A=null,B!==null&&B.renderEnd()};function Ja(C,X,ee,$){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let be=X.isArrayCamera?Vt:tt;if(!C.frustumCulled||C.intersectsFrustum(be)){$&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let ge=le.update(C),Se=C.material;Se.visible&&A.push(C,ge,Se,ee,Bt.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let be=X.isArrayCamera?Vt:tt;if(!C.frustumCulled||C.intersectsFrustum(be)){let ge=le.update(C),Se=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Bt.copy(ge.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Se)){let Ce=ge.groups;for(let We=0,nt=Ce.length;We<nt;We++){let Re=Ce[We],it=Se[Re.materialIndex];it&&it.visible&&A.push(C,ge,it,ee,Bt.z,Re,X)}}else Se.visible&&A.push(C,ge,Se,ee,Bt.z,null,X)}}}let ye=C.children;for(let be=0,ge=ye.length;be<ge;be++)Ja(ye[be],X,ee,$)}function mh(C,X,ee,$){let{opaque:J,transmissive:ye,transparent:be}=C;S.setupLightsView(ee),Lt===!0&&ie.setGlobalState(T.clippingPlanes,ee),$&&Ee.viewport(G.copy($)),J.length>0&&qr(J,X,ee),ye.length>0&&qr(ye,X,ee),be.length>0&&qr(be,X,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function gh(C,X,ee,$){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Re=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new gn(1,1,{generateMipmaps:!0,type:Re?Dn:hn,minFilter:bn,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let ye=S.state.transmissionRenderTarget[$.id],be=$.viewport||G;ye.setSize(be.z*T.transmissionResolutionScale,be.w*T.transmissionResolutionScale);let ge=T.getRenderTarget(),Se=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget(ye),T.getClearColor(K),oe=T.getClearAlpha(),oe<1&&T.setClearColor(16777215,.5),T.clear(),En&&z.render(ee);let We=T.toneMapping;T.toneMapping=Kn;let nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Lt===!0&&ie.setGlobalState(T.clippingPlanes,$),qr(C,ee,$),Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let it=0,Ct=X.length;it<Ct;it++){let gt=X[it],{object:pt,geometry:Yt,material:Ae,group:Qt}=gt;if(Ae.side===dt&&pt.layers.test($.layers)){let ot=Ae.side;Ae.side=sn,Ae.needsUpdate=!0,xh(pt,ee,$,Yt,Ae,Qt),Ae.side=ot,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye))}T.setRenderTarget(ge,Se,Ce),T.setClearColor(K,oe),nt!==void 0&&($.viewport=nt),T.toneMapping=We}function qr(C,X,ee){let $=X.isScene===!0?X.overrideMaterial:null;for(let J=0,ye=C.length;J<ye;J++){let be=C[J],{object:ge,geometry:Se,group:Ce}=be,We=be.material;We.allowOverride===!0&&$!==null&&(We=$),ge.layers.test(ee.layers)&&xh(ge,X,ee,Se,We,Ce)}}function xh(C,X,ee,$,J,ye){B!==null&&J.isNodeMaterial&&B.setObject(C,J),C.onBeforeRender(T,X,ee,$,J,ye),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(T,X,ee,$,C,ye),J.transparent===!0&&J.side===dt&&J.forceSinglePass===!1?(J.side=sn,J.needsUpdate=!0,T.renderBufferDirect(ee,X,$,J,C,ye),J.side=Yn,J.needsUpdate=!0,T.renderBufferDirect(ee,X,$,J,C,ye),J.side=dt):T.renderBufferDirect(ee,X,$,J,C,ye),C.onAfterRender(T,X,ee,$,J,ye)}function yh(C){let X=0;for(let ee of C)ee.texture!==null&&X++;return X}function sr(C,X,ee){X.isScene!==!0&&(X=yn);let $=Ne.get(C),J=S.state.lights,ye=S.state.shadowsArray,be=J.state.version,ge=re.getParameters(C,J.state,ye,X,ee,S.state.lightProbeGridArray),Se=re.getProgramCacheKey(ge),Ce=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=N.get(C.envMap||$.environment,We),$.envMapRotation=$.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",ct),Ce=new Map,$.programs=Ce,$.programVariants=new Map);let nt=Ce.get(Se);if(nt!==void 0){if($.currentProgram===nt&&$.lightsStateVersion===be)return Mh(C,ge),nt}else ge.uniforms=re.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,ee,ge),C.onBeforeCompile(ge,T),nt=re.acquireProgram(ge,Se),Ce.set(Se,nt),$.uniforms=ge.uniforms;let Re=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Re.clippingPlanes=ie.uniform),Mh(C,ge),$.needsLights=df(C),$.lightsStateVersion=be,$.needsLights&&(Re.ambientLightColor.value=J.state.ambient,Re.lightProbe.value=J.state.probe,Re.sunLights.value=J.state.sun,Re.sunLightShadows.value=J.state.sunShadow,Re.directionalLights.value=J.state.directional,Re.directionalLightShadows.value=J.state.directionalShadow,Re.spotLights.value=J.state.spot,Re.spotLightShadows.value=J.state.spotShadow,Re.rectAreaLights.value=J.state.rectArea,Re.ltc_1.value=J.state.rectAreaLTC1,Re.ltc_2.value=J.state.rectAreaLTC2,Re.pointLights.value=J.state.point,Re.pointLightShadows.value=J.state.pointShadow,Re.hemisphereLights.value=J.state.hemi,Re.sunShadowMatrix.value=J.state.sunShadowMatrix,Re.sunShadowCascade.value=J.state.sunShadowCascade,Re.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Re.spotLightMatrix.value=J.state.spotLightMatrix,Re.spotLightMap.value=J.state.spotLightMap,Re.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=yh(S.state.lightProbeGridArray),$.currentProgram=nt,$.uniformsList=null,nt}function cf(C,X,ee,$,J){let ye=Ne.get(C),be=ye.currentProgram.id+","+$+","+J,ge=ye.programVariants.get(be);return ge===void 0?(ge=sr(C,X,ee),ye.programVariants.set(be,ge)):(ye.currentProgram=ge,ye.uniformsList=null,ye.outputColorSpace=$,ye.toneMapping=J),ge}function Eh(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Js.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Mh(C,X){let ee=Ne.get(C);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function hf(C,X,ee,$,J){X.isScene!==!0&&(X=yn),Ve.resetTextureUnits();let ye=X.fog,be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,ge=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Je.workingColorSpace,Se=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ce=N.get($.envMap||be,Se),We=$.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,nt=!!ee.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Re=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,Ct=!!ee.morphAttributes.color,gt=Kn;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(gt=T.toneMapping);let pt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Yt=pt!==void 0?pt.length:0,Ae=Ne.get($),Qt=S.state.lights;if(Lt===!0&&(rn===!0||C!==F)){let wt=C===F&&$.id===P;ie.setState($,C,wt)}let ot=!1,Vi=!1;$.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Qt.state.version||J.isBatchedMesh&&Ae.batching===!1||!J.isBatchedMesh&&Ae.batching===!0||J.isBatchedMesh&&Ae.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ae.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ae.instancing===!1||!J.isInstancedMesh&&Ae.instancing===!0||J.isSkinnedMesh&&Ae.skinning===!1||!J.isSkinnedMesh&&Ae.skinning===!0||J.isInstancedMesh&&Ae.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ae.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ae.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ae.instancingMorph===!1&&J.morphTexture!==null||Ae.envMap!==Ce||$.fog===!0&&Ae.fog!==ye||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==We||Ae.vertexTangents!==nt||Ae.morphTargets!==Re||Ae.morphNormals!==it||Ae.morphColors!==Ct||Ae.morphTargetsCount!==Yt||Ae.numLightProbeGrids!==yh(S.state.lightProbeGridArray)?ot=!0:(Ae.outputColorSpace!==ge||Ae.toneMapping!==gt)&&(Vi=!0):(ot=!0,Ae.__version=$.version);let Kt=Ae.currentProgram;(ot===!0||Vi===!0)&&(Kt=Vi===!0?cf($,X,J,ge,gt):sr($,X,J),B&&$.isNodeMaterial&&B.onUpdateProgram($,Kt,Ae));let Yr=!1,Ti=!1,Wi=!1,st=Kt.getUniforms(),Wt=Ae.uniforms;if(Ee.useProgram(Kt.program)&&(Yr=!0,Ti=!0,Wi=!0),$.id!==P&&(P=$.id,Ti=!0),Yr||F!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),st.setValue(Y,"projectionMatrix",C.projectionMatrix),st.setValue(Y,"viewMatrix",C.matrixWorldInverse);let Ot=st.map.cameraPosition;Ot!==void 0&&Ot.setValue(Y,Nn.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&st.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&st.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Ti=!0,Wi=!0)}if(Ae.needsLights&&(Qt.state.sunShadowMap.length>0&&st.setValue(Y,"sunShadowMap",Qt.state.sunShadowMap,Ve),Qt.state.directionalShadowMap.length>0&&st.setValue(Y,"directionalShadowMap",Qt.state.directionalShadowMap,Ve),Qt.state.spotShadowMap.length>0&&st.setValue(Y,"spotShadowMap",Qt.state.spotShadowMap,Ve),Qt.state.pointShadowMap.length>0&&st.setValue(Y,"pointShadowMap",Qt.state.pointShadowMap,Ve)),J.isSkinnedMesh){st.setOptional(Y,J,"bindMatrix"),st.setOptional(Y,J,"bindMatrixInverse");let wt=J.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),st.setValue(Y,"boneTexture",wt.boneTexture,Ve))}J.isBatchedMesh&&(st.setOptional(Y,J,"batchingTexture"),st.setValue(Y,"batchingTexture",J._matricesTexture,Ve),st.setOptional(Y,J,"batchingIdTexture"),st.setValue(Y,"batchingIdTexture",J._indirectTexture,Ve),st.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&st.setValue(Y,"batchingColorTexture",J._colorsTexture,Ve));let Cn=ee.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&se.update(J,ee,Kt),(Ti||Ae.receiveShadow!==J.receiveShadow)&&(Ae.receiveShadow=J.receiveShadow,st.setValue(Y,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(Wt.envMapIntensity.value=X.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Qx()),Ti){if(st.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ae.needsLights&&uf(Wt,Wi),ye&&$.fog===!0&&ue.refreshFogUniforms(Wt,ye),ue.refreshMaterialUniforms(Wt,$,Me,Ie,S.state.transmissionRenderTarget[C.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let wt=M,Ot=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(wt.textures[Ot]=ei.texture,wt.min[Ot]=ei.boundingBox.min,wt.max[Ot]=ei.boundingBox.max,wt.resolution[Ot]=ei.resolution,Ot++);for(let ei in wt)wt[ei].length=Ot;Wt.probesSH.value=wt.textures,Wt.probesMin.value=wt.min,Wt.probesMax.value=wt.max,Wt.probesResolution.value=wt.resolution}Js.upload(Y,Eh(Ae),Wt,Ve)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Js.upload(Y,Eh(Ae),Wt,Ve),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&st.setValue(Y,"center",J.center),st.setValue(Y,"modelViewMatrix",J.modelViewMatrix),st.setValue(Y,"normalMatrix",J.normalMatrix),st.setValue(Y,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let wt=$.uniformsGroups;for(let Ot=0,ei=wt.length;Ot<ei;Ot++){let vh=wt[Ot];Le.update(vh,Kt),Le.bind(vh,Kt)}}return Kt}function uf(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function df(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,X,ee){let $=Ne.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ne.get(C.texture).__webglTexture=X,Ne.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ee,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let ee=Ne.get(C);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,ee=0){U=C,O=X,W=ee;let $=null,J=!1,ye=!1;if(C){let ge=Ne.get(C);if(ge.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(Y.FRAMEBUFFER,ge.__webglFramebuffer),G.copy(C.viewport),j.copy(C.scissor),ae=C.scissorTest,Ee.viewport(G),Ee.scissor(j),Ee.setScissorTest(ae),P=-1;return}else if(ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(C);else if(ge.__hasExternalTextures)Ve.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&Ne.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ye=!0);let Ce=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ce[X])?$=Ce[X][ee]:$=Ce[X],J=!0):C.samples>0&&Ve.useMultisampledRTT(C)===!1?$=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(Ce)?$=Ce[ee]:$=Ce,G.copy(C.viewport),j.copy(C.scissor),ae=C.scissorTest}else G.copy(Ue).multiplyScalar(Me).floor(),j.copy(lt).multiplyScalar(Me).floor(),ae=ft;if(ee!==0&&($=V),Ee.bindFramebuffer(Y.FRAMEBUFFER,$)&&Ee.drawBuffers(C,$),Ee.viewport(G),Ee.scissor(j),Ee.setScissorTest(ae),J){let ge=Ne.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,ge.__webglTexture,ee)}else if(ye){let ge=X;for(let Se=0;Se<C.textures.length;Se++){let Ce=Ne.get(C.textures[Se]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,ee,ge)}}else if(C!==null&&ee!==0){let ge=Ne.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ge.__webglTexture,ee)}P=-1};function _h(C){let X=Ne.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=Mt.textureFormatReadable(C.format),X.__typeReadable=Mt.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,ee,$,J,ye,be,ge=0){if(!(C&&C.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se){Ee.bindFramebuffer(Y.FRAMEBUFFER,Se);try{let Ce=C.textures[ge],We=Ce.format,nt=Ce.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ge);let Re=_h(Ce);if(Re.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-$&&ee>=0&&ee<=C.height-J&&Y.readPixels(X,ee,$,J,he.convert(We),he.convert(nt),ye)}finally{let Ce=U!==null?Ne.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(Y.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,X,ee,$,J,ye,be,ge=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Se=Se[be],Array.isArray(Se)&&(Se=Se[0])),Se)if(X>=0&&X<=C.width-$&&ee>=0&&ee<=C.height-J){Ee.bindFramebuffer(Y.FRAMEBUFFER,Se);let Ce=C.textures[ge],We=Ce.format,nt=Ce.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ge);let Re=_h(Ce);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.bufferData(Y.PIXEL_PACK_BUFFER,ye.byteLength,Y.STREAM_READ),Y.readPixels(X,ee,$,J,he.convert(We),he.convert(nt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Ct=U!==null?Ne.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(Y.FRAMEBUFFER,Ct);let gt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await qu(Y,gt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ye),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(it),Y.deleteSync(gt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ee=0){let $=Math.pow(2,-ee),J=Math.floor(C.image.width*$),ye=Math.floor(C.image.height*$),be=X!==null?X.x:0,ge=X!==null?X.y:0;Ve.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ee,0,0,be,ge,J,ye),Ee.unbindTexture()},this.copyTextureToTexture=function(C,X,ee=null,$=null,J=0,ye=0){let be,ge,Se,Ce,We,nt,Re,it,Ct,gt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(ee!==null)be=ee.max.x-ee.min.x,ge=ee.max.y-ee.min.y,Se=ee.isBox3?ee.max.z-ee.min.z:1,Ce=ee.min.x,We=ee.min.y,nt=ee.isBox3?ee.min.z:0;else{let st=Math.pow(2,-J);be=Math.floor(gt.width*st),ge=Math.floor(gt.height*st),C.isDataArrayTexture?Se=gt.depth:C.isData3DTexture?Se=Math.floor(gt.depth*st):Se=1,Ce=0,We=0,nt=0}$!==null?(Re=$.x,it=$.y,Ct=$.z):(Re=0,it=0,Ct=0);let pt=he.convert(X.format),Yt=he.convert(X.type),Ae;X.isData3DTexture?(Ve.setTexture3D(X,0),Ae=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ve.setTexture2DArray(X,0),Ae=Y.TEXTURE_2D_ARRAY):(Ve.setTexture2D(X,0),Ae=Y.TEXTURE_2D),Ee.activeTexture(Y.TEXTURE0),Ee.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),Ee.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ee.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let Qt=Ee.getParameter(Y.UNPACK_ROW_LENGTH),ot=Ee.getParameter(Y.UNPACK_IMAGE_HEIGHT),Vi=Ee.getParameter(Y.UNPACK_SKIP_PIXELS),Kt=Ee.getParameter(Y.UNPACK_SKIP_ROWS),Yr=Ee.getParameter(Y.UNPACK_SKIP_IMAGES);Ee.pixelStorei(Y.UNPACK_ROW_LENGTH,gt.width),Ee.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,gt.height),Ee.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ce),Ee.pixelStorei(Y.UNPACK_SKIP_ROWS,We),Ee.pixelStorei(Y.UNPACK_SKIP_IMAGES,nt);let Ti=C.isDataArrayTexture||C.isData3DTexture,Wi=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let st=Ne.get(C),Wt=Ne.get(X),Cn=Ne.get(st.__renderTarget),wt=Ne.get(Wt.__renderTarget);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ot=0;Ot<Se;Ot++)Ti&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,J,nt+Ot),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ne.get(X).__webglTexture,ye,Ct+Ot)),Y.blitFramebuffer(Ce,We,Ce+be,We+ge,Re,it,Re+be,it+ge,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Ne.has(C)){let st=Ne.get(C),Wt=Ne.get(X);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,H),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,I);for(let Cn=0;Cn<Se;Cn++)Ti?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,st.__webglTexture,J,nt+Cn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,st.__webglTexture,J),Wi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Ct+Cn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Wt.__webglTexture,ye),J!==0?Y.blitFramebuffer(Ce,We,Ce+be,We+ge,Re,it,Re+be,it+ge,Y.COLOR_BUFFER_BIT,Y.NEAREST):Wi?Y.copyTexSubImage3D(Ae,ye,Re,it,Ct+Cn,Ce,We,be,ge):Y.copyTexSubImage2D(Ae,ye,Re,it,Ce,We,be,ge);Ee.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Wi?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Ae,ye,Re,it,Ct,be,ge,Se,pt,Yt,gt.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ae,ye,Re,it,Ct,be,ge,Se,pt,gt.data):Y.texSubImage3D(Ae,ye,Re,it,Ct,be,ge,Se,pt,Yt,gt):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ye,Re,it,be,ge,pt,Yt,gt.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ye,Re,it,gt.width,gt.height,pt,gt.data):Y.texSubImage2D(Y.TEXTURE_2D,ye,Re,it,be,ge,pt,Yt,gt);Ee.pixelStorei(Y.UNPACK_ROW_LENGTH,Qt),Ee.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ot),Ee.pixelStorei(Y.UNPACK_SKIP_PIXELS,Vi),Ee.pixelStorei(Y.UNPACK_SKIP_ROWS,Kt),Ee.pixelStorei(Y.UNPACK_SKIP_IMAGES,Yr),ye===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ae),Ee.unbindTexture()},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&Ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){O=0,W=0,U=null,Ee.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Pc={wasteland:{floor:3885106,floorAlt:4543290,hill:5661764,rock:5920591,tree:3562291,plinth:3878694,skyDay:2109993,skyDusk:3023646,skyNight:462860},desert:{floor:9401416,floorAlt:10256466,hill:11177304,rock:8151620,tree:5012541,plinth:5717800,skyDay:4864808,skyDusk:4663326,skyNight:723730},forest:{floor:3101484,floorAlt:3760692,hill:4944959,rock:5923673,tree:2980409,plinth:3484449,skyDay:1783596,skyDusk:2435116,skyNight:331788},jungle:{floor:2247470,floorAlt:2775608,hill:3828804,rock:4937550,tree:2064971,plinth:2629915,skyDay:1389869,skyDusk:1975598,skyNight:265484},swamp:{floor:2900532,floorAlt:3362108,hill:4414278,rock:4936525,tree:3300924,plinth:2369571,skyDay:1846054,skyDusk:2105895,skyNight:330506},mountain:{floor:4739146,floorAlt:5397076,hill:6450018,rock:7305082,tree:2975803,plinth:3554110,skyDay:2437692,skyDusk:3024691,skyNight:461586},city:{floor:3948864,floorAlt:4672587,hill:5659736,rock:6119782,tree:4544568,plinth:2961459,skyDay:2370602,skyDusk:2892324,skyNight:461323}};function Ze(s,e){let t=Math.sin(s*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Id(s){if(!Array.isArray(s))return"0";let e=2166136261;for(let t=0;t<s.length;t++){let n=s[t];if(n)if(typeof n=="string")for(let i=0;i<n.length;i++)e^=n.charCodeAt(i),e=Math.imul(e,16777619);else for(let i=0;i<n.length;i++){let r=String(n[i]||"");e^=r.charCodeAt(0)||0,e=Math.imul(e,16777619)}}return(e>>>0).toString(36)}function cs(s){return Pc[s]||Pc.wasteland}function Qs(s,e,t,n,i,r){if(!s)return!1;if(s.inCityHub)return s.inCityHub!=="ghost_city"?!0:!!(r&&r[t*n+e]&&r[t*n+e]!==" ");if(!s.explored)return!1;if(r&&r[t*n+e]&&r[t*n+e]!==" ")return!0;let o=s.sector&&!(s.dungeonLevel>0)?`${s.sector.x},${s.sector.y}:`:"";return!!(s.explored[o+e+","+t]||s.explored[e+","+t])}function ka(s){let e=String(s?.equip?.body?.id||s?.equip?.armor?.id||"");return e.includes("power")?{torso:9741240,accent:3718648,trim:4674921,isPower:!0}:e.includes("combat")?{torso:4153874,accent:3800852,trim:1715717,isPower:!1}:e.includes("leather")?{torso:7877903,accent:14251782,trim:4528643,isPower:!1}:{torso:2450411,accent:16436245,trim:1981066,isPower:!1}}function Lc(s){let e=s?.equip?.weapon;if(!e)return{kind:"fists",col:9741240,glow:0};let t=String(e.id||"").toLowerCase();return t==="fists"||t.includes("knuckle")||t.includes("power_fist")?{kind:"fists",col:9741240,glow:t.includes("power")?3718648:0}:t.includes("flamer")||t.includes("flame")||t.includes("incinerator")?{kind:"flame",col:12131356,glow:16347926}:t.includes("minigun")||t.includes("gatling")||t.includes("fatman")||t.includes("missile")||t.includes("launcher")?{kind:"heavy",col:3359061,glow:16436245}:t.includes("plasma")||t.includes("alien")?{kind:"energy",col:3359061,glow:3800852}:t.includes("laser")||t.includes("gauss")?{kind:"energy",col:4674921,glow:3718648}:e.ammoType?t.includes("rifle")||t.includes("sniper")||t.includes("shotgun")?{kind:"rifle",col:4144966,glow:0}:{kind:"pistol",col:5395035,glow:0}:{kind:"melee",col:10265519,glow:0}}function Pd(s){return s==="radstorm"?8702998:s==="rain"?6809849:s==="sandstorm"?16498468:s==="ash"?16486972:s==="snow"?16317180:s==="spores"?7268279:11006928}function Va(s){if(!s)return"raider";if(s.id)return String(s.id);let e=String(s.name||"").toLowerCase();return e.includes("kakerlake")||e.includes("roach")?"radRoach":e.includes("blähfliege")||e.includes("bloatfly")?"bloatfly":e.includes("cazador")?"cazador":e.includes("skorpion")||e.includes("scorp")?"radScorpion":e.includes("mirelurk")?"mirelurk":e.includes("todeskralle")||e.includes("deathclaw")?"deathclaw":e.includes("wachbot")||e.includes("sentry")?"sentryBot":e.includes("protectron")?"protectron":e.includes("supermutant")?"superMutant":e.includes("ghul")||e.includes("ghoul")?"ghoul":e.includes("yao guai")?"yaoGuai":e.includes("gecko")?"gecko":e.includes("nachtpirscher")||e.includes("nightstalker")?"nightstalker":e.includes("schlinger")||e.includes("gulper")?"gulper":e.includes("zentaur")||e.includes("centaur")?"centaur":e.includes("hund")||e.includes("dog")?"wildDog":e.includes("maulwurf")||e.includes("mole")?"moleRat":e.includes("söldner")||e.includes("gunner")?"gunner":"raider"}function Ld(){return{geo:{box1:new k(.98,1,.98),hillTop:new k(.99,.62,.99),roadFlat:new k(.94,.08,.94),waterTile:new k(1,.24,1),bridgeDeck:new k(.88,.16,.96),wallBlock:new k(.92,1.35,.92),rockPass:new Q(.45,.56,1.04,6),rockPeak:new Q(.38,.54,1.54,6),coneLow:new He(.54,1.45,6),coneTall:new He(.42,2.05,6),trunk:new Q(.08,.11,.48,5),pineLow:new He(.38,.72,6),pineHigh:new He(.28,.62,6),canopyRound:new Pt(.42,1),palmLeaf:new He(.14,.56,4),pebble:new Tn(.11,0),bush:new Pt(.16,0),orb:new Pt(.5,1),beacon:new Ye(.22,0),crate:new k(.46,.36,.46),ring:new Xt(.38,.48,24)},mat:{water:new L({color:947344,emissive:537412,emissiveIntensity:.45,roughness:.25,metalness:.15,transparent:!0,opacity:.88}),road:new L({color:3882820,roughness:.95,flatShading:!0}),bridge:new L({color:7883829,roughness:.85,flatShading:!0}),wall:new L({color:6054762,roughness:.9,flatShading:!0}),trunk:new L({color:6045224,roughness:.92,flatShading:!0}),snowCap:new L({color:14412542,roughness:.65,flatShading:!0}),fogTile:new L({color:463370,roughness:1,flatShading:!0}),pebble:new L({color:7041664,roughness:.9,flatShading:!0}),hover:new Oe({color:3800852,side:dt,transparent:!0,opacity:.9})}}}function Hc(s,e){if(e===nc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Zs||e===Gr){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Zs)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Hd(s){let e=new Map,t=new Map,n=s.clone();return Dd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Dd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Dd(s.children[n],e.children[n],t)}var Wa=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Xa(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Xa(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new eh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ei.extractUrlBase(e);o=Ei.resolveURL(l,this.path)}else o=Ei.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ks(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Od){try{o[je.KHR_BINARY_GLTF]=new th(e)}catch(d){i&&i(d);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new lh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case je.KHR_MATERIALS_UNLIT:o[d]=new Fc;break;case je.KHR_DRACO_MESH_COMPRESSION:o[d]=new nh(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[d]=new ih;break;case je.KHR_MESH_QUANTIZATION:o[d]=new sh;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ey(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function St(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bc=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],tn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Tt(h),l.distance=d;break;case"spot":l=new ts(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Fc=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return Oe}extendParams(e,t,n){let i=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Oc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(r,r)}return Promise.all(i)}},zc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},kc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Wc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Xc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},qc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(r[0],r[1],r[2],tn),Promise.all(i)}},Yc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(r[0],r[1],r[2],tn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xt)),Promise.all(i)}},$c=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Zc=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return St(this.parser,e,this.name)!==null?nn:null}extendMaterialParams(e,t){let n=St(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Jc=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},jc=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Qc=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Xa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},eh=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==An.TRIANGLES&&l.mode!==An.TRIANGLE_STRIP&&l.mode!==An.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let p of d){let x=new Xe,g=new q,m=new mn,y=new q(1,1,1),_=new di(p.geometry,p.material,u);for(let A=0;A<u;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,A),c.SCALE&&y.fromBufferAttribute(c.SCALE,A),_.setMatrixAt(A,x.compose(g,m,y));let M=null;for(let A in c)if(A==="_COLOR_0"){let S=c[A];_.instanceColor=new ui(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let E=_.geometry;M=new yt,M.name=E.name;for(let w in E.attributes)M.setAttribute(w,E.attributes[w]);for(let w in E.morphAttributes)M.morphAttributes[w]=E.morphAttributes[w];E.index!==null&&M.setIndex(E.index),M.morphTargetsRelative=E.morphTargetsRelative;for(let w of E.groups)M.addGroup(w.start,w.count,w.materialIndex);E.boundingBox!==null&&(M.boundingBox=E.boundingBox.clone()),E.boundingSphere!==null&&(M.boundingSphere=E.boundingSphere.clone()),M.drawRange.start=E.drawRange.start,M.drawRange.count=E.drawRange.count,M.userData=Object.assign({},E.userData),_.geometry=M}let S=c[A];M.setAttribute(A,new ui(S.array,S.itemSize,S.normalized))}ut.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Od="glTF",Xr=12,Nd={JSON:1313821514,BIN:5130562},th=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Nd.JSON){let l=new Uint8Array(e,Xr+o,a);this.content=n.decode(l)}else if(c===Nd.BIN){let l=Xr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=oh[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=oh[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=er[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}d(f)},a,l,tn,u)})})}},ih=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sh=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},qa=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,p=e*l,x=p-l,g=-2*f+3*u,m=f-u,y=1-g,_=m-u+d;for(let M=0;M!==a;M++){let A=o[x+M+a],S=o[x+M+c]*h,E=o[p+M+a],w=o[p+M]*h;r[M]=y*A+_*S+g*E+m*w}return r}},ty=new mn,rh=class extends qa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return ty.fromArray(r).normalize().toArray(r),r}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ud={9728:Rt,9729:Dt,9984:Zo,9985:Ks,9986:os,9987:bn},Bd={33071:wn,33648:Cs,10497:Hi},Dc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ny={CUBICSPLINE:void 0,LINEAR:Ji,STEP:Zi},Nc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new L({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),s.DefaultMaterial}function hs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function ry(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oy(s){let e,t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uc(t.attributes):e=s.indices+":"+Uc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Uc(s.targets[n]);return e}function Uc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ay(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ly=new Xe,lh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Pr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return hs(r,a,i),jn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ei.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Dc[i.type],a=er[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new bt(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Dc[i.type],l=er[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==d){let m=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(x=new l(a,m*f,i.count*f/h),_=new Us(x,f/h),t.cache.add(y,_)),g=new Bs(_,c,u%f/h,p)}else a===null?x=new l(i.count*c):x=new l(a,u,i.count*c),g=new bt(x,c,p);if(i.sparse!==void 0){let m=Dc.SCALAR,y=er[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,A=new y(o[1],_,i.sparse.count*m),S=new l(o[2],M,i.sparse.count*c);a!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,w=A.length;E<w;E++){let b=A[E];if(g.setX(b,S[E*c]),c>=2&&g.setY(b,S[E*c+1]),c>=3&&g.setZ(b,S[E*c+2]),c>=4&&g.setW(b,S[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ud[u.magFilter]||Dt,h.minFilter=Ud[u.minFilter]||bn,h.wrapS=Bd[u.wrapS]||Hi,h.wrapT=Bd[u.wrapT]||Hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new zt(g);m.needsUpdate=!0,f(m)}),t.load(Ei.resolveURL(u,r.path),x,void 0,p)})})}let d=h.then(function(u){return l===!0&&a.revokeObjectURL(c),jn(u,o),u.userData.mimeType=o.mimeType||ay(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new fi,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gn,an.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return L}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let d=i[je.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],tn),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,xt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=dt);let h=r.alphaMode||Nc.OPAQUE;if(h===Nc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Nc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Oe&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Oe&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Oe){let d=r.emissiveFactor;a.emissive=new Te().setRGB(d[0],d[1],d[2],tn)}return r.emissiveTexture!==void 0&&o!==Oe&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&hs(i,d,r),d})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Fd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=oy(l),d=i[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Fd(new yt,l,t),l.mode===An.TRIANGLE_STRIP?u=u.then(f=>Hc(f,Gr)):l.mode===An.TRIANGLE_FAN&&(u=u.then(f=>Hc(f,Zs))),i[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?iy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=o[f],m,y=l[f];if(g.mode===An.TRIANGLES||g.mode===An.TRIANGLE_STRIP||g.mode===An.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&M?new _r(x,y):new v(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===An.LINES)m=new Gs(x,y);else if(g.mode===An.LINE_STRIP)m=new zn(x,y);else if(g.mode===An.LINE_LOOP)m=new wr(x,y);else if(g.mode===An.POINTS)m=new Ui(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&ry(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),jn(m,r),g.extensions&&hs(i,m,g),t.assignFinalMaterial(m),d.push(m)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&hs(i,d[0],r),d[0];let u=new fe;r.extensions&&hs(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Ua.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ns(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new Xe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],g=d[4],m=[];for(let _=0,M=u.length;_<M;_++){let A=u[_],S=f[_],E=p[_],w=x[_],b=g[_];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let T=n._createAnimationTracks(A,S,E,w,b);if(T)for(let D=0;D<T.length;D++)m.push(T[D])}let y=new Ar(r,void 0,m);return jn(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ly)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new q().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Fs:l.length>1?h=new fe:l.length===1?h=l[0]:h=new ut,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=o),jn(h,r),r.extensions&&hs(n,h,r),r.matrix!==void 0){let d=new Xe;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new fe;n.name&&(r.name=i.createUniqueName(n.name)),jn(r,n),n.extensions&&hs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(Hd(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof an||u instanceof zt)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}zi[r.path]===zi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(zi[r.path]){case zi.weights:h=gi;break;case zi.rotation:h=xi;break;case zi.translation:case zi.scale:h=Bi;break;default:switch(n.itemSize){case 1:h=gi;break;case 2:case 3:default:h=Bi;break}break}let d=i.interpolation!==void 0?ny[i.interpolation]:Ji,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+zi[r.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof xi?rh:qa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cy(s,e,t){let n=e.attributes,i=new kt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new q(c[0],c[1],c[2]),new q(l[0],l[1],l[2])),a.normalized){let h=ah(er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,c=new q;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=ah(er[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new on;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=oh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Je.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),jn(s,e),cy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?sy(s,e.targets,t):s})}var nr=new Map,us=new Map,tr=new Map,vi=new Set,ch=null;function zd(){return ch||(ch=new Wa),ch}function kd(s,e){if(!s||!e)return!1;let t=String(s);return nr.set(t,String(e)),vi.delete(t),!0}function hy(s){if(!s||typeof s!="object")return 0;let e=0;for(let[t,n]of Object.entries(s))kd(t,n)&&e++;return e}function uy(){nr.clear(),us.clear(),tr.clear(),vi.clear()}function Vd(s){return!!(s&&nr.has(String(s))&&!vi.has(String(s)))}function Gd(s,e={}){if(!s)return null;let t=typeof s.clone=="function"?s.clone(!0):s;typeof t.traverse=="function"&&t.traverse(r=>{r&&r.isMesh&&(r.castShadow=!0,r.receiveShadow=!0)});let n=Number(e.targetHeight)||1.45,i=typeof e.baseY=="number"?e.baseY:-.76;if(typeof kt=="function")try{let r=new kt().setFromObject(t),o=new q,a=new q;r.getSize(o),r.getCenter(a);let c=Math.max(o.x||0,o.y||0,o.z||0,.001),l=n/c;t.scale.multiplyScalar(l),t.position.set(-a.x*l,-r.min.y*l+i,-a.z*l)}catch{}return t.userData=t.userData||{},t.userData.isGlbAsset=!0,t}function dy(s,e){let t=String(s||"");if(!t||!e)return Promise.reject(new Error("Invalid GLB buffer"));let n=e;return typeof ArrayBuffer=="function"&&!(e instanceof ArrayBuffer)&&typeof e.byteLength=="number"&&(n=Uint8Array.from(new Uint8Array(e)).buffer),new Promise((i,r)=>{try{zd().parse(n,"",o=>{let a=o&&o.scene?o.scene:new fe;us.set(t,a),nr.set(t,`memory://${t}`),vi.delete(t),i(a)},o=>{vi.add(t),r(o)})}catch(o){vi.add(t),r(o)}})}function fy(s){let e=String(s||"");if(!e)return Promise.resolve(null);if(us.has(e))return Promise.resolve(us.get(e));if(vi.has(e)||!nr.has(e))return Promise.resolve(null);if(tr.has(e))return tr.get(e);let t=nr.get(e),n=zd().loadAsync(t).then(i=>{let r=i&&i.scene?i.scene:null;return r?us.set(e,r):vi.add(e),tr.delete(e),r}).catch(()=>(vi.add(e),tr.delete(e),null));return tr.set(e,n),n}function un(s,e,t={}){let n=String(s||"");if(!n||!e)return null;if(us.has(n)){let i=Gd(us.get(n),t);if(i){for(let r of[...e.children||[]])r?.userData?.keepWithGlb||(r.visible=!1);e.add(i),typeof t.onLoaded=="function"&&t.onLoaded(i)}return Promise.resolve(i)}return Vd(n)?fy(n).then(i=>{if(!i||!e)return null;let r=Gd(i,t);if(!r)return null;for(let o of[...e.children||[]])o?.userData?.keepWithGlb||(o.visible=!1);return e.add(r),typeof t.onLoaded=="function"&&t.onLoaded(r),r}):null}typeof window<"u"&&(window.World3DAssets={register:kd,registerMany:hy,clear:uy,has:Vd,parseBuffer:dy,attach:un});function Qn(s){let e=new fe,t=ka(s),n=Lc(s),i=new k(.11,.24,.12),r=new L({color:t.trim,roughness:.8,flatShading:!0}),o=new v(i,r);o.position.set(-.09,.12,0),o.castShadow=!0,e.add(o);let a=new v(i,r);a.position.set(.09,.12,0),a.castShadow=!0,e.add(a),e.userData.legL=o,e.userData.legR=a;let c=new v(new Q(t.isPower?.25:.19,t.isPower?.28:.21,.42,7),new L({color:t.torso,roughness:.65,flatShading:!0}));c.position.y=.44,c.castShadow=!0,e.add(c);let l=new v(new k(.24,.28,.14),new L({color:t.isPower?6583435:7877903,roughness:.75,flatShading:!0}));if(l.position.set(0,.46,.2),l.castShadow=!0,e.add(l),t.isPower){let g=new k(.14,.14,.2),m=new L({color:13358561,roughness:.45,metalness:.35,flatShading:!0}),y=new v(g,m);y.position.set(-.26,.58,0),e.add(y);let _=new v(g,m);_.position.set(.26,.58,0),e.add(_);let M=new v(new Q(.07,.07,.1,8),new L({color:3718648,emissive:3718648,emissiveIntensity:1.5}));M.rotation.x=Math.PI/2,M.position.set(0,.5,.28),e.add(M)}let h=new v(new Pt(t.isPower?.19:.16,1),new L({color:t.isPower?13358561:16639626,roughness:.6,flatShading:!0}));h.position.y=.78,h.castShadow=!0,e.add(h);let d=new v(new k(.2,.08,.12),new L({color:t.accent,emissive:t.accent,emissiveIntensity:.85}));d.position.set(0,.78,-.14),e.add(d);let u=new v(new k(.09,.09,.12),new L({color:3800852,emissive:3800852,emissiveIntensity:1.5}));u.position.set(-.23,.43,-.06),e.add(u);let f=String(s?.equip?.head?.id||"").toLowerCase();if(f){let g=new fe;if(f.includes("mask")||f.includes("gas")){let m=new L({color:3359061,metalness:.45,roughness:.4,flatShading:!0});for(let y of[-.07,.07]){let _=new v(new Q(.055,.055,.08,8),m);_.rotation.x=Math.PI/2,_.position.set(y,.72,-.17),g.add(_)}}else if(f.includes("hat")||f.includes("hut")||f.includes("cap")){let m=new L({color:7877903,roughness:.85,flatShading:!0}),y=new v(new Q(.27,.27,.03,12),m);y.position.set(0,.9,0),g.add(y);let _=new v(new Q(.14,.16,.14,10),m);_.position.set(0,.97,0),g.add(_)}else{let m=f.includes("power")?13358561:f.includes("combat")?4153874:5722958,y=new v(new Ge(.205,10,8,0,Math.PI*2,0,Math.PI*.65),new L({color:m,metalness:.35,roughness:.5,flatShading:!0}));y.position.set(0,.8,0),g.add(y)}e.add(g),e.userData.headGear=g}let p=new fe;if(n.kind==="fists"){let g=new v(new k(.1,.1,.12),new L({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));if(p.add(g),n.glow){let m=new v(new k(.06,.06,.08),new L({color:n.glow,emissive:n.glow,emissiveIntensity:1.6}));m.position.set(0,.06,-.02),p.add(m)}}else if(n.kind==="melee"){let g=new v(new k(.06,.5,.06),new L({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));g.rotation.x=-Math.PI/4,g.position.set(0,.14,-.14),p.add(g);let m=new v(new k(.16,.04,.05),new L({color:7877903,roughness:.7}));m.position.set(0,.02,-.05),p.add(m)}else if(n.kind==="heavy"){let g=new v(new k(.13,.15,.34),new L({color:n.col,metalness:.45,roughness:.45,flatShading:!0}));g.position.set(0,0,-.18),p.add(g);let m=new L({color:6583435,metalness:.6,roughness:.35});for(let[y,_]of[[-.03,.03],[.03,.03],[0,-.03]]){let M=new v(new Q(.022,.022,.36,6),m);M.rotation.x=Math.PI/2,M.position.set(y,_,-.44),p.add(M)}}else if(n.kind==="flame"){let g=new v(new Q(.075,.075,.24,8),new L({color:12131356,roughness:.5,flatShading:!0}));g.rotation.x=Math.PI/2,g.position.set(0,-.02,-.14),p.add(g);let m=new v(new Q(.028,.035,.34,6),new L({color:3359061,metalness:.5}));m.rotation.x=Math.PI/2,m.position.set(0,.02,-.34),p.add(m);let y=new v(new Ye(.05,0),new L({color:16347926,emissive:16347926,emissiveIntensity:2}));y.position.set(0,.02,-.53),p.add(y)}else{let g=n.kind==="pistol"?.26:.5,m=new v(new k(.07,.09,g),new L({color:n.col,metalness:.4,roughness:.5,flatShading:!0}));if(m.position.set(0,0,-g/2),p.add(m),n.kind==="rifle"){let y=new v(new Q(.022,.022,.18,6),new L({color:988970,metalness:.6}));y.rotation.x=Math.PI/2,y.position.set(0,.07,-.22),p.add(y)}if(n.glow){let y=new v(new k(.05,.05,.14),new L({color:n.glow,emissive:n.glow,emissiveIntensity:1.8}));y.position.set(0,.02,-g+.04),p.add(y)}}p.position.set(.24,.42,-.08),e.add(p),e.userData.weaponGroup=p;let x=String(s?.equip?.body?.id||s?.equip?.armor?.id||"default");return un(`player:${x}`,e,{targetHeight:1,baseY:0})||un("player:default",e,{targetHeight:1,baseY:0}),e}function wi(s){let e=new fe,t=String(s?.id||""),n=t.includes("bot")||t.includes("robo")||t.includes("ed");if(n){let i=new v(new Pt(.2,1),new L({color:9741240,metalness:.45,roughness:.45,flatShading:!0}));i.position.y=.55,i.castShadow=!0,e.add(i);let r=new v(new Ge(.07,8,6),new L({color:3718648,emissive:3718648,emissiveIntensity:1.6}));r.position.set(0,.56,-.17),e.add(r);let o=new v(new Q(.015,.02,.25,4),new L({color:15381256,emissive:15381256,emissiveIntensity:.6}));o.position.y=.82,e.add(o),e.userData.isBot=!0}else{let i=new L({color:9584654,roughness:.85,flatShading:!0}),r=new v(new k(.22,.18,.36),i);r.position.y=.22,r.castShadow=!0,e.add(r);let o=new v(new k(.24,.1,.1),new L({color:14427686,roughness:.7,flatShading:!0}));o.position.set(0,.26,-.14),e.add(o);let a=new v(new k(.18,.16,.2),i);a.position.set(0,.34,-.22),a.castShadow=!0,e.add(a);let c=new He(.04,.1,4),l=new v(c,i);l.position.set(-.06,.45,-.18),e.add(l);let h=new v(c,i);h.position.set(.06,.45,-.18),e.add(h);let d=new k(.06,.14,.06);for(let[f,p]of[[-.08,-.12],[.08,-.12],[-.08,.12],[.08,.12]]){let x=new v(d,i);x.position.set(f,.07,p),e.add(x)}let u=new v(new k(.05,.05,.16),i);u.position.set(0,.28,.22),u.rotation.x=.5,e.add(u),e.userData.tail=u}return t&&un(`companion:${t}`,e,{targetHeight:n?.72:.55,baseY:0}),e}function Wd(s,e){let t=new fe,n=(s*7+e*13)%4;if(n===0){let i=new L({color:12131356,emissive:4524554,emissiveIntensity:.35,roughness:.65,flatShading:!0}),r=new v(new Q(.24,.28,.22,6),i);r.position.y=.2,r.castShadow=!0,t.add(r);let o=new k(.1,.09,.26),a=new v(o,i);a.position.set(-.22,.28,-.2),a.rotation.y=.3,t.add(a);let c=new v(o,i);c.position.set(.22,.28,-.2),c.rotation.y=-.3,t.add(c);let l=new v(new He(.08,.35,5),new L({color:16436245,emissive:13273604,emissiveIntensity:.7,flatShading:!0}));l.position.set(0,.45,.18),l.rotation.x=-.6,t.add(l)}else if(n===1){let i=new v(new Pt(.22,0),new L({color:10033947,emissive:4524554,emissiveIntensity:.45,roughness:.6,flatShading:!0}));i.position.y=.56,i.castShadow=!0,t.add(i);let r=new k(.38,.03,.18),o=new L({color:16557477,transparent:!0,opacity:.75,flatShading:!0}),a=new v(r,o);a.position.set(-.26,.62,0),t.add(a);let c=new v(r,o);c.position.set(.26,.62,0),t.add(c),t.userData.wingL=a,t.userData.wingR=c}else if(n===2){let i=new L({color:10105874,emissive:4396039,emissiveIntensity:.4,roughness:.5,flatShading:!0}),r=new v(new k(.34,.18,.46),i);r.position.y=.18,r.castShadow=!0,t.add(r);let o=new k(.26,.04,.05);for(let l of[-.14,0,.14]){let h=new v(o,i);h.position.set(-.2,.12,l),h.rotation.z=.4,t.add(h);let d=new v(o,i);d.position.set(.2,.12,l),d.rotation.z=-.4,t.add(d)}let a=new v(new k(.03,.03,.22),new L({color:3800852,emissive:3800852,emissiveIntensity:.8}));a.position.set(-.08,.24,-.28),a.rotation.x=-.3,t.add(a);let c=a.clone();c.position.x=.08,t.add(c)}else{let i=new L({color:15680580,emissive:4524554,emissiveIntensity:.45,roughness:.7,flatShading:!0}),r=new v(new Q(.22,.24,.46,6),i);r.position.y=.36,r.castShadow=!0,t.add(r);let o=new v(new Pt(.16,0),i);o.position.y=.68,o.castShadow=!0,t.add(o);let a=new v(new k(.18,.07,.08),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));a.position.set(0,.68,-.14),t.add(a)}return t}function jt(s=165063,e=7877903){let t=new fe,n=new v(new Q(.18,.24,.52,6),new L({color:s,roughness:.75,flatShading:!0}));n.position.y=.28,n.castShadow=!0,t.add(n);let i=new v(new Pt(.15,0),new L({color:16639626,roughness:.7,flatShading:!0}));i.position.y=.64,t.add(i);let r=new v(new He(.24,.16,6),new L({color:e,roughness:.85,flatShading:!0}));r.position.y=.78,t.add(r);let o=new v(new Q(.02,.025,.85,4),new L({color:9584654,roughness:.9}));return o.position.set(.23,.42,0),t.add(o),t}function qt(s,e,t){return s&&(s.userData=s.userData||{},s.userData.townAction=e,s.userData.townLabel=t,s)}function ds(s){let e=s;return!e&&typeof window<"u"&&(window.World3D&&typeof window.World3D.getQuality=="function"?e=window.World3D.getQuality():window.PipSettings&&typeof window.PipSettings.get=="function"&&(e=window.PipSettings.get("quality3d"))),e==="low"?{tier:"low",pixelRatioCap:1,shadowsEnabled:!1,shadowSize:512,particleScale:.45}:e==="high"?{tier:"high",pixelRatioCap:2,shadowsEnabled:!0,shadowSize:2048,particleScale:1.4}:{tier:"medium",pixelRatioCap:1.5,shadowsEnabled:!0,shadowSize:1024,particleScale:1}}function Ka(s=null,e=null){let t=ds(e),n={antialias:t.tier!=="low",powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0};s&&(n.canvas=s);let i=new Oi(n);return i.setPixelRatio(Math.min(typeof window<"u"&&window.devicePixelRatio||1,t.pixelRatioCap)),i.shadowMap.enabled=t.shadowsEnabled,i.shadowMap.type=qn,"outputColorSpace"in i&&xt&&(i.outputColorSpace=xt),i}function Yd(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}var Xd={main:{look:[0,.55,0],offset:[.3,3.1,4.9]},cooking:{look:[.65,.45,.3],offset:[.9,1.85,2.75]},storage:{look:[-1.15,.42,.45],offset:[-1.5,1.75,2.65]},sleep:{look:[-.25,.72,-1.05],offset:[.7,2.1,2.8]}},qd={rusty_springs:{city:{look:[0,.7,0],offset:[.2,4.4,7.6]},shop:{look:[-2.4,.9,-.6],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.8],offset:[2.3,2.3,3.5]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.75,.3],offset:[.4,2.3,3.8]},bounties:{look:[0,1.1,-2.2],offset:[0,2.1,1.5]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5.1]}},new_arroyo:{city:{look:[0,.7,0],offset:[.2,4.5,7.8]},shop:{look:[-2.4,.9,-.5],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.6],offset:[2.2,2.3,3.6]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.6,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.05,-2.2],offset:[0,2.1,1.6]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.8,.9,1.4],offset:[4.1,2.6,5]}},steel_citadel:{city:{look:[0,.85,0],offset:[.3,4.7,8]},shop:{look:[-2.5,.95,-.5],offset:[-2.2,2.4,3.6]},clinic:{look:[2.4,.95,-.7],offset:[2.2,2.4,3.5]},crafting:{look:[-2.1,.75,1.9],offset:[-1.9,2.1,4.8]},citadel_arena:{look:[0,.75,.4],offset:[.2,2.9,4.2]},town_square:{look:[0,.8,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.15,-2.3],offset:[0,2.2,1.6]},companions:{look:[1.9,.75,1.9],offset:[2.2,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5]}},ghost_city:{ghost_city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]},city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]},ghost_boss:{look:[0,.85,-1.6],offset:[.2,2.5,2.2]},ghost_scavenge:{look:[-2.1,.75,.8],offset:[-1.8,2.4,4.3]}}};function Ya(s,e={}){if(s==="minigame")return{look:[0,.48,0],offset:[0,1.38,3.05]};if(s==="char")return{look:[0,.72,0],offset:[.12,1.15,2.85]};if(s==="camp"){let r=String(e.subView||"main");return Xd[r]||Xd.main}let t=e.cityId==="ghost_city"||s==="ghost_city"?"ghost_city":qd[e.cityId]?e.cityId:"rusty_springs",n=qd[t],i=String(e.subView||"city");return n[i]||n.city||n.ghost_city}function Kd(s,e={},t=null){Yd(s);let n=e.biome||t?.currentBiome||"wasteland",i=cs(n),r=Math.max(1,Math.min(10,Number(e.campLevel)||Number(t?.camp?.level)||1)),o=String(e.subView||"main"),a=String(e.cookMethod||"grill"),c={flames:[],embers:[],chestLid:null,pot:null,fireLight:null,companions:[],player:null},l=new v(new Q(3.8,3.3,.55,10),new L({color:i.floor,roughness:.92,flatShading:!0}));l.position.y=-.28,l.receiveShadow=!0,s.add(l);let h=new v(new He(3.25,1.8,8),new L({color:i.plinth,roughness:.96,flatShading:!0}));h.rotation.x=Math.PI,h.position.y=-1.42,s.add(h);let d=new L({color:i.tree,roughness:.85,flatShading:!0}),u=new L({color:6045224,roughness:.9,flatShading:!0});for(let[G,j,ae]of[[-2.5,-2,1],[2.4,-1.9,.85],[2.7,1.1,.72]]){let K=new fe,oe=new v(new Q(.08,.12,.55,5),u);oe.position.y=.27,oe.castShadow=!0,K.add(oe);let _e=new v(new He(.48*ae,1.05*ae,6),d);_e.position.y=.82,_e.castShadow=!0,K.add(_e),K.position.set(G,0,j),s.add(K)}let f=.92+(r-1)*.045,p=new fe,x=r>=7?1409085:r>=4?10576391:11817737,g=new v(new He(.95*f,1.25*f,4),new L({color:x,roughness:.82,flatShading:!0}));g.rotation.y=Math.PI/4,g.position.y=.62*f,g.castShadow=!0,g.receiveShadow=!0,p.add(g);let m=new v(new k(.42,.55,.08),new L({color:593162,roughness:1}));m.position.set(0,.28,.58*f),p.add(m);let y=new v(new k(.46,.09,.78),new L({color:1981066,roughness:.85,flatShading:!0}));if(y.position.set(0,.05,.82),y.receiveShadow=!0,p.add(y),r>=4){let G=new v(new k(.55,.05,.35),new L({color:165063,metalness:.35,roughness:.3,flatShading:!0}));G.position.set(.45,.75*f,0),G.rotation.z=-.5,p.add(G)}if(r>=7){let G=new v(new Q(.025,.03,1.75,5),u);G.position.set(-.78,.87,-.2),p.add(G);let j=new v(new k(.42,.22,.03),new L({color:3800852,emissive:1332013,emissiveIntensity:.8}));j.position.set(-.56,1.56,-.2),p.add(j)}p.position.set(-.25,0,-1.15),s.add(p);let _=new fe,M=new L({color:6583435,roughness:.9,flatShading:!0});for(let G=0;G<8;G++){let j=G/8*Math.PI*2,ae=new v(new Tn(.11,0),M);ae.position.set(Math.cos(j)*.42,.07,Math.sin(j)*.42),ae.castShadow=!0,_.add(ae)}for(let G=0;G<3;G++){let j=new v(new Q(.05,.06,.56,5),u);j.position.y=.08,j.rotation.z=Math.PI/2,j.rotation.y=G*Math.PI/3,_.add(j)}let A=new v(new He(.22,.52,5),new L({color:16347926,emissive:15357964,emissiveIntensity:1.9,transparent:!0,opacity:.88}));A.position.y=.3,_.add(A),c.flames.push({mesh:A,speed:5.5,baseY:.3});let S=new v(new Ye(.14,0),new L({color:16707722,emissive:16436245,emissiveIntensity:2.2}));S.position.y=.24,_.add(S),c.flames.push({mesh:S,speed:8.2,baseY:.24});let E=new L({color:3359061,metalness:.45,roughness:.55}),w=new v(new Q(.025,.03,.92,4),E);w.position.set(-.44,.44,0),w.rotation.z=-.18,_.add(w);let b=w.clone();b.position.x=.44,b.rotation.z=.18,_.add(b);let T=new v(new Q(.022,.022,.88,5),E);T.rotation.z=Math.PI/2,T.position.y=.85,_.add(T);let D=new fe;if(a==="grill"){let G=new v(new k(.54,.03,.42),E);G.position.y=.46,D.add(G);let j=new v(new k(.24,.08,.16),new L({color:10033947,roughness:.65,flatShading:!0}));j.position.set(-.06,.51,0),D.add(j)}else{let G=a==="boil",j=new v(new Q(.22,.18,.26,8),new L({color:G?4674921:1976635,metalness:.5,roughness:.45}));j.position.y=.58,D.add(j);let ae=new v(new Q(.19,.19,.04,8),new L({color:G?3718648:16096779,emissive:G?165063:14251782,emissiveIntensity:.8}));ae.position.y=.7,D.add(ae)}_.add(D),c.pot=D;let B=new Oe({color:e.cookingActive?3800852:16498468});for(let G=0;G<8;G++){let j=new v(new k(.05,.05,.05),B);j.position.set(Math.sin(G*2.1)*.18,.35+G*.14,Math.cos(G*1.7)*.18),_.add(j),c.embers.push({mesh:j,phase:G*.9,baseX:j.position.x,baseZ:j.position.z})}let V=new Tt(16347926,e.cookingActive?4.2:3,9);V.position.set(0,.75,0),_.add(V),c.fireLight=V,_.position.set(.68,0,.35),s.add(_);let H=new fe,I=new L({color:r>=5?4674921:7877903,roughness:.75,flatShading:!0}),O=new L({color:r>=5?16436245:9741240,metalness:.5,roughness:.4}),W=new v(new k(.76,.38,.48),I);W.position.y=.19,W.castShadow=!0,H.add(W);let U=new v(new k(.14,.16,.06),O);U.position.set(0,.28,.25),H.add(U);let P=new fe;P.position.set(0,.38,-.24);let F=new v(new k(.78,.14,.5),I);if(F.position.set(0,.07,.24),F.castShadow=!0,P.add(F),o==="storage"){P.rotation.x=-.85;let G=new v(new k(.56,.06,.32),new L({color:3800852,emissive:3800852,emissiveIntensity:1.2}));G.position.set(0,.39,0),H.add(G)}if(H.add(P),c.chestLid=P,H.position.set(-1.18,0,.48),H.rotation.y=.35,s.add(H),t){let G=Qn(t);if(G.position.set(-.22,0,.88),G.rotation.y=-.55,s.add(G),c.player=G,t.companion&&t.companion.id){let j=wi(t.companion);j.position.set(1.42,0,.85),j.rotation.y=.8,s.add(j),c.companions.push(j)}}return c}function $d(s,e={},t=null){Yd(s);let n=e.cityId==="ghost_city"?"ghost_city":e.cityId||t?.currentCityId||"rusty_springs",i=String(e.subView||"city"),r=n==="ghost_city",o=n==="new_arroyo",a=n==="steel_citadel",c={radarDish:null,spores:[],lights:[],companions:[],beacons:[],scanBar:null,sparkCore:null};if(!r&&["clinic","crafting","shop","citadel_arena","bounties","companions","town_square"].includes(i)){let p=Ya("town",{cityId:n,subView:i}),x=p.look[0],g=p.look[2],m=new fe;m.position.set(x,0,g);let y=i==="clinic"?992284:i==="crafting"?1975339:i==="citadel_arena"?2042167:i==="bounties"?2825490:i==="companions"?1713688:i==="town_square"?o?1786674:a?2634043:4404259:3877918,_=new v(new k(3.8,.22,2.8),new L({color:y,roughness:.85,flatShading:!0}));_.position.y=-.11,_.receiveShadow=!0,m.add(_);let M=i==="clinic"?13358561:i==="crafting"?3359061:i==="citadel_arena"?4674921:i==="bounties"?6044193:i==="companions"?4140575:i==="town_square"?a?4674921:o?7426617:7033668:5716774,A=new v(new k(3.8,1.85,.16),new L({color:M,roughness:.82,flatShading:!0}));if(A.position.set(0,.92,-1.32),m.add(A),i==="clinic"){let S=new v(new k(1.65,.34,.72),new L({color:3359061,roughness:.65,flatShading:!0}));S.position.set(-.25,.25,.1),m.add(S);let E=new v(new k(.32,.12,.56),new L({color:14870768,roughness:.8}));E.position.set(-.85,.48,.1),m.add(E);let w=new L({color:2282478,emissive:561586,emissiveIntensity:.8}),b=new v(new et(.62,.05,6,14,Math.PI),w);b.rotation.y=Math.PI/2,b.position.set(-.25,.42,.1),m.add(b);let T=new v(new k(.12,.05,.74),new L({color:3800852,emissive:3800852,emissiveIntensity:1.6}));T.position.set(-.25,.92,.1),m.add(T),c.scanBar=T;let D=new L({color:15680580,emissive:14427686,emissiveIntensity:1.2}),B=new v(new k(.54,.16,.06),D);B.position.set(0,1.35,-1.2),m.add(B);let V=new v(new k(.16,.54,.06),D);V.position.set(0,1.35,-1.2),m.add(V);let H=jt(16317180,9741240);H.position.set(1.05,0,-.35),H.rotation.y=-.35,m.add(H);let I=new Tt(2282478,2.8,7);I.position.set(0,1.8,.4),m.add(I),c.lights.push(I)}else if(i==="crafting"){let S=new v(new k(2.15,.16,.95),new L({color:7877903,roughness:.78,flatShading:!0}));S.position.set(0,.58,.08),m.add(S);for(let[H,I]of[[-.9,-.3],[.9,-.3],[-.9,.45],[.9,.45]]){let O=new v(new k(.12,.56,.12),new L({color:4674921}));O.position.set(H,.28,I),m.add(O)}let E=new v(new k(.3,.22,.24),new L({color:14427686,metalness:.55,roughness:.35}));E.position.set(-.72,.77,.28),m.add(E);let w=new v(new k(.82,.03,.54),new L({color:165063,emissive:2282478,emissiveIntensity:.75}));w.position.set(.38,.68,.12),m.add(w);let b=new v(new k(.68,.14,.1),new L({color:9741240,metalness:.75,roughness:.25}));b.position.set(-.08,.75,.14),m.add(b);let T=new v(new Q(.08,.1,.72,8),new L({color:6583435,metalness:.6}));T.position.set(-.22,1,-.25),T.rotation.x=.45,m.add(T);let D=new v(new Ye(.12,0),new L({color:16436245,emissive:16347926,emissiveIntensity:2}));D.position.set(-.08,.88,.14),m.add(D),c.sparkCore=D;let B=new v(new k(1.75,.72,.06),new L({color:1976635,roughness:.9}));B.position.set(0,1.25,-1.2),m.add(B);let V=new Tt(16436245,2.6,6);V.position.set(0,1.5,.5),m.add(V),c.lights.push(V)}else if(i==="shop"){let S=new v(new k(2.35,.74,.68),new L({color:8138002,roughness:.85,flatShading:!0}));S.position.set(0,.37,.22),m.add(S);let E=new v(new k(.42,.28,.32),new L({color:13273604,metalness:.6,roughness:.35}));E.position.set(.58,.88,.22),m.add(E);let w=new v(new k(.45,.28,.36),new L({color:1467700,roughness:.75,flatShading:!0}));w.position.set(-.55,.88,.22),m.add(w);let b=new v(new k(2.2,1.15,.32),new L({color:4528643,roughness:.88,flatShading:!0}));b.position.set(0,.85,-1.05),m.add(b);for(let[B,V]of[[-.65,15680580],[-.2,3800852],[.25,2282478],[.7,16436245]]){let H=new v(new Q(.06,.08,.28,8),new L({color:V,emissive:V,emissiveIntensity:.7}));H.position.set(B,1.18,-.88),m.add(H)}let T=jt(14251782,4528643);T.position.set(0,0,-.45),m.add(T);let D=new Tt(16707722,2.8,7);D.position.set(0,1.85,.55),m.add(D),c.lights.push(D)}else if(i==="citadel_arena"){let S=new L({color:16436245,emissive:8736014,emissiveIntensity:.45,metalness:.4,roughness:.45}),E=new v(new et(1.18,.08,6,8),S);E.rotation.x=Math.PI/2,E.position.set(0,.08,.08),m.add(E);for(let T=0;T<4;T++){let D=T*Math.PI/2+Math.PI/4,B=new v(new Q(.06,.07,1.15,6),new L({color:6583435,metalness:.65,roughness:.35}));B.position.set(Math.cos(D)*1.18,.58,.08+Math.sin(D)*1.18),m.add(B);let V=new v(new Ye(.09,0),new L({color:3718648,emissive:3718648,emissiveIntensity:1.5}));V.position.set(B.position.x,1.2,B.position.z),m.add(V),c.beacons.push(V)}if(t){let T=Qn(t);T.position.set(-.52,0,.25),T.rotation.y=.85,m.add(T)}let w=jt(10033947,3359061);w.position.set(.55,0,-.05),w.rotation.y=-.9,m.add(w);let b=new Tt(3718648,3,8);b.position.set(0,2,.2),m.add(b),c.lights.push(b)}else if(i==="bounties"){let S=new v(new k(2.3,1.15,.14),new L({color:7421714,roughness:.86,flatShading:!0}));S.position.set(0,.96,-1.16),m.add(S);for(let[T,D,B]of[[-.72,1.08,16708551],[-.24,.98,16639626],[.24,1.12,16698058],[.72,.96,16708551]]){let V=new v(new k(.34,.44,.04),new L({color:B,emissive:7877903,emissiveIntensity:.28}));V.position.set(T,D,-1.07),m.add(V)}let E=new v(new k(1.65,.62,.65),new L({color:4528643,roughness:.85,flatShading:!0}));E.position.set(0,.31,.18),m.add(E);let w=new v(new Ye(.11,0),new L({color:16436245,emissive:16347926,emissiveIntensity:1.7}));w.position.set(.52,.76,.18),m.add(w),c.beacons.push(w);let b=new Tt(16707722,2.5,6);b.position.set(0,1.65,.35),m.add(b),c.lights.push(b)}else if(i==="companions"){let S=new v(new k(3.2,.12,2.2),new L({color:1467700,roughness:.9,flatShading:!0}));S.position.set(0,1.68,-.2),S.rotation.x=.12,m.add(S);let E=new v(new k(.65,.48,.55),new L({color:7877903,roughness:.85,flatShading:!0}));if(E.position.set(-1.1,.24,-.45),m.add(E),t){let D=Qn(t);D.position.set(-.35,0,.25),m.add(D)}let w=t&&t.companion&&t.companion.id?t.companion:{id:"dogmeat",name:"Streuner"},b=wi(w);b.position.set(.55,0,.25),b.rotation.y=-.5,m.add(b),c.companions.push(b);let T=new Tt(16486972,2.6,6);T.position.set(0,1.4,.5),m.add(T),c.lights.push(T)}else if(i==="town_square"){let S=new v(new k(2.6,1.55,.45),new L({color:a?3359061:o?7421714:7033668,roughness:.85,flatShading:!0}));S.position.set(0,.78,-.95),m.add(S);let E=new v(new Ye(.22,0),new L({color:o?3718648:a?3800852:16436245,emissive:o?165063:13273604,emissiveIntensity:1.3}));E.position.set(0,.92,.15),m.add(E),c.beacons.push(E);let w=jt(14251782,4528643);w.position.set(-.85,0,.15),w.rotation.y=.45,m.add(w);let b=jt(165063,1976635);b.position.set(.85,0,.15),b.rotation.y=-.45,m.add(b);let T=new Tt(16708551,2.8,7);T.position.set(0,1.85,.6),m.add(T),c.lights.push(T)}return s.add(m),c}if(r&&(i==="ghost_boss"||i==="ghost_scavenge")){let p=Ya("ghost_city",{cityId:"ghost_city",subView:i}),x=new fe;x.userData.cityProp=`${i}_stage`,x.position.set(p.look[0],0,p.look[2]);let g=new v(new k(3.8,.22,2.8),new L({color:1445665,roughness:.9,flatShading:!0}));if(g.position.y=-.11,x.add(g),i==="ghost_boss"){let m=new v(new Q(.95,1.15,.42,8),new L({color:3868516,roughness:.75,flatShading:!0}));m.position.set(0,.21,-.2),x.add(m);let y=new v(new Ye(.32,0),new L({color:15235577,emissive:11032055,emissiveIntensity:2,flatShading:!0}));y.position.set(0,1.05,-.2),x.add(y),c.beacons.push(y);for(let A of[-1.25,1.25]){let S=new v(new k(.34,1.5,.34),new L({color:3018853,roughness:.85,flatShading:!0}));S.position.set(A,.75,-.85),S.rotation.z=A>0?-.1:.1,x.add(S)}let _=jt(8266446,1973067);_.scale.setScalar(1.18),_.position.set(0,.42,-.2),x.add(_);let M=new Tt(14239471,3.2,7);M.position.set(0,1.85,.45),x.add(M),c.lights.push(M)}else{let m=new v(new k(1.5,.32,1.3),new L({color:3359061,metalness:.55,roughness:.45,flatShading:!0}));m.position.set(-.35,.16,-.25),m.rotation.z=.08,x.add(m);for(let[A,S]of[[.85,-.5],[1.1,.15]]){let E=new v(new Q(.18,.18,.58,8),new L({color:1332013,emissive:1467700,emissiveIntensity:.4,flatShading:!0}));E.position.set(A,.29,S),x.add(E)}let y=new v(new k(.75,.44,.52),new L({color:7877903,roughness:.82,flatShading:!0}));y.position.set(.25,.22,.35),x.add(y);let _=new v(new Ye(.14,0),new L({color:3800852,emissive:3800852,emissiveIntensity:1.8}));_.position.set(.25,.72,.35),x.add(_),c.beacons.push(_);let M=new Tt(3800852,2.5,6);M.position.set(0,1.5,.4),x.add(M),c.lights.push(M)}return s.add(x),c}let l=r?1971752:o?2905652:a?3357508:6048309,h=r?1182236:o?2308135:a?1975597:3878176,d=new v(new Q(5.6,5.1,.65,12),new L({color:l,roughness:.9,flatShading:!0}));d.position.y=-.33,d.receiveShadow=!0,s.add(d);let u=new v(new He(4.9,2.5,8),new L({color:h,roughness:.98,flatShading:!0}));u.rotation.x=Math.PI,u.position.y=-1.9,s.add(u);let f=new L({color:a?4674921:r?3223169:o?7886138:7033668,roughness:.85,metalness:a?.35:.08,flatShading:!0});for(let p=-3;p<=3;p++){if(p===0)continue;let x=a?1.8:r?1.1+Math.abs(p%2)*.9:1.15,g=new v(new k(.95,x,.36),f);g.position.set(p*1.15,x/2,-3.55),r&&(g.rotation.z=p%2===0?.12:-.1),g.castShadow=!0,s.add(g)}if(r){let p=new L({color:2761784,roughness:.92,flatShading:!0});for(let[_,M,A,S,E,w]of[[-2.5,-1.2,1.5,2.8,1.4,.08],[2.5,-1.3,1.6,3.2,1.5,-.09],[-1.9,1.9,1.2,1.6,1.2,.05],[2.1,1.8,1.3,1.9,1.1,-.06]]){let b=new v(new k(A,S,E),p);b.position.set(_,S/2,M),b.rotation.z=w,b.castShadow=!0,qt(b,"ghost_scavenge","RUINEN PLÜNDERN"),s.add(b);let T=new v(new k(A*.45,.25,E+.05),new L({color:3800852,emissive:3800852,emissiveIntensity:1.1}));T.position.set(_,S*.65,M),T.rotation.z=w,qt(T,"ghost_scavenge","RUINEN PLÜNDERN"),s.add(T)}let x=new v(new Q(.12,.26,2.4,6),new L({color:4674921,metalness:.4,roughness:.6}));x.position.set(0,1.2,-.6),qt(x,"ghost_boss","REAKTOR-WÄCHTER"),s.add(x);let g=new v(new Ye(.28,0),new L({color:12616956,emissive:11032055,emissiveIntensity:1.8}));g.position.set(0,2.55,-.6),qt(g,"ghost_boss","REAKTOR-WÄCHTER"),s.add(g),c.beacons.push(g);let m=new Oe({color:3800852,transparent:!0,opacity:.85});for(let _=0;_<18;_++){let M=new v(new k(.08,.08,.08),m);M.position.set(Math.sin(_*1.9)*3.8,.4+_%5*.42,Math.cos(_*2.3)*3.4),s.add(M),c.spores.push({mesh:M,phase:_*.65,baseY:M.position.y})}let y=new Tt(11032055,3.2,12);y.position.set(0,2.8,0),s.add(y),c.lights.push(y)}else{let p=new fe,x=new v(new k(1.55,1.15,1.2),new L({color:a?3359061:o?8736014:8138002,roughness:.8,flatShading:!0}));x.position.y=.58,x.castShadow=!0,p.add(x);let g=new v(new k(1.72,.14,.72),new L({color:o?1483594:a?165063:15381256,roughness:.7,flatShading:!0}));g.position.set(0,1.06,.62),g.rotation.x=.25,p.add(g);let m=new v(new k(.95,.24,.08),new L({color:16436245,emissive:13273604,emissiveIntensity:1}));m.position.set(0,1.38,.45),p.add(m);let y=jt(14251782,4528643);y.position.set(0,0,.78),p.add(y),p.position.set(-2.45,0,-.65),p.rotation.y=.35,qt(p,"shop","HANDELSPOSTEN"),s.add(p);let _=new fe,M=new v(new k(1.5,1.12,1.25),new L({color:a?4674921:14870768,roughness:.75,flatShading:!0}));M.position.y=.56,M.castShadow=!0,_.add(M);let A=new L({color:15680580,emissive:14427686,emissiveIntensity:1.1}),S=new v(new k(.46,.14,.06),A);S.position.set(0,.92,.64),_.add(S);let E=new v(new k(.14,.46,.06),A);E.position.set(0,.92,.64),_.add(E);let w=jt(16317180,9741240);w.position.set(0,0,.8),_.add(w),_.position.set(2.45,0,-.7),_.rotation.y=-.35,qt(_,"clinic",a?"ZITADELLEN-MEDBAY":o?"KRÄUTER-KLINIK":"KLINIK"),s.add(_);let b=new fe,T=new v(new k(1.25,.14,.62),new L({color:7877903,roughness:.8,flatShading:!0}));T.position.y=.58,T.castShadow=!0,b.add(T);for(let[G,j]of[[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]]){let ae=new v(new k(.1,.56,.1),f);ae.position.set(G,.28,j),b.add(ae)}let D=new v(new k(.32,.22,.2),new L({color:1976635,metalness:.65,roughness:.35}));D.position.set(-.28,.74,0),b.add(D);let B=new v(new Ge(.1,6,5),new L({color:3800852,emissive:3800852,emissiveIntensity:1.5}));B.position.set(.38,.85,-.15),b.add(B),b.position.set(-2.05,0,1.9),b.rotation.y=.55,qt(b,"crafting",a?"PANZER-WERKBANK":"WERKBANK"),s.add(b);let V=new fe,H=new v(new k(1.25,.95,.12),new L({color:7421714,roughness:.85,flatShading:!0}));H.position.y=1.05,H.castShadow=!0,V.add(H);for(let G of[-.36,0,.36]){let j=new v(new k(.24,.32,.03),new L({color:16708551,emissive:7877903,emissiveIntensity:.2}));j.position.set(G,1.06,.07),V.add(j)}V.position.set(0,0,-2.25),qt(V,"bounties","SCHWARZES BRETT"),s.add(V);let I=new fe,O=new v(new k(1.1,.62,.72),new L({color:9584654,roughness:.85,flatShading:!0}));O.position.y=.52,O.castShadow=!0,I.add(O);let W=new v(new Q(.38,.38,1.08,6,1,!1,0,Math.PI),new L({color:14078929,roughness:.9,flatShading:!0}));W.rotation.z=Math.PI/2,W.position.y=.82,I.add(W),I.position.set(2.95,0,1.45),I.rotation.y=-.65,qt(I,"caravan_travel","KARAWANEN-TOR"),s.add(I);let U=new fe,P=new v(new Q(.06,.08,1.05,6),new L({color:7877903,roughness:.85,flatShading:!0}));P.position.y=.52,U.add(P);let F=new v(new Ye(.16,0),new L({color:12616956,emissive:11032055,emissiveIntensity:1.4}));if(F.position.y=1.12,U.add(F),U.position.set(1.75,0,1.85),qt(U,"companions","BEGLEITER-TREFF"),s.add(U),o){let G=new v(new Q(1.05,1.05,.14,14),new L({color:959977,emissive:223649,emissiveIntensity:.55,roughness:.2,transparent:!0,opacity:.9}));G.position.set(0,.04,.25),qt(G,"town_square","STADTPLATZ & OASE"),s.add(G);let j=new v(new Ge(.85,8,6,0,Math.PI*2,0,Math.PI/2),new L({color:8843180,emissive:1409085,emissiveIntensity:.45,transparent:!0,opacity:.55,flatShading:!0}));j.position.set(-1.3,0,-2.1),qt(j,"town_square","HYDROPONIK & STADTPLATZ"),s.add(j)}else if(a){let G=new v(new et(1.18,.11,6,16),new L({color:9741240,metalness:.65,roughness:.35,flatShading:!0}));G.rotation.x=Math.PI/2,G.position.set(0,.12,.4),qt(G,"citadel_arena","STÄHLERNER RING"),s.add(G);let j=new v(new Q(.32,.45,2.2,6),new L({color:4674921,metalness:.5,roughness:.45,flatShading:!0}));j.position.set(1.65,1.1,-2.55),j.castShadow=!0,qt(j,"town_square","STADTPLATZ & BEWOHNER"),s.add(j);let ae=new v(new He(.42,.28,8),new L({color:3718648,emissive:165063,emissiveIntensity:.7,flatShading:!0}));ae.position.set(1.65,2.35,-2.55),ae.rotation.x=.7,qt(ae,"town_square","STADTPLATZ & BEWOHNER"),s.add(ae),c.radarDish=ae}else{let G=new L({color:4674921,roughness:.8});for(let[K,oe]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){let _e=new v(new Q(.04,.05,1.65,4),G);_e.position.set(-1.35+K,.82,-2.45+oe),s.add(_e)}let j=new v(new Q(.54,.54,.82,8),new L({color:9741240,roughness:.65,flatShading:!0}));j.position.set(-1.35,1.92,-2.45),j.castShadow=!0,qt(j,"town_square","STADTPLATZ & BEWOHNER"),s.add(j);let ae=new v(new Ye(.2,0),new L({color:16347926,emissive:16347926,emissiveIntensity:1.8}));ae.position.set(0,.24,.35),qt(ae,"town_square","STADTPLATZ & BEWOHNER"),s.add(ae),c.beacons.push(ae)}}if(t){let p=Qn(t);if(p.position.set(0,0,1.35),s.add(p),t.companion&&t.companion.id){let x=wi(t.companion);x.position.set(1.75,0,1.85),x.rotation.y=-.6,s.add(x),c.companions.push(x)}}return c}function Zd(s){let e=new fe,t=new L({color:3359061,metalness:.55,roughness:.45,flatShading:!0}),n=new L({color:1976635,roughness:.78,flatShading:!0}),i=new L({color:16436245,emissive:8736014,emissiveIntensity:.45,roughness:.45,flatShading:!0}),r=new L({color:1920728,roughness:.55,flatShading:!0}),o=new v(new k(6,.3,18),n);o.position.set(0,-1.65,-7),e.add(o);let a=new v(new k(6,.3,18),n);a.position.set(0,2.35,-7),e.add(a);let c=new v(new k(.4,4.2,18),n);c.position.set(-2.9,.35,-7),e.add(c);let l=c.clone();l.position.x=2.9,e.add(l);for(let M=-2;M>=-14;M-=3){let A=new v(new k(5.6,.25,.35),t);A.position.set(0,2.1,M),e.add(A);let S=new v(new k(1.4,.08,.24),new L({color:8843180,emissive:3800852,emissiveIntensity:1.5}));S.position.set(0,1.98,M),e.add(S)}let h=new v(new k(1.2,4.4,1.2),t);h.position.set(-2.4,.35,0),e.add(h);let d=h.clone();d.position.x=2.4,e.add(d);let u=new v(new k(6.2,1.1,1.2),t);u.position.set(0,2.25,0),e.add(u);let f=new fe;f.position.set(0,.2,.15);let p=new v(new Q(1.65,1.65,.55,16),t);p.rotation.x=Math.PI/2,p.castShadow=!0,f.add(p);let x=new v(new et(1.08,.12,6,16),i);x.position.z=.28,f.add(x);let g=new v(new Q(.68,.68,.64,12),r);g.rotation.x=Math.PI/2,f.add(g);for(let M=0;M<8;M++){let A=M/8*Math.PI*2,S=new v(new k(.42,.42,.58),t);S.position.set(Math.cos(A)*1.72,Math.sin(A)*1.72,0),S.rotation.z=A,f.add(S)}let m=new v(new Ge(.18,8,6),new L({color:16436245,emissive:16096779,emissiveIntensity:2}));m.position.set(0,1.72,.68),e.add(m);let y=new Tt(16436245,3.6,10);y.position.set(0,1.6,1.4),e.add(y);let _=new Tt(3800852,2.8,16);return _.position.set(0,1.2,-5.5),e.add(_),e.add(f),s.add(e),{group:e,doorPivot:f,beacon:m,warnLight:y}}function py(s,e=3800852){if(typeof s=="string"&&s.startsWith("#")){let t=parseInt(s.slice(1),16);if(Number.isFinite(t))return t}return e}function Jd(s,e,t,n=50,i=50,r=null){if(!s||!t||!t.inCityHub)return;let o=t.inCityHub,a=o==="ghost_city",c=t.townStations?Object.values(t.townStations):[],l=Array.isArray(t.townProps)?t.townProps:[];e&&(e.cityRings=[],e.cityRadars=[]);let h=(g,m)=>[g-n/2+.5,m-i/2+.5],d=(g,m)=>typeof r=="function"?r(Math.round(g),Math.round(m)):!0,u=new L({color:4674921,metalness:.48,roughness:.45,flatShading:!0}),f=new L({color:1976635,metalness:.55,roughness:.4,flatShading:!0}),p=new L({color:7877903,roughness:.85,flatShading:!0}),x=new L({color:o==="new_arroyo"?14251782:o==="steel_citadel"?6583435:a?3621201:10576391,roughness:.85,flatShading:!0});for(let g of c){if(!g||!d(g.x,g.y))continue;let m=py(g.color,3800852),[y,_]=h(g.x,g.y),[M,A]=h(g.bx,g.by),S=new fe,E=new v(new et(.42,.05,6,16),new L({color:m,emissive:m,emissiveIntensity:1.35}));E.rotation.x=Math.PI/2,E.position.y=.05,S.add(E);let w=new v(new Ye(.16,0),new L({color:m,emissive:m,emissiveIntensity:1.5,flatShading:!0}));w.position.y=.72,S.add(w),S.position.set(y,0,_),s.add(S),e&&e.cityRings&&e.cityRings.push({gem:w,ring:E,baseY:.72,phase:g.x*.4+g.y*.7});let b=new fe;if(b.position.set(M,0,A),g.kind==="gate"){let T=new v(new k(.9,2.8,.9),u);T.position.set(-1.15,1.4,0),T.castShadow=!0,b.add(T);let D=T.clone();D.position.x=1.15,b.add(D);let B=new v(new k(3.4,.7,1),f);B.position.set(0,2.95,0),B.castShadow=!0,b.add(B);let V=new v(new k(1.6,.35,.2),new L({color:m,emissive:m,emissiveIntensity:1.3}));V.position.set(0,2.95,-.52),b.add(V)}else if(g.kind==="shop"){let T=new v(new k(2.8,2,3.2),x);T.position.y=1,T.castShadow=!0,b.add(T);let D=new v(new k(3.2,.28,3.6),new L({color:o==="steel_citadel"?1920728:o==="new_arroyo"?1409085:11817737,roughness:.7,flatShading:!0}));D.position.y=2.12,D.castShadow=!0,b.add(D);let B=new v(new k(.9,.12,2.4),new L({color:m,emissive:m,emissiveIntensity:.45,roughness:.5}));B.position.set(1.65,1.45,0),B.rotation.z=-.25,b.add(B)}else if(g.kind==="clinic"){let T=new v(new k(2.8,2.1,3.2),new L({color:14870768,roughness:.75,flatShading:!0}));T.position.y=1.05,T.castShadow=!0,b.add(T);let D=new v(new k(3,.25,3.4),u);D.position.y=2.22,b.add(D);let B=new L({color:15680580,emissive:15680580,emissiveIntensity:1.25}),V=new v(new k(.95,.35,.22),B);V.position.set(0,2.58,0);let H=new v(new k(.35,.95,.22),B);H.position.set(0,2.58,0),b.add(V,H)}else if(g.kind==="crafting"){let T=new v(new k(2.6,1.5,2.4),f);T.position.y=.75,T.castShadow=!0,b.add(T);let D=new v(new k(2.9,.22,2.7),p);D.position.y=2.15,b.add(D);let B=new v(new Ge(.32,7,5),new L({color:16347926,emissive:16347926,emissiveIntensity:1.7}));B.position.set(0,1.68,.6),b.add(B)}else if(g.kind==="town_hall"){let T=new v(new k(4.4,2.35,2.8),x);T.position.y=1.18,T.castShadow=!0,b.add(T);let D=new v(new He(2.6,1.2,4),new L({color:m,emissive:m,emissiveIntensity:.35,roughness:.65,flatShading:!0}));D.rotation.y=Math.PI/4,D.position.y=2.95,b.add(D)}else if(g.kind==="bounties"){let T=new v(new k(2.4,2.1,.45),p);T.position.y=1.1,T.castShadow=!0,b.add(T);for(let D of[-.65,0,.65]){let B=new v(new k(.42,.56,.08),new L({color:16708551,emissive:7877903,emissiveIntensity:.35}));B.position.set(D,1.25,.26),b.add(B)}}else if(g.kind==="companions"){let T=new v(new He(1.6,2.1,5),new L({color:7020968,roughness:.85,flatShading:!0}));T.position.y=1.05,T.castShadow=!0,b.add(T)}else if(g.kind==="caravan"){let T=new v(new k(2.4,1.3,1.8),p);T.position.y=.85,T.castShadow=!0,b.add(T);let D=new v(new Q(.95,.95,2.3,8,1,!1,0,Math.PI),new L({color:947344,roughness:.8,flatShading:!0}));D.rotation.z=Math.PI/2,D.position.y=1.5,b.add(D)}else if(g.kind==="arena"){let T=new v(new Q(2.5,2.7,.32,8),f);T.position.y=.16,T.receiveShadow=!0,b.add(T);for(let B=0;B<8;B++){let V=B/8*Math.PI*2,H=new v(new Q(.1,.12,1.9,6),u);H.position.set(Math.cos(V)*2.3,1.05,Math.sin(V)*2.3),H.castShadow=!0,b.add(H)}let D=new v(new et(2.25,.08,6,16),new L({color:15680580,emissive:15680580,emissiveIntensity:1.15}));D.rotation.x=Math.PI/2,D.position.y=1.92,b.add(D)}else if(g.kind==="supply_crate"){let T=new v(new k(1.1,.95,1.1),p);T.position.set(-.35,.48,0);let D=new v(new k(.95,.85,.95),u);D.position.set(.45,.43,.25),b.add(T,D)}else if(g.kind==="spring"){let T=new v(new et(.85,.14,6,14),new L({color:2282478,emissive:440020,emissiveIntensity:1.15}));T.rotation.x=Math.PI/2,T.position.y=.12,b.add(T)}else if(g.kind==="ghost_reactor"){let T=new v(new Q(1.6,1.9,1.2,8),f);T.position.y=.6;let D=new v(new Q(.82,.82,2.7,10),new L({color:4906624,emissive:3800852,emissiveIntensity:1.75}));D.position.y=1.65,b.add(T,D)}else if(g.kind==="ghost_terminal"){let T=new v(new k(1.8,1.9,1.4),f);T.position.y=.95;let D=new v(new k(1.1,.65,.1),new L({color:12616956,emissive:11032055,emissiveIntensity:1.5}));D.position.set(.92,1.25,0),D.rotation.y=Math.PI/2,b.add(T,D)}else if(g.kind==="ghost_locker"){let T=new v(new k(1.6,2.1,2.6),u);T.position.y=1.05,b.add(T)}else if(g.kind==="ghost_meds"){let T=new v(new k(1.5,1.1,1.5),new L({color:1467700,roughness:.7}));T.position.y=.55,b.add(T)}s.add(b)}for(let g of l){if(!g||!d(g.x,g.y))continue;let[m,y]=h(g.x,g.y),_=new fe;if(_.position.set(m,0,y),g.kind==="watertower"){for(let[S,E]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){let w=new v(new Q(.11,.14,3.1,6),u);w.position.set(S,1.55,E),w.castShadow=!0,_.add(w)}let M=new v(new Q(1.35,1.35,1.75,10),new L({color:9584654,roughness:.75,flatShading:!0}));M.position.y=3.85,M.castShadow=!0,_.add(M);let A=new v(new He(1.5,.9,10),f);A.position.y=5.15,_.add(A)}else if(g.kind==="greenhouse"){let M=new v(new Ge(2.1,12,8,0,Math.PI*2,0,Math.PI/2),new L({color:3462041,emissive:366185,emissiveIntensity:.5,transparent:!0,opacity:.65,flatShading:!0}));M.position.y=1.9,_.add(M)}else if(g.kind==="radar_tower"){let M=new v(new Q(.32,.65,3.6,8),f);M.position.y=2.3,_.add(M);let A=new v(new He(1.05,.55,8,1,!0),new L({color:9741240,side:dt,metalness:.55,roughness:.35}));A.position.y=4.35,A.rotation.x=Math.PI*.68,_.add(A),e&&e.cityRadars&&e.cityRadars.push(A)}else if(g.kind==="lamp"){let M=new v(new Q(.06,.09,2.2,6),f);M.position.y=1.1;let A=a?11032055:16707722,S=new v(new Ge(.18,6,5),new L({color:A,emissive:A,emissiveIntensity:1.7}));S.position.y=2.25,_.add(M,S)}else if(g.kind==="ghost_ruin"){let M=new v(new k(1.4,2.9,1.4),x);M.position.y=1.45,M.rotation.z=.09,M.castShadow=!0,_.add(M)}else if(g.kind==="beacon"){let M=new v(new Q(.08,.16,3.1,6),u);M.position.y=1.55;let A=new v(new Ge(.24,8,6),new L({color:12616956,emissive:11032055,emissiveIntensity:1.8}));A.position.y=3.2,_.add(M,A)}s.add(_)}}function $a(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function my(s,e){let t=String(e?.props?.color||s?.color||""),n=String(e?.props?.rarity||s?.rarity||""),i=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),r=Number(e?.props?.modCount||0);return t.includes("yellow")||t.includes("amber")||n==="legendary"?16436245:t.includes("cyan")||t.includes("purple")||n==="rare"||n==="epic"||i>0||r>0?2282478:3800852}function jd(s,e={},t=null){$a(s);let n=t||{},i=n.equip||{},o=ka(n).isPower?3718648:3800852,a=new fe;s.add(a);let c=new v(new Q(1.15,1.32,.22,16),new L({color:728848,roughness:.75,metalness:.25,flatShading:!0}));c.position.y=-.11,c.receiveShadow=!0,a.add(c);let l=new v(new et(1.06,.03,8,24),new L({color:o,emissive:o,emissiveIntensity:1.5}));l.rotation.x=Math.PI/2,l.position.y=.02,a.add(l);let h=new v(new et(.68,.015,6,24),new L({color:o,emissive:o,emissiveIntensity:1.8,transparent:!0,opacity:.55}));h.rotation.x=Math.PI/2,h.position.y=.35,s.add(h);let d=Qn(n);if(d.scale.setScalar(1.38),i.arms){let f=String(i.arms.id||"").includes("power")?9741240:7877903,p=new L({color:f,metalness:.35,roughness:.55,flatShading:!0});for(let x of[-.24,.24]){let g=new v(new k(.09,.22,.11),p);g.position.set(x,.45,0),d.add(g)}}if(i.legs||i.feet){let f=new L({color:i.feet?3359061:5722958,metalness:.3,roughness:.6,flatShading:!0});for(let p of[-.09,.09]){if(i.legs){let x=new v(new k(.13,.11,.14),f);x.position.set(p,.2,-.02),d.add(x)}if(i.feet){let x=new v(new k(.13,.08,.19),f);x.position.set(p,.04,-.03),d.add(x)}}}if(i.back){let f=String(i.back.id||"").toLowerCase(),p=f.includes("expedition")||f.includes("vault")||f.includes("military")||f.includes("tactical"),x=new v(new Q(.06,.06,p?.34:.24,8),new L({color:p?1409085:9584654,roughness:.8,flatShading:!0}));x.rotation.z=Math.PI/2,x.position.set(0,.63,.21),d.add(x)}a.add(d);let u=null;return n.companion&&(u=wi(n.companion),u.scale.setScalar(1.15),u.position.set(-.62,0,.28),u.rotation.y=.25,a.add(u)),{kind:"char",turntable:a,player:d,companion:u,scanRing:l,scanBeam:h}}function gy(s,e,t){let n=new fe,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.name||"").toLowerCase(),o=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),a=Number(e?.props?.modCount||0),c=new L({color:3359061,metalness:.65,roughness:.35,flatShading:!0}),l=new L({color:9741240,metalness:.72,roughness:.3,flatShading:!0}),h=new L({color:8142620,roughness:.8,flatShading:!0}),d=i.includes("laser")||i.includes("plasma")||i.includes("gauss")||i.includes("alien")||i.includes("tesla"),u=i.includes("minigun")||i.includes("launcher")||i.includes("flamer")||i.includes("fatman")||i.includes("gatling");if(!s?.ammoType&&(i.includes("knife")||i.includes("sword")||i.includes("machete")||i.includes("bat")||i.includes("hammer")||i.includes("sledge")||i.includes("club")||i.includes("blade")||i.includes("fist")||i.includes("ripper")||i.includes("spear")||!i.includes("gun")&&!i.includes("pistol")&&!i.includes("rifle")&&!d)){if(i.includes("hammer")||i.includes("sledge")||r.includes("hammer")){let p=new v(new Q(.045,.055,1.35,8),h);p.position.y=-.15,n.add(p);let x=new v(new k(.54,.3,.32),c);x.position.y=.5,n.add(x);let g=new v(new Q(.09,.11,.16,8),new L({color:16347926,emissive:15357964,emissiveIntensity:1.2}));g.rotation.z=Math.PI/2,g.position.set(.3,.5,0),n.add(g)}else if(i.includes("bat")||i.includes("club")||r.includes("schläger")){let p=new v(new Q(.08,.035,1.25,10),h);n.add(p);let x=new v(new Q(.09,.09,.14,10),l);x.position.y=.38,n.add(x)}else{let p=new v(new Q(.04,.045,.32,8),h);p.position.y=-.45,n.add(p);let x=new v(new k(.32,.05,.1),c);x.position.y=-.27,n.add(x);let g=i.includes("sword")||i.includes("machete")?.96:.62,m=new v(new k(.09,g,.03),l);m.position.y=-.22+g/2,n.add(m)}n.rotation.z=-.42}else if(u){let p=new v(new k(.36,.32,.85),c);n.add(p);let x=new v(new Q(.2,.2,.32,10),h);x.rotation.z=Math.PI/2,x.position.set(0,-.22,.1),n.add(x);for(let g=0;g<4;g++){let m=g/4*Math.PI*2,y=new v(new Q(.035,.035,.88,6),l);y.rotation.x=Math.PI/2,y.position.set(Math.cos(m)*.09,Math.sin(m)*.09,-.78),n.add(y)}n.rotation.y=.45}else if(d){let p=i.includes("plasma")||i.includes("alien")?3800852:3718648,x=new L({color:p,emissive:p,emissiveIntensity:1.6}),g=new v(new k(.18,.22,.72),c);n.add(g);let m=new v(new k(.13,.2,.38),h);m.position.set(0,-.05,.48),n.add(m);let y=new v(new Q(.06,.07,.56,8),l);y.rotation.x=Math.PI/2,y.position.set(0,.03,-.58),n.add(y);for(let M of[-.42,-.6,-.76]){let A=new v(new et(.09,.02,6,12),x);A.position.set(0,.03,M),n.add(A)}let _=new v(new Q(.055,.055,.24,8),x);_.position.set(0,-.18,-.05),n.add(_),n.rotation.y=.55}else{let p=i.includes("pistol")||i.includes("revolver")||i.includes("10mm")||i.includes("44"),x=p?.46:.78,g=p?.34:.68,m=new v(new k(.14,.17,x),c);n.add(m);let y=new v(new k(.11,.28,.13),h);if(y.position.set(0,-.19,x*.25),y.rotation.x=.22,n.add(y),!p){let A=new v(new k(.11,.18,.38),h);if(A.position.set(0,-.04,x/2+.16),n.add(A),i.includes("sniper")||i.includes("marksman")){let S=new v(new Q(.04,.04,.36,8),l);S.rotation.x=Math.PI/2,S.position.set(0,.15,-.05),n.add(S)}}let _=new v(new Q(.035,.04,g,8),l);_.rotation.x=Math.PI/2,_.position.set(0,.03,-(x/2+g/2-.04)),n.add(_);let M=new v(new k(.08,.24,.11),l);M.position.set(0,-.18,-.08),M.rotation.x=-.15,n.add(M),n.rotation.y=.55}if(o>0||a>0){let p=new v(new et(.16,.02,6,16),new L({color:t,emissive:t,emissiveIntensity:1.5}));p.position.set(0,.24,0),n.add(p)}return n}function xy(s,e,t){let n=new fe,i=String(s?.type||""),r=String(e?.id||s?.id||"").toLowerCase(),o=r.includes("power"),a=r.includes("combat"),c=o?9741240:a?4153874:r.includes("vault")?2450411:7877903,l=new L({color:c,metalness:o?.55:.2,roughness:o?.4:.72,flatShading:!0}),h=new L({color:3359061,metalness:.4,roughness:.5,flatShading:!0}),d=new L({color:t,emissive:t,emissiveIntensity:1.3});if(i==="head")if(r.includes("mask")||r.includes("gas")){let u=new v(new Pt(.32,1),h);n.add(u);for(let p of[-.14,.14]){let x=new v(new Q(.07,.07,.06,8),d);x.rotation.x=Math.PI/2,x.position.set(p,.06,-.28),n.add(x)}let f=new v(new Q(.1,.12,.16,8),l);f.rotation.x=Math.PI/2,f.position.set(0,-.14,-.3),n.add(f)}else{let u=new v(new Ge(.36,12,8),l);n.add(u);let f=new v(new k(.42,.14,.16),d);f.position.set(0,.03,-.28),n.add(f)}else if(i==="body"){let u=new v(new Q(.34,.3,.68,8),l);n.add(u);for(let p of[-.42,.42]){let x=new v(new k(.2,.22,.28),o?l:h);x.position.set(p,.22,0),n.add(x)}let f=new v(new k(.24,.14,.08),d);f.position.set(0,.12,-.32),n.add(f)}else if(i==="back"){let u=new v(new k(.5,.62,.3),l);n.add(u);let f=new v(new k(.36,.26,.12),h);f.position.set(0,-.12,-.18),n.add(f);let p=new v(new Q(.1,.1,.56,8),d);p.rotation.z=Math.PI/2,p.position.set(0,.36,0),n.add(p)}else if(i==="feet")for(let u of[-.2,.2]){let f=new v(new Q(.11,.13,.38,8),l);f.position.set(u,.06,.06),n.add(f);let p=new v(new k(.24,.12,.42),h);p.position.set(u,-.16,-.04),n.add(p)}else for(let u of[-.22,.22]){let f=new v(new Q(.13,.15,.48,7),l);f.position.set(u,0,0),n.add(f);let p=new v(new et(.145,.025,6,12),h);p.rotation.x=Math.PI/2,p.position.set(u,.1,0),n.add(p)}return n}function yy(s,e,t){let n=new fe,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.type||"");if(i.includes("stimpack")||i.includes("radaway")||i.includes("radx")||r==="consumable"&&!i.includes("cola")&&!i.includes("water")&&!s?.raw){let c=i.includes("rad")?16096779:i.includes("buff")||i.includes("jet")?2282478:15680580,l=new v(new Q(.14,.14,.56,10),new L({color:c,emissive:c,emissiveIntensity:.9,flatShading:!0}));n.add(l);let h=new v(new Q(.16,.16,.1,10),new L({color:9741240,metalness:.6,roughness:.35}));h.position.y=.31,n.add(h);let d=new v(new Q(.02,.02,.34,6),new L({color:14870768,metalness:.85,roughness:.2}));return d.position.y=-.42,n.add(d),n.rotation.z=-.35,n}if(i.includes("cola")||i.includes("water")||i.includes("quantum")){let c=i.includes("quantum")?3718648:i.includes("water")?6333946:14427686,l=new v(new Q(.18,.22,.55,10),new L({color:c,emissive:c,emissiveIntensity:i.includes("quantum")?1.4:.45,roughness:.25}));n.add(l);let h=new v(new Q(.08,.16,.26,10),new L({color:c,emissive:c,emissiveIntensity:.5,roughness:.25}));h.position.y=.38,n.add(h);let d=new v(new Q(.09,.09,.06,10),new L({color:16436245,metalness:.6,roughness:.3}));return d.position.y=.52,n.add(d),n}if(r==="ammo"){let c=new v(new k(.56,.34,.36),new L({color:4153874,roughness:.7,flatShading:!0}));c.position.y=-.05,n.add(c);let l=new L({color:15381256,metalness:.75,roughness:.3});for(let h of[-.14,0,.14]){let d=new v(new Q(.045,.05,.28,8),l);d.position.set(h,.24,.04),n.add(d)}return n}if(r==="weapon_mod"||r==="armor_mod"){let c=new v(new Q(.32,.32,.14,8),new L({color:6583435,metalness:.7,roughness:.35,flatShading:!0}));c.rotation.x=Math.PI/2,n.add(c);let l=new v(new Ge(.14,8,8),new L({color:t,emissive:t,emissiveIntensity:1.5}));return n.add(l),n}if(r==="grenade"||i.includes("grenade")||i.includes("mine")){let c=new v(new Pt(.28,1),new L({color:3560212,roughness:.6,flatShading:!0}));n.add(c);let l=new v(new et(.09,.02,6,12),new L({color:16436245,metalness:.8,roughness:.2}));return l.position.set(.14,.28,0),n.add(l),n}if(s?.raw||i.includes("steak")||i.includes("meat")||i.includes("stew")||i.includes("cake")||i.includes("roast")){let c=new v(new Q(.42,.36,.08,12),new L({color:9741240,metalness:.5,roughness:.4}));c.position.y=-.18,n.add(c);let l=new v(new Tn(.26,0),new L({color:s?.raw?12131356:9584654,roughness:.78,flatShading:!0}));return l.scale.set(1.25,.62,.95),l.position.y=-.02,n.add(l),n}let o=new v(new k(.52,.44,.44),new L({color:4674921,metalness:.45,roughness:.55,flatShading:!0}));n.add(o);let a=new v(new k(.55,.1,.47),new L({color:t,emissive:t,emissiveIntensity:.8}));return n.add(a),n}function Qd(s,e,t=null){$a(s);let n=my(e,t),i=new fe;s.add(i);let r=new v(new Q(.75,.88,.14,16),new L({color:465420,roughness:.7,metalness:.3,flatShading:!0}));r.position.y=-.58,i.add(r);let o=new v(new et(.72,.022,8,24),new L({color:n,emissive:n,emissiveIntensity:1.6}));o.rotation.x=Math.PI/2,o.position.y=-.49,i.add(o);let a=String(e?.type||""),c;return a==="weapon"?c=gy(e,t,n):["head","body","arms","legs","feet","back"].includes(a)?c=xy(e,t,n):c=yy(e,t,n),c.position.y=.08,e?.id&&un(`item:${e.id}`,c,{targetHeight:.92,baseY:-.34}),i.add(c),{kind:"item",turntable:i,itemMesh:c,scanRing:o}}function ef(s){$a(s);let e=new fe,t=new v(new Q(1.05,1.2,.16,14),new L({color:4930086,roughness:.92,flatShading:!0}));t.position.y=-.45,e.add(t);let n=new v(new k(.95,.44,.62),new L({color:7877903,roughness:.85,flatShading:!0}));n.position.set(-.22,-.02,-.15),e.add(n);let i=new v(new Q(.34,.34,.92,6,1,!1,0,Math.PI),new L({color:15197668,roughness:.9,flatShading:!0}));i.rotation.z=Math.PI/2,i.position.set(-.22,.2,-.15),e.add(i);for(let[a,c]of[[-.55,.19],[.12,.19],[-.55,-.49],[.12,-.49]]){let l=new v(new Q(.18,.18,.06,10),new L({color:4528643,roughness:.85}));l.rotation.x=Math.PI/2,l.position.set(a,-.19,c),e.add(l)}let r=new v(new Ye(.09,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.8}));r.position.set(.32,.25,.14),e.add(r);let o=jt(14251782,4528643);return o.position.set(.45,-.37,.22),o.rotation.y=-.35,o.scale.setScalar(.75),e.add(o),un("poi:caravan",e,{targetHeight:1.25,baseY:-.37}),s.add(e),{kind:"caravan",itemMesh:e}}function tf(s,e="chest"){$a(s);let t=String(e||"chest").toLowerCase(),n=new fe,i=new v(new Q(.95,1.1,.16,14),new L({color:1451035,roughness:.85,metalness:.2,flatShading:!0}));i.position.y=-.45,n.add(i);let r=t==="water"?3718648:t==="terminal"?3800852:t==="camp"?16486972:16436245,o=new v(new et(.92,.028,8,24),new L({color:r,emissive:r,emissiveIntensity:1.5}));if(o.rotation.x=Math.PI/2,o.position.y=-.35,n.add(o),t==="terminal"){let a=new v(new k(.45,.65,.42),new L({color:3359061,metalness:.55,roughness:.45,flatShading:!0}));a.position.y=-.05;let c=new v(new k(.56,.42,.44),new L({color:4674921,metalness:.45,roughness:.45,flatShading:!0}));c.position.set(0,.46,.02);let l=new v(new k(.42,.28,.04),new L({color:3800852,emissive:3800852,emissiveIntensity:1.8}));l.position.set(0,.46,.24),n.add(a,c,l)}else if(t==="water"){let a=new v(new et(.62,.14,8,16),new L({color:6583435,roughness:.9,flatShading:!0}));a.rotation.x=Math.PI/2,a.position.y=-.18;let c=new v(new Q(.56,.56,.16,16),new L({color:165063,emissive:3718648,emissiveIntensity:1.1,transparent:!0,opacity:.88}));c.position.y=-.22;let l=new v(new Ye(.16,0),new L({color:8246268,emissive:3718648,emissiveIntensity:1.6}));l.position.y=.35,n.add(a,c,l)}else if(t==="camp"){let a=new v(new He(.62,.72,4),new L({color:11817737,roughness:.88,flatShading:!0}));a.rotation.y=Math.PI/4,a.position.set(-.2,-.02,-.1);let c=new v(new Ye(.16,0),new L({color:16486972,emissive:16347926,emissiveIntensity:2}));c.position.set(.38,-.14,.28),n.add(a,c)}else if(t==="wanderer"){let a=jt(165063,1976635);a.position.y=-.37,a.scale.setScalar(1.05),n.add(a)}else{let a=new v(new k(.92,.48,.62),new L({color:7877903,roughness:.78,flatShading:!0}));a.position.y=-.12;let c=new v(new k(.96,.08,.66),new L({color:13273604,metalness:.7,roughness:.3}));c.position.y=.05;let l=new v(new k(.94,.14,.64),new L({color:9584654,roughness:.72,flatShading:!0}));l.position.set(0,.25,-.18),l.rotation.x=-.45;let h=new v(new Ye(.14,0),new L({color:16436245,emissive:16436245,emissiveIntensity:2}));h.position.y=.35,n.add(a,c,l,h)}return s.add(n),{kind:`poi_${t}`,itemMesh:n,scanRing:o}}var nf={market:{floorA:3361609,floorB:2636601,wallCol:8142632,wallAccent:3718648,plinthTop:2240560,plinthCore:1120794,skyCol:726552,ambientInt:.78,sunInt:.65,wallHeight:.98},tower:{floorA:2239805,floorB:1647152,wallCol:3359061,wallAccent:2282478,plinthTop:1581616,plinthCore:725274,skyCol:528412,ambientInt:.68,sunInt:.58,wallHeight:1.08},military:{floorA:2831938,floorB:2107699,wallCol:4674921,wallAccent:16436245,plinthTop:1976635,plinthCore:988970,skyCol:659736,ambientInt:.72,sunInt:.6,wallHeight:1.06},raider:{floorA:4008479,floorB:3088407,wallCol:7027236,wallAccent:16347926,plinthTop:2693650,plinthCore:1445129,skyCol:1444872,ambientInt:.74,sunInt:.62,wallHeight:1.02},cave:{floorA:2893345,floorB:2235673,wallCol:4932155,wallAccent:3800852,plinthTop:2038551,plinthCore:1117708,skyCol:594186,ambientInt:.62,sunInt:.48,wallHeight:1.05}};function ir(s="cave",e=1){let t=nf[s]||nf.cave,n=Math.max(0,Math.min(4,Number(e||1)-1));return Object.assign({},t,{ambientInt:Math.max(.45,t.ambientInt-n*.04)})}function hh(s,e="cave"){let t=new fe,n=ir(e);if(s==="v"){let i=new L({color:3359061,roughness:.6,metalness:.35,flatShading:!0}),r=new v(new k(.92,.14,.92),i);r.position.y=.07,t.add(r);let o=new v(new k(.66,.16,.66),new L({color:132631,emissive:4988309,emissiveIntensity:.4}));o.position.y=.08,t.add(o);for(let l=0;l<3;l++){let h=new v(new k(.58,.06,.16),i);h.position.set(0,.09-l*.04,-.18+l*.18),t.add(h)}let a=new L({color:16436245,roughness:.5,flatShading:!0});for(let l of[-.4,.4]){let h=new v(new Q(.03,.03,.42,6),a);h.position.set(l,.25,-.35),t.add(h)}let c=new v(new He(.18,.36,4),new L({color:11032055,emissive:11032055,emissiveIntensity:1.5,flatShading:!0}));return c.rotation.x=Math.PI,c.position.y=.72,t.add(c),t}if(s==="E"){let i=new L({color:4674921,metalness:.4,roughness:.5,flatShading:!0});for(let a of[-.42,.42]){let c=new v(new k(.16,1.12,.24),i);c.position.set(a,.56,0),c.castShadow=!0,t.add(c)}let r=new v(new k(1.04,.2,.28),i);r.position.set(0,1.15,0),t.add(r);let o=new v(new k(.68,.96,.08),new L({color:2282478,emissive:2282478,emissiveIntensity:1.2,transparent:!0,opacity:.85}));return o.position.set(0,.52,0),t.add(o),t}if(s==="X"||s==="B"){let i=s==="B",r=new L({color:i?4674921:7877903,metalness:.45,roughness:.55,flatShading:!0}),o=new L({color:i?6583435:16436245,metalness:.65,roughness:.35,flatShading:!0}),a=new v(new k(.76,.36,.52),r);a.position.y=.18,a.castShadow=!0,t.add(a);let c=new v(new k(.78,.12,.54),o);if(i?(c.rotation.x=-1.25,c.position.set(0,.52,-.24)):c.position.set(0,.42,0),t.add(c),!i){let l=new v(new k(.14,.14,.08),new L({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.5}));l.position.set(0,.26,.27),t.add(l);let h=new v(new Ye(.15,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));h.position.y=.78,t.add(h)}return t}return t}function sf(s,e,t,n,i,r){if(!s||!t||!Array.isArray(t.currentMap))return;e.dungeonPulses||(e.dungeonPulses=[]),e.dungeonFlames||(e.dungeonFlames=[]);let o=String(t.dungeonType||"cave"),a=ir(o,t.dungeonLevel||1),c=t.currentMap,l=0;for(let h=2;h<i-2&&l<26;h++){let d=c[h];if(d)for(let u=2;u<n-2&&l<26;u++){let f=d[u];if(!(f==="#"||f==="^")||r&&!r(u,h)||Ze(u*13+7,h*19+3)<.9||!(c[h-1]?.[u]==="."||c[h+1]?.[u]==="."||d[u-1]==="."||d[u+1]==="."))continue;let m=u-n/2+.5,y=h-i/2+.5,_=new fe;if(o==="cave"){let M=new v(new Ye(.2,0),new L({color:3800852,emissive:3800852,emissiveIntensity:1.4,flatShading:!0}));M.scale.set(.85,1.55,.85),M.position.y=1.08,_.add(M),e.dungeonPulses.push({mesh:M,baseY:1.08,phase:u+h})}else if(o==="raider"){let M=new v(new Q(.18,.2,.44,8),new L({color:8138002,roughness:.85,flatShading:!0}));M.position.y=1.15,_.add(M);let A=new v(new Ye(.16,0),new L({color:16486972,emissive:16347926,emissiveIntensity:1.9}));A.position.y=1.48,_.add(A),e.dungeonFlames.push({mesh:A,baseY:1.48,phase:u*.7+h})}else{let M=new v(new k(.24,.12,.24),new L({color:a.wallAccent,emissive:a.wallAccent,emissiveIntensity:1.4}));M.position.y=a.wallHeight*1.15+.08,_.add(M),e.dungeonPulses.push({mesh:M,baseY:M.position.y,phase:u+h})}_.position.set(m,0,y),s.add(_),l++}}}function rf(s,e="cave"){for(;s.children.length>0;){let h=s.children[0];s.remove(h)}let t=String(e||"cave"),n=ir(t,1),i=new fe,r=new v(new Q(1.1,1.25,.22,12),new L({color:n.floorA,roughness:.9,flatShading:!0}));r.position.y=-.34,i.add(r);let o=new L({color:n.wallCol,roughness:.78,flatShading:!0});for(let h of[-.72,.72]){let d=new v(new k(.36,n.wallHeight*1.1,.36),o);d.position.set(h,n.wallHeight*1.1/2-.23,-.25),i.add(d)}let a=new v(new k(1.85,.24,.38),o);a.position.set(0,n.wallHeight*1.1-.12,-.25),i.add(a);let c=new v(new k(.95,.12,.42),new L({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.3}));c.position.set(0,n.wallHeight*1.1-.12,-.24),i.add(c);let l=hh("v",t);return l.position.set(0,-.22,.28),l.scale.setScalar(.88),i.add(l),s.add(i),{itemMesh:i,theme:n}}function of(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function af(s,e={}){of(s);let t=String(e.minigameType||"hacking"),n=e.mgState||{},i=new v(new k(3.4,.18,2.2),new L({color:1976635,roughness:.85,metalness:.25,flatShading:!0}));i.position.y=-.1,i.receiveShadow=!0,s.add(i);let r={kind:"minigame",minigameType:t,updateState:null};if(t==="lockpicking"){let l=new v(new Q(.72,.72,.28,16),new L({color:6583435,metalness:.65,roughness:.35,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.62,-.15),s.add(l);let h=new fe;h.position.set(0,.62,.02);let d=new v(new Q(.42,.42,.16,14),new L({color:11817737,metalness:.7,roughness:.3,flatShading:!0}));d.rotation.x=Math.PI/2,h.add(d);let u=new v(new k(.08,.34,.18),new L({color:132631}));h.add(u);let f=new v(new k(.06,.65,.05),new L({color:9741240,metalness:.75,roughness:.25}));f.position.set(0,-.35,.12),h.add(f),s.add(h);let p=new fe;p.position.set(0,.62,.14);let x=new v(new Q(.022,.022,.86,6),new L({color:14870768,metalness:.85,roughness:.2}));x.position.y=.38,p.add(x);let g=new v(new k(.1,.14,.04),new L({color:16436245,emissive:7421714,emissiveIntensity:.5}));return g.position.y=.8,p.add(g),s.add(p),r.lockCylinder=h,r.pinPivot=p,r.updateState=m=>{if(!m)return;let y=(Number(m.currentAngle)||0)*Math.PI/180,_=(Number(m.lockAngle)||0)*Math.PI/180;p.rotation.z=-y,h.rotation.z=-_},r.updateState(n),r}if(t==="hacking"){let l=new v(new k(1.55,1.12,.92),new L({color:3359061,roughness:.65,metalness:.3,flatShading:!0}));l.position.set(0,.56,-.15),s.add(l);let h=new L({color:339478,emissive:3800852,emissiveIntensity:.75}),d=new v(new k(1.24,.82,.06),h);d.position.set(0,.6,.3),s.add(d);let u=new v(new k(1.42,.12,.45),new L({color:4674921,roughness:.7,flatShading:!0}));u.position.set(0,.06,.55),u.rotation.x=.14,s.add(u);let f=[];for(let p=0;p<4;p++){let x=new v(new k(.14,.08,.08),new L({color:16436245,emissive:16436245,emissiveIntensity:1.3}));x.position.set(-.42+p*.28,1.18,.22),s.add(x),f.push(x)}return r.screen=d,r.attemptLeds=f,r.updateState=p=>{let x=Math.max(0,Number(p?.attempts??4));f.forEach((g,m)=>{let y=m<x;g.material.color.setHex(y?3800852:8330525),g.material.emissive.setHex(y?3800852:4524554),g.material.emissiveIntensity=y?1.4:.3})},r.updateState(n),r}if(t==="dice"){let l=new v(new k(2.6,.08,1.5),new L({color:1332013,roughness:.9}));l.position.y=.03,s.add(l);let h=[],d=new L({color:16707722,roughness:.35,metalness:.15,flatShading:!0});for(let u=0;u<3;u++){let f=new v(new k(.42,.42,.42),d);f.position.set(-.68+u*.68,.32,0),f.castShadow=!0,s.add(f),h.push(f)}return r.diceMeshes=h,r.rolling=!!n.rolling,r.updateState=u=>{if(r.rolling=!!u?.rolling,!r.rolling&&u){let f=[Number(u.d1)||1,Number(u.d2)||1,Number(u.d3)||1];h.forEach((p,x)=>{p.position.y=.32,p.rotation.set(f[x]*.7,f[x]*1.1,0)})}},r.updateState(n),r}if(t==="defusal"){let l=new v(new k(1.7,.56,.96),new L({color:8330525,metalness:.4,roughness:.55,flatShading:!0}));l.position.y=.28,s.add(l);let h=[],d=[15680580,16436245,3800852];for(let f=0;f<3;f++){let p=new v(new et(.24,.035,6,14,Math.PI),new L({color:d[f],emissive:d[f],emissiveIntensity:.7}));p.position.set(-.48+f*.48,.56,0),s.add(p),h.push(p)}let u=new v(new He(.1,.3,4),new L({color:16436245,emissive:16436245,emissiveIntensity:1.4}));return u.rotation.x=Math.PI,u.position.set(0,1,0),s.add(u),r.wires=h,r.cutter=u,r.updateState=f=>{let p=Number(f?.round||1);h.forEach((g,m)=>{let y=m+1<p;g.visible=!y});let x=Math.max(0,Math.min(100,Number(f?.cursor||50)));u.position.x=(x/100-.5)*1.4},r.updateState(n),r}if(t==="memory"){let l=new v(new k(1.55,.36,1.45),new L({color:1976635,roughness:.6,metalness:.4,flatShading:!0}));l.position.y=.2,l.rotation.x=.22,s.add(l);let h=[];for(let d=0;d<3;d++)for(let u=0;u<3;u++){let f=new L({color:413243,emissive:3800852,emissiveIntensity:.15,flatShading:!0}),p=new v(new k(.32,.16,.32),f);p.position.set(-.42+u*.42,.4-(d-1)*.08,-.36+d*.38),s.add(p),h.push(p)}return r.memButtons=h,r.updateState=d=>{let u=d&&typeof d.activeCell=="number"?d.activeCell:-1;h.forEach((f,p)=>{let x=p===u;f.material.color.setHex(x?3800852:413243),f.material.emissiveIntensity=x?1.8:.15,f.scale.y=x?1.4:1})},r.updateState(n),r}if(t==="wiring"){let l=new v(new k(1.9,.24,1.65),new L({color:988970,roughness:.7,metalness:.3,flatShading:!0}));l.position.y=.12,s.add(l);let h=new fe;return h.position.y=.28,s.add(h),r.cellsGroup=h,r.updateState=d=>{of(h);let u=Array.isArray(d?.grid)?d.grid:[],f=u.length||3,p=1.35/f;for(let x=0;x<f;x++)for(let g=0;g<f;g++){let y=!!u[x]?.[g]?.powered,_=y?3800852:1467700,M=new v(new k(p*.72,.1,p*.72),new L({color:_,emissive:_,emissiveIntensity:y?1.2:.15,flatShading:!0}));M.position.set((g-(f-1)/2)*p,0,(x-(f-1)/2)*p),h.add(M)}},r.updateState(n),r}let o=new v(new Q(.88,.92,.3,14),new L({color:4674921,metalness:.55,roughness:.4,flatShading:!0}));o.rotation.x=Math.PI/2,o.position.set(0,.65,-.18),s.add(o);let a=[],c=Math.max(3,Math.min(5,Number(n.digits||n.guess?.length||3)));for(let l=0;l<c;l++){let h=new v(new Q(.18,.18,.14,10),new L({color:11817737,metalness:.65,roughness:.35,flatShading:!0}));h.rotation.z=Math.PI/2,h.position.set((l-(c-1)/2)*.42,.68,.08),s.add(h),a.push(h)}return r.dials=a,r.updateState=l=>{let h=Array.isArray(l?.guess)?l.guess:[],d=Number(l?.cursor??-1);a.forEach((u,f)=>{let p=Number(h[f]||0);u.rotation.x=p/10*Math.PI*2;let x=f===d;u.material.color.setHex(x?16436245:11817737),u.material.emissive.setHex(x?7421714:0),u.material.emissiveIntensity=x?.9:0})},r.updateState(n),r}var uh=class{constructor(){this.mounted=!1,this.container=null,this.renderer=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.ambientLight=null,this.sunLight=null,this.flashlight=null,this.flashTarget=null,this.campLight=null,this.hoverRing=null,this.targetPulseRing=null,this.targetPulseState=null,this.qualityTier="medium",this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=null,this.wadeRing=null,this.playerGroup=null,this.radarCanvas=null,this.radarCtx=null,this._lastNavYaw=null,this.orbit={yaw:.55,pitch:.78,distance:18,targetX:0,targetZ:0},this.pointer={active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},this.raycaster=new Lr,this.groundPlane=new pn(new q(0,1,0),0),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this.entityCache={animatedWaterBase:[],towerLights:[],radOrbs:[],campFlames:[],ambientBugs:[],cityRings:[],cityRadars:[],dungeonPulses:[],dungeonFlames:[],stepDust:[],ambientSparks:[],weatherPts:null,weatherKind:"",monsters:[],companions:[],wanderers:[],coopPartners:[],coopPings:[]},this.dialogCam={active:!1,targetTx:null,targetTy:null,blend:0,savedYaw:null,savedPitch:null,savedDist:null},this._sharedGeo={},this._sharedMat={},this._boundResize=()=>this.resize(),this.holo={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,terrainGroup:null,markerGroup:null,hoverRing:null,tooltipEl:null,terrainMesh:null,playerBeacon:null,caravanPin:null,poiMeshes:[],radCloudMeshes:[],weatherBands:[],orbit:{yaw:.42,pitch:.74,distance:34,targetX:0,targetZ:0},pointer:{active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},lastSig:"",rafId:null,boundResize:()=>this.resizeWorldMap()},this.vats={mounted:!1,container:null,renderer:null,scene:null,camera:null,sunLight:null,stageGroup:null,enemyGroup:null,duelPlayerGroup:null,duelCompanionGroup:null,duelPlayerSig:"",beamGroup:null,ringMesh:null,playerRingMesh:null,healRingMesh:null,scanRing:null,targetBracket:null,partMap:new Map,focusedPart:"torso",enemySig:"",cameraMode:"duel",hitShake:0,hitFlash:0,camKick:0,playerAction:null,enemyAttackUntil:0,playerHealUntil:0,orbit:{yaw:.35,pitch:.25,distance:3.3},pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeVats()},this.sceneStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,sunLight:null,rootGroup:null,hoverBadge:null,kind:"",sig:"",anim:null,lookTarget:new q(0,.7,0),desiredLook:new q(0,.7,0),desiredOffset:new q(.3,3.8,6.6),orbitYawOffset:0,pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeScene()},this.vaultStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,parts:null,startedAt:0,rafId:null,boundResize:()=>this.resizeVault()},this.previewStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,anim:null,sig:"",orbitYaw:.45,orbitPitch:.25,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizePreview()}}_getTileElevationY(e,t=!1){return t?0:e==="Y"?1.54:e==="^"?1.04:e==="h"?.58:e==="~"?-.14:e==="+"?.1:0}isMounted(){return!!(this.mounted&&this.container&&this.container.parentElement)}isWorldMapMounted(){return!!(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement)}isVatsMounted(){return!!(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement)}isSceneMounted(){return!!(this.sceneStage.mounted&&this.sceneStage.container&&this.sceneStage.container.parentElement)}isVaultMounted(){return!!(this.vaultStage.mounted&&this.vaultStage.container&&this.vaultStage.container.parentElement)}_ensureSharedAssets(){if(this._sharedGeo.box1)return;let e=Ld();this._sharedGeo=e.geo,this._sharedMat=e.mat}setQuality(e){let t=ds(e||this.qualityTier);this.qualityTier=t.tier;let n=typeof window<"u"&&window.devicePixelRatio?window.devicePixelRatio:1,i=(r,o)=>{r&&(typeof r.setPixelRatio=="function"&&r.setPixelRatio(Math.min(n,t.pixelRatioCap)),r.shadowMap&&(r.shadowMap.enabled=t.shadowsEnabled,r.shadowMap.needsUpdate=!0),o&&(o.castShadow=t.shadowsEnabled,o.shadow&&o.shadow.mapSize&&typeof o.shadow.mapSize.set=="function"&&(o.shadow.mapSize.set(t.shadowSize,t.shadowSize),o.shadow.map&&typeof o.shadow.map.dispose=="function"&&(o.shadow.map.dispose(),o.shadow.map=null))))};return i(this.renderer,this.sunLight),i(this.holo?.renderer,null),i(this.vats?.renderer,this.vats?.sunLight),i(this.sceneStage?.renderer,this.sceneStage?.sunLight),i(this.previewStage?.renderer,null),this.entityCache&&this.entityCache.weatherPts&&(this.entityCache.weatherKind=""),this.qualityTier}mount(){if(typeof document>"u")return!1;let e=document.getElementById("map-view");if(!e)return!1;if(this.mounted&&this.container&&this.container.parentElement===e)return this.container.classList.remove("hidden"),this.resize(),!0;this._ensureSharedAssets(),this.unmount(!0);let t=ds(this.qualityTier);this.qualityTier=t.tier;let n=document.createElement("div");n.id="world3d-stage",n.className="absolute inset-0 z-[5] overflow-hidden select-none";let i;try{i=new Oi({antialias:t.tier!=="low",powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(P){throw new Error("WebGLRenderer init failed: "+(P&&P.message))}i.setPixelRatio(Math.min(window.devicePixelRatio||1,t.pixelRatioCap)),i.shadowMap.enabled=t.shadowsEnabled,i.shadowMap.type=qn,i.outputColorSpace=xt,i.domElement.id="world3d-canvas",i.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(i.domElement);let r=document.createElement("button");r.id="world3d-radar-btn",r.type="button",r.className="no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400",r.title="Weltkarte öffnen";let o=document.createElement("canvas");o.id="world3d-radar-canvas",o.width=152,o.height=152,o.className="block w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",r.appendChild(o),r.onclick=()=>{typeof UI<"u"&&typeof UI.switchView=="function"&&UI.switchView("worldmap")},n.appendChild(r);let a=document.createElement("div");a.className="hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap",a.textContent="Ziehen: Kamera drehen · Scrollen: Zoom · Klick: Laufen",n.appendChild(a),e.insertBefore(n,e.firstChild);let c=new On;c.background=new Te(1451037),c.fog=new hi(1451037,.015);let l=new _t(44,1,.3,180),h=new Xn(14680036,2499099,1.05);c.add(h);let d=new cn(16774358,1.35);d.position.set(-18,28,-14),d.castShadow=t.shadowsEnabled,d.shadow.mapSize.width=t.shadowSize,d.shadow.mapSize.height=t.shadowSize,d.shadow.camera.near=2,d.shadow.camera.far=90;let u=28;d.shadow.camera.left=-u,d.shadow.camera.right=u,d.shadow.camera.top=u,d.shadow.camera.bottom=-u,d.shadow.bias=-5e-4,c.add(d);let f=new ts(16775620,0,15,Math.PI/4,.46,1.15),p=new ut;c.add(p),f.target=p,c.add(f);let x=new Tt(16486972,0,10,1.5);c.add(x);let g=new fe,m=new fe,y=new fe;c.add(g),c.add(m),c.add(y);let _=new v(this._sharedGeo.ring,this._sharedMat.hover);_.rotation.x=-Math.PI/2,_.position.y=.06,_.visible=!1,c.add(_);let M=new v(new Xt(.22,.44,24),new Oe({color:2282478,side:dt,transparent:!0,opacity:.9}));M.rotation.x=-Math.PI/2,M.visible=!1,c.add(M);let A=new fe;c.add(A);let S=new fe,E=new L({color:3800852,emissive:3800852,emissiveIntensity:1.5,roughness:.25}),w=new v(new He(.16,.34,6),E);w.rotation.x=-Math.PI/2,w.position.z=-.18,S.add(w);let b=new v(new k(.08,.06,.26),E);b.position.z=.05,S.add(b),S.visible=!1,c.add(S);let T=new v(new Xt(.28,.42,20),new Oe({color:12248829,side:dt,transparent:!0,opacity:.72}));T.rotation.x=-Math.PI/2,T.visible=!1,c.add(T);let D=110,B=new Float32Array(D*3);for(let P=0;P<D;P++){let F=Ze(P,11)*Math.PI*2,G=28+Ze(P,13)*18;B[P*3]=Math.cos(F)*G,B[P*3+1]=10+Ze(P,17)*16,B[P*3+2]=Math.sin(F)*G}let V=new yt;typeof V.setAttribute=="function"&&V.setAttribute("position",new bt(B,3));let H=new fi({color:14482663,size:.24,transparent:!0,opacity:0}),I=new Ui(V,H);c.add(I);let O=new fe,W=new v(new Ge(1.55,16,12),new Oe({color:16707722})),U=new v(new Xt(1.9,2.55,24),new Oe({color:16638023,side:dt,transparent:!0,opacity:.32}));return U.rotation.x=Math.PI/5,O.add(W,U),O.position.set(16,22,-26),c.add(O),this.container=n,this.renderer=i,this.scene=c,this.camera=l,this.ambientLight=h,this.sunLight=d,this.flashlight=f,this.flashTarget=p,this.campLight=x,this.staticGroup=g,this.dynamicGroup=m,this.fxGroup=y,this.hoverRing=_,this.targetPulseRing=M,this.targetPulseState=null,this.pathGroup=A,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=S,this.wadeRing=T,this.starField=I,this.celestialGroup=O,this.celestialCore=W,this.celestialHalo=U,this.radarCanvas=o,this.radarCtx=o.getContext("2d"),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this._lastNavYaw=null,this.mounted=!0,this._bindCanvasInput(i.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._boundResize),this.resize(),!0}unmount(e=!1){if(typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._boundResize),this.mounted=!1,this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}if(this.container&&this.container.id==="world3d-stage"&&this.container.parentElement&&this.container.parentElement.removeChild(this.container),this.container=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.hoverRing=null,this.targetPulseRing=null,this.targetPulseState=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.playerGroup=null,this.waterMesh=null,this.navArrowGroup=null,this.wadeRing=null,this.starField=null,this.celestialGroup=null,this.celestialCore=null,this.celestialHalo=null,this.campLight=null,this.entityCache.weatherPts=null,this.entityCache.weatherKind="",this.entityCache.ambientBugs=[],this.entityCache.stepDust=[],this.entityCache.ambientSparks=[],this.radarCanvas=null,this.radarCtx=null,this.lastStaticSig="",this.lastDynamicSig="",!e&&typeof document<"u"){let t=document.getElementById("map-tile-tooltip");t&&t.classList.add("hidden")}}resize(){if(!this.renderer||!this.camera||!this.container)return;let e=this.container.clientWidth||800,t=this.container.clientHeight||600;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}zoom(e){let t=Math.max(8,Math.min(34,this.orbit.distance-(Number(e)||0)*14));return this.orbit.distance=t,t}resetZoom(){return this.orbit.distance=18,this.orbit.yaw=.55,this.orbit.pitch=.78,18}_screenToMapTile(e,t){if(!this.renderer||!this.camera||typeof Game>"u"||!Game.state||!Game.state.currentMap)return null;let n=this.renderer.domElement.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;let i=new Be((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);let r=Game.MAP_W||50,o=Game.MAP_H||50,a=[];if(this.rockHighMesh&&a.push(this.rockHighMesh),this.rockLowMesh&&a.push(this.rockLowMesh),this.hillMesh&&a.push(this.hillMesh),this.waterMesh&&a.push(this.waterMesh),this.floorMesh&&a.push(this.floorMesh),a.length>0&&typeof this.raycaster.intersectObjects=="function"){let d=this.raycaster.intersectObjects(a,!1);if(d&&d.length>0){let u=d[0].point,f=Math.floor(u.x+r/2),p=Math.floor(u.z+o/2);if(f>=0&&f<r&&p>=0&&p<o)return{x:f,y:p}}}let c=new q;if(!this.raycaster.ray.intersectPlane(this.groundPlane,c))return null;let l=Math.floor(c.x+r/2),h=Math.floor(c.z+o/2);return l<0||l>=r||h<0||h>=o?null:{x:l,y:h}}_bindCanvasInput(e){e.addEventListener("wheel",n=>{if(!this.isMounted())return;n.preventDefault();let i=n.deltaY<0?.14:-.14;this.zoom(i)},{passive:!1}),e.addEventListener("pointerdown",n=>{if(!(!this.isMounted()||n.button===2)){if(this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let i=[...this.pointer.active.values()];this.pointer.pinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y),this.pointer.dragging=!0;return}this.pointer.down=!0,this.pointer.dragging=!1,this.pointer.startX=n.clientX,this.pointer.startY=n.clientY,this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY}}),e.addEventListener("pointermove",n=>{if(!this.isMounted())return;if(this.pointer.active.has(n.pointerId)&&this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let d=[...this.pointer.active.values()],u=Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y);if(this.pointer.pinchDist>0){let f=(u-this.pointer.pinchDist)*.008;this.zoom(f)}this.pointer.pinchDist=u,this.pointer.dragging=!0;return}if(this.pointer.down){let d=n.clientX-this.pointer.lastX,u=n.clientY-this.pointer.lastY;Math.hypot(n.clientX-this.pointer.startX,n.clientY-this.pointer.startY)>5&&(this.pointer.dragging=!0),this.pointer.dragging&&(this.orbit.yaw-=d*.008,this.orbit.pitch=Math.max(.38,Math.min(1.26,this.orbit.pitch+u*.006))),this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY;return}let i=this._screenToMapTile(n.clientX,n.clientY),r=document.getElementById("map-tile-tooltip");if(!i){this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1),r&&r.classList.add("hidden");return}this._hoverPathTile={x:i.x,y:i.y};let o=Game.MAP_W||50,a=Game.MAP_H||50,c=Game.state?.currentMap?.[i.y],l=c&&c[i.x],h=(Game.state?.dungeonLevel||0)>0;if(this.hoverRing){let d=this._getTileElevationY(l,h)+.06;if(this.hoverRing.position.set(i.x-o/2+.5,d,i.y-a/2+.5),this.hoverRing.material&&this.hoverRing.material.color){let u=l==="M"?15680580:["C","N","W","D","U","V","O","R","T","B","K","A","L","I","J"].includes(l)?16436245:l==="~"?3718648:l==="#"||l==="Y"?9741240:3800852;this.hoverRing.material.color.setHex(u)}this.hoverRing.visible=!0}if(typeof UI<"u"&&typeof UI._describeMapTile=="function"){let d=UI._describeMapTile(i.x,i.y);d&&d.label&&r?(r.textContent=d.label,r.classList.remove("hidden")):r&&r.classList.add("hidden")}});let t=n=>{if(this.pointer.active.delete(n.pointerId),this.pointer.active.size>0){this.pointer.pinchDist=0;return}if(!this.pointer.down)return;let i=this.pointer.dragging;if(this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,!i&&n.type==="pointerup"&&typeof UI<"u"&&typeof UI._startSectorAutoWalk=="function"){let r=this._screenToMapTile(n.clientX,n.clientY);r&&(this.targetPulseState={x:r.x,y:r.y,until:Date.now()+2e3},UI._startSectorAutoWalk(r.x,r.y))}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1);let n=document.getElementById("map-tile-tooltip");n&&n.classList.add("hidden")})}_clearGroup(e){if(e)for(;e.children.length>0;){let t=e.children.pop();e.remove(t)}}_computeStaticSignature(e){let t=e.state,n=t.sector?`${t.sector.x},${t.sector.y}`:"0,0",i=t.inCityHub?String(t.inCityHub):"",r=i?`city:${i}`:t.dungeonLevel>0?`d:${t.dungeonLevel}`:`s:${n}`,o=t.explored&&t.explored[r]?String(t.explored[r]):"",a=`${o.length}:${o.slice(-16)}`,c=!i&&typeof window<"u"&&window.TerrainSystem&&!(t.dungeonLevel>0)?window.TerrainSystem.getSectorEvents(t).map(h=>`${h.type}:${h.x},${h.y}:${h.triggered?1:0}`).join("|"):"",l=Id(t.currentMap);return`${i}|${n}|${t.dungeonLevel||0}|${t.dungeonType||""}|${t.currentBiome||""}|${a}|${l}|${c}`}_buildStaticTerrain(e){this._clearGroup(this.staticGroup),this.entityCache.towerLights=[],this.entityCache.animatedWaterBase=[],this.entityCache.ambientBugs=[],this.entityCache.cityRings=[],this.entityCache.cityRadars=[],this.entityCache.dungeonPulses=[],this.entityCache.dungeonFlames=[],this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null;let t=e.state,n=t.currentMap,i=e.MAP_W||50,r=e.MAP_H||50,o=t.currentBiome||"wasteland",a=cs(o),c=(t.dungeonLevel||0)>0,l=c?ir(t.dungeonType,t.dungeonLevel):null,h=!!t.inCityHub,d=new v(new k(i+1.2,.9,r+1.2),new L({color:l?l.plinthTop:a.plinth,roughness:.92,flatShading:!0}));d.position.set(0,-.95,0),d.receiveShadow=!0,this.staticGroup.add(d);let u=new v(new Q(i*.62,i*.34,4.2,8),new L({color:l?l.plinthCore:2366743,roughness:.98,flatShading:!0}));if(u.rotation.y=Math.PI/8,u.position.set(0,-3.5,0),this.staticGroup.add(u),!c){let U=[{x:-34,y:2.2,z:-26,s:2.6},{x:35,y:3.4,z:-22,s:2.1},{x:32,y:1.6,z:29,s:1.9}];for(let P of U){let F=new fe,G=new v(new He(P.s,P.s*1.4,6),new L({color:a.plinth,roughness:.95,flatShading:!0}));G.rotation.x=Math.PI,F.add(G);let j=new v(new Q(P.s*.98,P.s*.98,.4,6),new L({color:a.hill,roughness:.9,flatShading:!0}));j.position.y=P.s*.7,F.add(j);let ae=new v(this._sharedGeo.pineLow,new L({color:a.tree,roughness:.85,flatShading:!0}));ae.position.y=P.s*1.15,F.add(ae),F.position.set(P.x,P.y,P.z),this.staticGroup.add(F)}}let f=h?`city:${t.inCityHub}`:c?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",p=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[f]?window.ExploredCodec.decodeGrid(t.explored[f],i*r):null,x=[],g=[],m=[],y=[],_=[],M=[],A=[],S=[],E=[],w=[],b=[],T=[],D=[],B=[];for(let U=0;U<r;U++){let P=n[U];if(P)for(let F=0;F<i;F++){let G=F-i/2+.5,j=U-r/2+.5;if(!Qs(t,F,U,i,r,p)){m.push({x:G,z:j});continue}let K=P[F];if(K==="~"||K==="b"||K==="p"){_.push({x:G,z:j,isDeep:K==="~"}),Ze(F*11,U*13)>.91&&B.length<18&&B.push({x:G,y:.35,z:j,flyer:!0});continue}if(K==="+"){_.push({x:G,z:j,isDeep:!0}),M.push({x:G,z:j});continue}if(K==="h"&&!c){g.push({x:G,z:j,tx:F,ty:U});let oe=Ze(F+3,U+7);oe>.84&&b.push({x:G+(oe-.88)*2.5,z:j+(Ze(U,F)-.5)*.4,y:.62,tx:F,ty:U});continue}if(x.push({x:G,z:j,tx:F,ty:U}),K==="."||K==='"'||K==="_"){let oe=Ze(F*3+1,U*5+2);oe>.88?b.push({x:G+(oe-.92)*3,z:j+(Ze(U,F)-.5)*.5,y:.05,tx:F,ty:U}):oe<.09&&o!=="city"&&!c?T.push({x:G+(Ze(F,U)-.5)*.45,z:j+(oe-.04)*4,y:.12,tx:F,ty:U}):oe>.48&&oe<.505&&B.length<18&&B.push({x:G,y:.06,z:j,flyer:o==="swamp"||o==="jungle"})}K==="="?y.push({x:G,z:j}):K==="#"||c&&K==="^"?A.push({x:G,z:j,tx:F,ty:U}):K==="^"?S.push({x:G,z:j,tx:F,ty:U}):K==="Y"?E.push({x:G,z:j,tx:F,ty:U}):K==="t"?w.push({x:G,z:j,tx:F,ty:U}):["V","C","O","Z","G","S","H","A","R","K","N","X","B","!","v","E"].includes(K)&&D.push({ch:K,x:G,z:j,tx:F,ty:U})}}let V=new ut,H=new Te,I=(U,P,F,G,j=!1,ae=!0)=>{if(!U.length)return null;let K=new di(P,F,U.length);K.castShadow=j,K.receiveShadow=ae;for(let oe=0;oe<U.length;oe++)G(U[oe],V,H,oe),V.updateMatrix(),K.setMatrixAt(oe,V.matrix);return K.instanceMatrix.needsUpdate=!0,this.staticGroup.add(K),K};if(x.length){let U=new L({color:16777215,roughness:c?.82:.94,flatShading:!0}),P=new di(this._sharedGeo.box1,U,x.length);P.receiveShadow=!0;for(let F=0;F<x.length;F++){let G=x[F],j=Ze(G.tx,G.ty);V.position.set(G.x,-.25,G.z),V.scale.set(1,.5,1),V.rotation.set(0,0,0),V.updateMatrix(),P.setMatrixAt(F,V.matrix),l?H.setHex(j>.5?l.floorA:l.floorB):H.setHex(j>.5?a.floor:a.floorAlt),P.setColorAt(F,H)}P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0,this.floorMesh=P,this.staticGroup.add(P)}if(g.length){let U=new L({color:a.hill,roughness:.88,flatShading:!0});this.hillMesh=I(g,this._sharedGeo.hillTop,U,(P,F)=>{F.position.set(P.x,.28,P.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0)}if(I(m,this._sharedGeo.box1,this._sharedMat.fogTile,(U,P)=>{P.position.set(U.x,-.32,U.z),P.scale.set(1,.36,1),P.rotation.set(0,0,0)},!1,!1),I(y,this._sharedGeo.roadFlat,this._sharedMat.road,(U,P)=>{P.position.set(U.x,.03,U.z),P.scale.set(1,1,1),P.rotation.set(0,0,0)},!1,!0),I(M,this._sharedGeo.bridgeDeck,this._sharedMat.bridge,(U,P)=>{P.position.set(U.x,.02,U.z),P.scale.set(1,1,1),P.rotation.set(0,0,0)},!0,!0),I(b,this._sharedGeo.pebble,this._sharedMat.pebble,(U,P)=>{let F=.7+Ze(U.tx,U.ty)*.7;P.position.set(U.x,U.y,U.z),P.scale.set(F,F*.65,F),P.rotation.set(Ze(U.tx,1),Ze(1,U.ty)*3,0)},!0,!0),T.length){let U=new L({color:a.tree,roughness:.9,flatShading:!0});I(T,this._sharedGeo.bush,U,(P,F)=>{let G=.8+Ze(P.tx,P.ty)*.6;F.position.set(P.x,P.y,P.z),F.scale.set(G,G*.85,G),F.rotation.set(0,Ze(P.ty,P.tx)*3,0)},!0,!0)}if(_.length){let U=new di(this._sharedGeo.waterTile,this._sharedMat.water,_.length);U.receiveShadow=!0;for(let P=0;P<_.length;P++){let F=_[P];V.position.set(F.x,F.isDeep?-.22:-.18,F.z),V.scale.set(1,1,1),V.rotation.set(0,0,0),V.updateMatrix(),U.setMatrixAt(P,V.matrix),this.entityCache.animatedWaterBase.push({i:P,x:F.x,z:F.z,baseY:F.isDeep?-.22:-.18})}U.instanceMatrix.needsUpdate=!0,this.waterMesh=U,this.staticGroup.add(U)}let O=l?new L({color:l.wallCol,roughness:.78,flatShading:!0}):this._sharedMat.wall;I(A,this._sharedGeo.wallBlock,O,(U,P)=>{let F=l?l.wallHeight*(.92+Ze(U.tx,U.ty)*.16):.8+Ze(U.tx,U.ty)*.65;P.position.set(U.x,1.35*F/2,U.z),P.scale.set(1,F,1),P.rotation.set(0,0,0)},!0,!0);let W=new L({color:a.rock,roughness:.9,flatShading:!0});if(this.rockLowMesh=I(S,this._sharedGeo.rockPass,W,(U,P)=>{P.position.set(U.x,.52,U.z),P.scale.set(1,1,1),P.rotation.set(0,Ze(U.ty,U.tx)*Math.PI,0)},!0,!0),this.rockHighMesh=I(E,this._sharedGeo.rockPeak,W,(U,P)=>{P.position.set(U.x,.77,U.z),P.scale.set(1,1,1),P.rotation.set(0,Ze(U.ty,U.tx)*Math.PI,0)},!0,!0),E.length&&I(E,this._sharedGeo.pineHigh,this._sharedMat.snowCap,(U,P)=>{P.position.set(U.x-.16,1.62,U.z-.14),P.scale.set(.55,.48,.55),P.rotation.set(0,Ze(U.ty,U.tx)*Math.PI,0)},!1,!0),w.length){let U=new L({color:a.tree,roughness:.85,flatShading:!0});if(o==="desert"){I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.45,P.z),F.scale.set(.8,1.9,.8),F.rotation.set(.08,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0);for(let P=0;P<4;P++){let F=P*Math.PI/2;I(w,this._sharedGeo.palmLeaf,U,(G,j)=>{let ae=Ze(G.tx,G.ty)*Math.PI+F;j.position.set(G.x+Math.sin(ae)*.24,.92,G.z+Math.cos(ae)*.24),j.scale.set(1,1,.4),j.rotation.set(.95,ae,0)},!0,!0)}}else o==="wasteland"||o==="city"?(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.36,P.z),F.scale.set(1.1,1.5,1.1),F.rotation.set(.12,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.canopyRound,U,(P,F)=>{let G=.72+Ze(P.tx,P.ty)*.3;F.position.set(P.x,.85,P.z),F.scale.set(G,G*.7,G),F.rotation.set(0,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0)):o==="jungle"||o==="swamp"?(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.32,P.z),F.scale.set(1.2,1.35,1.2),F.rotation.set(0,0,0)},!0,!0),I(w,this._sharedGeo.canopyRound,U,(P,F)=>{let G=1+Ze(P.tx,P.ty)*.3;F.position.set(P.x,.82,P.z),F.scale.set(G*1.1,G*.8,G*1.1),F.rotation.set(0,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.canopyRound,U,(P,F)=>{let G=.68+Ze(P.ty,P.tx)*.25;F.position.set(P.x+.12,1.15,P.z-.1),F.scale.set(G,G*.8,G),F.rotation.set(0,0,0)},!0,!0)):(I(w,this._sharedGeo.trunk,this._sharedMat.trunk,(P,F)=>{F.position.set(P.x,.24,P.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0),I(w,this._sharedGeo.pineLow,U,(P,F)=>{let G=.9+Ze(P.tx,P.ty)*.35;F.position.set(P.x,.68,P.z),F.scale.set(G,G,G),F.rotation.set(0,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.pineHigh,U,(P,F)=>{let G=.88+Ze(P.tx,P.ty)*.35;F.position.set(P.x,1.08,P.z),F.scale.set(G,G,G),F.rotation.set(0,Ze(P.ty,P.tx)*Math.PI,0)},!0,!0),I(w,this._sharedGeo.pineHigh,U,(P,F)=>{let G=.62+Ze(P.tx,P.ty)*.2;F.position.set(P.x,1.42,P.z),F.scale.set(G,G,G),F.rotation.set(0,Ze(P.tx,P.ty)*Math.PI,0)},!0,!0))}for(let U of D){let P=c&&["v","E","X","B"].includes(U.ch)?hh(U.ch,t.dungeonType):this._createPoiProp(U.ch);P.position.set(U.x,0,U.z),this.staticGroup.add(P)}if(h&&Jd(this.staticGroup,this.entityCache,t,i,r,(U,P)=>Qs(t,U,P,i,r,p)),c&&sf(this.staticGroup,this.entityCache,t,i,r,(U,P)=>Qs(t,U,P,i,r,p)),!c&&!h&&typeof window<"u"&&window.TerrainSystem){let U=window.TerrainSystem.getSectorEvents(t);for(let P of U){if(!P||!Qs(t,P.x,P.y,i,r,p)||P.type==="buried_cache"&&P.triggered)continue;let F=P.x-i/2+.5,G=P.y-r/2+.5,j=n[P.y]&&n[P.y][P.x]==="h"?.58:0;if(P.type==="radio_tower"){let ae=new fe,K=new v(new Q(.05,.14,2.2,6),new L({color:9741240,metalness:.4,roughness:.5,flatShading:!0}));K.position.y=1.1,K.castShadow=!0,ae.add(K);let oe=new v(new k(.6,.08,.14),new L({color:6583435,roughness:.6}));oe.position.y=1.65,ae.add(oe);let _e=P.triggered?3800852:2282478,Ie=new v(this._sharedGeo.beacon,new L({color:_e,emissive:_e,emissiveIntensity:1.4,roughness:.2}));Ie.position.y=2.3,ae.add(Ie),this.entityCache.towerLights.push({mesh:Ie,baseY:2.3,phase:P.x+P.y}),ae.position.set(F,j,G),this.staticGroup.add(ae)}else if(P.type==="buried_cache"){let ae=new fe,K=new v(this._sharedGeo.crate,new L({color:10576391,emissive:4333574,emissiveIntensity:.4,roughness:.8,flatShading:!0}));K.position.y=.2,K.rotation.y=.35,K.castShadow=!0,ae.add(K);let oe=new v(this._sharedGeo.beacon,new L({color:16436245,emissive:16436245,emissiveIntensity:1.1}));oe.scale.setScalar(.55),oe.position.y=.62,ae.add(oe),ae.position.set(F,j,G),this.staticGroup.add(ae)}}}if(!c)for(let U=0;U<B.length;U++){let P=B[U],F=new fe;if(P.flyer){let G=new v(new k(.06,.05,.09),new L({color:8702998,emissive:3800852,emissiveIntensity:1.1}));F.add(G)}else{let G=new v(new k(.11,.06,.14),new L({color:7421714,roughness:.5,metalness:.2,flatShading:!0}));F.add(G);let j=new v(new k(.09,.02,.05),new L({color:3800852,emissive:3800852,emissiveIntensity:.6}));j.position.z=-.09,F.add(j)}F.position.set(P.x,P.y,P.z),this.staticGroup.add(F),this.entityCache.ambientBugs.push({mesh:F,cx:P.x,cy:P.y,cz:P.z,flyer:P.flyer,phase:U*1.7})}}_createPoiProp(e){let t=new fe;if(e==="D"){let c=new L({color:3359061,roughness:.78,flatShading:!0}),l=new v(new k(.22,.95,.36),c);l.position.set(-.34,.48,0);let h=new v(new k(.22,.95,.36),c);h.position.set(.34,.48,0);let d=new v(new k(.96,.24,.42),c);d.position.set(0,1,0);let u=new v(new k(.46,.78,.14),new L({color:988970,emissive:16347926,emissiveIntensity:.75}));u.position.set(0,.42,-.02);let f=new v(new et(.46,.03,6,20),new L({color:16347926,emissive:16347926,emissiveIntensity:1.5}));return f.rotation.x=Math.PI/2,f.position.y=.05,t.add(l,h,d,u,f),t}if(e==="V"){let c=new v(new k(.95,.95,.95),new L({color:4674921,roughness:.65,metalness:.2,flatShading:!0}));c.position.y=.48,c.castShadow=!0,t.add(c);let l=new v(new Q(.38,.38,.14,10),new L({color:15381256,emissive:7421714,emissiveIntensity:.5,roughness:.4,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.5,.46),t.add(l);let h=new v(new k(.24,.08,.08),new L({color:3800852,emissive:3800852,emissiveIntensity:1.4}));return h.position.set(0,.92,.44),t.add(h),t}if(e==="X"||e==="B"){let c=e==="B"?16096779:9584654,l=new v(this._sharedGeo.crate,new L({color:c,roughness:.75,flatShading:!0}));return l.position.y=.22,l.castShadow=!0,t.add(l),t}if(e==="!"||e==="v"||e==="E"){let c=e==="E"?2282478:e==="v"?11032055:16436245,l=new v(this._sharedGeo.beacon,new L({color:c,emissive:c,emissiveIntensity:1,flatShading:!0}));return l.position.y=.55,t.add(l),t}if(e==="N"){let c=new v(new k(.84,.36,.54),new L({color:7877903,roughness:.85,flatShading:!0}));c.position.set(-.08,.3,-.08),c.castShadow=!0,t.add(c);let l=new v(new Q(.28,.28,.8,6,1,!1,0,Math.PI),new L({color:15197668,roughness:.9,flatShading:!0}));l.rotation.z=Math.PI/2,l.position.set(-.08,.48,-.08),l.castShadow=!0,t.add(l);for(let[u,f]of[[-.36,.2],[.2,.2],[-.36,-.36],[.2,-.36]]){let p=new v(new Q(.15,.15,.05,8),new L({color:4528643,roughness:.85}));p.rotation.x=Math.PI/2,p.position.set(u,.15,f),t.add(p)}let h=new v(new Ye(.08,0),new L({color:16436245,emissive:16436245,emissiveIntensity:1.8}));h.position.set(.38,.54,.14),t.add(h);let d=jt(14251782,4528643);return d.position.set(.32,0,.3),d.scale.setScalar(.86),t.add(d),un("poi:caravan",t,{targetHeight:1.45,baseY:0}),t}let n=e==="O"?959977:e==="Z"?9741240:6583435,i=new v(new k(.86,.98,.86),new L({color:n,roughness:.78,flatShading:!0}));i.position.y=.49,i.castShadow=!0,t.add(i);let r=new L({color:16707722,emissive:16498468,emissiveIntensity:.9});for(let[c,l]of[[-.2,.44],[.2,.44],[-.2,-.44],[.2,-.44]]){let h=new v(new k(.16,.2,.04),r);h.position.set(c,.54,l),t.add(h)}let o=new v(new He(.68,.55,4),new L({color:3359061,roughness:.85,flatShading:!0}));o.rotation.y=Math.PI/4,o.position.y=1.24,o.castShadow=!0,t.add(o);let a=new v(this._sharedGeo.beacon,new L({color:16707722,emissive:16436245,emissiveIntensity:1.1}));return a.scale.setScalar(.5),a.position.y=1.66,t.add(a),t}_buildPlayerGroup(e){return Qn(e)}_buildCompanionGroup(e){return wi(e)}_buildMonsterGroup(e,t){return Wd(e,t)}_buildWandererGroup(e,t){return jt(e,t)}_syncDynamicEntities(e){let t=e.state,n=e.MAP_W||50,i=e.MAP_H||50,r=t.currentMap||[],o=(t.dungeonLevel||0)>0,a=!!t.inCityHub,c=a?`city:${t.inCityHub}`:o?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",l=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[c]?window.ExploredCodec.decodeGrid(t.explored[c],n*i):null,h=[],d=[];for(let b=0;b<i;b++){let T=r[b];if(T)for(let D=0;D<n;D++){let B=T[D];B!=="M"&&B!=="W"||Qs(t,D,b,n,i,l)&&(B==="M"?h.push({x:D,y:b}):d.push({x:D,y:b}))}}let u=!a&&typeof e.radWolkenImSektor=="function"?e.radWolkenImSektor():!a&&Array.isArray(t.radClouds)?t.radClouds.filter(b=>b&&b.sektor&&t.sector&&b.sektor.x===t.sector.x&&b.sektor.y===t.sector.y):[],f=!!(!o&&!a&&t.camp&&t.camp.sector&&t.sector&&t.camp.sector.x===t.sector.x&&t.camp.sector.y===t.sector.y),p=t?.equip?.body?.id||t?.equip?.armor?.id||"",x=t?.equip?.head?.id||"",g=t?.equip?.weapon?.id||"",m=t?.companion?.id||"",y=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPosition=="function"?window.CoopSession.getPartnerPosition():null,_=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPing=="function"?window.CoopSession.getPartnerPing():null,M=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getMyPing=="function"?window.CoopSession.getMyPing():null,A=y&&Number.isInteger(y.x)?`${y.x},${y.y}`:"",S=`${_?`${_.x},${_.y}`:""}|${M?`${M.x},${M.y}`:""}`,E=`${p}|${x}|${g}|${m}|${A}|${S}|${f?`${t.camp.x},${t.camp.y}`:""}|M:${h.map(b=>`${b.x},${b.y}`).join(";")}|W:${d.map(b=>`${b.x},${b.y}`).join(";")}|C:${u.map(b=>`${b.x},${b.y},${b.radius}`).join(";")}`;if(E===this.lastDynamicSig&&this.playerGroup)return;if(this.lastDynamicSig=E,this._clearGroup(this.dynamicGroup),this.entityCache.radOrbs=[],this.entityCache.campFlames=[],this.entityCache.monsters=[],this.entityCache.coopPings=[],this.playerGroup=this._buildPlayerGroup(t),this.dynamicGroup.add(this.playerGroup),t.companion&&t.companion.id){let b=this._buildCompanionGroup(t.companion);this.dynamicGroup.add(b),this.entityCache.companions=[b]}else this.entityCache.companions=[];if(y&&Number.isInteger(y.x)&&Number.isInteger(y.y)){let b=jt(440020,947344),T=new v(new et(.24,.025,6,16),new L({color:2282478,emissive:2282478,emissiveIntensity:1.6}));T.rotation.x=Math.PI/2,T.position.y=1.05,b.add(T);let D=this._getTileElevationY(r[y.y]&&r[y.y][y.x],o);b.position.set(y.x-n/2+.5,D,y.y-i/2+.5),this.dynamicGroup.add(b)}let w=[_&&Number.isInteger(_.x)&&Number.isInteger(_.y)?{ping:_,col:2282478}:null,M&&Number.isInteger(M.x)&&Number.isInteger(M.y)?{ping:M,col:16638023}:null].filter(Boolean);for(let b of w){let T=new fe,D=this._getTileElevationY(r[b.ping.y]&&r[b.ping.y][b.ping.x],o),B=new v(new Xt(.28,.42,20),new Oe({color:b.col,side:dt,transparent:!0,opacity:.9}));B.rotation.x=-Math.PI/2,B.position.y=.04,T.add(B);let V=new v(new Ye(.18,0),new L({color:b.col,emissive:b.col,emissiveIntensity:1.4,flatShading:!0}));V.position.y=.95,T.add(V),T.position.set(b.ping.x-n/2+.5,D,b.ping.y-i/2+.5),this.dynamicGroup.add(T),this.entityCache.coopPings.push({group:T,ring:B,beacon:V})}for(let b of h){let T=this._buildMonsterGroup(b.x,b.y),D=this._getTileElevationY(r[b.y]&&r[b.y][b.x],o),B=Array.isArray(t.monsters)?t.monsters.find(I=>I&&I.x===b.x&&I.y===b.y):null,V=b.isBoss||B&&B.isBoss?16436245:15680580,H=new v(new Xt(.3,.42,18),new Oe({color:V,side:dt,transparent:!0,opacity:.65}));H.rotation.x=-Math.PI/2,H.position.y=.03,T.add(H),T.position.set(b.x-n/2+.5,D,b.y-i/2+.5),this.dynamicGroup.add(T),this.entityCache.monsters.push({group:T,threatRing:H,baseY:D,x:b.x-n/2+.5,z:b.y-i/2+.5,phase:b.x*1.3+b.y})}for(let b of d){let T=this._buildWandererGroup(),D=this._getTileElevationY(r[b.y]&&r[b.y][b.x],o);T.position.set(b.x-n/2+.5,D,b.y-i/2+.5),this.dynamicGroup.add(T)}if(f){let b=new fe,T=new v(new He(.55,.65,4),new L({color:11817737,roughness:.85,flatShading:!0}));T.rotation.y=Math.PI/4,T.position.y=.33,T.castShadow=!0,b.add(T);let D=new v(new Ye(.16,0),new L({color:16486972,emissive:16347926,emissiveIntensity:1.8}));D.position.set(.42,.22,.36),b.add(D),this.entityCache.campFlames.push(D);let B=this._getTileElevationY(r[t.camp.y]&&r[t.camp.y][t.camp.x],o),V=t.camp.x-n/2+.5,H=t.camp.y-i/2+.5;b.position.set(V,B,H),this.dynamicGroup.add(b),this.campLight&&(this.campLight.position.set(V+.42,B+.65,H+.36),this.campLight.intensity=2.4)}else this.campLight&&(this.campLight.intensity=0);for(let b of u){let T=Math.max(1.2,Number(b.radius)||2.5),D=new v(this._sharedGeo.orb,new L({color:8702998,emissive:3800852,emissiveIntensity:.75,transparent:!0,opacity:.26,roughness:.2,depthWrite:!1}));D.scale.set(T*1.5,T*.75,T*1.5),D.position.set(b.x-n/2+.5,.45,b.y-i/2+.5),this.dynamicGroup.add(D),this.entityCache.radOrbs.push({mesh:D,baseScale:T,phase:b.x+b.y})}}_syncWeatherParticles(e,t,n="wasteland",i=!1){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){this.entityCache.weatherPts&&(this._clearGroup(this.fxGroup),this.entityCache.weatherPts=null,this.entityCache.stepDust=[]);return}let o=i?"spores":e&&e.kind?e.kind:"clear";if(o==="clear"&&!i){let h=String(n||"").toLowerCase();h.includes("volcan")||h.includes("ash")||h.includes("glow")?o="ash":(h.includes("snow")||h.includes("frost")||h.includes("arctic")||h.includes("ice"))&&(o="snow")}let a=ds(this.qualityTier),c=Math.max(40,Math.round(180*a.particleScale));if(!this.entityCache.weatherPts||this.entityCache.weatherKind!==`${o}:${c}`){this._clearGroup(this.fxGroup),this.entityCache.stepDust=[];let h=new Float32Array(c*3);for(let p=0;p<c;p++)h[p*3]=(Ze(p,1)-.5)*46,h[p*3+1]=.6+Ze(p,2)*8.5,h[p*3+2]=(Ze(p,3)-.5)*46;let d=new yt;typeof d.setAttribute=="function"&&d.setAttribute("position",new bt(h,3));let u=new fi({color:Pd(o),size:o==="rain"?.14:o==="snow"?.22:o==="spores"?.16:o==="ash"?.17:.2,transparent:!0,opacity:o==="clear"?.35:o==="snow"?.85:o==="spores"?.58:.78}),f=new Ui(d,u);this.fxGroup.add(f),this.entityCache.weatherPts=f,this.entityCache.weatherKind=`${o}:${c}`}let l=this.entityCache.weatherPts;if(l&&l.geometry&&l.geometry.attributes&&l.geometry.attributes.position){let h=l.geometry.attributes.position.array,d=o==="rain"?.18:o==="radstorm"?.08:o==="snow"?.032:o==="spores"?.009:o==="ash"?.018:.02,u=o==="sandstorm"?.14:o==="radstorm"?.055:o==="spores"?.005:.015;for(let f=0;f<h.length;f+=3){let p=o==="snow"||o==="ash"||o==="spores"?Math.sin(t*.002+f)*.018:0;h[f]+=u+p,h[f+1]-=d,h[f]>23&&(h[f]=-23),h[f]<-23&&(h[f]=23),h[f+1]<.3&&(h[f+1]=9)}l.geometry.attributes.position.needsUpdate=!0,(o==="clear"||o==="ash")&&(l.rotation.y=t*8e-5)}}_updateStepDust(e,t,n,i){if(!this.fxGroup)return;let r=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"));if(i&&r&&this.entityCache.stepDust.length<14){let o=new v(new Tn(.08,0),new Oe({color:10741301,transparent:!0,opacity:.55}));o.position.set(e+(Math.random()-.5)*.25,t+.08,n+(Math.random()-.5)*.25),this.fxGroup.add(o),this.entityCache.stepDust.push({mesh:o,life:1})}for(let o=this.entityCache.stepDust.length-1;o>=0;o--){let a=this.entityCache.stepDust[o];a.life-=.06,a.mesh.position.y+=.014,a.mesh.scale.setScalar(1+(1-a.life)*.8),a.mesh.material&&(a.mesh.material.opacity=Math.max(0,a.life*.55)),a.life<=0&&(this.fxGroup.remove(a.mesh),this.entityCache.stepDust.splice(o,1))}}_updateAmbientSparks(e){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){for(let n of this.entityCache.ambientSparks)this.fxGroup.remove(n.mesh);this.entityCache.ambientSparks=[];return}if(this.entityCache.ambientSparks.length<18){if(this.entityCache.campFlames.length&&this.campLight&&this.campLight.intensity>0&&e%3===0){let n=new v(new Ye(.045,0),new Oe({color:16486972,transparent:!0,opacity:.9}));n.position.set(this.campLight.position.x+(Math.random()-.5)*.24,this.campLight.position.y-.25,this.campLight.position.z+(Math.random()-.5)*.24),this.fxGroup.add(n),this.entityCache.ambientSparks.push({mesh:n,life:1,vy:.032,drift:(Math.random()-.5)*.01})}else if(this.entityCache.radOrbs.length&&e%5===0){let n=this.entityCache.radOrbs[Math.floor(Math.random()*this.entityCache.radOrbs.length)];if(n&&n.mesh){let i=new v(new Ye(.055,0),new Oe({color:3800852,transparent:!0,opacity:.78})),r=n.baseScale*.75;i.position.set(n.mesh.position.x+(Math.random()-.5)*r,.28+Math.random()*.4,n.mesh.position.z+(Math.random()-.5)*r),this.fxGroup.add(i),this.entityCache.ambientSparks.push({mesh:i,life:1,vy:.018,drift:(Math.random()-.5)*.015})}}}for(let n=this.entityCache.ambientSparks.length-1;n>=0;n--){let i=this.entityCache.ambientSparks[n];i.life-=.035,i.mesh.position.y+=i.vy,i.mesh.position.x+=i.drift,i.mesh.rotation.y+=.08,i.mesh.material&&(i.mesh.material.opacity=Math.max(0,i.life*.85)),i.life<=0&&(this.fxGroup.remove(i.mesh),this.entityCache.ambientSparks.splice(n,1))}}_updateAtmosphere(e,t,n){let i=e.state,r=(i?.dungeonLevel||0)>0,o=r?ir(i?.dungeonType,i?.dungeonLevel):null,a=cs(i?.currentBiome),c=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("dayNightLighting")),l=typeof t=="number"?t:.5,h=0;if(r)h=.62;else if(c){let x=l*1440;x>=1200||x<360?h=.85:x>=360&&x<480?h=.85-(x-360)/120*.85:x>=1080&&x<1200&&(h=(x-1080)/120*.85)}let d=new Te(o?o.skyCol:a.skyDay),u=new Te(o?o.skyCol:a.skyNight),f=new Te(o?o.skyCol:a.skyDusk),p=h>.45?f.clone().lerp(u,(h-.45)/.4):d.clone().lerp(f,h/.45);if(!r&&n&&n.kind==="radstorm"?p.lerp(new Te(2046481),.5):!r&&n&&n.kind==="sandstorm"&&p.lerp(new Te(6046243),.45),this.scene&&(this.scene.background=p,this.scene.fog&&this.scene.fog.color.copy(p)),this.ambientLight&&(this.ambientLight.intensity=o?o.ambientInt:1.15-h*.72),this.sunLight&&(this.sunLight.intensity=o?o.sunInt:1.35-h*1.15,!r&&this.sunLight.position&&typeof this.sunLight.position.set=="function")){let x=(l-.5)*Math.PI*1.15;this.sunLight.position.set(Math.sin(x)*28,Math.max(12,Math.cos(x)*32),14)}if(this.flashlight&&(this.flashlight.intensity=r||h>.12?Math.max(.55,h)*4.4:0),this.starField&&this.starField.material){let x=!r&&h>.25?Math.min(.85,(h-.25)*1.4):0;this.starField.material.opacity=x,this.starField.visible=x>.02}if(this.celestialGroup)if(r)this.celestialGroup.visible=!1;else{this.celestialGroup.visible=!0;let x=(l-.5)*Math.PI*1.15;this.celestialGroup.position.set(Math.sin(x)*26,Math.max(10,Math.cos(x)*24),-24);let g=h>.42;this.celestialCore&&this.celestialCore.material&&typeof this.celestialCore.material.color?.setHex=="function"&&this.celestialCore.material.color.setHex(g?8843180:16707722),this.celestialHalo&&this.celestialHalo.material&&(typeof this.celestialHalo.material.color?.setHex=="function"&&this.celestialHalo.material.color.setHex(g?3800852:16638023),this.celestialHalo.material.opacity=g?.36:.25)}}_drawMinimapRadar(e,t){if(!this.radarCtx||!this.radarCanvas||typeof e.drawSectorRadar!="function")return;let n=this.radarCtx;n.clearRect(0,0,this.radarCanvas.width,this.radarCanvas.height);let i=700,r=(this.radarCanvas.width||76)/76,o=e._lastRadarRect;n.save(),r!==1&&typeof n.scale=="function"&&n.scale(r,r),n.translate(-(i-76-14),-36);try{e.drawSectorRadar(n,i,400,t,{cameraYaw:this.orbit.yaw})}catch{}n.restore(),e._lastRadarRect=o}_syncPathPreview(e,t){if(!this.pathGroup)return;let n=e&&e.state;if(!n||!n.currentMap||!n.player)return;let i=e.MAP_W||50,r=e.MAP_H||50,o=n.currentMap,a=(n.dungeonLevel||0)>0,c=typeof window<"u"&&Array.isArray(window.__pipMapPath)&&window.__pipMapPath.length>0?window.__pipMapPath:null,l=c,h=!!c;if(!l&&this._hoverPathTile&&!n.inDialog&&typeof UI<"u"&&typeof UI._findSectorPath=="function"&&(this._hoverPathTile.x!==n.player.x||this._hoverPathTile.y!==n.player.y)){let u=UI._findSectorPath(n.player.x,n.player.y,this._hoverPathTile.x,this._hoverPathTile.y);Array.isArray(u)&&u.length>0&&u.length<=42&&(l=u)}let d=l?`${h?"A":"H"}:${n.player.x},${n.player.y}>${l.map(u=>`${u.x},${u.y}`).join(";")}`:"";if(d!==this._lastPathSig&&(this._lastPathSig=d,this._clearGroup(this.pathGroup),l&&l.length>0)){let u=h?3800852:2282478,f=new Oe({color:u,transparent:!0,opacity:h?.9:.65}),p=new Ye(h?.11:.085,0);for(let x=0;x<l.length;x++){let g=l[x],m=o[g.y],y=m?m[g.x]:".",_=this._getTileElevationY(y,a)+.18,M=g.x-i/2+.5,A=g.y-r/2+.5,S=new v(p,f);S.position.set(M,_,A),S.userData.baseY=_,S.userData.stepIdx=x,this.pathGroup.add(S)}}if(this.pathGroup.children.length>0)for(let u of this.pathGroup.children){let f=u.userData.stepIdx||0,p=u.userData.baseY??.18;u.position.y=p+Math.sin(t*.008-f*.45)*.04,u.rotation.y=t*.003+f*.3}}sync(e,t,n,i){if(!this.isMounted()||!this.renderer||!this.scene||!this.camera)return!1;let r=e.state;if(!r||!r.currentMap||!r.player)return!1;let o=Date.now(),a=this._computeStaticSignature(e);a!==this.lastStaticSig&&(this.lastStaticSig=a,this._buildStaticTerrain(e)),this._syncDynamicEntities(e),this._syncPathPreview(e,o),this._syncWeatherParticles(i,o,r.currentBiome,(r.dungeonLevel||0)>0),this._updateAtmosphere(e,n,i);let c=e.MAP_W||50,l=e.MAP_H||50,h=r.currentMap,d=(r.dungeonLevel||0)>0,u=t&&typeof t.x=="number"?t.x:r.player.x,f=t&&typeof t.y=="number"?t.y:r.player.y,p=u-c/2+.5,x=f-l/2+.5,g=Math.max(0,Math.min(c-1,Math.round(u))),m=Math.max(0,Math.min(l-1,Math.round(f))),y=h[m]?h[m][g]:".",_=this._getTileElevationY(y,d),M=Math.abs(u-r.player.x)>.02||Math.abs(f-r.player.y)>.02||this.lastPlayerPos.x!==null&&(Math.abs(this.lastPlayerPos.x-u)>.03||Math.abs(this.lastPlayerPos.y-f)>.03);if(this.lastPlayerPos.x=u,this.lastPlayerPos.y=f,this._updateStepDust(p,_,x,M),this._updateAmbientSparks(o),this.targetPulseRing){let I=this.targetPulseState;if(I&&o<I.until&&Math.abs(I.x-r.player.x)+Math.abs(I.y-r.player.y)>0){let O=h[I.y],W=O&&O[I.x],U=this._getTileElevationY(W,d)+.08;this.targetPulseRing.position.set(I.x-c/2+.5,U,I.y-l/2+.5);let P=Math.max(0,(I.until-o)/2e3),F=.8+Math.sin(o*.015)*.25;this.targetPulseRing.scale.set(F,F,1),this.targetPulseRing.material&&(this.targetPulseRing.material.opacity=.35+P*.55),this.targetPulseRing.visible=!0}else this.targetPulseRing.visible=!1,I&&(o>=I.until||I.x===r.player.x&&I.y===r.player.y)&&(this.targetPulseState=null)}if(this.wadeRing)if(y==="~"&&!d){this.wadeRing.visible=!0,this.wadeRing.position.set(p,-.05,x);let I=1+Math.sin(o*.008)*.16;this.wadeRing.scale.set(I,I,1)}else this.wadeRing.visible=!1;if(this.navArrowGroup){let I=typeof Navigation<"u"&&typeof Navigation.richtung=="function"?Navigation.richtung():null,O=typeof Navigation<"u"&&typeof Navigation.angekommen=="function"?Navigation.angekommen():!1;if(I&&!O){let W=I.grad*Math.PI/180,U=Math.sin(W),P=-Math.cos(W);this.navArrowGroup.visible=!0,this.navArrowGroup.position.set(p+U*.95,_+.3+Math.sin(o*.006)*.04,x+P*.95),this.navArrowGroup.rotation.y=-W}else this.navArrowGroup.visible=!1}(this._lastNavYaw===null||Math.abs(this._lastNavYaw-this.orbit.yaw)>.025)&&(this._lastNavYaw=this.orbit.yaw,typeof Navigation<"u"&&typeof Navigation.aktualisiere=="function"&&Navigation.aktualisiere());let A=M?Math.abs(Math.sin(o*.015))*.07:Math.sin(o*.003)*.015;if(this.playerGroup&&(this.playerGroup.position.set(p,_+A,x),this.playerGroup.rotation.y=-(r.player.rot||0),this.playerGroup.userData.legL&&this.playerGroup.userData.legR)){let I=M?Math.sin(o*.02)*.55:0;this.playerGroup.userData.legL.rotation.x=I,this.playerGroup.userData.legR.rotation.x=-I}if(this.entityCache.companions.length){let I=this.entityCache.companions[0],O=I.userData.isBot?Math.sin(o*.005)*.08:0;I.position.set(p-.55,_+O,x+.45),I.rotation.y=-(r.player.rot||0),I.userData.tail&&(I.userData.tail.rotation.y=Math.sin(o*.016)*.45)}if(this.flashlight&&this.flashTarget){let I=r.player.rot||0;this.flashlight.position.set(p,_+.9,x),this.flashTarget.position.set(p+Math.sin(I)*6,_,x-Math.cos(I)*6),this.flashTarget.updateMatrixWorld()}if(this.waterMesh&&this.entityCache.animatedWaterBase.length){let I=new ut;for(let O of this.entityCache.animatedWaterBase){let W=Math.sin(o*.0028+O.x*.7+O.z*.5)*.035;I.position.set(O.x,O.baseY+W,O.z),I.scale.set(1,1,1),I.updateMatrix(),this.waterMesh.setMatrixAt(O.i,I.matrix)}this.waterMesh.instanceMatrix.needsUpdate=!0}for(let I of this.entityCache.towerLights)I.mesh.rotation.y=o*.002+I.phase,I.mesh.position.y=I.baseY+Math.sin(o*.004+I.phase)*.06;for(let I of this.entityCache.radOrbs){let O=1+Math.sin(o*.0025+I.phase)*.08;I.mesh.scale.set(I.baseScale*1.5*O,I.baseScale*.75*O,I.baseScale*1.5*O),I.mesh.rotation.y=o*5e-4}for(let I of this.entityCache.campFlames)I.scale.setScalar(.85+Math.sin(o*.015)*.25),I.rotation.y=o*.004;this.campLight&&this.campLight.intensity>0&&(this.campLight.intensity=2.1+Math.sin(o*.018)*.45);for(let I of this.entityCache.monsters){let O=p-I.x,W=x-I.z,U=O*O+W*W,P=U<20.25,F=P?.065:.035,G=P?.0085:.0038;if(I.group.position.y=I.baseY+Math.abs(Math.sin(o*G+I.phase))*F,I.threatRing){let j=.92+Math.sin(o*(P?.01:.004)+I.phase)*.16;I.threatRing.scale.set(j,j,1),I.threatRing.material&&(I.threatRing.material.opacity=P?.85:.45)}if(U<64?I.group.rotation.y=Math.atan2(-O,-W):I.group.rotation.y=Math.sin(o*8e-4+I.phase)*.55,I.group.userData.wingL&&I.group.userData.wingR){let j=Math.sin(o*(P?.035:.022)+I.phase)*.45;I.group.userData.wingL.rotation.z=j,I.group.userData.wingR.rotation.z=-j}}for(let I of this.entityCache.ambientBugs){let O=o*.003+I.phase,W=I.flyer?.35:.22,U=I.cx+Math.cos(O)*W,P=I.cz+Math.sin(O*1.3)*W,F=I.cy+(I.flyer?Math.sin(O*3.1)*.14:0);I.mesh.position.set(U,F,P),I.mesh.rotation.y=-O}if(this.entityCache.cityRings){for(let I of this.entityCache.cityRings)if(I.gem&&(I.gem.rotation.y=o*.0025+I.phase,I.gem.position.y=I.baseY+Math.sin(o*.004+I.phase)*.1),I.ring){let O=1+Math.sin(o*.0045+I.phase)*.12;I.ring.scale.set(O,O,1)}}if(this.entityCache.cityRadars)for(let I of this.entityCache.cityRadars)I.rotation.y=o*.0011;if(this.entityCache.dungeonPulses)for(let I of this.entityCache.dungeonPulses){let O=.92+Math.sin(o*.0045+I.phase)*.14;I.mesh.scale.y=(I.mesh.geometry?.type==="OctahedronGeometry"?1.55:1)*O,I.mesh.rotation.y=o*.0015+I.phase}if(this.entityCache.dungeonFlames)for(let I of this.entityCache.dungeonFlames)I.mesh.scale.setScalar(.85+Math.sin(o*.016+I.phase)*.25),I.mesh.rotation.y=o*.005;if(this.entityCache.coopPings&&this.entityCache.coopPings.length)for(let I=0;I<this.entityCache.coopPings.length;I++){let O=this.entityCache.coopPings[I],W=1+Math.sin(o*.0055+I)*.18;O.ring&&O.ring.scale.set(W,W,1),O.beacon&&(O.beacon.rotation.y=o*.003,O.beacon.position.y=.95+Math.sin(o*.006+I)*.14)}let S=!!(this.dialogCam.active||r.inDialog&&r.view==="map"&&r._encounterTarget),E=p,w=x,b=this.orbit.yaw,T=this.orbit.pitch,D=this.orbit.distance;if(S){let I=this.dialogCam.targetTx!==null&&this.dialogCam.targetTy!==null?{x:this.dialogCam.targetTx,y:this.dialogCam.targetTy}:r._encounterTarget;if(I&&typeof I.x=="number"&&typeof I.y=="number"){let O=I.x-c/2+.5,W=I.y-l/2+.5;E=(p+O)*.5,w=(x+W)*.5;let U=O-p,P=W-x;U*U+P*P>.01&&(b=Math.atan2(-U,-P)+.55)}this.dialogCam.blend=Math.min(1,this.dialogCam.blend+.12),T=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,D=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend}else this.dialogCam.blend=Math.max(0,this.dialogCam.blend-.12),this.dialogCam.blend>.01&&(T=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,D=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend);this.orbit.targetX+=(E-this.orbit.targetX)*.16,this.orbit.targetZ+=(w-this.orbit.targetZ)*.16;let B=S?this.orbit.yaw+(b-this.orbit.yaw)*this.dialogCam.blend*.35:this.orbit.yaw,V=Math.cos(T)*D,H=Math.sin(T)*D;return this.camera.position.set(this.orbit.targetX+Math.sin(B)*V,_+H,this.orbit.targetZ+Math.cos(B)*V),this.camera.lookAt(this.orbit.targetX,_+(S?.52:.35),this.orbit.targetZ),this.renderer.render(this.scene,this.camera),this._drawMinimapRadar(e,o),!0}focusEncounter(e,t){return this.dialogCam.active=!0,this.dialogCam.targetTx=Number.isFinite(e)?e:null,this.dialogCam.targetTy=Number.isFinite(t)?t:null,!0}clearEncounterFocus(){return this.dialogCam.active=!1,this.dialogCam.targetTx=null,this.dialogCam.targetTy=null,!0}mountWorldMap(){if(typeof document>"u")return!1;let e=document.querySelector(".worldmap-stage");if(!e)return!1;if(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement===e)return this.holo.container.classList.remove("hidden"),this.resizeWorldMap(),!0;this.unmountWorldMap();let t=document.createElement("div");t.id="worldmap-holo-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none bg-[#020a04]";let n;try{n=new Oi({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(p){throw new Error("WorldMap WebGL init failed: "+(p&&p.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.outputColorSpace=xt,n.domElement.id="worldmap-holo-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("div");i.id="worldmap-holo-tooltip",i.className="hidden absolute top-11 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/85 border border-yellow-400/75 rounded text-[11px] font-mono text-yellow-200 pointer-events-none whitespace-nowrap",t.appendChild(i);let r=document.createElement("div");r.className="hidden sm:flex items-center gap-2 absolute bottom-2 right-3 z-10 px-2.5 py-0.5 bg-black/80 border border-cyan-700/70 rounded text-[11px] font-mono text-cyan-300 pointer-events-none",r.textContent="3D-HOLOGRAMM · Ziehen: Drehen · Scrollen: Zoom · Klick: Ziel",t.appendChild(r),e.insertBefore(t,e.querySelector(".worldmap-hud-tl"));let o=new On;o.background=new Te(133637),o.fog=new hi(133637,.011);let a=new _t(42,1,.5,220),c=new Xn(8843180,339478,1.1);o.add(c);let l=new cn(14482663,1.25);l.position.set(-22,32,-18),o.add(l);let h=new fe,d=new fe,u=new fe;h.add(d),h.add(u),o.add(h);let f=new v(new Xt(1.1,1.38,4),new Oe({color:16436245,side:dt}));return f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.visible=!1,o.add(f),this.holo.container=t,this.holo.renderer=n,this.holo.scene=o,this.holo.camera=a,this.holo.rootGroup=h,this.holo.terrainGroup=d,this.holo.markerGroup=u,this.holo.hoverRing=f,this.holo.tooltipEl=i,this.holo.lastSig="",this.holo.mounted=!0,this._bindWorldMapInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.holo.boundResize),this.resizeWorldMap(),this.centerWorldMapOnPlayer(),this._startWorldMapLoop(),!0}unmountWorldMap(){if(this.holo.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.holo.rafId),this.holo.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.holo.boundResize),this.holo.mounted=!1,this.holo.pointer.active.clear(),this.holo.pointer.down=!1,this.holo.pointer.dragging=!1,this.holo.renderer){try{this.holo.renderer.dispose()}catch{}this.holo.renderer=null}this.holo.container&&this.holo.container.id==="worldmap-holo-stage"&&this.holo.container.parentElement&&this.holo.container.parentElement.removeChild(this.holo.container),this.holo.container=null,this.holo.scene=null,this.holo.camera=null,this.holo.terrainGroup=null,this.holo.markerGroup=null,this.holo.tooltipEl=null,this.holo.terrainMesh=null,this.holo.playerBeacon=null,this.holo.caravanPin=null,this.holo.poiMeshes=[],this.holo.radCloudMeshes=[],this.holo.weatherBands=[],this.holo.lastSig=""}resizeWorldMap(){let e=this.holo;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||800,n=e.container.clientHeight||600;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}zoomWorldMap(e){let t=Number(e)||1;return this.holo.orbit.distance=Math.max(12,Math.min(58,this.holo.orbit.distance/t)),this.holo.orbit.distance}centerWorldMapOnPlayer(){let e=typeof Game<"u"&&Game.state&&Game.state.sector?Game.state.sector:{x:4,y:4},t=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.x:25,n=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.y:25,i=typeof Game<"u"&&Game.WORLD_W?Game.WORLD_W:10,r=typeof Game<"u"&&Game.WORLD_H?Game.WORLD_H:10,o=typeof Game<"u"&&Game.MAP_W?Game.MAP_W:50,a=typeof Game<"u"&&Game.MAP_H?Game.MAP_H:50,c=3;this.holo.orbit.targetX=(e.x+t/o-i/2)*c,this.holo.orbit.targetZ=(e.y+n/a-r/2)*c,this.holo.orbit.distance=28}_screenToWorldSector(e,t){let n=this.holo;if(!n.renderer||!n.camera||typeof Game>"u")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new Be((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),n.terrainMesh&&typeof this.raycaster.intersectObject=="function"){let d=this.raycaster.intersectObject(n.terrainMesh,!1);if(d&&d.length>0){let u=d[0].point,f=Game.WORLD_W||10,p=Game.WORLD_H||10,x=Math.floor(u.x/3+f/2),g=Math.floor(u.z/3+p/2);if(x>=0&&x<f&&g>=0&&g<p)return{sx:x,sy:g,point:u}}}let o=new q;if(!this.raycaster.ray.intersectPlane(this.groundPlane,o))return null;let a=Game.WORLD_W||10,c=Game.WORLD_H||10,l=Math.floor(o.x/3+a/2),h=Math.floor(o.z/3+c/2);return l<0||l>=a||h<0||h>=c?null:{sx:l,sy:h,point:o}}_bindWorldMapInput(e){let t=this.holo;e.addEventListener("wheel",i=>{this.isWorldMapMounted()&&(i.preventDefault(),this.zoomWorldMap(i.deltaY<0?1.15:.87))},{passive:!1}),e.addEventListener("pointerdown",i=>{if(!(!this.isWorldMapMounted()||i.button===2)){if(t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let r=[...t.pointer.active.values()];t.pointer.pinchDist=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y),t.pointer.dragging=!0;return}t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY}}),e.addEventListener("pointermove",i=>{if(!this.isWorldMapMounted())return;if(t.pointer.active.has(i.pointerId)&&t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let l=[...t.pointer.active.values()],h=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);if(t.pointer.pinchDist>0){let d=h>t.pointer.pinchDist?1.04:.96;Math.abs(h-t.pointer.pinchDist)>1.5&&this.zoomWorldMap(d)}t.pointer.pinchDist=h,t.pointer.dragging=!0;return}if(t.pointer.down){let l=i.clientX-t.pointer.lastX,h=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.dragging&&(t.orbit.yaw-=l*.008,t.orbit.pitch=Math.max(.28,Math.min(1.38,t.orbit.pitch+h*.006))),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY;return}let r=this._screenToWorldSector(i.clientX,i.clientY);if(!r||!t.hoverRing){t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden");return}let o=Game.WORLD_W||10,a=Game.WORLD_H||10,c=r.point?r.point.y:.4;if(t.hoverRing.position.set((r.sx+.5-o/2)*3,Math.max(.25,c+.2),(r.sy+.5-a/2)*3),t.hoverRing.visible=!0,t.tooltipEl){let l=typeof window<"u"&&window.WorldGen?window.WorldGen:null,h=l&&typeof l.getSectorBiome=="function"?l.getSectorBiome(r.sx,r.sy):"wasteland",d=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(r.sx,r.sy):null,u=Math.max(0,Math.round(c*180));t.tooltipEl.textContent=`[${r.sx}, ${r.sy}] · ${d?d.name:h.toUpperCase()} · ${u} m`,t.tooltipEl.classList.remove("hidden")}});let n=i=>{if(t.pointer.active.delete(i.pointerId),t.pointer.active.size>0){t.pointer.pinchDist=0;return}if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,!r&&i.type==="pointerup"){let o=this._screenToWorldSector(i.clientX,i.clientY);if(!o)return;let a=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(o.sx,o.sy):null;a&&typeof UI<"u"&&typeof UI.promptWorldPoiNavigation=="function"?UI.promptWorldPoiNavigation(a):typeof Navigation<"u"&&typeof Navigation.bestaetigungZeigen=="function"&&(Navigation.marker={x:o.sx,y:o.sy},Navigation.bestaetigungZeigen())}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.active.clear(),t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden")})}_buildWorldMapRelief(e,t){let n=this.holo;this._clearGroup(n.terrainGroup),this._clearGroup(n.markerGroup),n.poiMeshes=[],n.radCloudMeshes=[],n.weatherBands=[],n.playerBeacon=null,n.caravanPin=null;let i=t.state,r=t.WORLD_W||10,o=t.WORLD_H||10,a=t.MAP_W||50,c=t.MAP_H||50,l=r*a,h=o*c,d=100,u=r*3,f=typeof window<"u"&&window.WorldGen?window.WorldGen:null,p=new Qi(u,u,d,d);p.rotateX(-Math.PI/2);let x=p.attributes.position,g=x.count,m=new Float32Array(g*3),y=new Te;for(let H=0;H<g;H++){let I=x.getX(H),O=x.getZ(H),W=I/u+.5,U=O/u+.5,P=Math.max(0,Math.min(l-1,Math.floor(W*l))),F=Math.max(0,Math.min(h-1,Math.floor(U*h))),G=Math.max(0,Math.min(r-1,Math.floor(P/a))),j=Math.max(0,Math.min(o-1,Math.floor(F/c))),ae=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(P,F):.35,K=!!(f&&typeof f.isGlobalRiver=="function"&&f.isGlobalRiver(P,F)),oe=K?-.35:Math.pow(Math.max(0,ae),1.45)*4.6;x.setY(H,oe);let _e=`s:${G},${j}`,Ie=!!(i.explored&&i.explored[_e]);if(K)y.setHex(Ie?959977:805486);else if(Ie)if(ae>.72)y.setHex(14870768);else if(ae>.58)y.setHex(8702998);else{let Me=f&&typeof f.getSectorBiome=="function"?f.getSectorBiome(G,j):"wasteland",ke=cs(Me);y.setHex(ke.hill)}else{let Me=.16+ae*.55;y.setRGB(.03,Me,.08+ae*.12)}m[H*3]=y.r,m[H*3+1]=y.g,m[H*3+2]=y.b}typeof p.setAttribute=="function"&&p.setAttribute("color",new bt(m,3)),p.computeVertexNormals();let _=new L({vertexColors:!0,roughness:.72,metalness:.12,flatShading:!0}),M=new v(p,_);n.terrainMesh=M,n.terrainGroup.add(M);let A=new Oe({color:3800852,wireframe:!0,transparent:!0,opacity:.14}),S=new v(p,A);S.position.y=.02,n.terrainGroup.add(S);let E=new v(new k(u+.8,.7,u+.8),new L({color:339478,emissive:413243,emissiveIntensity:.35,roughness:.8}));E.position.y=-.75,n.terrainGroup.add(E);let w=new Hr(u,r,3800852,1332013);w.position.y=.04,w.material.transparent=!0,w.material.opacity=.25,n.terrainGroup.add(w);let b=(H,I,O=.5,W=.5)=>{let U=Math.max(0,Math.min(l-1,Math.floor((H+O)*a))),P=Math.max(0,Math.min(h-1,Math.floor((I+W)*c))),F=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(U,P):.35,G=Math.pow(Math.max(0,F),1.45)*4.6;return new q((H+O-r/2)*3,G,(I+W-o/2)*3)};if(i.sector&&i.player){let H=b(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),I=new fe,O=new v(new Q(.08,.08,3.2,6),new Oe({color:3800852,transparent:!0,opacity:.55}));O.position.y=1.6,I.add(O);let W=new v(new Ye(.42,0),new L({color:3800852,emissive:3800852,emissiveIntensity:1.6}));W.position.y=3.2,I.add(W),I.position.copy(H),n.markerGroup.add(I),n.playerBeacon=W}if(e&&typeof e.collectWorldPois=="function"){let H=e.collectWorldPois();for(let I of H){if(I.isSectorHint)continue;let O=b(I.x,I.y,.5,.5),W=I.type==="VAULT"?3718648:I.type==="CAMP"?16486972:16436245,U=new v(new Ye(.35,0),new L({color:W,emissive:W,emissiveIntensity:1.3}));U.position.set(O.x,O.y+1.1,O.z),n.markerGroup.add(U);let P=new v(new Q(.04,.04,1,5),new Oe({color:W,transparent:!0,opacity:.7}));P.position.set(O.x,O.y+.5,O.z),n.markerGroup.add(P),n.poiMeshes.push({mesh:U,baseY:O.y+1.1})}}if(f&&typeof f.getCaravanRoute=="function"){let H=f.getCaravanRoute();if(Array.isArray(H)&&H.length>1){let I=H.map(U=>{let P=b(U.x,U.y,.5,.5);return P.y+=.35,P}),O=new yt().setFromPoints(I),W=new zn(O,new Gn({color:16638023,transparent:!0,opacity:.65}));n.markerGroup.add(W)}if(typeof f.getActiveCaravanSector=="function"){let I=f.getActiveCaravanSector(i.worldMinutes||0);if(I){let O=b(I.x,I.y,.5,.5),W=new v(new Ye(.32,0),new L({color:16638023,emissive:15381256,emissiveIntensity:1.5}));W.position.set(O.x,O.y+.85,O.z),n.markerGroup.add(W),n.caravanPin=W}}}let T=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null;if(T&&i.sector){let H=b(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),I=b(T.x,T.y,.5,.5);H.y+=.45,I.y+=.45;let O=new yt().setFromPoints([H,I]);n.markerGroup.add(new zn(O,new Gn({color:2282478})));let W=new q().subVectors(I,H);if(W.length()>.25){let P=new v(new He(.28,.72,6),new L({color:2282478,emissive:2282478,emissiveIntensity:1.4})),F=new q().lerpVectors(H,I,.78);P.position.copy(F),P.quaternion.setFromUnitVectors(new q(0,1,0),W.normalize()),n.markerGroup.add(P)}let U=new v(new Xt(.65,.9,16),new Oe({color:2282478,side:dt}));U.rotation.x=-Math.PI/2,U.position.set(I.x,I.y+.1,I.z),n.markerGroup.add(U)}if(Array.isArray(i.radClouds)&&i.radClouds.length>0){let H=new L({color:8702998,emissive:3800852,emissiveIntensity:.9,transparent:!0,opacity:.42,depthWrite:!1});for(let I of i.radClouds){if(!I||!I.sektor)continue;let O=b(I.sektor.x,I.sektor.y,(I.x||25)/a,(I.y||25)/c),W=Math.max(.32,Math.min(1.1,(Number(I.radius)||2.5)*.16)),U=new v(new Ge(W,10,8),H);U.scale.set(1.25,.55,1.25),U.position.set(O.x,O.y+.55,O.z),n.markerGroup.add(U),n.radCloudMeshes.push({mesh:U,baseScale:1,phase:(I.x||0)+(I.y||0)})}}let D=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(i):null;if(D&&D.kind&&D.kind!=="clear"){let H=D.kind==="radstorm"?8702998:D.kind==="rain"?3718648:14251782,I=new Oe({color:H,transparent:!0,opacity:.24,depthWrite:!1});for(let O=0;O<4;O++){let W=new v(new k(u*.46,.22,u*.16),I),U=(O-1.5)*(u*.22);W.position.set((O-1.5)*4.5,5.1+O%2*.55,U),W.rotation.y=-.32,n.markerGroup.add(W),n.weatherBands.push({mesh:W,span:u*.52,speed:.0022+O*4e-4,offset:O*5.2})}}let B=e&&e.mapState&&Array.isArray(e.mapState.caravans)?e.mapState.caravans:[];for(let H of B){if(!H||!Number.isFinite(H.x)||!Number.isFinite(H.y))continue;let I=b(Math.floor(H.x),Math.floor(H.y),H.x-Math.floor(H.x),H.y-Math.floor(H.y)),O=new fe;O.userData.wmKind="caravan";let W=new v(new k(.55,.28,.36),new L({color:16096779,emissive:14251782,emissiveIntensity:.85,flatShading:!0}));W.position.y=.22;let U=new v(new k(.46,.22,.34),new L({color:16708551,emissive:16639626,emissiveIntensity:.45,flatShading:!0}));U.position.y=.42,O.add(W,U),O.position.set(I.x,I.y+.25,I.z),n.markerGroup.add(O)}if(Array.isArray(i.activeQuests))for(let H of i.activeQuests){let I=Number.isInteger(H?.targetSector?.x)?H.targetSector.x:Number.isInteger(H?.sx)?H.sx:null,O=Number.isInteger(H?.targetSector?.y)?H.targetSector.y:Number.isInteger(H?.sy)?H.sy:null;if(I===null||O===null)continue;let W=b(I,O,.5,.5),U=new v(new Q(.08,.16,2.2,6),new L({color:16436245,emissive:16436245,emissiveIntensity:1.5,transparent:!0,opacity:.72}));U.userData.wmKind="quest",U.position.set(W.x,W.y+1.2,W.z),n.markerGroup.add(U)}let V=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getState=="function"?window.CoopSession.getState():null;if(V&&["active","combat"].includes(V.phase)&&i.sector){let H=typeof window.CoopSession.getPartnerPosition=="function"?window.CoopSession.getPartnerPosition():null,I=b(i.sector.x,i.sector.y,(H&&Number.isInteger(H.x)?H.x:i.player.x)/a,(H&&Number.isInteger(H.y)?H.y:i.player.y)/c),O=new v(new Ye(.36,0),new L({color:2282478,emissive:2282478,emissiveIntensity:1.6}));O.userData.wmKind="coop",O.position.set(I.x,I.y+1.15,I.z),n.markerGroup.add(O)}}_startWorldMapLoop(){let e=this.holo,t=()=>{if(!this.isWorldMapMounted()){e.rafId=null;return}this.renderWorldMapFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderWorldMapFrame(){let e=this.holo;if(!this.isWorldMapMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();e.playerBeacon&&(e.playerBeacon.rotation.y=t*.0025,e.playerBeacon.position.y=3.2+Math.sin(t*.004)*.18),e.caravanPin&&(e.caravanPin.rotation.y=-t*.003);for(let r=0;r<e.poiMeshes.length;r++){let o=e.poiMeshes[r];o.mesh.rotation.y=t*.0018+r,o.mesh.position.y=o.baseY+Math.sin(t*.003+r)*.08}for(let r of e.radCloudMeshes){let o=1+Math.sin(t*.0035+r.phase)*.16;r.mesh.scale.set(1.25*o,.55*o,1.25*o),r.mesh.rotation.y=t*8e-4}for(let r of e.weatherBands){let o=r.span||15;r.mesh.position.x=(t*r.speed+r.offset)%(o*2)-o}let n=Math.cos(e.orbit.pitch)*e.orbit.distance,i=Math.sin(e.orbit.pitch)*e.orbit.distance;return e.camera.position.set(e.orbit.targetX+Math.sin(e.orbit.yaw)*n,i,e.orbit.targetZ+Math.cos(e.orbit.yaw)*n),e.camera.lookAt(e.orbit.targetX,.8,e.orbit.targetZ),e.renderer.render(e.scene,e.camera),!0}syncWorldMap(e,t){if(!this.isWorldMapMounted()||!t||!t.state)return!1;let n=t.state,i=typeof window<"u"&&window.WorldGen&&Number.isFinite(Number(window.WorldGen._seed))?Number(window.WorldGen._seed):n.worldSeed||1,r=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null,o=r?`${r.x},${r.y}`:"",a=n.explored?Object.keys(n.explored).length:0,c=typeof window<"u"&&window.WorldGen&&typeof window.WorldGen.getActiveCaravanSector=="function"?window.WorldGen.getActiveCaravanSector(n.worldMinutes||0):null,l=c?`${c.x},${c.y}`:"",h=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(n):null,d=h&&h.kind||"clear",u=Array.isArray(n.radClouds)?n.radClouds.length:0,f=`${i}|${n.sector?.x},${n.sector?.y}|${n.player?.x},${n.player?.y}|${a}|${o}|${l}|${d}|${u}`;return f!==this.holo.lastSig&&(this.holo.lastSig=f,this._buildWorldMapRelief(e,t)),this.renderWorldMapFrame()}_populateVatsBiomeProps(e,t,n,i=!1){if(!e||!n)return;let r=new L({color:n.rock,roughness:.88,flatShading:!0});for(let[o,a,c]of[[-1.35,-.85,.24],[1.28,-.95,.28],[.95,-1.32,.19],[-1.05,-1.25,.2]]){let l=new v(new Tn(c,0),r);l.position.set(o,-.86+c*.45,a),l.rotation.set(o,a,.4),l.receiveShadow=!0,l.castShadow=!0,e.add(l)}if(i||t==="city"){let o=new L({color:4674921,roughness:.78,flatShading:!0});for(let[a,c]of[[-1.55,-.55],[1.55,-.55]]){let l=new v(new k(.24,1.35,.24),o);l.userData.arenaProp="city",l.position.set(a,-.25,c),e.add(l)}}else if(t==="forest"||t==="jungle"||t==="swamp"){let o=new L({color:5716774,roughness:.9,flatShading:!0}),a=new L({color:n.tree,roughness:.85,flatShading:!0});for(let[c,l]of[[-1.52,-.68],[1.52,-.68]]){let h=new v(new Q(.08,.12,.85,6),o);h.userData.arenaProp="forest",h.position.set(c,-.45,l);let d=new v(new He(.32,.72,6),a);d.userData.arenaProp="forest",d.position.set(c,.15,l),e.add(h,d)}}}mountVats(e){if(typeof document>"u")return!1;let t=document.querySelector(".vats-monster-frame");if(!t)return!1;if(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement===t)return this.vats.container.classList.remove("hidden"),this.resizeVats(),this.syncVatsEnemy(e),!0;this.unmountVats();let n=document.createElement("div");n.id="vats-3d-stage",n.className="absolute inset-0 z-[12] overflow-hidden";let i=ds(this.qualityTier),r;try{r=new Oi({antialias:i.tier!=="low",powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!0})}catch(V){throw new Error("VATS WebGL init failed: "+(V&&V.message))}r.setPixelRatio(Math.min(window.devicePixelRatio||1,i.pixelRatioCap)),r.shadowMap.enabled=i.shadowsEnabled,r.shadowMap.type=qn,r.outputColorSpace=xt,r.domElement.id="vats-3d-canvas",r.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(r.domElement),t.insertBefore(n,t.querySelector("#vats-status-overlay")||null);let o=document.getElementById("enemy-img");o&&o.classList.add("opacity-0");let a=typeof Game<"u"&&Game.state&&Game.state.currentBiome?Game.state.currentBiome:"wasteland",c=cs(a),l=new On,h=new _t(40,1,.2,40),d=new Xn(14482663,339478,1.25);l.add(d);let u=new cn(16776171,1.55);u.position.set(-2.6,4.8,3.2),u.castShadow=i.shadowsEnabled,u.shadow.mapSize.width=i.shadowSize,u.shadow.mapSize.height=i.shadowSize,u.shadow.camera.near=.5,u.shadow.camera.far=15,u.shadow.bias=-.001,l.add(u);let f=new cn(3800852,1.05);f.position.set(2.8,2.2,-2.6),l.add(f);let p=new Tt(2282478,.65,5);p.position.set(0,-.5,1.6),l.add(p);let x=new fe,g=new v(new Q(1.75,1.95,.14,24),new L({color:c.plinth,roughness:.9,flatShading:!0}));g.position.y=-.98,g.receiveShadow=!0,x.add(g);let m=new v(new Q(.84,.98,.16,16),new L({color:413243,emissive:339478,emissiveIntensity:.55,roughness:.45,metalness:.25,flatShading:!0}));m.position.y=-.84,m.receiveShadow=!0,x.add(m);let y=new v(new Xt(.88,1.04,32),new Oe({color:3800852,side:dt,transparent:!0,opacity:.52}));y.rotation.x=-Math.PI/2,y.position.y=-.75,x.add(y);let _=new v(new Xt(1.36,1.42,32),new Oe({color:2282478,side:dt,transparent:!0,opacity:.3}));_.rotation.x=-Math.PI/2,_.position.y=-.89,x.add(_);let M=new Q(.03,.05,.24,6),A=new L({color:3359061,metalness:.4,roughness:.5}),S=new L({color:3800852,emissive:3800852,emissiveIntensity:1.4});for(let V=0;V<4;V++){let H=V*Math.PI/2+Math.PI/4,I=Math.cos(H)*1.48,O=Math.sin(H)*1.48,W=new v(M,A);W.position.set(I,-.79,O),x.add(W);let U=new v(new Ye(.04,0),S);U.position.set(I,-.64,O),x.add(U)}let E=!!(typeof Game<"u"&&Game.state&&(Game.state.dungeonLevel||0)>0);this._populateVatsBiomeProps(x,a,c,E);let w=new v(new et(.24,.016,6,20),new Oe({color:16436245,transparent:!0,opacity:.9}));w.visible=!1,x.add(w);let b=new v(new et(.68,.012,6,32),new Oe({color:2282478,transparent:!0,opacity:.48}));b.rotation.x=Math.PI/2,b.position.y=-.35,x.add(b);let T=new v(new Xt(.32,.44,24),new Oe({color:2282478,side:dt,transparent:!0,opacity:.65}));T.rotation.x=-Math.PI/2,T.position.set(-.92,-.82,1.05),x.add(T);let D=new v(new et(.42,.025,6,24),new Oe({color:3800852,transparent:!0,opacity:.85}));D.rotation.x=Math.PI/2,D.position.set(-.92,-.78,1.05),D.visible=!1,x.add(D),l.add(x);let B=new fe;return l.add(B),this.vats.container=n,this.vats.renderer=r,this.vats.scene=l,this.vats.camera=h,this.vats.sunLight=u,this.vats.stageGroup=x,this.vats.ringMesh=y,this.vats.playerRingMesh=T,this.vats.healRingMesh=D,this.vats.scanRing=b,this.vats.targetBracket=w,this.vats.beamGroup=B,this.vats.camKick=0,this.vats.enemySig="",this.vats.duelPlayerSig="",this.vats.playerAction=null,this.vats.enemyAttackUntil=0,this.vats.playerHealUntil=0,this.vats.mounted=!0,this._bindVatsInput(r.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.vats.boundResize),this.resizeVats(),this.syncVatsPlayer(),e&&this.syncVatsEnemy(e),this.setVatsCameraMode(this.vats.cameraMode||"duel"),this._startVatsLoop(),!0}unmountVats(){if(this.vats.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.vats.rafId),this.vats.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.vats.boundResize),this.vats.mounted=!1,this.vats.pointer.down=!1,this.vats.renderer){try{this.vats.renderer.dispose()}catch{}this.vats.renderer=null}if(this.vats.container&&this.vats.container.id==="vats-3d-stage"&&this.vats.container.parentElement&&this.vats.container.parentElement.removeChild(this.vats.container),typeof document<"u"){let e=document.getElementById("enemy-img");e&&e.classList.remove("opacity-0")}this.vats.container=null,this.vats.scene=null,this.vats.camera=null,this.vats.sunLight=null,this.vats.stageGroup=null,this.vats.enemyGroup=null,this.vats.duelPlayerGroup=null,this.vats.duelCompanionGroup=null,this.vats.duelPlayerSig="",this.vats.playerRingMesh=null,this.vats.healRingMesh=null,this.vats.scanRing=null,this.vats.targetBracket=null,this.vats.beamGroup=null,this.vats.camKick=0,this.vats.playerAction=null,this.vats.enemyAttackUntil=0,this.vats.playerHealUntil=0,this.vats.partMap.clear(),this.vats.enemySig=""}resizeVats(){let e=this.vats;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||320,n=e.container.clientHeight||320;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}_bindVatsInput(e){let t=this.vats;e.addEventListener("pointerdown",i=>{!this.isVatsMounted()||i.button===2||(t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY)}),e.addEventListener("pointermove",i=>{if(!this.isVatsMounted()||!t.pointer.down)return;let r=i.clientX-t.pointer.lastX,o=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.orbit.yaw+=r*.012,t.orbit.pitch=Math.max(-.2,Math.min(.85,t.orbit.pitch+o*.008)),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY});let n=i=>{if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,!r&&i&&i.type==="pointerup"&&t.enemyGroup&&t.camera&&typeof this.raycaster.intersectObjects=="function"){let o=e.getBoundingClientRect();if(o&&o.width>0&&o.height>0){let a=new Be((i.clientX-o.left)/o.width*2-1,-((i.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,t.camera);let c=this.raycaster.intersectObjects(t.enemyGroup.children,!0);if(c&&c.length>0){let l=c[0].object?.userData?.vatsPartKey;if(l&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let h=Combat.bodyParts.findIndex(d=>d.key===l);h>=0&&typeof UI<"u"&&(Combat.selectedPart===h&&typeof UI.triggerVatsAttack=="function"&&typeof Combat.calculateHitChance=="function"?UI.triggerVatsAttack(h,Combat.calculateHitChance(h)):typeof UI.focusVatsPart=="function"&&UI.focusVatsPart(h))}}}}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("wheel",i=>{this.isVatsMounted()&&(i.preventDefault(),t.orbit.distance=Math.max(2.1,Math.min(5.2,t.orbit.distance+(i.deltaY>0?.25:-.25))))},{passive:!1})}_buildVatsEnemyModel(e){let t=Va(e),n=new fe,i=new Map,r=(l,h)=>(h.castShadow=!0,h.receiveShadow=!0,h.userData.vatsPartKey=l,i.has(l)||i.set(l,[]),i.get(l).push(h),h.material&&h.material.emissive&&(h.userData.baseEmissive=h.material.emissive.getHex(),h.userData.baseEmissiveIntensity=h.material.emissiveIntensity||0),h),o=(l,h=339478,d=.22,u=null)=>new L({color:l,emissive:h,emissiveIntensity:d,roughness:u?.roughness??.55,metalness:u?.metalness??.08,transparent:!!u?.transparent,opacity:u?.opacity??1,flatShading:u?.flatShading??!0}),a=(l,h,d,u,f,p,x=339478,g=.22,m=null)=>{let y=new v(h,o(p,x,g,m));return y.position.set(d,u,f),m?.rot&&y.rotation.set(m.rot[0]||0,m.rot[1]||0,m.rot[2]||0),m?.scale&&y.scale.set(m.scale[0]||1,m.scale[1]||1,m.scale[2]||1),n.add(y),r(l,y)},c=(l,h,d,u,f=15680580,p=.042)=>{let x=new Ge(p,8,6);a(l,x,-h,d,u,f,f,1.5),a(l,x,h,d,u,f,f,1.5)};if(t==="radRoach"||t==="radScorpion"||t==="mirelurk"){let l=t==="radScorpion",h=t==="mirelurk",d=l?10033947:h?1013358:7877903,u=l?4524554:h?1265226:4528643,f=l?14427686:h?3003583:10576391;a("shell",new Ge(h?.56:.44,12,8),0,-.24,-.02,u,266760,.2,{scale:[h?1.05:.85,.52,h?1.15:1.32]});for(let x of[-.28,-.04,.2])a("shell",new et(h?.44:.32,.045,6,12,Math.PI),0,-.22,x,f,339478,.22,{rot:[0,0,0]});a("belly",new Q(.28,.34,.85,10),0,-.42,.02,d,339478,.2,{rot:[Math.PI/2,0,0],scale:[1.05,1,.55]}),a("head",new Pt(.22,1),0,-.26,.54,d,339478,.2,{scale:[1.1,.78,1]}),c("head",.11,-.2,.68,h?16436245:15680580,.045),a("weak",new Ge(.11,8,6),0,-.28,.72,16436245,13273604,.9,{scale:[1.1,.7,.9]});for(let x of[-1,1])a("head",new He(.035,.18,5),x*.12,-.34,.74,16708551,7421714,.2,{rot:[Math.PI/2.2,0,x*-.25]});let p=l?[-.34,-.12,.1,.3]:[-.28,0,.26];for(let x of p)for(let g of[-1,1])a("legs",new Q(.032,.025,.34,6),g*.44,-.34,x,d,339478,.2,{rot:[0,0,g*.9]}),a("legs",new He(.028,.28,5),g*.6,-.52,x,u,339478,.2,{rot:[Math.PI,0,g*.2]});if(!l&&!h)for(let x of[-1,1])a("head",new Q(.012,.02,.56,5),x*.18,-.1,.84,3800852,3800852,.6,{rot:[.9,0,x*.35]});if(l||h)for(let x of[-1,1]){let g=h&&x===1?1.25:1;a("claws",new Q(.055,.048,.36,7),x*.38,-.24,.52,d,339478,.2,{rot:[1.1,x*-.4,0]}),a("claws",new Ge(.14*g,8,6),x*.48,-.18,.74,f,339478,.25,{scale:[.95,.75,1.45]}),a("claws",new He(.055*g,.26,6),x*.43,-.16,.94,16708551,7421714,.2,{rot:[Math.PI/2,0,x*.25]}),a("claws",new He(.045*g,.22,6),x*.54,-.2,.92,16708551,7421714,.2,{rot:[Math.PI/2,0,x*-.2]})}if(l){let x=[[0,-.12,-.52],[0,.08,-.62],[0,.32,-.52],[0,.5,-.3]];for(let[g,m,y]of x)a("stinger",new Ge(.095,8,6),g,m,y,d,339478,.25);a("stinger",new Ge(.13,10,8),0,.58,-.06,16436245,13273604,.95),a("stinger",new He(.055,.3,6),0,.56,.16,16707722,13273604,.85,{rot:[Math.PI/1.85,0,0]})}}else if(t==="bloatfly"||t==="cazador"){let l=t==="cazador",h=l?8330525:4153874,d=l?16347926:10741301;if(a("torso",new Ge(.28,10,8),0,.08,.06,h,339478,.25,{scale:[.92,.85,1.3]}),l)for(let m=0;m<4;m++)a("belly",new Ge(.24-m*.03,10,8),0,.02-m*.06,-.32-m*.18,m%2===0?16347926:1841431,m%2===0?8138002:0,.4);else a("belly",new Ge(.36,12,10),0,-.04,-.4,8702998,3800852,.55,{scale:[.98,.92,1.2]});a("head",new Ge(.19,10,8),0,.14,.48,h,339478,.25),c("sensor",.12,.18,.56,l?16436245:15680580,.085),a("head",new He(.03,.28,5),0,.02,.68,1841431,0,.1,{rot:[Math.PI/1.7,0,0]});let u=l?16486972:14285213,f=l?10105874:3560212,p=new Q(.14,.06,.92,6),x=new Q(.1,.05,.62,6),g=m=>{let y=new fe;y.position.set(m*.22,.18,.08);let _=m*(-Math.PI/2.6);y.rotation.set(.18,m*-.22,_),y.userData.baseRotZ=_;let M=new v(p,o(u,f,.45,{transparent:!0,opacity:.72}));M.position.set(0,.46,0),M.scale.set(1.25,1,.14),y.add(M),r("wings",M);let A=new v(x,o(u,f,.38,{transparent:!0,opacity:.62}));return A.position.set(m*-.06,.3,-.18),A.rotation.x=-.35,A.scale.set(1.15,1,.12),y.add(A),r("wings",A),n.add(y),y};n.userData.wingL=g(-1),n.userData.wingR=g(1);for(let m of[-1,1])a("legs",new Q(.02,.015,.36,5),m*.22,-.22,.22,h,339478,.2,{rot:[.6,0,m*.25]}),a("legs",new Q(.02,.015,.36,5),m*.24,-.25,-.05,h,339478,.2,{rot:[.7,0,m*.3]});a("stinger",new He(.055,.42,6),0,-.18,-.96,d,8736014,.75,{rot:[-Math.PI/2.1,0,0]})}else if(t==="protectron"||t==="sentryBot"){let l=t==="sentryBot",h=l?4674921:9741240,d=1976635,u={metalness:.65,roughness:.35};if(l){a("shell",new Q(.46,.56,.62,8),0,.14,0,h,339478,.15,u),a("torso",new Q(.38,.42,.52,8),0,.12,.05,d,339478,.2,u);for(let f of[-1,1])a("shell",new Ge(.24,8,6),f*.54,.34,0,h,339478,.15,u);a("head",new Q(.24,.28,.26,8),0,.54,.08,d,339478,.2,u),a("sensor",new k(.28,.09,.12),0,.55,.28,15680580,15680580,1.5),a("arms",new Q(.11,.11,.42,8),.62,.12,.16,d,339478,.2,{...u,rot:[Math.PI/2,0,0]});for(let[f,p]of[[0,.05],[-.045,-.03],[.045,-.03]])a("arms",new Q(.024,.024,.56,6),.62+f,.12+p,.48,9741240,0,.1,{...u,rot:[Math.PI/2,0,0]});a("arms",new k(.26,.26,.48),-.62,.16,.22,4153874,339478,.2,u),a("arms",new Q(.045,.045,.06,6),-.56,.2,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("arms",new Q(.045,.045,.06,6),-.68,.12,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("core",new Q(.18,.18,.28,10),0,.22,-.44,3800852,3800852,1.5,{rot:[Math.PI/2,0,0]});for(let[f,p]of[[-.36,.24],[.36,.24],[0,-.34]])a("legs",new Q(.08,.1,.48,6),f,-.42,p,h,339478,.2,u),a("legs",new Q(.15,.15,.14,10),f,-.66,p,1120295,0,.1,{rot:[0,0,Math.PI/2]})}else{a("torso",new Q(.32,.28,.64,12),0,.06,0,h,339478,.2,u),a("shell",new et(.31,.045,6,14),0,.22,0,15381256,7421714,.35,{rot:[Math.PI/2,0,0]}),a("shell",new k(.36,.22,.12),0,.06,.28,d,339478,.25,u),a("sensor",new Ge(.24,12,10),0,.56,.02,12248829,959977,.5,{transparent:!0,opacity:.48,metalness:.2,roughness:.1}),a("sensor",new Ge(.1,8,8),0,.54,.08,3718648,3718648,1.7),a("head",new Q(.25,.26,.12,10),0,.42,.02,d,339478,.2,u);for(let f of[-1,1])a("arms",new Ge(.11,8,6),f*.4,.26,0,d,339478,.2,u),a("arms",new Q(.08,.07,.38,8),f*.44,.06,.12,h,339478,.2,{...u,rot:[-.55,0,0]}),a("arms",new He(.045,.16,5),f*.42,-.1,.32,15680580,10033947,.6,{rot:[Math.PI/2,0,0]});a("core",new Q(.13,.13,.24,8),0,.14,-.32,3800852,3800852,1.4,{rot:[Math.PI/2,0,0]});for(let f of[-1,1])a("legs",new Q(.11,.12,.48,8),f*.19,-.48,0,d,339478,.2,u),a("legs",new k(.22,.1,.32),f*.19,-.72,.06,h,339478,.2,u)}}else if(t==="wildDog"||t==="moleRat"||t==="gecko"||t==="nightstalker"){let l=t==="gecko",h=t==="nightstalker",d=t==="moleRat",u=l?6660877:h?4988309:d?11817737:7877903,f=l?14285213:h?8141549:d?14078929:4528643;if(a("torso",new Q(.2,.24,.78,10),0,-.14,0,u,339478,.2,{rot:[Math.PI/2,0,0],scale:[1,1,.85]}),a("belly",new Ge(.21,8,6),0,-.22,.02,f,339478,.15,{scale:[.9,.65,1.65]}),a("head",new Ge(.19,10,8),0,.08,.48,u,339478,.22),a("head",new Q(.08,.14,.28,8),0,.02,.68,u,339478,.22,{rot:[Math.PI/2,0,0]}),c("head",.09,.14,.6,h?3800852:l?16436245:15680580,.038),d)for(let p of[-1,1])a("head",new k(.04,.12,.03),p*.04,-.08,.8,16708551,7421714,.2);else if(l){a("head",new Q(.32,.2,.04,10),0,.06,.36,16347926,8138002,.45,{rot:[Math.PI/2.3,0,0]});for(let p of[-.25,-.05,.15])a("torso",new He(.05,.18,4),0,.12,p,16436245,7421714,.35)}else if(h)for(let p of[-1,1])a("head",new He(.025,.14,5),p*.06,-.08,.78,16708551,0,.1,{rot:[Math.PI,0,0]}),a("head",new He(.05,.18,4),p*.14,.24,.42,3800852,1467700,.5,{rot:[-.3,0,p*-.4]});else{a("torso",new et(.18,.035,6,12),0,0,.34,14427686,4524554,.35,{rot:[.4,0,0]});for(let p of[-1,1])a("head",new He(.055,.16,4),p*.11,.26,.44,u,339478,.2)}for(let[p,x,g]of[[-.19,.28,"arms"],[.19,.28,"arms"],[-.19,-.28,"legs"],[.19,-.28,"legs"]])a(g,new Q(.065,.05,.44,7),p,-.44,x,u,339478,.2),a(g,new Ge(.075,6,5),p,-.68,x+.04,f,339478,.2,{scale:[1,.6,1.3]});if(a("stinger",new Q(.04,.065,.52,6),0,-.06,-.6,u,339478,.2,{rot:[Math.PI/2.6,0,0]}),h)for(let p=0;p<3;p++)a("stinger",new Ge(.065-p*.01,7,5),0,.06+p*.04,-.84-p*.08,16436245,8736014,.7)}else{let l=t==="deathclaw",h=t==="superMutant",d=t==="yaoGuai",u=t==="gulper",f=t==="centaur",p=t==="ghoul",x=t==="gunner",g=l?8330525:h?5078031:d?7877903:u?1409085:f?10424889:p?9584654:x?3560212:5722958,m=l?4524554:h?4144966:x?3359061:7421714,y=l?1.18:h||d?1.12:1;if(a("torso",new Q(.29*y,.23*y,.62*y,9),0,.08,0,g,339478,.2,{scale:[1.08,1,.72]}),a("belly",new Ge(.24*y,8,6),0,-.14,.06,u?10741301:g,339478,.2,{scale:[1,.85,.8]}),l||d||u)for(let M=0;M<4;M++)a("shell",new He(.06*y,.26*y,5),0,.36-M*.16,-.24-M*.02,l?16708551:m,4524554,.35,{rot:[-.85,0,0]});else!p&&!f&&(a("shell",new k(.56*y,.34*y,.38*y),0,.16,0,m,339478,.18,{metalness:.35,roughness:.55}),a("shell",new Ge(.16*y,8,6),-.34*y,.28,0,m,339478,.2,{metalness:.4}),a("shell",new Ge(.16*y,8,6),.34*y,.28,0,m,339478,.2,{metalness:.4}),t==="raider"&&(a("shell",new He(.035,.2,5),-.4,.44,0,13948120,0,.1,{rot:[0,0,.35]}),a("shell",new He(.035,.2,5),.4,.44,0,13948120,0,.1,{rot:[0,0,-.35]})));let _=.56*y;if(l){a("head",new Pt(.21,1),0,_,.1,g,4524554,.3,{scale:[.95,.9,1.3]}),a("head",new k(.18,.08,.22),0,_-.1,.24,m,0,.1),c("head",.09,_+.04,.26,15680580,.042);for(let M of[-1,1])a("head",new He(.055,.44,6),M*.22,_+.22,-.06,16708551,7421714,.25,{rot:[.55,0,M*-.45]}),a("head",new He(.025,.1,4),M*.06,_-.06,.34,16777215,0,.1,{rot:[Math.PI,0,0]})}else if(d){a("head",new Ge(.22,10,8),0,_-.04,.14,g,339478,.2),a("head",new Q(.1,.14,.22,8),0,_-.1,.32,4528643,0,.1,{rot:[Math.PI/2,0,0]}),c("head",.09,_,.28,15680580,.04);for(let M of[-1,1])a("head",new Ge(.06,6,5),M*.17,_+.14,.1,g,339478,.2)}else if(u){a("head",new Ge(.25,10,8),0,_-.04,.14,g,1332013,.35,{scale:[1.35,.72,1.15]}),c("head",.18,_+.04,.24,16436245,.052);for(let M of[-1,1])a("head",new He(.05,.18,4),M*.34,_-.04,.04,10741301,3800852,.6,{rot:[0,0,M*-1.2]})}else if(f){a("head",new Pt(.22,1),0,_-.06,.12,12456508,4982041,.35,{scale:[1.2,.9,1]}),c("head",.1,_,.26,16436245,.045);for(let M of[-.08,0,.08])a("head",new Q(.025,.015,.36,5),M,_-.24,.28,16007006,8917815,.4,{rot:[.8,0,M*2]})}else{let M=h?6660877:p?10576391:14078929;a("head",new Ge(.18*y,10,8),0,_,.04,M,339478,.2),x||t==="raider"?(a("head",new Ge(.2,10,8,0,Math.PI*2,0,Math.PI*.55),0,_+.02,.04,x?1976635:5722958,339478,.2),a("head",new k(.22,.08,.12),0,_+.01,.18,x?3718648:15680580,x?165063:10033947,1.1)):c("head",.075*y,_+.02,.19*y,p?3800852:16707722,.036)}for(let M of[-1,1])if(a("arms",new Q(.095*y,.08*y,.46*y,8),M*.4*y,.08,.06,g,339478,.2,{rot:[-.25,0,M*.12]}),l||d){a("claws",new Ge(.11*y,7,5),M*.43*y,-.18,.16,g,339478,.2);for(let A of[-.06,0,.06])a("claws",new He(.026*y,.28*y,5),M*.43*y+A,-.26,.28,16708551,7421714,.3,{rot:[Math.PI/2.2,0,0]})}else a("claws",new Ge(.09*y,7,5),M*.42*y,-.16,.16,g,339478,.2);if(t==="raider"||x||h){let M=h?.72:.54;a("arms",new k(.09,.12,M),.42*y,-.1,.38,2565930,0,.1,{metalness:.6,roughness:.4}),x&&a("arms",new k(.05,.05,.16),.42*y,-.06,.6,3718648,3718648,1.4)}f&&a("arms",new Q(.05,.04,.38,6),.18,.24,.26,12456508,4982041,.3,{rot:[.9,0,-.4]});for(let M of[-1,1])a("legs",new Q(.11*y,.09*y,.52*y,8),M*.17*y,-.46,0,3359061,339478,.2),a("legs",new k(.18*y,.11,.28*y),M*.17*y,-.72,.05,1976635,0,.15)}if(e&&(e.isBoss||e.isLegendary)){let l=e.isBoss?15680580:16436245,h=new v(new et(.46,.025,6,24),new Oe({color:l,transparent:!0,opacity:.85}));h.rotation.x=Math.PI/2,h.position.y=.92,n.add(h)}return{group:n,partMap:i}}syncVatsEnemy(e){if(!this.isVatsMounted()||!this.vats.stageGroup||!e)return!1;let t=`${e.id||""}|${e.name||""}|${e.isBoss?1:0}|${e.isLegendary?1:0}`;if(t!==this.vats.enemySig){this.vats.enemySig=t,this.vats.enemyGroup&&this.vats.stageGroup.remove(this.vats.enemyGroup);let n=this._buildVatsEnemyModel(e);this.vats.enemyGroup=n.group,this.vats.partMap=n.partMap,this.vats.stageGroup.add(n.group);let i=Va(e);un(`enemy:${e.id||i}`,n.group,{targetHeight:1.48,baseY:-.76})||un(`enemy:${i}`,n.group,{targetHeight:1.48,baseY:-.76}),this.setVatsPartFocus(this.vats.focusedPart||"torso")}return this.syncVatsPlayer(),!0}syncVatsPlayer(){let e=this.vats;if(!this.isVatsMounted()||!e.stageGroup)return!1;let t=typeof Game<"u"&&Game.state?Game.state:null,n=t?.equip?.head?.id||"",i=t?.equip?.body?.id||t?.equip?.armor?.id||"",r=t?.equip?.weapon?.id||"",o=t?.companion?.id||"",a=`${n}|${i}|${r}|${o}`;if(a!==e.duelPlayerSig||!e.duelPlayerGroup){e.duelPlayerSig=a,e.duelPlayerGroup&&e.stageGroup.remove(e.duelPlayerGroup),e.duelCompanionGroup&&e.stageGroup.remove(e.duelCompanionGroup);let l=Qn(t||{equip:{}});if(l.scale.setScalar(1.08),l.position.set(-.92,-.82,1.05),l.rotation.y=Math.PI-.62,e.stageGroup.add(l),e.duelPlayerGroup=l,e.duelCompanionGroup=null,t&&t.companion&&t.companion.id){let h=wi(t.companion);h.position.set(-1.38,-.82,.56),h.rotation.y=Math.PI-.52,e.stageGroup.add(h),e.duelCompanionGroup=h}}let c=e.cameraMode==="duel";return e.duelPlayerGroup&&(e.duelPlayerGroup.visible=c),e.duelCompanionGroup&&(e.duelCompanionGroup.visible=c),e.playerRingMesh&&(e.playerRingMesh.visible=c),!0}getVatsCameraMode(){return this.vats.cameraMode==="vats"?"vats":"duel"}setVatsCameraMode(e){let t=this.vats,n=e==="vats"?"vats":"duel";t.cameraMode=n;let i=n==="duel";return t.duelPlayerGroup&&(t.duelPlayerGroup.visible=i),t.duelCompanionGroup&&(t.duelCompanionGroup.visible=i),t.playerRingMesh&&(t.playerRingMesh.visible=i),t.pointer.down||(t.orbit.yaw=i?-.58:.35,t.orbit.pitch=i?.24:.25),n}triggerEnemyCounterHit(){let e=this.vats;if(!this.isVatsMounted())return!1;if(e.enemyAttackUntil=Date.now()+340,e.camKick=.24,e.hitShake=Math.max(e.hitShake||0,.45),e.beamGroup&&e.cameraMode==="duel"){this._clearGroup(e.beamGroup);let t=new v(new et(.32,.03,6,16,Math.PI*.9),new Oe({color:15680580,transparent:!0,opacity:.92}));t.position.set(-.88,-.15,.98),t.rotation.z=-.35,e.beamGroup.add(t),setTimeout(()=>{e.beamGroup&&this._clearGroup(e.beamGroup)},220)}return!0}triggerPlayerHeal(){let e=this.vats;return this.isVatsMounted()?(e.playerHealUntil=Date.now()+650,!0):!1}_getMeshWorldPoint(e,t){let n=t||new q;if(e&&typeof e.getWorldPosition=="function")return e.getWorldPosition(n),n;let i=e&&e.position?e.position:{x:0,y:0,z:0};return typeof n.set=="function"?n.set(Number(i.x)||0,Number(i.y)||0,Number(i.z)||0):(n.x=Number(i.x)||0,n.y=Number(i.y)||0,n.z=Number(i.z)||0),n}_resolveVatsPartFocusPoint(e){let t=this.vats;if(!t.partMap)return null;let n=t.partMap.get(e);if(!n||!n.length)return null;t.enemyGroup&&typeof t.enemyGroup.updateMatrixWorld=="function"&&t.enemyGroup.updateMatrixWorld(!0);let i=n.map(h=>this._getMeshWorldPoint(h,new q));if(i.length===1)return i[0];let r=1/0,o=-1/0;for(let h of i)h.x<r&&(r=h.x),h.x>o&&(o=h.x);if(o-r>.45&&["wings","arms","claws","legs"].includes(e)){let h=t.camera&&t.camera.position?t.camera.position:{x:0,y:0,z:3},d=i.filter(p=>p.x<0),u=i.filter(p=>p.x>=0),f=p=>{let x={x:0,y:0,z:0};for(let m of p)x.x+=m.x,x.y+=m.y,x.z+=m.z;let g=p.length||1;return x.x/=g,x.y/=g,x.z/=g,x};if(d.length&&u.length){let p=f(d),x=f(u),g=Math.hypot(p.x-(h.x||0),p.y-(h.y||0),p.z-(h.z||0)),y=Math.hypot(x.x-(h.x||0),x.y-(h.y||0),x.z-(h.z||0))<=g+.08?x:p;return new q(y.x,y.y,y.z)}}let a=0,c=0,l=0;for(let h of i)a+=h.x,c+=h.y,l+=h.z;return new q(a/i.length,c/i.length,l/i.length)}getVatsProjectedAnchors(e){let t=this.vats;if(!this.isVatsMounted()||!t.camera||!t.camera.matrixWorldInverse?.elements||!t.camera.projectionMatrix?.elements||!t.partMap||!Array.isArray(e)||typeof q!="function")return null;let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=this._resolveVatsPartFocusPoint(r&&r.key);if(!o||typeof o.project!="function"){n.push(null);continue}let a=o.clone().project(t.camera);if(!Number.isFinite(a.x)||!Number.isFinite(a.y)){n.push(null);continue}let c=Math.max(8,Math.min(92,Math.round((a.x+1)*.5*1e3)/10)),l=Math.max(8,Math.min(92,Math.round((1-a.y)*.5*1e3)/10));n.push({idx:i,ax:c,ay:l})}return n}setVatsPartFocus(e){let t=this.vats;if(t.focusedPart=e||"torso",!t.partMap)return;let n=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,i=Array.isArray(n?.crippledParts)?n.crippledParts:[];for(let[r,o]of t.partMap.entries()){let a=r===t.focusedPart,c=i.includes(r);for(let l of o)!l.material||!l.material.emissive||(a?(l.material.emissive.setHex(16436245),l.material.emissiveIntensity=1.25):c?(l.material.emissive.setHex(14427686),l.material.emissiveIntensity=.85):(l.material.emissive.setHex(l.userData.baseEmissive??339478),l.material.emissiveIntensity=l.userData.baseEmissiveIntensity??.22))}if(t.targetBracket){let r=this._resolveVatsPartFocusPoint(t.focusedPart);r?(t.targetBracket.position.set(r.x,r.y,r.z+.14),t.targetBracket.visible=!0):t.targetBracket.visible=!1}}triggerVatsHit(e,t,n){let i=this.vats;if(!this.isVatsMounted())return!1;if(i.playerAction={kind:e,outcome:t,until:Date.now()+340},t!=="miss"&&(i.hitShake=t==="crit"?1:.6,i.hitFlash=1,i.camKick=t==="crit"?.42:.22),i.beamGroup){this._clearGroup(i.beamGroup);let r=this._resolveVatsPartFocusPoint(n||i.focusedPart)||new q(0,.1,0),o=i.cameraMode==="duel",a=o?new q(-.64,-.18,.78):new q(r.x,r.y,r.z+2.1),c=r.clone().sub(a),l=Math.max(.4,c.length()),h=a.clone().addScaledVector(c,.5),d=u=>{typeof u.lookAt=="function"?(u.position.copy(h),u.lookAt(r),u.rotateX(Math.PI/2)):(u.position.set(r.x,r.y,r.z+1.05),u.rotation.x=Math.PI/2)};if(t==="miss"){let u=new v(new Q(.018,.025,Math.min(2.6,l),6),new Oe({color:9741240,transparent:!0,opacity:.75}));u.position.set(r.x+.42,r.y+.28,r.z+.9),u.rotation.set(Math.PI/2,0,-.28),i.beamGroup.add(u)}else if(e==="flame")for(let u=0;u<3;u++){let f=u===0?16707722:u===1?16347926:14427686,p=new v(new He(.14+u*.08,Math.max(1,l-u*.2),7),new Oe({color:f,transparent:!0,opacity:.85-u*.15}));o&&typeof p.lookAt=="function"?(p.position.copy(h),p.lookAt(r),p.rotateX(-Math.PI/2)):(p.position.set(r.x,r.y,r.z+.75-u*.15),p.rotation.x=-Math.PI/2),i.beamGroup.add(p)}else if(e==="emp"){let u=new v(new Q(.032,.032,l,6),new Oe({color:2282478}));d(u),i.beamGroup.add(u);for(let f of[.26,.42]){let p=new v(new et(f,.024,6,16),new Oe({color:3718648,transparent:!0,opacity:.9}));p.position.copy(r),i.beamGroup.add(p)}}else if(e==="melee"){let u=new v(new et(.36,.035,6,14,Math.PI*.85),new Oe({color:t==="crit"?16436245:16317180}));u.position.set(r.x,r.y,r.z+.16),u.rotation.z=-Math.PI*.2,i.beamGroup.add(u)}else{let u=e==="plasma"?3800852:e==="laser"?15680580:16436245,f=e==="plasma"?.05:e==="laser"?.022:.028,p=new v(new Q(f,f*1.2,l,6),new Oe({color:u}));d(p),i.beamGroup.add(p);let x=new v(new Ye(t==="crit"?.26:.16,0),new Oe({color:t==="crit"?16436245:u,transparent:!0,opacity:.92}));x.position.copy(r),i.beamGroup.add(x)}if(t==="crit"){let u=new v(new Xt(.45,.72,24),new Oe({color:16436245,side:dt,transparent:!0,opacity:.92}));u.rotation.x=-Math.PI/2,u.position.set(0,-.73,0),i.beamGroup.add(u)}setTimeout(()=>{i.beamGroup&&this._clearGroup(i.beamGroup)},220)}return!0}_startVatsLoop(){let e=this.vats,t=()=>{if(!this.isVatsMounted()){e.rafId=null;return}this.renderVatsFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderVatsFrame(){let e=this.vats;if(!this.isVatsMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now(),n=e.cameraMode==="duel",i=e.enemyAttackUntil>t?Math.sin((e.enemyAttackUntil-t)/340*Math.PI):0,r=e.playerAction&&e.playerAction.until>t?Math.sin((e.playerAction.until-t)/340*Math.PI):0;if(e.enemyGroup){!e.pointer.down&&!n&&(e.orbit.yaw+=.004);let d=0;e.hitShake>.02?(d=Math.sin(t*.08)*e.hitShake*.12,e.hitShake*=.85):e.hitShake=0;let u=n?.2:0,f=n?-.22:0;if(e.enemyGroup.position.set(u+d-i*.34,Math.sin(t*.003)*.03+i*.06,f+i*.38),e.enemyGroup.rotation.y=n?-.58:0,e.enemyGroup.userData.wingL&&e.enemyGroup.userData.wingR){let p=Math.sin(t*.03)*.28,x=e.enemyGroup.userData.wingL.userData?.baseRotZ??Math.PI/2.6,g=e.enemyGroup.userData.wingR.userData?.baseRotZ??-Math.PI/2.6;e.enemyGroup.userData.wingL.rotation.z=x+p,e.enemyGroup.userData.wingR.rotation.z=g-p}}if(e.duelPlayerGroup&&(e.duelPlayerGroup.visible=n,n)){let d=e.playerAction?.kind==="melee"?r*.42:r*.12;e.duelPlayerGroup.position.set(-.92+d-i*.06,-.82+Math.sin(t*.0035)*.018,1.05-d+i*.06)}if(e.duelCompanionGroup&&(e.duelCompanionGroup.visible=n,n)){let d=e.duelCompanionGroup.userData?.isBot?Math.sin(t*.005)*.07:0;e.duelCompanionGroup.position.y=-.82+d,e.duelCompanionGroup.userData?.tail&&(e.duelCompanionGroup.userData.tail.rotation.y=Math.sin(t*.015)*.4)}if(e.playerRingMesh&&(e.playerRingMesh.visible=n,n&&(e.playerRingMesh.rotation.z=-t*.0014,e.playerRingMesh.material&&e.playerRingMesh.material.color&&e.playerRingMesh.material.color.setHex(i>.1?15680580:2282478))),e.healRingMesh)if(e.playerHealUntil>t&&n){let d=1-(e.playerHealUntil-t)/650;e.healRingMesh.visible=!0,e.healRingMesh.position.set(-.92,-.78+d*1.15,1.05),e.healRingMesh.scale.setScalar(1+d*.25),e.healRingMesh.material&&(e.healRingMesh.material.opacity=Math.max(0,.9-d*.85))}else e.healRingMesh.visible=!1;if(e.ringMesh){e.ringMesh.position.set(n?.2:0,-.75,n?-.22:0),e.ringMesh.rotation.z=t*.0012;let d=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,u=Number(d?.bleedTurns||0)>0;e.ringMesh.material&&e.ringMesh.material.color&&(e.ringMesh.material.color.setHex(u?15680580:3800852),e.ringMesh.material.opacity=u?.55+Math.sin(t*.012)*.25:.52)}if(e.hitFlash>.02){e.hitFlash*=.82;let d=e.partMap?e.partMap.get(e.focusedPart||"torso"):null;if(d)for(let u of d)u.material&&u.material.emissive&&(u.material.emissive.setHex(16777215),u.material.emissiveIntensity=1.25+e.hitFlash*1.4)}else e.hitFlash>0&&(e.hitFlash=0,this.setVatsPartFocus(e.focusedPart||"torso"));if(e.scanRing){let d=Math.sin(t*.0024)*.5+.5;e.scanRing.position.set(n?.2:0,-.62+d*1.28,n?-.22:0),e.scanRing.material&&(e.scanRing.material.opacity=.28+Math.sin(t*.006)*.18)}e.camKick>.008?e.camKick*=.84:e.camKick=0;let o=Math.max(1.85,e.orbit.distance-e.camKick),a=Math.cos(e.orbit.pitch)*o,c=Math.sin(e.orbit.pitch)*o,l=n&&!e.pointer.down?Math.sin(t*55e-5)*.05:0,h=e.orbit.yaw+l;if(e.camera.position.set(Math.sin(h)*a,c+.1,Math.cos(h)*a),e.camera.lookAt(n?-.18:0,n?-.08:0,n?.18:0),e.camera&&typeof e.camera.updateMatrixWorld=="function"&&e.camera.updateMatrixWorld(!0),e.targetBracket&&e.targetBracket.visible){let d=this._resolveVatsPartFocusPoint(e.focusedPart||"torso");if(d){let f=Number(e.camera.position.x)||0,p=Number(e.camera.position.y)||0,x=Number(e.camera.position.z)||0,g=f-d.x,m=p-d.y,y=x-d.z,_=Math.hypot(g,m,y)||1;e.targetBracket.position.set(d.x+g/_*.16,d.y+m/_*.16,d.z+y/_*.16)}let u=.92+Math.sin(t*.008)*.12;e.targetBracket.scale.setScalar(u),typeof e.targetBracket.lookAt=="function"&&e.targetBracket.lookAt(e.camera.position)}if(typeof UI<"u"&&typeof UI.updateVats3dAnchors=="function"&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let d=this.getVatsProjectedAnchors(Combat.bodyParts);d&&UI.updateVats3dAnchors(d)}return e.renderer.render(e.scene,e.camera),!0}mountScene(e,t,n={}){if(typeof document>"u"||!e)return!1;let i=this.sceneStage;if(i.mounted&&i.container===e&&i.renderer)return this.syncScene(t,n);this.unmountScene();let r=document.createElement("canvas");r.id="scene-3d-canvas",r.className="w-full h-full block cursor-grab active:cursor-grabbing";let o=ds(this.qualityTier),a;try{a=Ka(r,o.tier)}catch{return!1}let c=new On,l=t==="ghost_city"||n.cityId==="ghost_city",h=l?721940:397322;c.background=new Te(h),c.fog=new hi(h,l?.065:.032);let d=Math.max(240,e.clientWidth||440),u=Math.max(140,e.clientHeight||200),f=new _t(44,d/u,.1,80),p=new Xn(l?12616956:12318672,988970,.95);c.add(p);let x=new cn(l?14202110:16708551,1.35);x.position.set(4.5,8.5,5.5),x.castShadow=o.shadowsEnabled,x.shadow&&x.shadow.mapSize&&x.shadow.mapSize.set(o.shadowSize,o.shadowSize),c.add(x);let g=new fe;c.add(g);let m=document.createElement("div");return m.id="scene-3d-hover-label",m.className="hidden absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 bg-black/85 border border-[#39ff14]/80 rounded text-[11px] font-mono text-[#39ff14] pointer-events-none whitespace-nowrap shadow-[0_0_8px_rgba(57,255,20,0.3)]",e.innerHTML="",e.appendChild(r),e.appendChild(m),a.setSize(d,u,!1),i.mounted=!0,i.container=e,i.renderer=a,i.scene=c,i.camera=f,i.sunLight=x,i.rootGroup=g,i.hoverBadge=m,i.kind=t,i.sig="",i.orbitYawOffset=0,this._bindSceneInput(r),typeof window<"u"&&window.addEventListener("resize",i.boundResize),this.syncScene(t,n,!0),this._startSceneLoop(),!0}_findTownInteractiveAt(e,t){let n=this.sceneStage;if(!n.mounted||!n.renderer||!n.camera||!n.rootGroup||n.kind!=="town"&&n.kind!=="ghost_city")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new Be((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),typeof this.raycaster.intersectObjects!="function")return null;let o=this.raycaster.intersectObjects(n.rootGroup.children,!0);for(let a of o){let c=a.object;for(;c&&c!==n.rootGroup;){if(c.userData&&c.userData.townAction)return{townAction:c.userData.townAction,townLabel:c.userData.townLabel||c.userData.townAction};c=c.parent}}return null}_bindSceneInput(e){let t=this.sceneStage,n=a=>{t.hoverBadge&&(a&&a.townLabel?(t.hoverBadge.textContent=`🏛️ ${a.townLabel} · KLICKEN`,t.hoverBadge.classList.remove("hidden"),e.style.cursor="pointer"):(t.hoverBadge.classList.add("hidden"),e.style.cursor=t.pointer.down?"grabbing":"grab"))},i=(a,c)=>{t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=a,t.pointer.startY=c,t.pointer.lastX=a,t.pointer.lastY=c},r=(a,c)=>{if(!t.pointer.down){(t.kind==="town"||t.kind==="ghost_city")&&n(this._findTownInteractiveAt(a,c));return}let l=a-t.pointer.lastX;Math.hypot(a-t.pointer.startX,c-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.lastX=a,t.pointer.lastY=c,t.pointer.dragging&&(t.hoverBadge&&t.hoverBadge.classList.add("hidden"),t.kind==="char"?t.orbitYawOffset-=l*.012:t.orbitYawOffset=Math.max(-1.6,Math.min(1.6,t.orbitYawOffset-l*.009)))},o=a=>{let c=t.pointer.dragging,l=t.pointer.down;if(t.pointer.down=!1,t.pointer.dragging=!1,l&&!c&&a&&(t.kind==="town"||t.kind==="ghost_city")){let h=this._findTownInteractiveAt(a.clientX,a.clientY);h&&h.townAction&&typeof UI<"u"&&typeof UI.openTownBuildingAction=="function"&&UI.openTownBuildingAction(h.townAction)}};e.addEventListener("pointerdown",a=>i(a.clientX,a.clientY)),e.addEventListener("pointermove",a=>r(a.clientX,a.clientY)),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1,t.hoverBadge&&t.hoverBadge.classList.add("hidden")})}resizeScene(){let e=this.sceneStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(240,e.container.clientWidth||440),n=Math.max(140,e.container.clientHeight||200);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}syncScene(e,t={},n=!1){let i=this.sceneStage;if(!i.mounted||!i.rootGroup||!i.scene)return!1;let r=typeof Game<"u"&&Game.state?Game.state:null,o=e==="char"&&t.previewState?t.previewState:r,a=t.cityId||o?.currentCityId||"rusty_springs",c=t.subView||(e==="camp"?"main":e),l=Number(t.campLevel||o?.camp?.level||1),h=t.cookMethod||"grill",d=!!t.cookingActive,u=t.biome||o?.currentBiome||"wasteland",f=o?.equip?.body?.id||o?.equip?.armor?.id||"",p=o?.equip?.head?.id||"",x=o?.equip?.arms?.id||"",g=o?.equip?.legs?.id||"",m=o?.equip?.feet?.id||"",y=o?.equip?.back?.id||"",_=o?.equip?.weapon?.id||"",M=o?.companion?.id||"",A=e==="ghost_city"||a==="ghost_city",S=A?721940:e==="char"||e==="minigame"?200965:397322;i.scene.background&&typeof i.scene.background.setHex=="function"&&i.scene.background.setHex(S),i.scene.fog&&i.scene.fog.color&&typeof i.scene.fog.color.setHex=="function"&&(i.scene.fog.color.setHex(S),i.scene.fog.density=A?.065:e==="char"||e==="minigame"?.02:.032);let E=e==="minigame"?String(t.minigameType||"hacking"):"",w=e==="minigame"?Number(t.mgState?.digits||t.mgState?.guess?.length||0):0,b=t.preset?String(t.preset):"",T=e==="minigame"?`minigame|${E}|${w}`:`${e}|${a}|${c}|${l}|${h}|${d?1:0}|${u}|${p}|${f}|${x}|${g}|${m}|${y}|${_}|${M}|${b}`;T!==i.sig?(i.sig=T,i.kind=e,e==="minigame"?i.anim=af(i.rootGroup,{minigameType:E,mgState:t.mgState}):e==="char"?i.anim=jd(i.rootGroup,t,o):e==="camp"?i.anim=Kd(i.rootGroup,{biome:u,campLevel:l,subView:c,cookMethod:h,cookingActive:d},r):i.anim=$d(i.rootGroup,{cityId:A?"ghost_city":a,subView:c},r)):e==="minigame"&&i.anim&&typeof i.anim.updateState=="function"&&i.anim.updateState(t.mgState);let D=Ya(e,{cityId:A?"ghost_city":a,subView:c});return i.desiredLook.set(D.look[0],D.look[1],D.look[2]),i.desiredOffset.set(D.offset[0],D.offset[1],D.offset[2]),n&&i.camera&&(i.lookTarget.copy(i.desiredLook),i.camera.position.copy(i.desiredLook).add(i.desiredOffset),i.camera.lookAt(i.lookTarget)),!0}_startSceneLoop(){let e=this.sceneStage;if(e.rafId)return;let t=()=>{if(!e.mounted){e.rafId=null;return}this.renderSceneFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderSceneFrame(){let e=this.sceneStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=e.anim;if(n){if(Array.isArray(n.flames))for(let h of n.flames){let d=Math.sin(t*.001*h.speed);h.mesh.scale.set(1+d*.14,1+Math.cos(t*.0014*h.speed)*.2,1-d*.12),h.mesh.position.y=h.baseY+d*.03}if(Array.isArray(n.embers))for(let h of n.embers){let d=(t*8e-4+h.phase)%1;h.mesh.position.y=.32+d*1.15,h.mesh.position.x=h.baseX+Math.sin(t*.003+h.phase)*.08,h.mesh.position.z=h.baseZ+Math.cos(t*.0028+h.phase)*.08}if(n.fireLight&&(n.fireLight.intensity=2.8+Math.sin(t*.012)*.55+Math.cos(t*.019)*.35),n.radarDish&&(n.radarDish.rotation.y=t*9e-4),Array.isArray(n.beacons))for(let h of n.beacons){h.rotation.y=t*.002;let d=.92+Math.sin(t*.006)*.14;h.scale.setScalar(d)}if(Array.isArray(n.spores))for(let h of n.spores)h.mesh.position.y=h.baseY+Math.sin(t*.0018+h.phase)*.25;if(n.scanBar&&(n.scanBar.position.x=-.25+Math.sin(t*.0025)*.55),n.sparkCore&&(n.sparkCore.scale.setScalar(.8+Math.abs(Math.sin(t*.02))*.75),n.sparkCore.rotation.y=t*.01),Array.isArray(n.companions))for(let h of n.companions)h.userData?.tail&&(h.userData.tail.rotation.y=Math.sin(t*.01)*.4),h.userData?.isBot&&(h.position.y=Math.sin(t*.004)*.08);n.kind==="char"&&(n.scanBeam&&(n.scanBeam.position.y=.2+(Math.sin(t*.0022)+1)*.5*1.15),n.scanRing&&(n.scanRing.rotation.z=t*.0012),n.player&&(n.player.position.y=Math.sin(t*.0025)*.025),n.companion&&(n.companion.userData?.tail&&(n.companion.userData.tail.rotation.y=Math.sin(t*.01)*.4),n.companion.userData?.isBot&&(n.companion.position.y=Math.sin(t*.004)*.08))),n.kind==="minigame"&&n.rolling&&Array.isArray(n.diceMeshes)&&n.diceMeshes.forEach((h,d)=>{h.rotation.x=t*.014+d*1.1,h.rotation.y=t*.018+d*.7,h.position.y=.46+Math.abs(Math.sin(t*.01+d))*.35})}e.lookTarget.lerp(e.desiredLook,.12);let i=e.orbitYawOffset+Math.sin(t*35e-5)*.07,r=Math.cos(i),o=Math.sin(i),a=e.desiredOffset.x*r+e.desiredOffset.z*o,c=-e.desiredOffset.x*o+e.desiredOffset.z*r,l=new q(e.lookTarget.x+a,e.lookTarget.y+e.desiredOffset.y,e.lookTarget.z+c);return e.camera.position.lerp(l,.12),e.camera.lookAt(e.lookTarget),e.renderer.render(e.scene,e.camera),!0}unmountScene(){let e=this.sceneStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.sunLight=null,e.hoverBadge=null,e.rootGroup=null,e.anim=null,e.sig="",e.pointer.down=!1,e.pointer.dragging=!1}mountVault(e){if(typeof document>"u"||!e)return!1;this.unmountVault();let t=document.createElement("canvas");t.id="vault-3d-canvas",t.className="absolute inset-0 w-full h-full block z-[2] pointer-events-none";let n;try{n=Ka(t)}catch{return!1}let i=new On;i.background=new Te(264454),i.fog=new hi(264454,.055);let r=Math.max(320,e.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),o=Math.max(240,e.clientHeight||(typeof window<"u"?window.innerHeight:480)||480),a=new _t(48,r/o,.1,60);a.position.set(0,.3,6.2),i.add(new Xn(8843180,988970,.85));let c=new cn(16707722,1.3);c.position.set(3,5,6),i.add(c);let l=Zd(i);e.appendChild(t),n.setSize(r,o,!1);let h=this.vaultStage;h.mounted=!0,h.container=e,h.renderer=n,h.scene=i,h.camera=a,h.parts=l,h.startedAt=typeof performance<"u"&&performance.now?performance.now():Date.now(),typeof window<"u"&&window.addEventListener("resize",h.boundResize),this.renderVaultFrame();let d=()=>{if(!h.mounted){h.rafId=null;return}this.renderVaultFrame(),typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d))};return typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(d)),!0}resizeVault(){let e=this.vaultStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(320,e.container.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),n=Math.max(240,e.container.clientHeight||(typeof window<"u"?window.innerHeight:480)||480);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderVaultFrame(){let e=this.vaultStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera||!e.parts)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=Math.max(0,(t-e.startedAt)/1e3),i=n<.7?Math.sin(n*42)*.035:0,r=Math.max(0,Math.min(1,(n-.65)/2.7)),o=r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2;e.parts.doorPivot.position.x=-o*3.15+i,e.parts.doorPivot.position.z=.15+Math.sin(r*Math.PI)*.35,e.parts.doorPivot.rotation.z=o*2.15;let a=Math.max(0,Math.min(1,(n-1.9)/2.8)),c=a*a*(3-2*a);return e.camera.position.set(i*.5,.3-c*.1,6.2-c*8.4),e.camera.lookAt(0,.2,-5),e.parts.warnLight&&(e.parts.warnLight.intensity=2+Math.max(0,Math.sin(n*9))*3.2),e.renderer.render(e.scene,e.camera),!0}unmountVault(){let e=this.vaultStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}let t=document.getElementById("vault-3d-canvas");t&&t.parentElement&&t.parentElement.removeChild(t),e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.parts=null}isPreviewMounted(){let e=this.previewStage;return!!(e.mounted&&e.container&&e.container.parentElement)}mountPreview(e,t,n=null){if(typeof document>"u"||!e||!t)return!1;this.unmountPreview();let i=document.createElement("canvas");i.id="preview-3d-canvas",i.className="w-full h-full block cursor-grab active:cursor-grabbing";let r;try{r=Ka(i)}catch{return!1}let o=new On;o.background=new Te(200965),o.fog=new hi(200965,.04);let a=Math.max(160,e.clientWidth||220),c=Math.max(130,e.clientHeight||160),l=new _t(40,a/c,.1,40);o.add(new Xn(8843180,988970,1.05));let h=new cn(16708551,1.45);h.position.set(2.5,4.5,3.5),o.add(h);let d=new cn(3800852,.55);d.position.set(-3,2,-3),o.add(d);let u=new fe;o.add(u);let f;if(t.__dungeonPortal)f=rf(u,t.dungeonType);else if(t.__caravanPreview)f=ef(u);else if(t.__worldPoi)f=tf(u,t.poiKind);else if(t.__monsterPreview){let _=t.isApex?16096779:t.isBoss?15680580:3800852,M=new fe,A=new v(new Q(.85,.98,.14,16),new L({color:465420,roughness:.72,metalness:.25,flatShading:!0}));A.position.y=-.58,M.add(A);let S=new v(new et(.82,.024,8,24),new L({color:_,emissive:_,emissiveIntensity:1.6}));S.rotation.x=Math.PI/2,S.position.y=-.49,M.add(S);let w=this._buildVatsEnemyModel({id:t.enemyId||"raider",name:t.name||""})?.group||new fe;try{let D=new kt().setFromObject(w),B=new q,V=new q;D.getSize(B),D.getCenter(V);let I=1.18/Math.max(.5,B.x,B.y,B.z);w.scale.setScalar(I),w.position.set(-V.x*I,-D.min.y*I-.5,-V.z*I)}catch{w.scale.setScalar(.55),w.position.set(0,-.48,0)}let b=new fe;b.add(w);let T=Va({id:t.enemyId||"raider",name:t.name||""});un(`enemy:${t.enemyId||T}`,b,{targetHeight:1.18,baseY:-.5})||un(`enemy:${T}`,b,{targetHeight:1.18,baseY:-.5}),M.add(b),u.add(M),f={kind:"monster",turntable:M,itemMesh:b,staticY:!0}}else f=Qd(u,t,n);e.innerHTML="",e.appendChild(i),r.setSize(a,c,!1);let p=this.previewStage;p.mounted=!0,p.container=e,p.renderer=r,p.scene=o,p.camera=l,p.rootGroup=u,p.anim=f,p.orbitYaw=.45,p.orbitPitch=.25,p.sig=`${t.id||t.name||""}|${n?.upgradeLevel||0}|${n?.props?.modCount||0}`;let x=(_,M)=>{p.pointer.down=!0,p.pointer.lastX=_,p.pointer.lastY=M},g=(_,M)=>{if(!p.pointer.down)return;let A=_-p.pointer.lastX,S=M-p.pointer.lastY;p.pointer.lastX=_,p.pointer.lastY=M,p.orbitYaw-=A*.015,p.orbitPitch=Math.max(-.45,Math.min(.85,p.orbitPitch+S*.01))},m=()=>{p.pointer.down=!1};i.addEventListener("pointerdown",_=>x(_.clientX,_.clientY)),i.addEventListener("pointermove",_=>g(_.clientX,_.clientY)),i.addEventListener("pointerup",m),i.addEventListener("pointercancel",m),i.addEventListener("pointerleave",m),typeof window<"u"&&window.addEventListener("resize",p.boundResize),this.renderPreviewFrame();let y=()=>{if(!p.mounted){p.rafId=null;return}this.renderPreviewFrame(),typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y))};return typeof requestAnimationFrame=="function"&&(p.rafId=requestAnimationFrame(y)),!0}resizePreview(){let e=this.previewStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(160,e.container.clientWidth||220),n=Math.max(130,e.container.clientHeight||160);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderPreviewFrame(){let e=this.previewStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now();e.anim&&e.anim.itemMesh&&(e.anim.staticY||(e.anim.itemMesh.position.y=.08+Math.sin(t*.0028)*.04),e.pointer.down||(e.anim.itemMesh.rotation.y=t*.0011));let n=2.25,i=Math.cos(e.orbitPitch);return e.camera.position.set(Math.sin(e.orbitYaw)*i*n,Math.sin(e.orbitPitch)*n+.12,Math.cos(e.orbitYaw)*i*n),e.camera.lookAt(0,.02,0),e.renderer.render(e.scene,e.camera),!0}unmountPreview(){let e=this.previewStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}};window.World3DEngine=new uh;})();
