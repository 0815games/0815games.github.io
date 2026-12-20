(()=>{var oo="187";var bc=0,Ba=1,Rc=2;var Ln=1,Ac=2,ss=3,ci=0,Xt=1,Et=2,Si=0,rs=1,Oa=2,Ga=3,za=4,Cc=5;var Ti=100,Pc=101,Ic=102,Lc=103,Dc=104,Hc=200,Nc=201,Uc=202,Fc=203,ka=204,Va=205,Bc=206,Oc=207,Gc=208,zc=209,kc=210,Vc=211,Wc=212,Xc=213,Yc=214,Ar=0,Cr=1,Pr=2,Zi=3,Ir=4,Lr=5,Dr=6,Hr=7,Wa=0,qc=1,Zc=2,Dn=0,Xa=1,Ya=2,qa=3,Za=4,$a=5,Ja=6,Ka=7;var Qa=300,bi=301,os=302,ao=303,lo=304,Nr=1e3,Sn=1001,Ur=1002,Nt=1003,$c=1004;var zs=1005;var Wt=1006,co=1007;var qn=1008;var Jt=1009,ja=1010,el=1011,as=1012,ho=1013,yn=1014,fn=1015,_n=1016,uo=1017,fo=1018,Ri=1020,tl=35902,nl=35899,il=1021,sl=1022,En=1023,Vn=1026,Zn=1027,po=1028,mo=1029,hi=1030,go=1031;var xo=1033,ks=33776,Vs=33777,Ws=33778,Xs=33779,yo=35840,_o=35841,Eo=35842,Mo=35843,vo=36196,wo=37492,So=37496,To=37488,bo=37489,Ys=37490,Ro=37491,Ao=37808,Co=37809,Po=37810,Io=37811,Lo=37812,Do=37813,Ho=37814,No=37815,Uo=37816,Fo=37817,Bo=37818,Oo=37819,Go=37820,zo=37821,ko=36492,Vo=36494,Wo=36495,Xo=36283,Yo=36284,qs=36285,qo=36286;var Ms=2300,Fr=2301,br=2302,Ra=2303,Aa=2400,Ca=2401,Pa=2402;var Jc=3200;var Zo=0,Kc=1,$n="",St="srgb",vs="srgb-linear",ws="linear",it="srgb";var Rr=7680;var Qc=519,jc=512,eh=513,th=514,rl=515,nh=516,ih=517,ol=518,al=519,sh=35044;var ll="300 es",ln=2e3,$i=2001;function xd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ss(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rh(){let s=Ss("canvas");return s.style.display="block",s}var ql={},Ji=null;function cl(...s){let e="THREE."+s.shift();Ji?Ji("log",e,...s):console.log(e,...s)}function oh(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=oh(s);let e="THREE."+s.shift();if(Ji)Ji("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Fe(...s){s=oh(s);let e="THREE."+s.shift();if(Ji)Ji("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Es(...s){let e=s.join(" ");e in ql||(ql[e]=!0,Ne(...s))}function ah(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lh={[Ar]:Ar,[Pr]:Dr,[Ir]:Ir,[Zi]:Lr,[Cr]:Cr,[Dr]:Pr,[Hr]:Hr,[Lr]:Zi},Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Ts=180/Math.PI;function Zs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function _d(s,e){return(s%e+e)%e}function ra(s,e,t){return(1-t)*s+t*e}function ch(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(s,e){if(e.constructor===Float32Array)return s;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Md(s,e){if(e.constructor===Float32Array)return s;let t=hl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ml=class ml{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ml.prototype.isVector2=!0;var ke=ml,bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],p=n[i+3],d=r[o+0],f=r[o+1],u=r[o+2],x=r[o+3];if(p!==x||c!==d||l!==f||h!==u){let m=c*d+l*f+h*u+p*x;m<0&&(d=-d,f=-f,u=-u,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+d*a,l=l*g+f*a,h=h*g+u*a,p=p*g+x*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+u*a,p=p*g+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=_,l*=_,h*=_,p*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],p=r[o],d=r[o+1],f=r[o+2],u=r[o+3];return e[t]=a*u+h*p+c*f-l*d,e[t+1]=c*u+h*d+l*p-a*f,e[t+2]=l*u+h*f+a*d-c*p,e[t+3]=h*u-a*p-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),p=a(r/2),d=c(n/2),f=c(i/2),u=c(r/2);switch(o){case"XYZ":this._x=d*h*p+l*f*u,this._y=l*f*p-d*h*u,this._z=l*h*u+d*f*p,this._w=l*h*p-d*f*u;break;case"YXZ":this._x=d*h*p+l*f*u,this._y=l*f*p-d*h*u,this._z=l*h*u-d*f*p,this._w=l*h*p+d*f*u;break;case"ZXY":this._x=d*h*p-l*f*u,this._y=l*f*p+d*h*u,this._z=l*h*u+d*f*p,this._w=l*h*p-d*f*u;break;case"ZYX":this._x=d*h*p-l*f*u,this._y=l*f*p+d*h*u,this._z=l*h*u-d*f*p,this._w=l*h*p+d*f*u;break;case"YZX":this._x=d*h*p+l*f*u,this._y=l*f*p+d*h*u,this._z=l*h*u-d*f*p,this._w=l*h*p-d*f*u;break;case"XZY":this._x=d*h*p-l*f*u,this._y=l*f*p-d*h*u,this._z=l*h*u+d*f*p,this._w=l*h*p+d*f*u;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],p=t[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gl=class gl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),p=2*(r*n-o*t);return this.x=t+c*l+o*p-a*h,this.y=n+c*h+a*l-r*p,this.z=i+c*p+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gl.prototype.isVector3=!0;var W=gl,oa=new W,Zl=new bn,xl=class xl{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],p=n[7],d=n[2],f=n[5],u=n[8],x=i[0],m=i[3],g=i[6],_=i[1],M=i[4],y=i[7],R=i[2],T=i[5],E=i[8];return r[0]=o*x+a*_+c*R,r[3]=o*m+a*M+c*T,r[6]=o*g+a*y+c*E,r[1]=l*x+h*_+p*R,r[4]=l*m+h*M+p*T,r[7]=l*g+h*y+p*E,r[2]=d*x+f*_+u*R,r[5]=d*m+f*M+u*T,r[8]=d*g+f*y+u*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=h*o-a*l,d=a*c-h*r,f=l*r-o*c,u=t*p+n*d+i*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return e[0]=p*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xl.prototype.isMatrix3=!0;var Oe=xl,aa=new Oe,$l=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let s={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vs]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:it,toXYZ:$l,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}var Ke=vd();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Di,Br=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Ss("canvas")),Di.width=e.width,Di.height=e.height;let i=Di.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wd=0,Ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(la(i[o].image)):r.push(la(i[o]))}else r=la(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function la(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Br.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Sd=0,ca=new W,Zt=class s extends Tn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Sn,i=Sn,r=Wt,o=qn,a=En,c=Jt,l=s.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Zs(),this.name="",this.source=new Ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Qa;Zt.DEFAULT_ANISOTROPY=1;var yl=class yl{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],p=c[8],d=c[1],f=c[5],u=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(u+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,R=(g+1)/2,T=(h+d)/4,E=(p+x)/4,v=(u+m)/4;return M>y&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=E/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=v/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=v/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-u)*(m-u)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-u)/_,this.y=(p-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yl.prototype.isVector4=!0;var mt=yl,Or=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ki(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Or{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gr=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ro=class ro{constructor(e,t,n,i,r,o,a,c,l,h,p,d,f,u,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,p,d,f,u,x,m)}set(e,t,n,i,r,o,a,c,l,h,p,d,f,u,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=p,g[14]=d,g[3]=f,g[7]=u,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*p,u=a*h,x=a*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=f+u*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=u+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*p,u=l*h,x=l*p;t[0]=d+x*a,t[4]=u*a-f,t[8]=o*l,t[1]=o*p,t[5]=o*h,t[9]=-a,t[2]=f*a-u,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*p,u=l*h,x=l*p;t[0]=d-x*a,t[4]=-o*p,t[8]=u+f*a,t[1]=f+u*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*p,u=a*h,x=a*p;t[0]=c*h,t[4]=u*l-f,t[8]=d*l+x,t[1]=c*p,t[5]=x*l+d,t[9]=f*l-u,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,u=a*c,x=a*l;t[0]=c*h,t[4]=x-d*p,t[8]=u*p+f,t[1]=p,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*p+u,t[10]=d-x*p}else if(e.order==="XZY"){let d=o*c,f=o*l,u=a*c,x=a*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=d*p+x,t[5]=o*h,t[9]=f*p-u,t[2]=u*p-f,t[6]=a*h,t[10]=x*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Td,e,bd)}lookAt(e,t,n){let i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(n,Kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(n,Kt)),Qn.normalize(),tr.crossVectors(Kt,Qn),i[0]=Qn.x,i[4]=tr.x,i[8]=Kt.x,i[1]=Qn.y,i[5]=tr.y,i[9]=Kt.y,i[2]=Qn.z,i[6]=tr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],p=n[5],d=n[9],f=n[13],u=n[2],x=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],R=n[15],T=i[0],E=i[4],v=i[8],I=i[12],C=i[1],N=i[5],U=i[9],O=i[13],L=i[2],P=i[6],V=i[10],q=i[14],B=i[3],A=i[7],F=i[11],z=i[15];return r[0]=o*T+a*C+c*L+l*B,r[4]=o*E+a*N+c*P+l*A,r[8]=o*v+a*U+c*V+l*F,r[12]=o*I+a*O+c*q+l*z,r[1]=h*T+p*C+d*L+f*B,r[5]=h*E+p*N+d*P+f*A,r[9]=h*v+p*U+d*V+f*F,r[13]=h*I+p*O+d*q+f*z,r[2]=u*T+x*C+m*L+g*B,r[6]=u*E+x*N+m*P+g*A,r[10]=u*v+x*U+m*V+g*F,r[14]=u*I+x*O+m*q+g*z,r[3]=_*T+M*C+y*L+R*B,r[7]=_*E+M*N+y*P+R*A,r[11]=_*v+M*U+y*V+R*F,r[15]=_*I+M*O+y*q+R*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],p=e[6],d=e[10],f=e[14],u=e[3],x=e[7],m=e[11],g=e[15],_=c*f-l*d,M=a*f-l*p,y=a*d-c*p,R=o*f-l*h,T=o*d-c*h,E=o*p-a*h;return t*(x*_-m*M+g*y)-n*(u*_-m*R+g*T)+i*(u*M-x*R+g*E)-r*(u*y-x*T+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],p=e[9],d=e[10],f=e[11],u=e[12],x=e[13],m=e[14],g=e[15],_=t*a-n*o,M=t*c-i*o,y=t*l-r*o,R=n*c-i*a,T=n*l-r*a,E=i*l-r*c,v=h*x-p*u,I=h*m-d*u,C=h*g-f*u,N=p*m-d*x,U=p*g-f*x,O=d*g-f*m,L=_*O-M*U+y*N+R*C-T*I+E*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return e[0]=(a*O-c*U+l*N)*P,e[1]=(i*U-n*O-r*N)*P,e[2]=(x*E-m*T+g*R)*P,e[3]=(d*T-p*E-f*R)*P,e[4]=(c*C-o*O-l*I)*P,e[5]=(t*O-i*C+r*I)*P,e[6]=(m*y-u*E-g*M)*P,e[7]=(h*E-d*y+f*M)*P,e[8]=(o*U-a*C+l*v)*P,e[9]=(n*C-t*U-r*v)*P,e[10]=(u*T-x*y+g*_)*P,e[11]=(p*y-h*T-f*_)*P,e[12]=(a*I-o*N-c*v)*P,e[13]=(t*N-n*I+i*v)*P,e[14]=(x*M-u*R-m*_)*P,e[15]=(h*R-p*M+d*_)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,p=a+a,d=r*l,f=r*h,u=r*p,x=o*h,m=o*p,g=a*p,_=c*l,M=c*h,y=c*p,R=n.x,T=n.y,E=n.z;return i[0]=(1-(x+g))*R,i[1]=(f+y)*R,i[2]=(u-M)*R,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+g))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(u+M)*E,i[9]=(m-_)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hi.set(i[0],i[1],i[2]).length(),a=Hi.set(i[4],i[5],i[6]).length(),c=Hi.set(i[8],i[9],i[10]).length();r<0&&(o=-o),mn.copy(this);let l=1/o,h=1/a,p=1/c;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=p,mn.elements[9]*=p,mn.elements[10]*=p,t.setFromRotationMatrix(mn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=ln,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),u,x;if(c)u=r/(o-r),x=o*r/(o-r);else if(a===ln)u=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$i)u=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ln,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),u,x;if(c)u=1/(o-r),x=o/(o-r);else if(a===ln)u=-2/(o-r),x=-(o+r)/(o-r);else if(a===$i)u=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ro.prototype.isMatrix4=!0;var st=ro,Hi=new W,mn=new st,Td=new W(0,0,0),bd=new W(1,1,1),Qn=new W,tr=new W,Kt=new W,Kl=new st,Ql=new bn,Wn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],p=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,jl=new W,Ni=new bn,Fn=new st,nr=new W,fs=new W,Ad=new W,Cd=new bn,ec=new W(1,0,0),tc=new W(0,1,0),nc=new W(0,0,1),ic={type:"added"},Pd={type:"removed"},Ui={type:"childadded",child:null},ha={type:"childremoved",child:null},gt=class s extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new W,t=new Wn,n=new bn,i=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new Oe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return jl.copy(e).applyQuaternion(this.quaternion),this.position.add(jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nr.copy(e):nr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(fs,nr,this.up):Fn.lookAt(nr,fs,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Ni.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),ha.child=e,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),p=o(e.shapes),d=o(e.skeletons),f=o(e.animations),u=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gt.DEFAULT_UP=new W(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Se=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,u=.005;l.inputState.pinching&&d>f+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function da(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=_d(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=da(o,r,e+1/3),this.g=da(o,r,e),this.b=da(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Ke.workingToColorSpace(zt.copy(this),e),Math.round(Qe(zt.r*255,0,255))*65536+Math.round(Qe(zt.g*255,0,255))*256+Math.round(Qe(zt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(zt.copy(this),t);let n=zt.r,i=zt.g,r=zt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=h<=.5?p/(o+a):p/(2-o-a),o){case n:c=(i-r)/p+(i<r?6:0);break;case i:c=(r-n)/p+2;break;case r:c=(n-i)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=St){Ke.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,i=zt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ir);let n=ra(jn.h,ir.h,t),i=ra(jn.s,ir.s,t),r=ra(jn.l,ir.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ie;Ie.NAMES=hh;var Xn=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rn=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gn=new W,Bn=new W,ua=new W,On=new W,Fi=new W,Bi=new W,sc=new W,fa=new W,pa=new W,ma=new W,ga=new mt,xa=new mt,ya=new mt,ii=class s{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){gn.subVectors(i,t),Bn.subVectors(n,t),ua.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(Bn),c=gn.dot(ua),l=Bn.dot(Bn),h=Bn.dot(ua),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(l*c-a*h)*d,u=(o*h-a*c)*d;return r.set(1-f-u,u,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ga.setScalar(0),xa.setScalar(0),ya.setScalar(0),ga.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(ya,r.z),o}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),Bn.subVectors(e,t),gn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Fi.subVectors(i,n),Bi.subVectors(r,n),fa.subVectors(e,n);let c=Fi.dot(fa),l=Bi.dot(fa);if(c<=0&&l<=0)return t.copy(n);pa.subVectors(e,i);let h=Fi.dot(pa),p=Bi.dot(pa);if(h>=0&&p<=h)return t.copy(i);let d=c*p-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Fi,o);ma.subVectors(e,r);let f=Fi.dot(ma),u=Bi.dot(ma);if(u>=0&&f<=u)return t.copy(r);let x=f*l-c*u;if(x<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Bi,a);let m=h*u-f*p;if(m<=0&&p-h>=0&&f-u>=0)return sc.subVectors(r,i),a=(p-h)/(p-h+(f-u)),t.copy(i).addScaledVector(sc,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),rr.subVectors(this.max,ps),Oi.subVectors(e.a,ps),Gi.subVectors(e.b,ps),zi.subVectors(e.c,ps),ei.subVectors(Gi,Oi),ti.subVectors(zi,Gi),mi.subVectors(Oi,zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-mi.y,mi.x,0];return!_a(t,Oi,Gi,zi,rr)||(t=[1,0,0,0,1,0,0,0,1],!_a(t,Oi,Gi,zi,rr))?!1:(or.crossVectors(ei,ti),t=[or.x,or.y,or.z],_a(t,Oi,Gi,zi,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new W,new W,new W,new W,new W,new W,new W,new W],xn=new W,sr=new cn,Oi=new W,Gi=new W,zi=new W,ei=new W,ti=new W,mi=new W,ps=new W,rr=new W,or=new W,gi=new W;function _a(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gi.fromArray(s,r);let a=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wt=new W,ar=new ke,Ld=0,qt=class extends Tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?hl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var Rs=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dd=new cn,ms=new W,Ea=new W,An=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Ea)),this.expandByPoint(ms.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hd=0,an=new st,Ma=new gt,ki=new W,Qt=new cn,gs=new cn,Ht=new W,Tt=class s extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?As:Rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(Qt.min,gs.min),Qt.expandByPoint(Ht),Ht.addVectors(Qt.max,gs.max),Qt.expandByPoint(Ht)):(Qt.expandByPoint(gs.min),Qt.expandByPoint(gs.max))}Qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(ki.fromBufferAttribute(e,l),Ht.add(ki)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new W,c[I]=new W;let h=new W,p=new W,d=new W,f=new ke,u=new ke,x=new ke,m=new W,g=new W;function _(I,C,N){l[I]=l[C]=l[N]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),u.fromBufferAttribute(r,C),x.fromBufferAttribute(r,N),p.sub(h),d.sub(h),u.sub(f),x.sub(f);let U=1/(u.x*x.y-x.x*u.y);isFinite(U)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(U),g.copy(d).multiplyScalar(u.x).addScaledVector(p,-x.x).multiplyScalar(U),a[I].add(m),a[C].add(m),a[N].add(m),c[I].add(g),c[C].add(g),c[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,C=M.length;I<C;++I){let N=M[I],U=N.start,O=N.count;for(let L=U,P=U+O;L<P;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new W,R=new W,T=new W,E=new W;function v(I){T.fromBufferAttribute(i,I),E.copy(T);let C=a[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),R.crossVectors(E,C);let U=R.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,C=n.count;I<C;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,p=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let u=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,u),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),p.subVectors(i,r),h.cross(p),a.fromBufferAttribute(n,u),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),p.subVectors(i,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,p=a.normalized,d=new l.constructor(c.length*h),f=0,u=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)d[u++]=l[f++]}return new qt(d,h,p)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,p=l.length;h<p;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){let f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var va=new W,Nd=new W,Ud=new Oe,jt=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=va.subVectors(n,t).cross(Nd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(va),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ud.getNormalMatrix(e),i=this.coplanarPoint(va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fd=0,Cn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=rs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Va,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zn=new W,wa=new W,lr=new W,cr=new W,_i=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wa.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(wa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lr),a=cr.dot(this.direction),c=-cr.dot(lr),l=cr.lengthSq(),h=Math.abs(1-o*o),p,d,f,u;if(h>0)if(p=o*c-a,d=o*a-c,u=r*h,p>=0)if(d>=-u)if(d<=u){let x=1/h;p*=x,d*=x,f=p*(p+o*d+2*a)+d*(o*p+d+2*c)+l}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;else d<=-u?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+l):d<=u?(p=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+d*(d+2*c)+l);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(wa).addScaledVector(lr,d),f}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),p>=0?(a=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,p=e.x-o.x,d=e.y-o.y,f=e.z-o.z,u=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(c),R=Math.abs(l),T=Math.abs(h),E,v,I,C,N,U,O,L,P,V,q,B;if(y>=R&&y>=T?(I=c,U=p,P=u,B=g,c>=0?(E=l,v=h,C=d,N=f,O=x,L=m,V=_,q=M):(E=h,v=l,C=f,N=d,O=m,L=x,V=M,q=_)):R>=T?(I=l,U=d,P=x,B=_,l>=0?(E=h,v=c,C=f,N=p,O=m,L=u,V=M,q=g):(E=c,v=h,C=p,N=f,O=u,L=m,V=g,q=M)):(I=h,U=f,P=m,B=M,h>=0?(E=c,v=l,C=p,N=d,O=u,L=x,V=g,q=_):(E=l,v=c,C=d,N=p,O=x,L=u,V=_,q=g)),I===0)return null;let A=E/I,F=v/I,z=1/I,ee=C-A*U,xe=N-F*U,Z=O-A*P,oe=L-F*P,Me=V-A*B,Ce=q-F*B,ve=Me*oe-Ce*Z,Ve=ee*Ce-xe*Me,Mt=Z*xe-oe*ee;if(i){if(ve<0||Ve<0||Mt<0)return null}else if((ve<0||Ve<0||Mt<0)&&(ve>0||Ve>0||Mt>0))return null;let Ue=ve+Ve+Mt;if(Ue===0)return null;let ot=z*(ve*U+Ve*P+Mt*B);return(Ue>0?ot<0:ot>0)?null:this.at(ot/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rc=new st,xi=new _i,hr=new An,oc=new W,dr=new W,ur=new W,fr=new W,Sa=new W,pr=new W,ac=new W,mr=new W,w=class extends gt{constructor(e=new Tt,t=new et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],p=r[c];h!==0&&(Sa.fromBufferAttribute(p,e),o?pr.addScaledVector(Sa,h):pr.addScaledVector(Sa.sub(t),h))}t.add(pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(hr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(hr,oc)===null||xi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(rc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(rc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=M;y<R;y+=3){let T=a.getX(y),E=a.getX(y+1),v=a.getX(y+2);i=gr(this,g,e,n,l,h,p,T,E,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let u=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=u,g=x;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=gr(this,o,e,n,l,h,p,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=o[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,R=M;y<R;y+=3){let T=y,E=y+1,v=y+2;i=gr(this,g,e,n,l,h,p,T,E,v),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let u=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=u,g=x;m<g;m+=3){let _=m,M=m+1,y=m+2;i=gr(this,o,e,n,l,h,p,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Bd(s,e,t,n,i,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ci,a),c===null)return null;mr.copy(a),mr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(mr);return l<t.near||l>t.far?null:{distance:l,point:mr.clone(),object:s}}function gr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,dr),s.getVertexPosition(c,ur),s.getVertexPosition(l,fr);let h=Bd(s,e,t,n,dr,ur,fr,ac);if(h){let p=new W;ii.getBarycoord(ac,dr,ur,fr,p),i&&(h.uv=ii.getInterpolatedAttribute(i,a,c,l,p,new ke)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,c,l,p,new ke)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,c,l,p,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new W,materialIndex:0};ii.getNormal(dr,ur,fr,d.normal),h.face=d,h.barycoord=p}return h}var Cs=class extends Zt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Nt,h=Nt,p,d){super(null,o,a,c,l,h,i,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vi=new st,lc=new st,xr=[],cc=new cn,Od=new st,xs=new w,ys=new An,Ei=class extends w{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Od)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),cc.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),ys.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),lc.multiplyMatrices(n,Vi),xs.matrixWorld=lc,xs.raycast(e,xr);for(let o=0,a=xr.length;o<a;o++){let c=xr[o];c.instanceId=r,c.object=this,t.push(c)}xr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(i*this.count),i,this.count,po,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yi=new An,Gd=new ke(.5,.5),yr=new W,si=class{constructor(e=new jt,t=new jt,n=new jt,i=new jt,r=new jt,o=new jt){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],p=r[5],d=r[6],f=r[7],u=r[8],x=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],R=r[15];if(i[0].setComponents(l-o,f-h,g-u,R-_).normalize(),i[1].setComponents(l+o,f+h,g+u,R+_).normalize(),i[2].setComponents(l+a,f+p,g+x,R+M).normalize(),i[3].setComponents(l-a,f-p,g-x,R-M).normalize(),n)i[4].setComponents(c,d,m,y).normalize(),i[5].setComponents(l-c,f-d,g-m,R-y).normalize();else if(i[4].setComponents(l-c,f-d,g-m,R-y).normalize(),t===ln)i[5].setComponents(l+c,f+d,g+m,R+y).normalize();else if(t===$i)i[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Gd.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yr.x=i.normal.x>0?e.max.x:e.min.x,yr.y=i.normal.y>0?e.max.y:e.min.y,yr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hc=new st,zr=class s{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];hc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new si),n[i].setFromProjectionMatrix(hc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new si),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ri=class extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kr=new W,Vr=new W,dc=new st,_s=new _i,_r=new An,Ta=new W,uc=new W,Mi=class extends gt{constructor(e=new Tt,t=new ri){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)kr.fromBufferAttribute(t,i-1),Vr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=kr.distanceTo(Vr);e.setAttribute("lineDistance",new nt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(i),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;dc.copy(i).invert(),_s.copy(e.ray).applyMatrix4(dc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let x=f,m=u-1;x<m;x+=l){let g=h.getX(x),_=h.getX(x+1),M=Er(this,e,_s,c,g,_,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(u-1),m=h.getX(f),g=Er(this,e,_s,c,x,m,u-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let x=f,m=u-1;x<m;x+=l){let g=Er(this,e,_s,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Er(this,e,_s,c,u-1,f,u-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Er(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(kr.fromBufferAttribute(a,i),Vr.fromBufferAttribute(a,r),t.distanceSqToSegment(kr,Vr,Ta,uc)>n)return;Ta.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Ta);if(!(l<e.near||l>e.far))return{distance:l,point:uc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var fc=new W,pc=new W,Wr=class extends Mi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)fc.fromBufferAttribute(t,i),pc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+fc.distanceTo(pc);e.setAttribute("lineDistance",new nt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mc=new st,Ia=new _i,Mr=new An,vr=new W,Is=class extends gt{constructor(e=new Tt,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(i),Mr.radius+=r,e.ray.intersectsSphere(Mr)===!1)return;mc.copy(i).invert(),Ia.copy(e.ray).applyMatrix4(mc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let u=d,x=f;u<x;u++){let m=l.getX(u);vr.fromBufferAttribute(p,m),gc(vr,m,c,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let u=d,x=f;u<x;u++)vr.fromBufferAttribute(p,u),gc(vr,u,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gc(s,e,t,n,i,r,o){let a=Ia.distanceSqToPoint(s);if(a<t){let c=new W;Ia.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends Zt{constructor(e=[],t=bi,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Yn=class extends Zt{constructor(e,t,n=yn,i,r,o,a=Nt,c=Nt,l,h=Vn,p=1){if(h!==Vn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ds=class extends Yn{constructor(e,t=yn,n=bi,i,r,o=Nt,a=Nt,c,l=Vn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},X=class s extends Tt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],p=[],d=0,f=0;u("z","y","x",-1,-1,n,t,e,o,r,0),u("z","y","x",1,-1,n,t,-e,o,r,1),u("x","z","y",1,1,e,n,t,i,o,2),u("x","z","y",1,-1,e,n,-t,i,o,3),u("x","y","z",1,-1,e,t,n,i,r,4),u("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(p,2));function u(x,m,g,_,M,y,R,T,E,v,I){let C=y/E,N=R/v,U=y/2,O=R/2,L=T/2,P=E+1,V=v+1,q=0,B=0,A=new W;for(let F=0;F<V;F++){let z=F*N-O;for(let ee=0;ee<P;ee++){let xe=ee*C-U;A[x]=xe*_,A[m]=z*M,A[g]=L,l.push(A.x,A.y,A.z),A[x]=0,A[m]=0,A[g]=T>0?1:-1,h.push(A.x,A.y,A.z),p.push(ee/E),p.push(1-F/v),q+=1}}for(let F=0;F<v;F++)for(let z=0;z<E;z++){let ee=d+z+P*F,xe=d+z+P*(F+1),Z=d+(z+1)+P*(F+1),oe=d+(z+1)+P*F;c.push(ee,xe,oe),c.push(xe,Z,oe),B+=6}a.addGroup(f,B,I),f+=B,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var j=class s extends Tt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],p=[],d=[],f=[],u=0,x=[],m=n/2,g=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function _(){let y=new W,R=new W,T=0,E=(t-e)/n;for(let v=0;v<=r;v++){let I=[],C=v/r,N=C*(t-e)+e;for(let U=0;U<=i;U++){let O=U/i,L=O*c+a,P=Math.sin(L),V=Math.cos(L);R.x=N*P,R.y=-C*n+m,R.z=N*V,p.push(R.x,R.y,R.z),y.set(P,E,V).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-C),I.push(u++)}x.push(I)}for(let v=0;v<i;v++)for(let I=0;I<r;I++){let C=x[I][v],N=x[I+1][v],U=x[I+1][v+1],O=x[I][v+1];(e>0||I!==0)&&(h.push(C,N,O),T+=3),(t>0||I!==r-1)&&(h.push(N,U,O),T+=3)}l.addGroup(g,T,0),g+=T}function M(y){let R=u,T=new ke,E=new W,v=0,I=y===!0?e:t,C=y===!0?1:-1;for(let U=1;U<=i;U++)p.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),u++;let N=u;for(let U=0;U<=i;U++){let L=U/i*c+a,P=Math.cos(L),V=Math.sin(L);E.x=I*V,E.y=m*C,E.z=I*P,p.push(E.x,E.y,E.z),d.push(0,C,0),T.x=P*.5+.5,T.y=V*.5*C+.5,f.push(T.x,T.y),u++}for(let U=0;U<i;U++){let O=R+U,L=N+U;y===!0?h.push(L,L+1,O):h.push(L+1,L,O),v+=3}l.addGroup(g,v,y===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},De=class s extends j{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class s extends Tt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new W,y=new W,R=new W;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],y),f(t[T+2],R),c(M,y,R,_)}function c(_,M,y,R){let T=R+1,E=[];for(let v=0;v<=T;v++){E[v]=[];let I=_.clone().lerp(y,v/T),C=M.clone().lerp(y,v/T),N=T-v;for(let U=0;U<=N;U++)U===0&&v===T?E[v][U]=I:E[v][U]=I.clone().lerp(C,U/N)}for(let v=0;v<T;v++)for(let I=0;I<2*(T-v)-1;I++){let C=Math.floor(I/2);I%2===0?(d(E[v][C+1]),d(E[v+1][C]),d(E[v][C])):(d(E[v][C+1]),d(E[v+1][C+1]),d(E[v+1][C]))}}function l(_){let M=new W;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new W;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,R=g(_)/Math.PI+.5;o.push(y,1-R)}u(),p()}function p(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],R=o[_+4],T=Math.max(M,y,R),E=Math.min(M,y,R);T>.9&&E<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function u(){let _=new W,M=new W,y=new W,R=new W,T=new ke,E=new ke,v=new ke;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),T.set(o[C+0],o[C+1]),E.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),R.copy(_).add(M).add(y).divideScalar(3);let N=m(R);x(T,C+0,_,N),x(E,C+2,M,N),x(v,C+4,y,N)}}function x(_,M,y,R){R<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=R/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},hn=class s extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var bt=class s extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var lt=class s extends ts{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},vi=class s extends Tt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,p=e/a,d=t/c,f=[],u=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let M=0;M<l;M++){let y=M*p-r;u.push(y,-_,0),x.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let M=_+l*g,y=_+l*(g+1),R=_+1+l*(g+1),T=_+1+l*g;f.push(M,y,T),f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},dn=class s extends Tt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],p=e,d=(t-e)/i,f=new W,u=new ke;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=p*Math.cos(g),f.y=p*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),u.x=(f.x/t+1)/2,u.y=(f.y/t+1)/2,h.push(u.x,u.y)}p+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,y=_+n+1,R=_+n+2,T=_+1;a.push(M,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Be=class s extends Tt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],p=new W,d=new W,f=[],u=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=o+M*a,R=e*Math.cos(y),T=Math.sqrt(e*e-R*R),E=0;g===0&&o===0?E=.5/t:g===n&&c===Math.PI&&(E=-.5/t);for(let v=0;v<=t;v++){let I=v/t,C=i+I*r;p.x=-T*Math.cos(C),p.y=R,p.z=T*Math.sin(C),u.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),m.push(I+E,1-M),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=h[g][_+1],y=h[g][_],R=h[g+1][_],T=h[g+1][_+1];(g!==0||o>0)&&f.push(M,y,T),(g!==n-1||c<Math.PI)&&f.push(y,R,T)}this.setIndex(f),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rt=class s extends Tt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],p=[],d=new W,f=new W,u=new W;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let _=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),u.subVectors(f,d).normalize(),h.push(u.x,u.y,u.z),p.push(g/i),p.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,y=(i+1)*x+m;c.push(g,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ai(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(xc(i))i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(xc(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function kt(s){let e={};for(let t=0;t<s.length;t++){let n=Ai(s[t]);for(let i in n)e[i]=n[i]}return e}function xc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var dh={clone:Ai,merge:kt},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new st().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},H=class extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yr=class extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qr=class extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zr=class extends oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Aa,endingEnd:Aa}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ca:r=e,a=2*t-n;break;case Pa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ca:o=e,c=2*n-t;break;case Pa:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,u=(n-t)/(i-t),x=u*u,m=x*u,g=-d*m+2*d*x-d*u,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*u+1,M=(-1-f)*m+(1.5+f)*x+.5*u,y=f*m-f*x;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+_*o[l+R]+M*o[c+R]+y*o[p+R];return r}},$r=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),p=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*p+o[c+d]*h;return r}},Jr=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kr=class extends oi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let u=(n-t)/(i-t),x=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*u;return r}let d=a*2,f=e-1;for(let u=0;u!==a;++u){let x=o[l+u],m=o[c+u],g=f*d+u*2,_=p[g],M=p[g+1],y=e*d+u*2,R=h[y],T=h[y+1],E=Xd(n,t,_,R,i);r[u]=uh(E,x,M,T,m)}return r}};function uh(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Wd(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Xd(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=uh(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let c=Wd(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wr(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Fr:t=this.InterpolantFactoryMethodLinear;break;case br:t=this.InterpolantFactoryMethodSmooth;break;case Ra:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return br;case this.InterpolantFactoryMethodBezier:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wr(this.settings)&&(yc(this.settings.inTangents,e),yc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wr(this.settings)&&(_c(this.settings.inTangents,e),_c(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Fe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Fe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&yd(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Fe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===br,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let p=a*n,d=p-n,f=p+n;for(let u=0;u!==n;++u){let x=t[p+u];if(x!==t[d+u]||x!==t[f+u]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function yc(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function _c(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Fr;var ai=class extends tn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ms;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Qr=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};Qr.prototype.ValueTypeName="color";var jr=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};jr.prototype.ValueTypeName="number";var eo=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ns=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends tn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ms;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends tn{constructor(e,t,n,i){super(e,t,n,i)}};to.prototype.ValueTypeName="vector";var no=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=l.length;p<d;p+=2){let f=l[p],u=l[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fh=new no,io=class{constructor(e){this.manager=e!==void 0?e:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},In=class extends wi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ba=new st,Ec=new W,Mc=new W,ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===$i||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sr=new W,Tr=new bn,wn=new W,Us=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sr,Tr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Tr,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sr,Tr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sr,Tr,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ni=new W,vc=new ke,wc=new ke,_t=class extends Us{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,vc,wc),t.subVectors(wc,vc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=class extends ns{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ts*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fs=class extends wi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new La}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Da=class extends ns{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0}},$t=class extends wi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Da}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends Us{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ha=class extends ns{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},un=class extends wi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Ha}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=-90,Yi=1,is=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _t(Xi,Yi,e,t);i.layers=this.layers,this.add(i);let r=new _t(Xi,Yi,e,t);r.layers=this.layers,this.add(r);let o=new _t(Xi,Yi,e,t);o.layers=this.layers,this.add(o);let a=new _t(Xi,Yi,e,t);a.layers=this.layers,this.add(a);let c=new _t(Xi,Yi,e,t);c.layers=this.layers,this.add(c);let l=new _t(Xi,Yi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,f),e.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},so=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ul="\\[\\]\\.:\\/",Yd=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",qd="[^"+ul.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",fl),$d=/(WCOD+)?/.source.replace("WCOD",qd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Qd=new RegExp("^"+Zd+$d+Jd+Kd+"$"),jd=["material","materials","bones","map"],Na=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(e){let t=Qd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Na;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ym=new Float32Array(1);var Sc=new st,Os=class{constructor(e,t,n=0,i=1/0){this.ray=new _i(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Qi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(e,t=!0,n=[]){return Ua(e,this,n,t),n.sort(Tc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ua(e[i],this,n,t);return n.sort(Tc),n}};function Tc(s,e){return s.distance-e.distance}function Ua(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Ua(r[o],e,t,!0)}}var _l=class _l{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};_l.prototype.isMatrix2=!0;var Fa=_l;var Gs=class extends Wr{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ie(n),i=new Ie(i);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,u=-a;d<=t;d++,u+=o){c.push(-a,0,u,a,0,u),c.push(u,0,-a,u,0,a);let x=d===r?n:i;x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3,x.toArray(l,f),f+=3}let h=new Tt;h.setAttribute("position",new nt(c,3)),h.setAttribute("color",new nt(l,3));let p=new ri({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function pl(s,e,t,n){let i=eu(n);switch(t){case il:return s*e;case po:return s*e/i.components*i.byteLength;case mo:return s*e/i.components*i.byteLength;case hi:return s*e*2/i.components*i.byteLength;case go:return s*e*2/i.components*i.byteLength;case sl:return s*e*3/i.components*i.byteLength;case En:return s*e*4/i.components*i.byteLength;case xo:return s*e*4/i.components*i.byteLength;case ks:case Vs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _o:case Mo:return Math.max(s,16)*Math.max(e,8)/4;case yo:case Eo:return Math.max(s,8)*Math.max(e,8)/2;case vo:case wo:case To:case bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case So:case Ys:case Ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ko:case Vo:case Wo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Xo:case Yo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case qs:case qo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eu(s){switch(s){case Jt:case ja:return{byteLength:1,components:1};case as:case el:case _n:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case yn:case ho:case fn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oo}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oo);function Nh(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tu(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,p=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let h=c.array,p=c.updateRanges;if(s.bindBuffer(l,a),p.length===0)s.bufferSubData(l,0,h);else{p.sort((f,u)=>f.start-u.start);let d=0;for(let f=1;f<p.length;f++){let u=p[d],x=p[f];x.start<=u.start+u.count+1?u.count=Math.max(u.count,x.start+x.count-u.start):(++d,p[d]=x)}p.length=d+1;for(let f=0,u=p.length;f<u;f++){let x=p[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iu=`#ifdef USE_ALPHAHASH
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
#endif`,su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lu=`#ifdef USE_AOMAP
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
#endif`,cu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hu=`#ifdef USE_BATCHING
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
#endif`,du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mu=`#ifdef USE_IRIDESCENCE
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
#endif`,gu=`#ifdef USE_BUMPMAP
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tu=`#define PI 3.141592653589793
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
} // validated`,bu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Du=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qu=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qu=`PhysicalMaterial material;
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
#endif`,ju=`uniform sampler2D dfgLUT;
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
}`,ef=`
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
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
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`#ifdef USE_MORPHTARGETS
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
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform float backgroundBlurriness;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,_p=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,vp=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Ap=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:nu,alphahash_pars_fragment:iu,alphamap_fragment:su,alphamap_pars_fragment:ru,alphatest_fragment:ou,alphatest_pars_fragment:au,aomap_fragment:lu,aomap_pars_fragment:cu,batching_pars_vertex:hu,batching_vertex:du,begin_vertex:uu,beginnormal_vertex:fu,bsdfs:pu,iridescence_fragment:mu,bumpmap_pars_fragment:gu,clipping_planes_fragment:xu,clipping_planes_pars_fragment:yu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:Eu,color_fragment:Mu,color_pars_fragment:vu,color_pars_vertex:wu,color_vertex:Su,common:Tu,defaultnormal_vertex:bu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Au,emissivemap_fragment:Cu,emissivemap_pars_fragment:Pu,colorspace_fragment:Iu,colorspace_pars_fragment:Lu,envmap_fragment:Du,envmap_common_pars_fragment:Hu,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:qu,envmap_vertex:Fu,fog_vertex:Bu,fog_pars_vertex:Ou,fog_fragment:Gu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Vu,lights_lambert_fragment:Wu,lights_lambert_pars_fragment:Xu,lights_pars_begin:Yu,lights_toon_fragment:Zu,lights_toon_pars_fragment:$u,lights_phong_fragment:Ju,lights_phong_pars_fragment:Ku,lights_physical_fragment:Qu,lights_physical_pars_fragment:ju,lights_fragment_begin:ef,lights_fragment_maps:tf,lights_fragment_end:nf,lightprobes_pars_fragment:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:of,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:df,map_particle_pars_fragment:uf,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:xf,morphtarget_pars_vertex:yf,morphtarget_vertex:_f,normal_fragment_begin:Ef,normal_fragment_maps:Mf,normal_pars_fragment:vf,normal_pars_vertex:wf,normal_vertex:Sf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Cf,opaque_fragment:Pf,packing:If,premultiplied_alpha_fragment:Lf,project_vertex:Df,dithering_fragment:Hf,dithering_pars_fragment:Nf,roughnessmap_fragment:Uf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:Of,shadowmap_vertex:Gf,shadowmask_pars_fragment:zf,skinbase_vertex:kf,skinning_pars_vertex:Vf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:Yf,specularmap_pars_fragment:qf,tonemapping_fragment:Zf,tonemapping_pars_fragment:$f,transmission_fragment:Jf,transmission_pars_fragment:Kf,uv_pars_fragment:Qf,uv_pars_vertex:jf,uv_vertex:ep,worldpos_vertex:tp,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:op,cube_frag:ap,depth_vert:lp,depth_frag:cp,distance_vert:hp,distance_frag:dp,equirect_vert:up,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:xp,meshlambert_vert:yp,meshlambert_frag:_p,meshmatcap_vert:Ep,meshmatcap_frag:Mp,meshnormal_vert:vp,meshnormal_frag:wp,meshphong_vert:Sp,meshphong_frag:Tp,meshphysical_vert:bp,meshphysical_frag:Rp,meshtoon_vert:Ap,meshtoon_frag:Cp,points_vert:Pp,points_frag:Ip,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Hp,sprite_frag:Np},Ee={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Nn={basic:{uniforms:kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:kt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:kt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:kt([Ee.points,Ee.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:kt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:kt([Ee.common,Ee.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:kt([Ee.sprite,Ee.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:kt([Ee.common,Ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:kt([Ee.lights,Ee.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Nn.physical={uniforms:kt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var $o={r:0,b:0,g:0},Up=new st,Uh=new Oe;Uh.set(-1,0,0,0,1,0,0,0,1);function Fp(s,e,t,n,i,r){let o=new Ie(0),a=i===!0?0:1,c,l,h=null,p=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function u(_){let M=!1,y=f(_);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,M){let y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new w(new X(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Ai(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Uh),l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,(h!==y||p!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,p=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new w(new vi(2,2),new Pn({name:"BackgroundMaterial",uniforms:Ai(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,M){_.getRGB($o,dl(s)),t.buffers.color.setClear($o.r,$o.g,$o.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:u,addToRenderList:x,dispose:g}}function Bp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(N,U,O,L,P){let V=!1,q=p(N,L,O,U);r!==q&&(r=q,l(r.object)),V=f(N,L,O,P),V&&u(N,L,O,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(N,U,O,L),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return s.createVertexArray()}function l(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function p(N,U,O,L){let P=L.wireframe===!0,V=n[U.id];V===void 0&&(V={},n[U.id]=V);let q=N.isInstancedMesh===!0?N.id:0,B=V[q];B===void 0&&(B={},V[q]=B);let A=B[O.id];A===void 0&&(A={},B[O.id]=A);let F=A[P];return F===void 0&&(F=d(c()),A[P]=F),F}function d(N){let U=[],O=[],L=[];for(let P=0;P<t;P++)U[P]=0,O[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:L,object:N,attributes:{},index:null}}function f(N,U,O,L){let P=r.attributes,V=U.attributes,q=0,B=O.getAttributes();for(let A in B)if(B[A].location>=0){let z=P[A],ee=V[A];if(ee===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),z===void 0||z.attribute!==ee||ee&&z.data!==ee.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function u(N,U,O,L){let P={},V=U.attributes,q=0,B=O.getAttributes();for(let A in B)if(B[A].location>=0){let z=V[A];z===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(z=N.instanceColor));let ee={};ee.attribute=z,z&&z.data&&(ee.data=z.data),P[A]=ee,q++}r.attributes=P,r.attributesNum=q,r.index=L}function x(){let N=r.newAttributes;for(let U=0,O=N.length;U<O;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){let O=r.newAttributes,L=r.enabledAttributes,P=r.attributeDivisors;O[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),P[N]!==U&&(s.vertexAttribDivisor(N,U),P[N]=U)}function _(){let N=r.newAttributes,U=r.enabledAttributes;for(let O=0,L=U.length;O<L;O++)U[O]!==N[O]&&(s.disableVertexAttribArray(O),U[O]=0)}function M(N,U,O,L,P,V,q){q===!0?s.vertexAttribIPointer(N,U,O,P,V):s.vertexAttribPointer(N,U,O,L,P,V)}function y(N,U,O,L){x();let P=L.attributes,V=O.getAttributes(),q=U.defaultAttributeValues;for(let B in V){let A=V[B];if(A.location>=0){let F=P[B];if(F===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let z=F.normalized,ee=F.itemSize,xe=e.get(F);if(xe===void 0)continue;let Z=xe.buffer,oe=xe.type,Me=xe.bytesPerElement,Ce=oe===s.INT||oe===s.UNSIGNED_INT||F.gpuType===ho;if(F.isInterleavedBufferAttribute){let ve=F.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=F.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<A.locationSize;Ue++)g(A.location+Ue,ve.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<A.locationSize;Ue++)m(A.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Ue=0;Ue<A.locationSize;Ue++)M(A.location+Ue,ee/A.locationSize,oe,z,Ve*Me,(Mt+ee/A.locationSize*Ue)*Me,Ce)}else{if(F.isInstancedBufferAttribute){for(let ve=0;ve<A.locationSize;ve++)g(A.location+ve,F.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ve=0;ve<A.locationSize;ve++)m(A.location+ve);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ve=0;ve<A.locationSize;ve++)M(A.location+ve,ee/A.locationSize,oe,z,ee*Me,ee/A.locationSize*ve*Me,Ce)}}else if(q!==void 0){let z=q[B];if(z!==void 0)switch(z.length){case 2:s.vertexAttrib2fv(A.location,z);break;case 3:s.vertexAttrib3fv(A.location,z);break;case 4:s.vertexAttrib4fv(A.location,z);break;default:s.vertexAttrib1fv(A.location,z)}}}}_()}function R(){I();for(let N in n){let U=n[N];for(let O in U){let L=U[O];for(let P in L){let V=L[P];for(let q in V)h(V[q].object),delete V[q];delete L[P]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let O in U){let L=U[O];for(let P in L){let V=L[P];for(let q in V)h(V[q].object),delete V[q];delete L[P]}}delete n[N.id]}function E(N){for(let U in n){let O=n[U];for(let L in O){let P=O[L];if(P[N.id]===void 0)continue;let V=P[N.id];for(let q in V)h(V[q].object),delete V[q];delete P[N.id]}}}function v(N){for(let U in n){let O=n[U],L=N.isInstancedMesh===!0?N.id:0,P=O[L];if(P!==void 0){for(let V in P){let q=P[V];for(let B in q)h(q[B].object),delete q[B];delete P[V]}delete O[L],Object.keys(O).length===0&&delete n[U]}}}function I(){C(),o=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Op(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==En&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let v=E===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Jt&&E!==fn&&!v&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:R,samples:T}}function zp(s){let e=this,t=null,n=0,i=!1,r=!1,o=new jt,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||i;return i=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,f){let u=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=s.get(p);if(!i||u===null||u.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,M=_*4,y=g.clippingState||null;c.value=y,y=h(u,d,M,f);for(let R=0;R!==M;++R)y[R]=t[R];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,d,f,u){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=c.value,u!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(p[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ks=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ls(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new X(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Si});r.uniforms.tEquirect.value=t;let o=new w(i,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Wt),new is(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ph=256,kp=3,Vp=20,Fh=256,Bh=16,Wp=3,Xp=new W,Yp=new Ie,Ko=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new is(1,10,null),this._boxMesh=new w(new X(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Xp}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,u=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Yp));let m=new is(n,i,h);return m.position.copy(a),m.update(c,e),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=u,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ph,ch(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===os?this._setSize(e.image.length===0?ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mh(e,!1,!1),n=Math.log2(e)-kp;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qp(),this._integrationMaterial=Zp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bh);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Wp)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Fh*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$p());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function mh(s,e,t){return new Ks(s,{minFilter:qn,generateMipmaps:e,type:_n,colorSpace:vs,depthBuffer:t})}function Qs(s,e,t){return new Pn({name:s,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Xt,blending:Si,depthTest:!1,depthWrite:!1})}function qp(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fh}u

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
	`)}function Zp(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bh}},`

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
	`)}function $p(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vp}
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
	`)}function gh(){return Qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xh(){return Qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jp(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===lo)if(e.has(d)){let u=e.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let x=new Ks(u.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,u=f===ao||f===lo,x=f===bi||f===os;if(u||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ko(s)),m=u?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return u&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Ko(s)),m=u?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ao?d.mapping=bi:f===lo&&(d.mapping=os),d}function c(d){let f=0,u=6;for(let x=0;x<u;x++)d[x]!==void 0&&f++;return f===u}function l(d){let f=d.target;f.removeEventListener("dispose",l);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:p}}function Kp(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Es("WebGLRenderer: "+n+" extension not supported."),i}}}function Qp(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(u=>delete i[u]);function a(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id],o.unregister(u);let x=r.get(u);x&&(e.remove(x),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(u,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(u){let x=u.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function p(u){let x=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?As:Rs,y=new M(Math.ceil(_/3)*6,1),R=y.array;if(x!==null){let E=x.array;g=x.version;for(let v=0,I=0;v<_;v+=3){let C=E[v+0],N=E[v+1],U=E[v+2];R[I++]=C,R[I++]=N,R[I++]=N,R[I++]=U,R[I++]=U,R[I++]=C}}else{g=m.version;for(let E=0,v=0;E<_;E+=3){let I=E+0,C=E+1,N=E+2;R[v++]=I,R[v++]=C,R[v++]=C,R[v++]=N,R[v++]=N,R[v++]=I}}y.version=g;let T=r.get(u);T&&e.remove(T),r.set(u,y)}function d(u){let x=r.get(u);if(x){let m=u.index;m!==null&&x.version<m.version&&p(u)}else p(u);return r.get(u)}function f(){for(let u in i){let x=i[u].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function jp(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,d){s.drawElements(n,d,r,p*o),t.update(d,n,1)}function l(p,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,p*o,f),t.update(d,n,f))}function h(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function e0(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function t0(s,e,t){let n=new WeakMap,i=new mt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let I=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;f===!0&&(M=1),u===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*p),E=new bs(T,y,R,p);E.type=fn,E.needsUpdate=!0;let v=M*4;for(let C=0;C<p;C++){let N=m[C],U=g[C],O=_[C],L=y*R*4*C;for(let P=0;P<N.count;P++){let V=P*v;f===!0&&(i.fromBufferAttribute(N,P),T[L+V+0]=i.x,T[L+V+1]=i.y,T[L+V+2]=i.z,T[L+V+3]=0),u===!0&&(i.fromBufferAttribute(U,P),T[L+V+4]=i.x,T[L+V+5]=i.y,T[L+V+6]=i.z,T[L+V+7]=0),x===!0&&(i.fromBufferAttribute(O,P),T[L+V+8]=i.x,T[L+V+9]=i.y,T[L+V+10]=i.z,T[L+V+11]=O.itemSize===4?i.w:1)}}d={count:p,texture:E,size:new ke(y,R)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let u=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",u),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function n0(s,e,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,p=l.geometry,d=e.get(l,p);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var i0={[Xa]:"LINEAR_TONE_MAPPING",[Ya]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[Ka]:"NEUTRAL_TONE_MAPPING",[$a]:"CUSTOM_TONE_MAPPING"};function s0(s,e,t,n,i,r){let o=new en(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Tt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let p=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new w(h,p),f=new Bs(-1,1,1,-1,0,1),u=null,x=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(R,T){o.setSize(R,T),a!==null&&a.setSize(R,T),c!==null&&c.setSize(R,T);for(let E=0;E<M.length;E++){let v=M[E];v.setSize&&v.setSize(R,T)}},this.setEffects=function(R){M=R,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,E=o.height;M.length>0&&a===null&&(a=new en(T,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new en(T,E,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let v=i===!0&&M.some(I=>I.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new Yn(T,E),r===!0&&(l.format=Zn,l.type=Ri)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(T,E),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,T){if(m||R.toneMapping===Dn&&M.length===0)return!1;if(_=T,T!==null){let E=T.width,v=T.height;(o.width!==E||o.height!==v)&&this.setSize(E,v)}return y===!1&&R.setRenderTarget(o),g=R.toneMapping,R.toneMapping=Dn,!0},this.hasRenderPass=function(){return y},this.end=function(R,T){R.toneMapping=g,m=!0;let E=o,v=a;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(R,v,E,T),C.needsSwap!==!1&&(E=v,v=v===a?c:a))}if(u!==R.outputColorSpace||x!==R.toneMapping){u=R.outputColorSpace,x=R.toneMapping,p.defines={},Ke.getTransfer(u)===it&&(p.defines.SRGB_TRANSFER="");let I=i0[x];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=E.texture,R.setRenderTarget(_),R.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Oh=new Zt,Gh=new Yn(1,1),zh=new Ds(1),kh=new bs,Vh=new Gr,Wh=new Ls,yh=[],_h=[],Eh=new Float32Array(16),Mh=new Float32Array(9),vh=new Float32Array(4);function cs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=yh[i];if(r===void 0&&(r=new Float32Array(i),yh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Pt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qo(s,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function r0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function o0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Pt(t,e)}}function a0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Pt(t,e)}}function l0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Pt(t,e)}}function c0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;vh.set(n),s.uniformMatrix2fv(this.addr,!1,vh),Pt(t,n)}}function h0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Mh.set(n),s.uniformMatrix3fv(this.addr,!1,Mh),Pt(t,n)}}function d0(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Eh.set(n),s.uniformMatrix4fv(this.addr,!1,Eh),Pt(t,n)}}function u0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function f0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Pt(t,e)}}function p0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Pt(t,e)}}function m0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Pt(t,e)}}function g0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function x0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Pt(t,e)}}function y0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Pt(t,e)}}function _0(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Pt(t,e)}}function jo(s){return s.version===0&&(s.compareFunction=al,s.needsUpdate=!0),s}function E0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jo(Gh):r=Oh,t.setTexture2D(e||r,i)}function M0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Vh,i)}function v0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jo(zh):r=Wh,t.setTextureCube(e||r,i)}function w0(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||kh,i)}function S0(s){switch(s){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return u0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return w0}}function T0(s,e){s.uniform1fv(this.addr,e)}function b0(s,e){let t=cs(e,this.size,2);s.uniform2fv(this.addr,t)}function R0(s,e){let t=cs(e,this.size,3);s.uniform3fv(this.addr,t)}function A0(s,e){let t=cs(e,this.size,4);s.uniform4fv(this.addr,t)}function C0(s,e){let t=cs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function P0(s,e){let t=cs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function I0(s,e){let t=cs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function L0(s,e){s.uniform1iv(this.addr,e)}function D0(s,e){s.uniform2iv(this.addr,e)}function H0(s,e){s.uniform3iv(this.addr,e)}function N0(s,e){s.uniform4iv(this.addr,e)}function U0(s,e){s.uniform1uiv(this.addr,e)}function F0(s,e){s.uniform2uiv(this.addr,e)}function B0(s,e){s.uniform3uiv(this.addr,e)}function O0(s,e){s.uniform4uiv(this.addr,e)}function G0(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=jo(Gh):o=Oh;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function z0(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Vh,r[o])}function k0(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=jo(zh):o=Wh;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function V0(s,e,t){let n=this.cache,i=e.length,r=Qo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||kh,r[o])}function W0(s){switch(s){case 5126:return T0;case 35664:return b0;case 35665:return R0;case 35666:return A0;case 35674:return C0;case 35675:return P0;case 35676:return I0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return H0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return B0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return V0}}var vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S0(t.type)}},wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W0(t.type)}},Sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function wh(s,e){s.seq.push(e),s.map[e.id]=e}function X0(s,e,t){let n=s.name,i=n.length;for(El.lastIndex=0;;){let r=El.exec(n),o=El.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wh(t,l===void 0?new vl(a,s,e):new wl(a,s,e));break}else{let p=t.map[a];p===void 0&&(p=new Sl(a),wh(t,p)),t=p}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);X0(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Sh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Y0=37297,q0=0;function Z0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Th=new Oe;function $0(s){Ke._getMatrix(Th,Ke.workingColorSpace,s);let e=`mat3( ${Th.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case ws:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function bh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Z0(s.getShaderSource(e),a)}else return r}function J0(s,e){let t=$0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K0={[Xa]:"Linear",[Ya]:"Reinhard",[qa]:"Cineon",[Za]:"ACESFilmic",[Ja]:"AgX",[Ka]:"Neutral",[$a]:"Custom"};function Q0(s,e){let t=K0[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new W;function j0(){Ke.getLuminanceCoefficients(Jo);let s=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function em(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function tm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nm(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Js(s){return s!==""}function Rh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ah(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var im=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(s){return s.replace(im,sm)}function sm(s,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tl(t)}var rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(s){return s.replace(rm,om)}function om(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ph(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var am={[Ln]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function lm(s){return am[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cm={[os]:"ENVMAP_MODE_REFRACTION"};function hm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":cm[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dm={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[qc]:"ENVMAP_BLENDING_MIX",[Zc]:"ENVMAP_BLENDING_ADD"};function um(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dm[s.combine]||"ENVMAP_BLENDING_NONE"}function fm(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hm(t),p=um(t),d=em(t),f=tm(r),u=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Js).join(`
`),m.length>0&&(m+=`
`)):(x=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),m=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Q0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,J0("linearToOutputTexel",t.outputColorSpace),j0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),o=Tl(o),o=Rh(o,t),o=Ah(o,t),a=Tl(a),a=Rh(a,t),a=Ah(a,t),o=Ch(o),a=Ch(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,M=g+m+a,y=Sh(i,i.VERTEX_SHADER,_),R=Sh(i,i.FRAGMENT_SHADER,M);i.attachShader(u,y),i.attachShader(u,R),t.index0AttributeName!==void 0?i.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function T(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(u)||"",U=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(R)||"",L=N.trim(),P=U.trim(),V=O.trim(),q=!0,B=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,y,R);else{let A=bh(i,y,"vertex"),F=bh(i,R,"fragment");Fe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+A+`
`+F)}else L!==""?Ne("WebGLProgram: Program Info Log:",L):(P===""||V==="")&&(B=!1);B&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:P,prefix:x},fragmentShader:{log:V,prefix:m}})}i.deleteShader(y),i.deleteShader(R),E=new ls(i,u),v=nm(i,u)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(u,Y0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q0++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=R,this}var pm=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rl(e),t.set(e,n)),n}},Rl=class{constructor(e){this.id=pm++,this.code=e,this.usedTimes=0}};function mm(s){return s===hi||s===Ys||s===qs}function gm(s,e,t,n,i,r){let o=new Qi,a=new bl,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(E){return c.add(E),E===0?"uv":`uv${E}`}function u(E,v,I,C,N,U){let O=C.fog,L=N.geometry,P=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?C.environment:null,V=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,q=e.get(E.envMap||P,V),B=d[E.type],A=n.precision;E.precision!==null&&(A=n.getMaxPrecision(E.precision),A!==E.precision&&Ne("WebGLProgram.getParameters:",E.precision,"not supported, using",A,"instead."));let F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,z=F!==void 0?F.length:0,ee=0;L.morphAttributes.position!==void 0&&(ee=1),L.morphAttributes.normal!==void 0&&(ee=2),L.morphAttributes.color!==void 0&&(ee=3);let xe,Z,oe,Me;if(B){let _e=Nn[B];xe=_e.vertexShader,Z=_e.fragmentShader}else{xe=E.vertexShader,Z=E.fragmentShader;let _e=a.getVertexShaderStage(E),at=a.getFragmentShaderStage(E);a.update(E,_e,at),oe=_e.id,Me=at.id}let Ce=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Ue=!!E.map,ot=!!E.matcap,ct=!!q,Ze=ct&&q.isPMREMTexture===!0,Ut=!!E.aoMap,Rt=!!E.lightMap,Yt=!!E.bumpMap&&E.wireframe===!1,xt=!!E.normalMap,vn=!!E.displacementMap,It=!!E.emissiveMap,nn=!!E.metalnessMap,sn=!!E.roughnessMap,rn=E.anisotropy>0,Y=E.clearcoat>0,on=E.diffuseRoughness>0,ft=E.dispersion>0,pt=E.retroreflectivity>0,ye=E.iridescence>0,At=E.sheen>0,He=E.transmission>0,Ge=rn&&!!E.anisotropyMap,D=Y&&!!E.clearcoatMap,S=Y&&!!E.clearcoatNormalMap,J=Y&&!!E.clearcoatRoughnessMap,ae=on&&!!E.diffuseRoughnessMap,re=ye&&!!E.iridescenceMap,he=ye&&!!E.iridescenceThicknessMap,me=At&&!!E.sheenColorMap,ne=At&&!!E.sheenRoughnessMap,ie=!!E.specularMap,ue=!!E.specularColorMap,G=!!E.specularIntensityMap,se=He&&!!E.transmissionMap,te=He&&!!E.thicknessMap,fe=!!E.gradientMap,ce=!!E.alphaMap,de=E.alphaTest>0,Pe=!!E.alphaHash,Xe=!!E.extensions,le=Dn;E.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(le=s.toneMapping);let Le=Ze?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,We={shaderID:B,shaderType:E.type,shaderName:E.name,vertexShader:xe,fragmentShader:Z,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:Me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:A,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:Ce===null?s.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Ue,matcap:ot,envMap:ct,envMapMode:ct&&q.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Le.length-1:null,envMapSize:Ze?Le[0].width:null,aoMap:Ut,lightMap:Rt,bumpMap:Yt,normalMap:xt,displacementMap:vn,emissiveMap:It,normalMapObjectSpace:xt&&E.normalMapType===Kc,normalMapTangentSpace:xt&&E.normalMapType===Zo,packedNormalMap:xt&&E.normalMapType===Zo&&mm(E.normalMap.format),metalnessMap:nn,roughnessMap:sn,anisotropy:rn,anisotropyMap:Ge,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:on,diffuseRoughnessMap:ae,dispersion:ft,retroreflection:pt,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:he,sheen:At,sheenColorMap:me,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ue,specularIntensityMap:G,transmission:He,transmissionMap:se,thicknessMap:te,gradientMap:fe,opaque:E.transparent===!1&&E.blending===rs&&E.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:Pe,combine:E.combine,mapUv:Ue&&f(E.map.channel),aoMapUv:Ut&&f(E.aoMap.channel),lightMapUv:Rt&&f(E.lightMap.channel),bumpMapUv:Yt&&f(E.bumpMap.channel),normalMapUv:xt&&f(E.normalMap.channel),displacementMapUv:vn&&f(E.displacementMap.channel),emissiveMapUv:It&&f(E.emissiveMap.channel),metalnessMapUv:nn&&f(E.metalnessMap.channel),roughnessMapUv:sn&&f(E.roughnessMap.channel),anisotropyMapUv:Ge&&f(E.anisotropyMap.channel),clearcoatMapUv:D&&f(E.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(E.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(E.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(E.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(E.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(E.sheenRoughnessMap.channel),specularMapUv:ie&&f(E.specularMap.channel),specularColorMapUv:ue&&f(E.specularColorMap.channel),specularIntensityMapUv:G&&f(E.specularIntensityMap.channel),transmissionMapUv:se&&f(E.transmissionMap.channel),thicknessMapUv:te&&f(E.thicknessMap.channel),alphaMapUv:ce&&f(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xt||rn),vertexNormals:!!L.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ue||ce),fog:!!O,useFog:E.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||L.attributes.normal===void 0&&xt===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ee,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:U.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ue&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===it,decodeVideoTextureEmissive:It&&E.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(E.emissiveMap.colorSpace)===it,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Et,flipSided:E.side===Xt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xe&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&E.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function x(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)v.push(I),v.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(m(v,E),g(v,E),v.push(s.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function m(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapPMREM),E.push(v.envMapMaxLod),E.push(v.envMapSize),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.diffuseRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.numSunLights),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numSunLightShadows),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.numLightProbeGrids),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function g(E,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),E.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),E.push(o.mask)}function _(E){let v=d[E.type],I;if(v){let C=Nn[v];I=dh.clone(C.uniforms)}else I=E.uniforms;return I}function M(E,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new fm(s,v,E,i),l.push(I),h.set(v,I)),I}function y(E){if(--E.usedTimes===0){let v=l.indexOf(E);l[v]=l[l.length-1],l.pop(),h.delete(E.cacheKey),E.destroy()}}function R(E){a.remove(E)}function T(){a.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:R,programs:l,dispose:T}}function xm(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ym(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ih(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lh(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,u,x,m,g){let _=s[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:u,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=u,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),e++,_}function c(d,f,u,x,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(d,f,u,x,m,g);u.transmission>0?n.push(M):u.transparent===!0?i.push(M):t.push(M)}function l(d,f,u,x,m,g){let _=a(d,f,u,x,m,g);u.transmission>0?n.unshift(_):u.transparent===!0?i.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||ym),n.length>1&&n.sort(f||Ih),i.length>1&&i.sort(f||Ih)}function p(){for(let d=e,f=s.length;d<f;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:p,sort:h}}function _m(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Lh,s.set(n,[o])):i>=r.length?(o=new Lh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Em(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ie};break;case"SpotLight":t={position:new W,direction:new W,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function Mm(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var vm=0;function wm(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sm(s){let e=new Em,t=Mm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let i=new W,r=new st,o=new st;function a(l){let h=0,p=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,u=0,x=0,m=0,g=0,_=0,M=0,y=0,R=0,T=0,E=0,v=0,I=0,C=0;l.sort(wm);for(let U=0,O=l.length;U<O;U++){let L=l[U],P=L.color,V=L.intensity,q=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hi?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=P.r*V,p+=P.g*V,d+=P.b*V;else if(L.isLightProbe){for(let A=0;A<9;A++)n.probe[A].addScaledVector(L.sh.coefficients[A],V);C++}else if(L.isSunLight){let A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,z=t.get(L);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[u]=z,n.sunShadowMap[u]=B;let ee=F.getViewportCount();for(let xe=0;xe<ee;xe++)n.sunShadowMatrix[x+xe]=F.getMatrix(xe),n.sunShadowCascade[x+xe]=F._cascadeData[xe];x+=ee,u++}n.sun[f]=A,f++}else if(L.isDirectionalLight){let A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let F=L.shadow,z=t.get(L);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=A,m++}else if(L.isSpotLight){let A=e.get(L);A.position.setFromMatrixPosition(L.matrixWorld),A.color.copy(P).multiplyScalar(V),A.distance=q,A.coneCos=Math.cos(L.angle),A.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),A.decay=L.decay,n.spot[_]=A;let F=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,F.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[_]=F.matrix,L.castShadow){let z=t.get(L);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=B,E++}_++}else if(L.isRectAreaLight){let A=e.get(L);A.color.copy(P).multiplyScalar(V),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=A,M++}else if(L.isPointLight){let A=e.get(L);if(A.color.copy(L.color).multiplyScalar(L.intensity),A.distance=L.distance,A.decay=L.decay,L.castShadow){let F=L.shadow,z=t.get(L);z.shadowIntensity=F.intensity,z.shadowBias=F.bias,z.shadowNormalBias=F.normalBias,z.shadowRadius=F.radius,z.shadowMapSize=F.mapSize,z.shadowCameraNear=F.camera.near,z.shadowCameraFar=F.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=A,g++}else if(L.isHemisphereLight){let A=e.get(L);A.skyColor.copy(L.color).multiplyScalar(V),A.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[y]=A,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==M||N.hemiLength!==y||N.numSunShadows!==u||N.numDirectionalShadows!==R||N.numPointShadows!==T||N.numSpotShadows!==E||N.numSpotMaps!==v||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=_,N.rectAreaLength=M,N.hemiLength=y,N.numSunShadows=u,N.numDirectionalShadows=R,N.numPointShadows=T,N.numSpotShadows=E,N.numSpotMaps=v,N.numLightProbes=C,n.version=vm++)}function c(l,h){let p=0,d=0,f=0,u=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let y=l[_];if(y.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),p++}else if(y.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),d++}else if(y.isSpotLight){let R=n.spot[u];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(g),u++}else if(y.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Dh(s){let e=new Sm(s),t=[],n=[],i=[];function r(p){h.camera=p,t.length=0,n.length=0,i.length=0}function o(p){p.isLightProbeGrid?i.push(p):t.push(p)}function a(p){n.push(p)}function c(){e.setup(t),i.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Tm(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Dh(s),e.set(i,[a])):r>=o.length?(a=new Dh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rm=`uniform sampler2D shadow_pass;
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
}`,Am=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Cm=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Hh=new st,$s=new W,Ml=new W;function Pm(s,e,t){let n=new si,i=new ke,r=new ke,o=new mt,a=new Yr,c=new qr,l={},h=t.maxTextureSize,p={[ci]:Xt,[Xt]:ci,[Et]:Et},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:bm,fragmentShader:Rm}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let u=new Tt;u.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new w(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let g=this.type;this.render=function(T,E,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ac&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ln);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Si),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=g!==this.type;O&&E.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=T.length;L<P;L++){let V=T[L],q=V.shadow;if(q===void 0){Ne("WebGLShadowMap:",V,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let B=q.getFrameExtents();i.multiply(B),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/B.x),i.x=r.x*B.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/B.y),i.y=r.y*B.y,q.mapSize.y=r.y));let A=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=A,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ss){if(V.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new en(i.x,i.y,{format:hi,type:_n,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),q.map.texture.name=V.name+".shadowMap",q.map.depthTexture=new Yn(i.x,i.y,fn),q.map.depthTexture.name=V.name+".shadowMapDepth",q.map.depthTexture.format=Vn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt}else V.isPointLight?(q.map=new Ks(i.x),q.map.depthTexture=new Ds(i.x,yn)):(q.map=new en(i.x,i.y),q.map.depthTexture=new Yn(i.x,i.y,yn)),q.map.depthTexture.name=V.name+".shadowMap",q.map.depthTexture.format=Vn,this.type===Ln?(q.map.depthTexture.compareFunction=A?ol:rl,q.map.depthTexture.minFilter=Wt,q.map.depthTexture.magFilter=Wt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Nt,q.map.depthTexture.magFilter=Nt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==i.x||q.map.height!==i.y)&&q.map.setSize(i.x,i.y);let F=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();V.isPointLight!==!0&&q.updateMatrices(V,v);let z=q.camera.layers.mask&4294967294?q.camera.layers:v.layers;for(let ee=0;ee<F;ee++){let xe=q.getCamera(ee);if(V.isPointLight){let Z=q.camera,oe=q.matrix,Me=V.distance||Z.far;Me!==Z.far&&(Z.far=Me,Z.updateProjectionMatrix()),$s.setFromMatrixPosition(V.matrixWorld),Z.position.copy($s),Ml.copy(Z.position),Ml.add(Am[ee]),Z.up.copy(Cm[ee]),Z.lookAt(Ml),Z.updateMatrixWorld(),oe.makeTranslation(-$s.x,-$s.y,-$s.z),Hh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Hh,Z.coordinateSystem,Z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,ee),s.clear();else{ee===0&&(s.setRenderTarget(q.map),s.clear());let Z=q.getViewport(ee);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}n=q.getFrustum(ee),y(E,v,xe,V,z,this.type)}q.isPointLightShadow!==!0&&this.type===ss&&_(q,v),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,C,N)};function _(T,E){let v=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new en(i.x,i.y,{format:hi,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,v,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,v,f,x,null)}function M(T,E,v,I){let C=null,N=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)C=N;else if(C=v.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=C.uuid,O=E.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let P=L[O];P===void 0&&(P=C.clone(),L[O]=P,E.addEventListener("dispose",R)),C=P}if(C.visible=E.visible,C.wireframe=E.wireframe,I===ss?C.side=E.shadowSide!==null?E.shadowSide:E.side:C.side=E.shadowSide!==null?E.shadowSide:p[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=v}return C}function y(T,E,v,I,C,N){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===ss)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);let L=e.update(T),P=T.material;if(Array.isArray(P)){let V=L.groups;for(let q=0,B=V.length;q<B;q++){let A=V[q],F=P[A.materialIndex];if(F&&F.visible){let z=M(T,F,I,N);T.onBeforeShadow(s,T,E,v,L,z,A),s.renderBufferDirect(v,null,L,z,T,A),T.onAfterShadow(s,T,E,v,L,z,A)}}}else if(P.visible){let V=M(T,P,I,N);T.onBeforeShadow(s,T,E,v,L,V,null),s.renderBufferDirect(v,null,L,V,T,null),T.onAfterShadow(s,T,E,v,L,V,null)}}let O=T.children;for(let L=0,P=O.length;L<P;L++)y(O[L],E,v,I,C,N)}function R(T){T.target.removeEventListener("dispose",R);for(let v in l){let I=l[v],C=T.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Im(s,e){function t(){let G=!1,se=new mt,te=null,fe=new mt(0,0,0,0);return{setMask:function(ce){te!==ce&&!G&&(s.colorMask(ce,ce,ce,ce),te=ce)},setLocked:function(ce){G=ce},setClear:function(ce,de,Pe,Xe,le){le===!0&&(ce*=Xe,de*=Xe,Pe*=Xe),se.set(ce,de,Pe,Xe),fe.equals(se)===!1&&(s.clearColor(ce,de,Pe,Xe),fe.copy(se))},reset:function(){G=!1,te=null,fe.set(-1,0,0,0)}}}function n(){let G=!1,se=!1,te=null,fe=null,ce=null;return{setReversed:function(de){if(se!==de){let Pe=e.get("EXT_clip_control");de?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),se=de;let Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return se},setTest:function(de){de?ve(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(de){te!==de&&!G&&(s.depthMask(de),te=de)},setFunc:function(de){if(se&&(de=lh[de]),fe!==de){switch(de){case Ar:s.depthFunc(s.NEVER);break;case Cr:s.depthFunc(s.ALWAYS);break;case Pr:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case Ir:s.depthFunc(s.EQUAL);break;case Lr:s.depthFunc(s.GEQUAL);break;case Dr:s.depthFunc(s.GREATER);break;case Hr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}fe=de}},setLocked:function(de){G=de},setClear:function(de){ce!==de&&(ce=de,se&&(de=1-de),s.clearDepth(de))},reset:function(){G=!1,te=null,fe=null,ce=null,se=!1}}}function i(){let G=!1,se=null,te=null,fe=null,ce=null,de=null,Pe=null,Xe=null,le=null;return{setTest:function(Le){G||(Le?ve(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(Le){se!==Le&&!G&&(s.stencilMask(Le),se=Le)},setFunc:function(Le,We,_e){(te!==Le||fe!==We||ce!==_e)&&(s.stencilFunc(Le,We,_e),te=Le,fe=We,ce=_e)},setOp:function(Le,We,_e){(de!==Le||Pe!==We||Xe!==_e)&&(s.stencilOp(Le,We,_e),de=Le,Pe=We,Xe=_e)},setLocked:function(Le){G=Le},setClear:function(Le){le!==Le&&(s.clearStencil(Le),le=Le)},reset:function(){G=!1,se=null,te=null,fe=null,ce=null,de=null,Pe=null,Xe=null,le=null}}}let r=new t,o=new n,a=new i,c={},l=new WeakMap,h={},p={},d={},f=new WeakMap,u=[],x=null,m=!1,g=null,_=null,M=null,y=null,R=null,T=null,E=null,v=new Ie(0,0,0),I=0,C=!1,N=null,U=null,O=null,L=null,P=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,B=0,A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(A)[1]),q=B>=1):A.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),q=B>=2);let F=null,z={},ee=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),Z=new mt().fromArray(ee),oe=new mt().fromArray(xe);function Me(G,se,te,fe){let ce=new Uint8Array(4),de=s.createTexture();s.bindTexture(G,de),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<te;Pe++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,fe,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(se+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return de}let Ce={};Ce[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),Ce[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ce[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),o.setFunc(Zi),Yt(!1),xt(Ba),ve(s.CULL_FACE),Ut(Si);function ve(G){h[G]!==!0&&(s.enable(G),h[G]=!0)}function Ve(G){h[G]!==!1&&(s.disable(G),h[G]=!1)}function Mt(G,se){return d[G]!==se?(s.bindFramebuffer(G,se),d[G]=se,G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=se),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Ue(G,se){let te=u,fe=!1;if(G){te=f.get(se),te===void 0&&(te=[],f.set(se,te));let ce=G.textures;if(te.length!==ce.length||te[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Pe=ce.length;de<Pe;de++)te[de]=s.COLOR_ATTACHMENT0+de;te.length=ce.length,fe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,fe=!0);fe&&s.drawBuffers(te)}function ot(G){return x!==G?(s.useProgram(G),x=G,!0):!1}let ct={[Ti]:s.FUNC_ADD,[Pc]:s.FUNC_SUBTRACT,[Ic]:s.FUNC_REVERSE_SUBTRACT};ct[Lc]=s.MIN,ct[Dc]=s.MAX;let Ze={[Hc]:s.ZERO,[Nc]:s.ONE,[Uc]:s.SRC_COLOR,[ka]:s.SRC_ALPHA,[kc]:s.SRC_ALPHA_SATURATE,[Gc]:s.DST_COLOR,[Bc]:s.DST_ALPHA,[Fc]:s.ONE_MINUS_SRC_COLOR,[Va]:s.ONE_MINUS_SRC_ALPHA,[zc]:s.ONE_MINUS_DST_COLOR,[Oc]:s.ONE_MINUS_DST_ALPHA,[Vc]:s.CONSTANT_COLOR,[Wc]:s.ONE_MINUS_CONSTANT_COLOR,[Xc]:s.CONSTANT_ALPHA,[Yc]:s.ONE_MINUS_CONSTANT_ALPHA};function Ut(G,se,te,fe,ce,de,Pe,Xe,le,Le){if(G===Si){m===!0&&(Ve(s.BLEND),m=!1);return}if(m===!1&&(ve(s.BLEND),m=!0),G!==Cc){if(G!==g||Le!==C){if((_!==Ti||R!==Ti)&&(s.blendEquation(s.FUNC_ADD),_=Ti,R=Ti),Le)switch(G){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFunc(s.ONE,s.ONE);break;case Ga:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case za:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Fe("WebGLState: Invalid blending: ",G);break}else switch(G){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ga:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case za:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",G);break}M=null,y=null,T=null,E=null,v.set(0,0,0),I=0,g=G,C=Le}return}ce=ce||se,de=de||te,Pe=Pe||fe,(se!==_||ce!==R)&&(s.blendEquationSeparate(ct[se],ct[ce]),_=se,R=ce),(te!==M||fe!==y||de!==T||Pe!==E)&&(s.blendFuncSeparate(Ze[te],Ze[fe],Ze[de],Ze[Pe]),M=te,y=fe,T=de,E=Pe),(Xe.equals(v)===!1||le!==I)&&(s.blendColor(Xe.r,Xe.g,Xe.b,le),v.copy(Xe),I=le),g=G,C=!1}function Rt(G,se){G.side===Et?Ve(s.CULL_FACE):ve(s.CULL_FACE);let te=G.side===Xt;se&&(te=!te),Yt(te),G.blending===rs&&G.transparent===!1?Ut(Si):Ut(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let fe=G.stencilWrite;a.setTest(fe),fe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),It(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){N!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),N=G)}function xt(G){G!==bc?(ve(s.CULL_FACE),G!==U&&(G===Ba?s.cullFace(s.BACK):G===Rc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),U=G}function vn(G){G!==O&&(q&&s.lineWidth(G),O=G)}function It(G,se,te){G?(ve(s.POLYGON_OFFSET_FILL),(L!==se||P!==te)&&(L=se,P=te,o.getReversed()&&(se=-se,te=-te),s.polygonOffset(se,te))):Ve(s.POLYGON_OFFSET_FILL)}function nn(G){G?ve(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function sn(G){G===void 0&&(G=s.TEXTURE0+V-1),F!==G&&(s.activeTexture(G),F=G)}function rn(G,se,te){te===void 0&&(F===null?te=s.TEXTURE0+V-1:te=F);let fe=z[te];fe===void 0&&(fe={type:void 0,texture:void 0},z[te]=fe),(fe.type!==G||fe.texture!==se)&&(F!==te&&(s.activeTexture(te),F=te),s.bindTexture(G,se||Ce[G]),fe.type=G,fe.texture=se)}function Y(){let G=z[F];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function on(){try{s.compressedTexImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ft(){try{s.compressedTexImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function pt(){try{s.texSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ye(){try{s.texSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function At(){try{s.compressedTexSubImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function He(){try{s.compressedTexSubImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function Ge(){try{s.texStorage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function D(){try{s.texStorage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function S(){try{s.texImage2D(...arguments)}catch(G){Fe("WebGLState:",G)}}function J(){try{s.texImage3D(...arguments)}catch(G){Fe("WebGLState:",G)}}function ae(G){return p[G]!==void 0?p[G]:s.getParameter(G)}function re(G,se){p[G]!==se&&(s.pixelStorei(G,se),p[G]=se)}function he(G){Z.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function me(G){oe.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),oe.copy(G))}function ne(G,se){let te=l.get(se);te===void 0&&(te=new WeakMap,l.set(se,te));let fe=te.get(G);fe===void 0&&(fe=s.getUniformBlockIndex(se,G.name),s.uniformBlockBinding(se,fe,fe),te.set(G,fe))}function ie(G,se,te){let ce=l.get(se).get(G);c[ce]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,ce,te),c[ce]=te)}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},p={},F=null,z={},d={},c={},f=new WeakMap,u=[],x=null,m=!1,g=null,_=null,M=null,y=null,R=null,T=null,E=null,v=new Ie(0,0,0),I=0,C=!1,N=null,U=null,O=null,L=null,P=null,Z.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ve,bindFramebuffer:Mt,drawBuffers:Ue,useProgram:ot,setBlending:Ut,setMaterial:Rt,setFlipSided:Yt,setCullFace:xt,setLineWidth:vn,setPolygonOffset:It,setScissorTest:nn,activeTexture:sn,bindTexture:rn,unbindTexture:Y,compressedTexImage2D:on,compressedTexImage3D:ft,texImage2D:S,texImage3D:J,pixelStorei:re,getParameter:ae,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Ge,texStorage3D:D,texSubImage2D:pt,texSubImage3D:ye,compressedTexSubImage2D:At,compressedTexSubImage3D:He,scissor:he,viewport:me,reset:ue}}function Lm(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,p=new Set,d,f=new WeakMap,u=new Set,x=new FinalizationRegistry(D=>u.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return m?new OffscreenCanvas(D,S):Ss("canvas")}function _(D,S,J){let ae=1,re=Ge(D);if((re.width>J||re.height>J)&&(ae=J/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let he=Math.floor(ae*re.width),me=Math.floor(ae*re.height);d===void 0&&(d=g(he,me));let ne=S?g(he,me):d;return ne.width=he,ne.height=me,ne.getContext("2d").drawImage(D,0,0,he,me),Ne("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+he+"x"+me+")."),ne}else return"data"in D&&Ne("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(D,S,J,ae,re,he=!1){if(D!==null){if(s[D]!==void 0)return s[D];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===s.RED&&(J===s.FLOAT&&(ne=s.R32F),J===s.HALF_FLOAT&&(ne=s.R16F),J===s.UNSIGNED_BYTE&&(ne=s.R8),J===s.UNSIGNED_SHORT&&me&&(ne=me.R16_EXT),J===s.SHORT&&me&&(ne=me.R16_SNORM_EXT)),S===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ne=s.R8UI),J===s.UNSIGNED_SHORT&&(ne=s.R16UI),J===s.UNSIGNED_INT&&(ne=s.R32UI),J===s.BYTE&&(ne=s.R8I),J===s.SHORT&&(ne=s.R16I),J===s.INT&&(ne=s.R32I)),S===s.RG&&(J===s.FLOAT&&(ne=s.RG32F),J===s.HALF_FLOAT&&(ne=s.RG16F),J===s.UNSIGNED_BYTE&&(ne=s.RG8),J===s.UNSIGNED_SHORT&&me&&(ne=me.RG16_EXT),J===s.SHORT&&me&&(ne=me.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ne=s.RG8UI),J===s.UNSIGNED_SHORT&&(ne=s.RG16UI),J===s.UNSIGNED_INT&&(ne=s.RG32UI),J===s.BYTE&&(ne=s.RG8I),J===s.SHORT&&(ne=s.RG16I),J===s.INT&&(ne=s.RG32I)),S===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),J===s.UNSIGNED_INT&&(ne=s.RGB32UI),J===s.BYTE&&(ne=s.RGB8I),J===s.SHORT&&(ne=s.RGB16I),J===s.INT&&(ne=s.RGB32I)),S===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),J===s.UNSIGNED_INT&&(ne=s.RGBA32UI),J===s.BYTE&&(ne=s.RGBA8I),J===s.SHORT&&(ne=s.RGBA16I),J===s.INT&&(ne=s.RGBA32I)),S===s.RGB&&(J===s.UNSIGNED_SHORT&&me&&(ne=me.RGB16_EXT),J===s.SHORT&&me&&(ne=me.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ne=s.R11F_G11F_B10F)),S===s.RGBA){let ie=he?ws:Ke.getTransfer(re);J===s.FLOAT&&(ne=s.RGBA32F),J===s.HALF_FLOAT&&(ne=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ne=ie===it?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&me&&(ne=me.RGBA16_EXT),J===s.SHORT&&me&&(ne=me.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function E(D,S){let J;return D?S===null||S===yn||S===Ri?J=s.DEPTH24_STENCIL8:S===fn?J=s.DEPTH32F_STENCIL8:S===as&&(J=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yn||S===Ri?J=s.DEPTH_COMPONENT24:S===fn?J=s.DEPTH_COMPONENT32F:S===as&&(J=s.DEPTH_COMPONENT16),J}function v(D,S){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Nt&&D.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function I(D){let S=new WeakRef(D);n.get(D).__ref=S,u.add(S),x.register(D,S,S)}function C(D){let S=n.get(D).__ref;S!==void 0&&(u.delete(S),x.unregister(S))}function N(D){O(D.target)}function U(D){L(D.target)}function O(D){D.removeEventListener("dispose",N),C(D),V(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&p.delete(D)}function L(D){D.removeEventListener("dispose",U),C(D),B(D)}function P(){for(let D of u){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):O(S))}u.clear(),p.clear()}function V(D){let S=n.get(D);if(S.__webglInit===void 0)return;let J=D.source,ae=f.get(J);if(ae){let re=ae[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&q(D),Object.keys(ae).length===0&&f.delete(J)}n.remove(D)}function q(D){let S=n.get(D);s.deleteTexture(S.__webglTexture);let J=D.source,ae=f.get(J);delete ae[S.__cacheKey],o.memory.textures--}function B(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&O(J),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let he=0;he<S.__webglFramebuffer[re].length;he++)s.deleteFramebuffer(S.__webglFramebuffer[re][he]);else s.deleteFramebuffer(S.__webglFramebuffer[re]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)s.deleteFramebuffer(S.__webglFramebuffer[re]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let re=0;re<S.__webglColorRenderbuffer.length;re++)S.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[re]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=D.textures;for(let re=0,he=ae.length;re<he;re++){let me=n.get(ae[re]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(ae[re])}n.remove(D)}let A=0;function F(){A=0}function z(){return A}function ee(D){A=D}function xe(){let D=A;return D>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),A+=1,D}function Z(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function oe(D,S){let J=n.get(D);if(D.isVideoTexture&&At(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let ae=D.image;if(ae===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(J,D,S);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+S)}function Me(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Rt(J,D,S);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+S)}function Ce(D,S){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Rt(J,D,S);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+S)}function ve(D,S){let J=n.get(D);if(D.version>0&&J.__version!==D.version){Yt(J,D,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+S)}let Ve={[Nr]:s.REPEAT,[Sn]:s.CLAMP_TO_EDGE,[Ur]:s.MIRRORED_REPEAT},Mt={[Nt]:s.NEAREST,[$c]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[co]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},Ue={[jc]:s.NEVER,[al]:s.ALWAYS,[eh]:s.LESS,[rl]:s.LEQUAL,[th]:s.EQUAL,[ol]:s.GEQUAL,[nh]:s.GREATER,[ih]:s.NOTEQUAL};function ot(D,S){if(S.type===fn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Wt||S.magFilter===co||S.magFilter===zs||S.magFilter===qn||S.minFilter===Wt||S.minFilter===co||S.minFilter===zs||S.minFilter===qn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Ve[S.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Ve[S.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Ve[S.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Mt[S.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Mt[S.minFilter]),S.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==zs&&S.minFilter!==qn||S.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(D,S){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",N),I(S));let ae=S.source,re=f.get(ae);re===void 0&&(re={},f.set(ae,re));let he=Z(S);if(he!==D.__cacheKey){re[he]===void 0&&(re[he]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),re[he].usedTimes++;let me=re[D.__cacheKey];me!==void 0&&(re[D.__cacheKey].usedTimes--,me.usedTimes===0&&q(S)),D.__cacheKey=he,D.__webglTexture=re[he].texture}return J}function Ze(D,S,J){return Math.floor(Math.floor(D/J)/S)}function Ut(D,S,J,ae){let he=D.updateRanges;if(he.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,J,ae,S.data);else{he.sort((G,se)=>G.start-se.start);let me=0;for(let G=1;G<he.length;G++){let se=he[me],te=he[G],fe=se.start+se.count,ce=Ze(te.start,S.width,4),de=Ze(se.start,S.width,4);te.start<=fe+1&&ce===de&&Ze(te.start+te.count-1,S.width,4)===ce?se.count=Math.max(se.count,te.start+te.count-se.start):(++me,he[me]=te)}he.length=me+1;let ne=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let G=0,se=he.length;G<se;G++){let te=he[G],fe=Math.floor(te.start/4),ce=Math.ceil(te.count/4),de=fe%S.width,Pe=Math.floor(fe/S.width),Xe=ce,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(s.TEXTURE_2D,0,de,Pe,Xe,le,J,ae,S.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ne),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function Rt(D,S,J){let ae=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=s.TEXTURE_3D);let re=ct(D,S),he=S.source;t.bindTexture(ae,D.__webglTexture,s.TEXTURE0+J);let me=n.get(he);if(he.version!==me.__version||re===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let le=Ke.getPrimaries(Ke.workingColorSpace),Le=S.colorSpace===$n?null:Ke.getPrimaries(S.colorSpace),We=S.colorSpace===$n||le===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=_(S.image,!1,i.maxTextureSize);ie=He(S,ie);let ue=r.convert(S.format,S.colorSpace),G=r.convert(S.type),se=T(S.internalFormat,ue,G,S.normalized,S.colorSpace,S.isVideoTexture);ot(ae,S);let te,fe=S.mipmaps,ce=S.isVideoTexture!==!0,de=me.__version===void 0||re===!0,Pe=he.dataReady,Xe=v(S,ie);if(S.isDepthTexture)se=E(S.format===Zn,S.type),de&&(ce?t.texStorage2D(s.TEXTURE_2D,1,se,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,ue,G,null));else if(S.isDataTexture)if(fe.length>0){ce&&de&&t.texStorage2D(s.TEXTURE_2D,Xe,se,fe[0].width,fe[0].height);for(let le=0,Le=fe.length;le<Le;le++)te=fe[le],ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,ue,G,te.data):t.texImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,ue,G,te.data);S.generateMipmaps=!1}else ce?(de&&t.texStorage2D(s.TEXTURE_2D,Xe,se,ie.width,ie.height),Pe&&Ut(S,ie,ue,G)):t.texImage2D(s.TEXTURE_2D,0,se,ie.width,ie.height,0,ue,G,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ce&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,se,fe[0].width,fe[0].height,ie.depth);for(let le=0,Le=fe.length;le<Le;le++)if(te=fe[le],S.format!==En)if(ue!==null)if(ce){if(Pe)if(S.layerUpdates.size>0){let We=pl(te.width,te.height,S.format,S.type);for(let _e of S.layerUpdates){let at=te.data.subarray(_e*We/te.data.BYTES_PER_ELEMENT,(_e+1)*We/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,_e,te.width,te.height,1,ue,at)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ie.depth,ue,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,se,te.width,te.height,ie.depth,0,te.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Pe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,te.width,te.height,ie.depth,ue,G,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,se,te.width,te.height,ie.depth,0,ue,G,te.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ce&&de&&t.texStorage2D(s.TEXTURE_2D,Xe,se,fe[0].width,fe[0].height);for(let le=0,Le=fe.length;le<Le;le++)te=fe[le],S.format!==En?ue!==null?ce?Pe&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,ue,te.data):t.compressedTexImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,te.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,te.width,te.height,ue,G,te.data):t.texImage2D(s.TEXTURE_2D,le,se,te.width,te.height,0,ue,G,te.data)}else if(S.isDataArrayTexture)if(ce){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,se,ie.width,ie.height,ie.depth),Pe)if(S.layerUpdates.size>0){let le=pl(ie.width,ie.height,S.format,S.type);for(let Le of S.layerUpdates){let We=ie.data.subarray(Le*le/ie.data.BYTES_PER_ELEMENT,(Le+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,ie.width,ie.height,1,ue,G,We)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,G,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,ie.width,ie.height,ie.depth,0,ue,G,ie.data);else if(S.isData3DTexture)ce?(de&&t.texStorage3D(s.TEXTURE_3D,Xe,se,ie.width,ie.height,ie.depth),Pe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,G,ie.data)):t.texImage3D(s.TEXTURE_3D,0,se,ie.width,ie.height,ie.depth,0,ue,G,ie.data);else if(S.isFramebufferTexture){if(de)if(ce)t.texStorage2D(s.TEXTURE_2D,Xe,se,ie.width,ie.height);else{let le=ie.width,Le=ie.height;for(let We=0;We<Xe;We++)t.texImage2D(s.TEXTURE_2D,We,se,le,Le,0,ue,G,null),le>>=1,Le>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ie.parentNode!==le){le.appendChild(ie),p.add(S),le.onpaint=Le=>{let We=Le.changedElements;for(let _e of p)We.includes(_e.image)&&(_e.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{let We=s.RGBA,_e=s.RGBA,at=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,We,_e,at,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&de){let le=Ge(fe[0]);t.texStorage2D(s.TEXTURE_2D,Xe,se,le.width,le.height)}for(let le=0,Le=fe.length;le<Le;le++)te=fe[le],ce?Pe&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,ue,G,te):t.texImage2D(s.TEXTURE_2D,le,se,ue,G,te);S.generateMipmaps=!1}else if(ce){if(de){let le=Ge(ie);t.texStorage2D(s.TEXTURE_2D,Xe,se,le.width,le.height)}Pe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,G,ie)}else t.texImage2D(s.TEXTURE_2D,0,se,ue,G,ie);M(S)&&S.mipmapsAutoUpdate===!0&&y(ae),me.__version=he.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Yt(D,S,J){if(S.image.length!==6)return;let ae=ct(D,S),re=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);let he=n.get(re);if(re.version!==he.__version||ae===!0){t.activeTexture(s.TEXTURE0+J);let me=Ke.getPrimaries(Ke.workingColorSpace),ne=S.colorSpace===$n?null:Ke.getPrimaries(S.colorSpace),ie=S.colorSpace===$n||me===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ue=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,se=[];for(let _e=0;_e<6;_e++)!ue&&!G?se[_e]=_(S.image[_e],!0,i.maxCubemapSize):se[_e]=G?S.image[_e].image:S.image[_e],se[_e]=He(S,se[_e]);let te=se[0],fe=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),de=T(S.internalFormat,fe,ce,S.normalized,S.colorSpace),Pe=S.isVideoTexture!==!0,Xe=he.__version===void 0||ae===!0,le=re.dataReady,Le=v(S,te);ot(s.TEXTURE_CUBE_MAP,S);let We;if(S.isDepthTexture){if(de=E(S.format===Zn,S.type),Xe)if(Pe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,te.width,te.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,te.width,te.height,0,fe,ce,null)}else if(ue){Pe&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,de,te.width,te.height);for(let _e=0;_e<6;_e++){We=se[_e].mipmaps;for(let at=0;at<We.length;at++){let Lt=We[at];S.format!==En?fe!==null?Pe?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Lt.width,Lt.height,fe,Lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,de,Lt.width,Lt.height,0,Lt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,0,0,Lt.width,Lt.height,fe,ce,Lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at,de,Lt.width,Lt.height,0,fe,ce,Lt.data)}}}else{if(We=S.mipmaps,Pe&&Xe){We.length>0&&Le++;let _e=Ge(se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,de,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(G){Pe?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,se[_e].width,se[_e].height,fe,ce,se[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,se[_e].width,se[_e].height,0,fe,ce,se[_e].data);for(let at=0;at<We.length;at++){let Jn=We[at].image[_e].image;Pe?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,Jn.width,Jn.height,fe,ce,Jn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,de,Jn.width,Jn.height,0,fe,ce,Jn.data)}}else{Pe?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ce,se[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,de,fe,ce,se[_e]);for(let at=0;at<We.length;at++){let Lt=We[at];Pe?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,0,0,fe,ce,Lt.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,at+1,de,fe,ce,Lt.image[_e])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),he.__version=re.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function xt(D,S,J,ae,re,he){let me=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),ie=T(J.internalFormat,me,ne,J.normalized,J.colorSpace),ue=n.get(S),G=n.get(J);if(G.__renderTarget=S,!ue.__hasExternalTextures){let se=Math.max(1,S.width>>he),te=Math.max(1,S.height>>he);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,he,ie,se,te,S.depth,0,me,ne,null):t.texImage2D(re,he,ie,se,te,0,me,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,re,G.__webglTexture,0,pt(S)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ae,re,G.__webglTexture,he),t.bindFramebuffer(s.FRAMEBUFFER,null)}function vn(D,S,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),S.depthBuffer){let ae=S.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,he=E(S.stencilBuffer,re),me=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(S),he,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(S),he,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,he,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,D)}else{let ae=S.textures;for(let re=0;re<ae.length;re++){let he=ae[re],me=r.convert(he.format,he.colorSpace),ne=r.convert(he.type),ie=T(he.internalFormat,me,ne,he.normalized,he.colorSpace);ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(S),ie,S.width,S.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(S),ie,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ie,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(D,S,J){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(S.depthTexture);re.__renderTarget=S;let he=ae?S.depthTexture.image[0]:S.depthTexture.image;(!re.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),ae?ve(S.depthTexture,0):oe(S.depthTexture,0);let me=re.__webglTexture,ne=pt(S),ie=ae?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,ue=S.depthTexture.format===Zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Vn)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,ie,me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ue,ie,me,0);else if(S.depthTexture.format===Zn)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,ie,me,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,ue,ie,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(D){let S=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ae=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ae}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let ae=0;ae<6;ae++)It(S.__webglFramebuffer[ae],D,ae);else D.texture.mipmaps.length>0?It(S.__webglFramebuffer[0],D,0):It(S.__webglFramebuffer,D,0);else if(J){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=s.createRenderbuffer(),vn(S.__webglDepthbuffer[ae],D,!1);else{let re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[ae];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,he)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),vn(S.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,he)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function sn(D,S,J){let ae=n.get(D);S!==void 0&&xt(ae.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&nn(D)}function rn(D){let S=D.texture,J=n.get(D),ae=n.get(S);D.addEventListener("dispose",U),I(D);let re=D.textures,he=D.isWebGLCubeRenderTarget===!0,me=re.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture()),ae.__version=S.version,o.memory.textures++),he){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let ie=0;ie<S.mipmaps.length;ie++)J.__webglFramebuffer[ne][ie]=s.createFramebuffer()}else J.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)J.__webglFramebuffer[ne]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(me)for(let ne=0,ie=re.length;ne<ie;ne++){let ue=n.get(re[ne]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){let ie=re[ne];J.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let ue=r.convert(ie.format,ie.colorSpace),G=r.convert(ie.type),se=T(ie.internalFormat,ue,G,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),te=pt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,se,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),vn(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){t.bindTexture(s.TEXTURE_CUBE_MAP,ae.__webglTexture),ot(s.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)xt(J.__webglFramebuffer[ne][ie],D,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else xt(J.__webglFramebuffer[ne],D,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ne=0,ie=re.length;ne<ie;ne++){let ue=re[ne],G=n.get(ue),se=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,G.__webglTexture),ot(se,ue),xt(J.__webglFramebuffer,D,ue,s.COLOR_ATTACHMENT0+ne,se,0),M(ue)&&y(se)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,ae.__webglTexture),ot(ne,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)xt(J.__webglFramebuffer[ie],D,S,s.COLOR_ATTACHMENT0,ne,ie);else xt(J.__webglFramebuffer,D,S,s.COLOR_ATTACHMENT0,ne,0);M(S)?y(ne):S.mipmaps.length>0&&s.texParameteri(ne,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&nn(D)}function Y(D){let S=D.textures;for(let J=0,ae=S.length;J<ae;J++){let re=S[J];if(M(re)&&re.mipmapsAutoUpdate===!0){let he=R(D),me=n.get(re).__webglTexture;t.bindTexture(he,me),y(he),t.unbindTexture()}}}let on=[];function ft(D){if(D.samples>0){if(ye(D)===!1){let S=D.textures,J=D.width,ae=D.height,re=s.COLOR_BUFFER_BIT,he=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(D),ne=S.length>1;if(ne)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let G=n.get(S[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,G,0)}s.blitFramebuffer(0,0,J,ae,0,0,J,ae,re,s.NEAREST),c===!0&&(on.length=0,on.push(s.COLOR_ATTACHMENT0+ue),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&on.push(he),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,me.__webglColorRenderbuffer[ue]);let G=n.get(S[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,G,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let S=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function pt(D){return Math.min(i.maxSamples,D.samples)}function ye(D){let S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(D){let S=o.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function He(D,S){let J=D.colorSpace,ae=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==vs&&J!==$n&&(Ke.getTransfer(J)===it?(ae!==En||re!==Jt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",J)),S}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=F,this.getTextureUnits=z,this.setTextureUnits=ee,this.setTexture2D=oe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=ve,this.rebindTextures=sn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ye,this.dispose=P}function Dm(s,e){function t(n,i=$n){let r,o=Ke.getTransfer(i);if(n===Jt)return s.UNSIGNED_BYTE;if(n===uo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ja)return s.BYTE;if(n===el)return s.SHORT;if(n===as)return s.UNSIGNED_SHORT;if(n===ho)return s.INT;if(n===yn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===_n)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===En)return s.RGBA;if(n===Vn)return s.DEPTH_COMPONENT;if(n===Zn)return s.DEPTH_STENCIL;if(n===po)return s.RED;if(n===mo)return s.RED_INTEGER;if(n===hi)return s.RG;if(n===go)return s.RG_INTEGER;if(n===xo)return s.RGBA_INTEGER;if(n===ks||n===Vs||n===Ws||n===Xs)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===_o||n===Eo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===wo||n===So||n===To||n===bo||n===Ys||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===wo)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ys)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Co||n===Po||n===Io||n===Lo||n===Do||n===Ho||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===Go||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Vo||n===Wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Yo||n===qs||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Hm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nm=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pn({vertexShader:Hm,fragmentShader:Nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new w(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Tn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,p=null,d=null,f=null,u=null,x=typeof XRWebGLBinding<"u",m=new Al,g={},_=t.getContextAttributes(),M=null,y=null,R=[],T=[],E=new ke,v=null,I=null,C=new _t;C.viewport=new mt;let N=new _t;N.viewport=new mt;let U=[C,N],O=new so,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=R[Z];return oe===void 0&&(oe=new ji,R[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=R[Z];return oe===void 0&&(oe=new ji,R[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=R[Z];return oe===void 0&&(oe=new ji,R[Z]=oe),oe.getHandSpace()};function V(Z){let oe=T.indexOf(Z.inputSource);if(oe===-1)return;let Me=R[oe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,l||o),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",B);for(let Z=0;Z<R.length;Z++){let oe=T[Z];oe!==null&&(T[Z]=null,R[Z].disconnect(oe))}L=null,P=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(M),f=null,d=null,p=null,i=null,y=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(E.width,E.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(i,t)),p},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",q),i.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?Zn:Vn,Ce=_.stencil?Ri:yn);let Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new en(d.textureWidth,d.textureHeight,{format:En,type:Jt,depthTexture:new Yn(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new en(f.framebufferWidth,f.framebufferHeight,{format:En,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let oe=0;oe<Z.removed.length;oe++){let Me=Z.removed[oe],Ce=T.indexOf(Me);Ce>=0&&(T[Ce]=null,R[Ce].disconnect(Me))}for(let oe=0;oe<Z.added.length;oe++){let Me=Z.added[oe],Ce=T.indexOf(Me);if(Ce===-1){for(let Ve=0;Ve<R.length;Ve++)if(Ve>=T.length){T.push(Me),Ce=Ve;break}else if(T[Ve]===null){T[Ve]=Me,Ce=Ve;break}if(Ce===-1)break}let ve=R[Ce];ve&&ve.connect(Me)}}function A(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let oe=Z.near,Me=Z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),O.near=N.near=C.near=oe,O.far=N.far=C.far=Me,(L!==O.near||P!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,P=O.far),O.layers.mask=Z.layers.mask|6,C.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Ce=Z.parent,ve=O.cameras;A(O,Ce);for(let Ve=0;Ve<ve.length;Ve++)A(ve[Ve],Ce);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),F(Z,O,Ce)};function F(Z,oe,Me){Me===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return g[Z]};let z=null;function ee(Z,oe){if(h=oe.getViewerPose(l||o),u=oe,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ce=!1;Me.length!==O.cameras.length&&(O.cameras.length=0,Ce=!0);for(let Ue=0;Ue<Me.length;Ue++){let ot=Me[Ue],ct=null;if(f!==null)ct=f.getViewport(ot);else{let Ut=p.getViewSubImage(d,ot);ct=Ut.viewport,Ue===0&&(e.setRenderTargetTextures(y,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(y))}let Ze=U[Ue];Ze===void 0&&(Ze=new _t,Ze.layers.enable(Ue),Ze.viewport=new mt,U[Ue]=Ze),Ze.matrix.fromArray(ot.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ot.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ct.x,ct.y,ct.width,ct.height),Ue===0&&(O.matrix.copy(Ze.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ce===!0&&O.cameras.push(Ze)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Ue=p.getDepthInformation(Me[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,i.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),p=n.getBinding();for(let Ue=0;Ue<Me.length;Ue++){let ot=Me[Ue].camera;if(ot){let ct=g[ot];ct||(ct=new Hs,g[ot]=ct);let Ze=p.getCameraImage(ot);ct.sourceTexture=Ze}}}}for(let Me=0;Me<R.length;Me++){let Ce=T[Me],ve=R[Me];Ce!==null&&ve!==void 0&&ve.update(Ce,oe,l||o)}z&&z(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),u=null}let xe=new Nh;xe.setAnimationLoop(ee),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}},Um=new st,Xh=new Oe;Xh.set(-1,0,0,0,1,0,0,0,1);function Fm(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,dl(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Um.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bm(s,e,t,n){let i={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function a(_,M){let y=i[_.id];y===void 0&&(u(_),y=c(_),i[_.id]=y,_.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(_,R);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=s.createBuffer(),y=_.__size,R=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,R),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function l(_){let M=i[_.id],y=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,E=y.length;T<E;T++){let v=y[T];if(Array.isArray(v))for(let I=0,C=v.length;I<C;I++)h(v[I],T,I,R);else h(v,T,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,y,R){if(d(_,M,y,R)===!0){let T=_.__offset,E=_.value;if(Array.isArray(E)){let v=0;for(let I=0;I<E.length;I++){let C=E[I],N=x(C,!0);p(C,_.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(E,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function p(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,R){let T=_.value,E=M+"_"+y;if(Array.isArray(T)){R[E]===void 0&&(R[E]=[]);let v=R[E],I=!1;for(let C=0;C<T.length;C++)f(T[C],v,C)===!0&&(I=!0);return I}return f(T,R,E)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let R=M[y];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function u(_){let M=_.uniforms,y=0,R=16;for(let E=0,v=M.length;E<v;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let C=0,N=I.length;C<N;C++){let U=I[C],O=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(M[E])||Array.isArray(U.value),P=y;for(let q=0,B=O.length;q<B;q++){let A=O[q],F=x(A,L),z=y%R,ee=z%F.boundary,xe=z+ee;y+=ee,xe!==0&&R-xe<F.storage&&(y+=R-xe),q===0&&(P=y),y+=F.storage}let V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((y-P)/Float32Array.BYTES_PER_ELEMENT),U.__offset=P}}let T=y%R;return T>0&&(y+=R-T),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:g}}var Om=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function Gm(){return Hn===null&&(Hn=new Cs(Om,16,16,hi,_n),Hn.name="DFG_LUT",Hn.minFilter=Wt,Hn.magFilter=Wt,Hn.wrapS=Sn,Hn.wrapT=Sn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var di=class{constructor(e={}){let{canvas:t=rh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jt}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let x=f,m=new Set([xo,go,mo]),g=new Set([Jt,yn,as,Ri,uo,fo]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},R=null,T=null,E=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,O=null,L=null,P=null;this._outputColorSpace=St;let V=0,q=0,B=null,A=-1,F=null,z=new mt,ee=new mt,xe=null,Z=new Ie(0),oe=0,Me=t.width,Ce=t.height,ve=1,Ve=null,Mt=null,Ue=new mt(0,0,Me,Ce),ot=new mt(0,0,Me,Ce),ct=!1,Ze=new si,Ut=new zr,Rt=!1,Yt=!1,xt=new st,vn=new W,It=new mt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function rn(){return B===null?ve:1}let Y=n;function on(b,k){return t.getContext(b,k)}let ft,pt,ye,At,He,Ge,D,S,J,ae,re,he,me,ne,ie,ue,G,se,te,fe,ce,de,Pe;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oo}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",_e,!1),Y===null){let k="webgl2";if(Y=on(k,b),Y===null)throw on(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(b){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Fe("WebGLRenderer: "+b.message),b}function Xe(){ft=new Kp(Y),ft.init(),ce=new Dm(Y,ft),pt=new Gp(Y,ft,e,ce),ye=new Im(Y,ft),pt.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),O=Y.createFramebuffer(),L=Y.createFramebuffer(),P=Y.createFramebuffer(),At=new e0(Y),He=new xm,Ge=new Lm(Y,ft,ye,He,pt,ce,At),D=new Jp(C),S=new tu(Y),de=new Bp(Y,S),J=new Qp(Y,S,At,de),ae=new n0(Y,J,S,de,At),se=new t0(Y,pt,Ge),ie=new zp(He),re=new gm(C,D,ft,pt,de,ie),he=new Fm(C,He),me=new _m,ne=new Tm(ft),G=new Fp(C,D,ye,ae,u,c),ue=new Pm(C,ae,pt),Pe=new Bm(Y,At,pt,ye),te=new Op(Y,ft,At),fe=new jp(Y,ft,At),At.programs=re.programs,C.capabilities=pt,C.extensions=ft,C.properties=He,C.renderLists=me,C.shadowMap=ue,C.state=ye,C.info=At}x!==Jt&&(I=new s0(x,t.width,t.height,a,i,r));let le=new Cl(C,Y);this.xr=le,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b!==void 0&&(ve=b,this.setSize(Me,Ce,!1))},this.getSize=function(b){return b.set(Me,Ce)},this.setSize=function(b,k,Q=!0){if(le.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=b,Ce=k,t.width=Math.floor(b*ve),t.height=Math.floor(k*ve),Q===!0&&(t.style.width=b+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Me*ve,Ce*ve).floor()},this.setDrawingBufferSize=function(b,k,Q){Me=b,Ce=k,ve=Q,t.width=Math.floor(b*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(x===Jt){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(Ue)},this.setViewport=function(b,k,Q,$){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,k,Q,$),ye.viewport(z.copy(Ue).multiplyScalar(rn()).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,k,Q,$){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,k,Q,$),ye.scissor(ee.copy(ot).multiplyScalar(rn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){ye.setScissorTest(ct=b)},this.setOpaqueSort=function(b){Ve=b},this.setTransparentSort=function(b){Mt=b},this.getClearColor=function(b){return b.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Q=!0){let $=0;if(b){let K=!1;if(B!==null){let ge=B.texture.format;K=m.has(ge)}if(K){let ge=B.texture.type,Te=g.has(ge),pe=G.getClearColor(),we=G.getClearAlpha(),Ae=pe.r,ze=pe.g,$e=pe.b;Te?(_[0]=Ae,_[1]=ze,_[2]=$e,_[3]=we,Y.clearBufferuiv(Y.COLOR,0,_)):(M[0]=Ae,M[1]=ze,M[2]=$e,M[3]=we,Y.clearBufferiv(Y.COLOR,0,M))}else $|=Y.COLOR_BUFFER_BIT}k&&($|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),G.dispose(),me.dispose(),ne.dispose(),Ge.dispose(),He.dispose(),D.dispose(),ae.dispose(),J.dispose(),de.dispose(),Pe.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",Fl),le.removeEventListener("sessionend",Bl),ui.stop()};function Le(b){b.preventDefault(),cl("WebGLRenderer: Context Lost."),N=!0}function We(){cl("WebGLRenderer: Context Restored."),N=!1;let b=At.autoReset,k=ue.enabled,Q=ue.autoUpdate,$=ue.needsUpdate,K=ue.type;Xe(),At.autoReset=b,ue.enabled=k,ue.autoUpdate=Q,ue.needsUpdate=$,ue.type=K}function _e(b){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){let k=b.target;k.removeEventListener("dispose",at),Lt(k)}function Lt(b){Jn(b),He.remove(b)}function Jn(b){let k=He.get(b).programs;k!==void 0&&(k.forEach(function(Q){re.releaseProgram(Q)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Q,$,K,ge){k===null&&(k=nn);let Te=K.isMesh&&K.matrixWorld.determinantAffine()<0,pe=pd(b,k,Q,$,K);ye.setMaterial($,Te);let we=Q.index,Ae=1;if($.wireframe===!0){if(we=J.getWireframeAttribute(Q),we===void 0)return;Ae=2}let ze=Q.drawRange,$e=Q.attributes.position,be=ze.start*Ae,Je=(ze.start+ze.count)*Ae;ge!==null&&(be=Math.max(be,ge.start*Ae),Je=Math.min(Je,(ge.start+ge.count)*Ae)),we!==null?(be=Math.max(be,0),Je=Math.min(Je,we.count)):$e!=null&&(be=Math.max(be,0),Je=Math.min(Je,$e.count));let vt=Je-be;if(vt<0||vt===1/0)return;de.setup(K,$,pe,Q,we);let dt,ht=te;if(we!==null&&(dt=S.get(we),ht=fe,ht.setIndex(dt)),K.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*rn()),ht.setMode(Y.LINES)):ht.setMode(Y.TRIANGLES);else if(K.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),ye.setLineWidth(Bt*rn()),K.isLineSegments?ht.setMode(Y.LINES):K.isLineLoop?ht.setMode(Y.LINE_LOOP):ht.setMode(Y.LINE_STRIP)}else K.isPoints?ht.setMode(Y.POINTS):K.isSprite&&ht.setMode(Y.TRIANGLES);if(K.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ht.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Bt=K._multiDrawStarts,Re=K._multiDrawCounts,Vt=K._multiDrawCount,tt=we?S.get(we).bytesPerElement:1,fi=He.get($).currentProgram.getUniforms();for(let Ot=0;Ot<Vt;Ot++)fi.setValue(Y,"_gl_DrawID",Ot),ht.render(Bt[Ot]/tt,Re[Ot])}else if(K.isInstancedMesh)ht.renderInstances(be,vt,K.count);else if(Q.isInstancedBufferGeometry){let Bt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Re=Math.min(Q.instanceCount,Bt);ht.renderInstances(be,vt,Re)}else ht.render(be,vt)};function Ul(b,k,Q,$){U!==null&&b.isNodeMaterial&&U.setObject($,b),Rt===!0&&ie.setState(b,Q,!1),b.transparent===!0&&b.side===Et&&b.forceSinglePass===!1?(b.side=Xt,b.needsUpdate=!0,us(b,k,$),b.side=ci,b.needsUpdate=!0,us(b,k,$),b.side=Et):us(b,k,$)}this.compile=function(b,k,Q=null){Q===null&&(Q=b),U!==null&&U.renderStart(b,k,Q),T=ne.get(Q),T.init(k),v.push(T),Q.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),b!==Q&&b.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,Rt=ie.init(this.clippingPlanes,Yt),Rt===!0&&ie.setGlobalState(this.clippingPlanes,k),U!==null&&ue.render(T.state.shadowsArray,Q,k);let $=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ge=K.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let pe=ge[Te];Ul(pe,Q,k,K),$.add(pe)}else Ul(ge,Q,k,K),$.add(ge)}),T=v.pop(),U!==null&&U.renderEnd(),$},this.compileAsync=function(b,k,Q=null){let $=this.compile(b,k,Q);return new Promise(K=>{function ge(){if($.forEach(function(Te){let we=He.get(Te).currentProgram;(we===void 0||we.isReady())&&$.delete(Te)}),$.size===0){K(b);return}setTimeout(ge,10)}ft.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let na=null;function ud(b){na&&na(b)}function Fl(){ui.stop()}function Bl(){ui.start()}let ui=new Nh;ui.setAnimationLoop(ud),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(b){na=b,le.setAnimationLoop(b),b===null?ui.stop():ui.start()},le.addEventListener("sessionstart",Fl),le.addEventListener("sessionend",Bl),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(b,k);let Q=le.enabled===!0&&le.isPresenting===!0,$=I!==null&&(B===null||Q)&&I.begin(C,B);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,k,B),T=ne.get(b,v.length),T.init(k),T.state.textureUnits=Ge.getTextureUnits(),v.push(T),xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ut.setFromArrayCamera(k):Ze.setFromProjectionMatrix(xt,ln,k.reversedDepth),Yt=this.localClippingEnabled,Rt=ie.init(this.clippingPlanes,Yt),R=me.get(b,E.length),R.init(),E.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&ia(Te,k,-1/0,C.sortObjects)}ia(b,k,0,C.sortObjects),R.finish(),U!==null&&U.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Ve,Mt),sn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,sn&&G.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ie.beginShadows();let K=T.state.shadowsArray;if(ue.render(K,b,k),Rt===!0&&ie.endShadows(),($&&I.hasRenderPass())===!1){let Te=R.opaque,pe=R.transmissive;if(T.setupLights(),k.isArrayCamera){let we=k.cameras;if(pe.length>0)for(let Ae=0,ze=we.length;Ae<ze;Ae++){let $e=we[Ae];Gl(Te,pe,b,$e)}sn&&G.render(b);for(let Ae=0,ze=we.length;Ae<ze;Ae++){let $e=we[Ae];Ol(R,b,$e,$e.viewport)}}else pe.length>0&&Gl(Te,pe,b,k),sn&&G.render(b),Ol(R,b,k)}B!==null&&q===0&&(Ge.updateMultisampleRenderTarget(B),Ge.updateRenderTargetMipmap(B)),$&&I.end(C),b.isScene===!0&&b.onAfterRender(C,b,k),de.resetDefaultState(),A=-1,F=null,v.pop(),v.length>0?(T=v[v.length-1],Ge.setTextureUnits(T.state.textureUnits),Rt===!0&&ie.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,E.pop(),E.length>0?R=E[E.length-1]:R=null,U!==null&&U.renderEnd()};function ia(b,k,Q,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Te=k.isArrayCamera?Ut:Ze;if(!b.frustumCulled||b.intersectsFrustum(Te)){$&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xt);let pe=ae.update(b),we=b.material;we.visible&&R.push(b,pe,we,Q,It.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let Te=k.isArrayCamera?Ut:Ze;if(!b.frustumCulled||b.intersectsFrustum(Te)){let pe=ae.update(b),we=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),It.copy(pe.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(xt)),Array.isArray(we)){let Ae=pe.groups;for(let ze=0,$e=Ae.length;ze<$e;ze++){let be=Ae[ze],Je=we[be.materialIndex];Je&&Je.visible&&R.push(b,pe,Je,Q,It.z,be,k)}}else we.visible&&R.push(b,pe,we,Q,It.z,null,k)}}}let ge=b.children;for(let Te=0,pe=ge.length;Te<pe;Te++)ia(ge[Te],k,Q,$)}function Ol(b,k,Q,$){let{opaque:K,transmissive:ge,transparent:Te}=b;T.setupLightsView(Q),Rt===!0&&ie.setGlobalState(C.clippingPlanes,Q),$&&ye.viewport(z.copy($)),K.length>0&&js(K,k,Q),ge.length>0&&js(ge,k,Q),Te.length>0&&js(Te,k,Q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Gl(b,k,Q,$){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let be=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new en(1,1,{generateMipmaps:!0,type:be?_n:Jt,minFilter:qn,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ge=T.state.transmissionRenderTarget[$.id],Te=$.viewport||z;ge.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let pe=C.getRenderTarget(),we=C.getActiveCubeFace(),Ae=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(Z),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),sn&&G.render(Q);let ze=C.toneMapping;C.toneMapping=Dn;let $e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),Rt===!0&&ie.setGlobalState(C.clippingPlanes,$),js(b,Q,$),Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge),ft.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Je=0,vt=k.length;Je<vt;Je++){let dt=k[Je],{object:ht,geometry:Bt,material:Re,group:Vt}=dt;if(Re.side===Et&&ht.layers.test($.layers)){let tt=Re.side;Re.side=Xt,Re.needsUpdate=!0,zl(ht,Q,$,Bt,Re,Vt),Re.side=tt,Re.needsUpdate=!0,be=!0}}be===!0&&(Ge.updateMultisampleRenderTarget(ge),Ge.updateRenderTargetMipmap(ge))}C.setRenderTarget(pe,we,Ae),C.setClearColor(Z,oe),$e!==void 0&&($.viewport=$e),C.toneMapping=ze}function js(b,k,Q){let $=k.isScene===!0?k.overrideMaterial:null;for(let K=0,ge=b.length;K<ge;K++){let Te=b[K],{object:pe,geometry:we,group:Ae}=Te,ze=Te.material;ze.allowOverride===!0&&$!==null&&(ze=$),pe.layers.test(Q.layers)&&zl(pe,k,Q,we,ze,Ae)}}function zl(b,k,Q,$,K,ge){U!==null&&K.isNodeMaterial&&U.setObject(b,K),b.onBeforeRender(C,k,Q,$,K,ge),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(C,k,Q,$,b,ge),K.transparent===!0&&K.side===Et&&K.forceSinglePass===!1?(K.side=Xt,K.needsUpdate=!0,C.renderBufferDirect(Q,k,$,K,b,ge),K.side=ci,K.needsUpdate=!0,C.renderBufferDirect(Q,k,$,K,b,ge),K.side=Et):C.renderBufferDirect(Q,k,$,K,b,ge),b.onAfterRender(C,k,Q,$,K,ge)}function kl(b){let k=0;for(let Q of b)Q.texture!==null&&k++;return k}function us(b,k,Q){k.isScene!==!0&&(k=nn);let $=He.get(b),K=T.state.lights,ge=T.state.shadowsArray,Te=K.state.version,pe=re.getParameters(b,K.state,ge,k,Q,T.state.lightProbeGridArray),we=re.getProgramCacheKey(pe),Ae=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=D.get(b.envMap||$.environment,ze),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ae===void 0&&(b.addEventListener("dispose",at),Ae=new Map,$.programs=Ae,$.programVariants=new Map);let $e=Ae.get(we);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Te)return Wl(b,pe),$e}else pe.uniforms=re.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,Q,pe),b.onBeforeCompile(pe,C),$e=re.acquireProgram(pe,we),Ae.set(we,$e),$.uniforms=pe.uniforms;let be=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(be.clippingPlanes=ie.uniform),Wl(b,pe),$.needsLights=gd(b),$.lightsStateVersion=Te,$.needsLights&&(be.ambientLightColor.value=K.state.ambient,be.lightProbe.value=K.state.probe,be.sunLights.value=K.state.sun,be.sunLightShadows.value=K.state.sunShadow,be.directionalLights.value=K.state.directional,be.directionalLightShadows.value=K.state.directionalShadow,be.spotLights.value=K.state.spot,be.spotLightShadows.value=K.state.spotShadow,be.rectAreaLights.value=K.state.rectArea,be.ltc_1.value=K.state.rectAreaLTC1,be.ltc_2.value=K.state.rectAreaLTC2,be.pointLights.value=K.state.point,be.pointLightShadows.value=K.state.pointShadow,be.hemisphereLights.value=K.state.hemi,be.sunShadowMatrix.value=K.state.sunShadowMatrix,be.sunShadowCascade.value=K.state.sunShadowCascade,be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,be.spotLightMatrix.value=K.state.spotLightMatrix,be.spotLightMap.value=K.state.spotLightMap,be.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=kl(T.state.lightProbeGridArray),$.currentProgram=$e,$.uniformsList=null,$e}function fd(b,k,Q,$,K){let ge=He.get(b),Te=ge.currentProgram.id+","+$+","+K,pe=ge.programVariants.get(Te);return pe===void 0?(pe=us(b,k,Q),ge.programVariants.set(Te,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=K),pe}function Vl(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=ls.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Wl(b,k){let Q=He.get(b);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function pd(b,k,Q,$,K){k.isScene!==!0&&(k=nn),Ge.resetTextureUnits();let ge=k.fog,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,pe=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ke.workingColorSpace,we=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ae=D.get($.envMap||Te,we),ze=$.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$e=!!Q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),be=!!Q.morphAttributes.position,Je=!!Q.morphAttributes.normal,vt=!!Q.morphAttributes.color,dt=Dn;$.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(dt=C.toneMapping);let ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bt=ht!==void 0?ht.length:0,Re=He.get($),Vt=T.state.lights;if(Rt===!0&&(Yt===!0||b!==F)){let yt=b===F&&$.id===A;ie.setState($,b,yt)}let tt=!1,fi=!1;$.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Vt.state.version||K.isBatchedMesh&&Re.batching===!1||!K.isBatchedMesh&&Re.batching===!0||K.isBatchedMesh&&Re.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Re.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Re.instancing===!1||!K.isInstancedMesh&&Re.instancing===!0||K.isSkinnedMesh&&Re.skinning===!1||!K.isSkinnedMesh&&Re.skinning===!0||K.isInstancedMesh&&Re.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Re.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Re.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Re.instancingMorph===!1&&K.morphTexture!==null||Re.envMap!==Ae||$.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==ze||Re.vertexTangents!==$e||Re.morphTargets!==be||Re.morphNormals!==Je||Re.morphColors!==vt||Re.morphTargetsCount!==Bt||Re.numLightProbeGrids!==kl(T.state.lightProbeGridArray)?tt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==dt)&&(fi=!0):(tt=!0,Re.__version=$.version);let Ot=Re.currentProgram;(tt===!0||fi===!0)&&(Ot=fi===!0?fd($,k,K,pe,dt):us($,k,K),U&&$.isNodeMaterial&&U.onUpdateProgram($,Ot,Re));let er=!1,Kn=!1,pi=!1,je=Ot.getUniforms(),Ft=Re.uniforms;if(ye.useProgram(Ot.program)&&(er=!0,Kn=!0,pi=!0),$.id!==A&&(A=$.id,Kn=!0),er||F!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),je.setValue(Y,"projectionMatrix",b.projectionMatrix),je.setValue(Y,"viewMatrix",b.matrixWorldInverse);let Dt=je.map.cameraPosition;Dt!==void 0&&Dt.setValue(Y,vn.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&je.setValue(Y,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&je.setValue(Y,"isOrthographic",b.isOrthographicCamera===!0),F!==b&&(F=b,Kn=!0,pi=!0)}if(Re.needsLights&&(Vt.state.sunShadowMap.length>0&&je.setValue(Y,"sunShadowMap",Vt.state.sunShadowMap,Ge),Vt.state.directionalShadowMap.length>0&&je.setValue(Y,"directionalShadowMap",Vt.state.directionalShadowMap,Ge),Vt.state.spotShadowMap.length>0&&je.setValue(Y,"spotShadowMap",Vt.state.spotShadowMap,Ge),Vt.state.pointShadowMap.length>0&&je.setValue(Y,"pointShadowMap",Vt.state.pointShadowMap,Ge)),K.isSkinnedMesh){je.setOptional(Y,K,"bindMatrix"),je.setOptional(Y,K,"bindMatrixInverse");let yt=K.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),je.setValue(Y,"boneTexture",yt.boneTexture,Ge))}K.isBatchedMesh&&(je.setOptional(Y,K,"batchingTexture"),je.setValue(Y,"batchingTexture",K._matricesTexture,Ge),je.setOptional(Y,K,"batchingIdTexture"),je.setValue(Y,"batchingIdTexture",K._indirectTexture,Ge),je.setOptional(Y,K,"batchingColorTexture"),K._colorsTexture!==null&&je.setValue(Y,"batchingColorTexture",K._colorsTexture,Ge));let pn=Q.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&se.update(K,Q,Ot),(Kn||Re.receiveShadow!==K.receiveShadow)&&(Re.receiveShadow=K.receiveShadow,je.setValue(Y,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Ft.envMapIntensity.value=k.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Gm()),Kn){if(je.setValue(Y,"toneMappingExposure",C.toneMappingExposure),Re.needsLights&&md(Ft,pi),ge&&$.fog===!0&&he.refreshFogUniforms(Ft,ge),he.refreshMaterialUniforms(Ft,$,ve,Ce,T.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){let yt=y,Dt=0;for(let Un of T.state.lightProbeGridArray)Un.texture!==null&&(yt.textures[Dt]=Un.texture,yt.min[Dt]=Un.boundingBox.min,yt.max[Dt]=Un.boundingBox.max,yt.resolution[Dt]=Un.resolution,Dt++);for(let Un in yt)yt[Un].length=Dt;Ft.probesSH.value=yt.textures,Ft.probesMin.value=yt.min,Ft.probesMax.value=yt.max,Ft.probesResolution.value=yt.resolution}ls.upload(Y,Vl(Re),Ft,Ge)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ls.upload(Y,Vl(Re),Ft,Ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&je.setValue(Y,"center",K.center),je.setValue(Y,"modelViewMatrix",K.modelViewMatrix),je.setValue(Y,"normalMatrix",K.normalMatrix),je.setValue(Y,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let yt=$.uniformsGroups;for(let Dt=0,Un=yt.length;Dt<Un;Dt++){let Yl=yt[Dt];Pe.update(Yl,Ot),Pe.bind(Yl,Ot)}}return Ot}function md(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function gd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,k,Q){let $=He.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),He.get(b.texture).__webglTexture=k,He.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let Q=He.get(b);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Q=0){B=b,V=k,q=Q;let $=null,K=!1,ge=!1;if(b){let pe=He.get(b);if(pe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(Y.FRAMEBUFFER,pe.__webglFramebuffer),z.copy(b.viewport),ee.copy(b.scissor),xe=b.scissorTest,ye.viewport(z),ye.scissor(ee),ye.setScissorTest(xe),A=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(pe.__hasExternalTextures)Ge.rebindTextures(b,He.get(b.texture).__webglTexture,He.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(pe.__boundDepthTexture!==ze){if(ze!==null&&He.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}let we=b.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Ae=He.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ae[k])?$=Ae[k][Q]:$=Ae[k],K=!0):b.samples>0&&Ge.useMultisampledRTT(b)===!1?$=He.get(b).__webglMultisampledFramebuffer:Array.isArray(Ae)?$=Ae[Q]:$=Ae,z.copy(b.viewport),ee.copy(b.scissor),xe=b.scissorTest}else z.copy(Ue).multiplyScalar(ve).floor(),ee.copy(ot).multiplyScalar(ve).floor(),xe=ct;if(Q!==0&&($=O),ye.bindFramebuffer(Y.FRAMEBUFFER,$)&&ye.drawBuffers(b,$),ye.viewport(z),ye.scissor(ee),ye.setScissorTest(xe),K){let pe=He.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Q)}else if(ge){let pe=k;for(let we=0;we<b.textures.length;we++){let Ae=He.get(b.textures[we]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+we,Ae.__webglTexture,Q,pe)}}else if(b!==null&&Q!==0){let pe=He.get(b.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,pe.__webglTexture,Q)}A=-1};function Xl(b){let k=He.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=pt.textureFormatReadable(b.format),k.__typeReadable=pt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,Q,$,K,ge,Te,pe=0){if(!(b&&b.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=He.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(we=we[Te],Array.isArray(we)&&(we=we[0])),we){ye.bindFramebuffer(Y.FRAMEBUFFER,we);try{let Ae=b.textures[pe],ze=Ae.format,$e=Ae.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+pe);let be=Xl(Ae);if(be.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&Q>=0&&Q<=b.height-K&&Y.readPixels(k,Q,$,K,ce.convert(ze),ce.convert($e),ge)}finally{let Ae=B!==null?He.get(B).__webglFramebuffer:null;ye.bindFramebuffer(Y.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(b,k,Q,$,K,ge,Te,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=He.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(we=we[Te],Array.isArray(we)&&(we=we[0])),we)if(k>=0&&k<=b.width-$&&Q>=0&&Q<=b.height-K){ye.bindFramebuffer(Y.FRAMEBUFFER,we);let Ae=b.textures[pe],ze=Ae.format,$e=Ae.type;b.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+pe);let be=Xl(Ae);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.bufferData(Y.PIXEL_PACK_BUFFER,ge.byteLength,Y.STREAM_READ),Y.readPixels(k,Q,$,K,ce.convert(ze),ce.convert($e),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let vt=B!==null?He.get(B).__webglFramebuffer:null;ye.bindFramebuffer(Y.FRAMEBUFFER,vt);let dt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await ah(Y,dt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Je),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ge),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Je),Y.deleteSync(dt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Q=0){let $=Math.pow(2,-Q),K=Math.floor(b.image.width*$),ge=Math.floor(b.image.height*$),Te=k!==null?k.x:0,pe=k!==null?k.y:0;Ge.setTexture2D(b,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,Q,0,0,Te,pe,K,ge),ye.unbindTexture()},this.copyTextureToTexture=function(b,k,Q=null,$=null,K=0,ge=0){let Te,pe,we,Ae,ze,$e,be,Je,vt,dt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(Q!==null)Te=Q.max.x-Q.min.x,pe=Q.max.y-Q.min.y,we=Q.isBox3?Q.max.z-Q.min.z:1,Ae=Q.min.x,ze=Q.min.y,$e=Q.isBox3?Q.min.z:0;else{let je=Math.pow(2,-K);Te=Math.floor(dt.width*je),pe=Math.floor(dt.height*je),b.isDataArrayTexture?we=dt.depth:b.isData3DTexture?we=Math.floor(dt.depth*je):we=1,Ae=0,ze=0,$e=0}$!==null?(be=$.x,Je=$.y,vt=$.z):(be=0,Je=0,vt=0);let ht=ce.convert(k.format),Bt=ce.convert(k.type),Re;k.isData3DTexture?(Ge.setTexture3D(k,0),Re=Y.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Re=Y.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Re=Y.TEXTURE_2D),ye.activeTexture(Y.TEXTURE0),ye.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(Y.UNPACK_ALIGNMENT,k.unpackAlignment);let Vt=ye.getParameter(Y.UNPACK_ROW_LENGTH),tt=ye.getParameter(Y.UNPACK_IMAGE_HEIGHT),fi=ye.getParameter(Y.UNPACK_SKIP_PIXELS),Ot=ye.getParameter(Y.UNPACK_SKIP_ROWS),er=ye.getParameter(Y.UNPACK_SKIP_IMAGES);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,dt.width),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,dt.height),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ae),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,ze),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,$e);let Kn=b.isDataArrayTexture||b.isData3DTexture,pi=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let je=He.get(b),Ft=He.get(k),pn=He.get(je.__renderTarget),yt=He.get(Ft.__renderTarget);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,pn.__webglFramebuffer),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Dt=0;Dt<we;Dt++)Kn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get(b).__webglTexture,K,$e+Dt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.get(k).__webglTexture,ge,vt+Dt)),Y.blitFramebuffer(Ae,ze,Ae+Te,ze+pe,be,Je,be+Te,Je+pe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||He.has(b)){let je=He.get(b),Ft=He.get(k);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,L),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,P);for(let pn=0;pn<we;pn++)Kn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,je.__webglTexture,K,$e+pn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,je.__webglTexture,K),pi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ft.__webglTexture,ge,vt+pn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ft.__webglTexture,ge),K!==0?Y.blitFramebuffer(Ae,ze,Ae+Te,ze+pe,be,Je,be+Te,Je+pe,Y.COLOR_BUFFER_BIT,Y.NEAREST):pi?Y.copyTexSubImage3D(Re,ge,be,Je,vt+pn,Ae,ze,Te,pe):Y.copyTexSubImage2D(Re,ge,be,Je,Ae,ze,Te,pe);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else pi?b.isDataTexture||b.isData3DTexture?Y.texSubImage3D(Re,ge,be,Je,vt,Te,pe,we,ht,Bt,dt.data):k.isCompressedArrayTexture?Y.compressedTexSubImage3D(Re,ge,be,Je,vt,Te,pe,we,ht,dt.data):Y.texSubImage3D(Re,ge,be,Je,vt,Te,pe,we,ht,Bt,dt):b.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ge,be,Je,Te,pe,ht,Bt,dt.data):b.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ge,be,Je,dt.width,dt.height,ht,dt.data):Y.texSubImage2D(Y.TEXTURE_2D,ge,be,Je,Te,pe,ht,Bt,dt);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,Vt),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,tt),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,fi),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,Ot),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,er),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&Y.generateMipmap(Re),ye.unbindTexture()},this.initRenderTarget=function(b){He.get(b).__webglFramebuffer===void 0&&Ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ge.setTextureCube(b,0):b.isData3DTexture?Ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ge.setTexture2DArray(b,0):Ge.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){V=0,q=0,B=null,ye.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Pl={wasteland:{floor:3885106,floorAlt:4543290,hill:5661764,rock:5920591,tree:3562291,plinth:3878694,skyDay:2109993,skyDusk:3023646,skyNight:462860},desert:{floor:9401416,floorAlt:10256466,hill:11177304,rock:8151620,tree:5012541,plinth:5717800,skyDay:4864808,skyDusk:4663326,skyNight:723730},forest:{floor:3101484,floorAlt:3760692,hill:4944959,rock:5923673,tree:2980409,plinth:3484449,skyDay:1783596,skyDusk:2435116,skyNight:331788},jungle:{floor:2247470,floorAlt:2775608,hill:3828804,rock:4937550,tree:2064971,plinth:2629915,skyDay:1389869,skyDusk:1975598,skyNight:265484},swamp:{floor:2900532,floorAlt:3362108,hill:4414278,rock:4936525,tree:3300924,plinth:2369571,skyDay:1846054,skyDusk:2105895,skyNight:330506},mountain:{floor:4739146,floorAlt:5397076,hill:6450018,rock:7305082,tree:2975803,plinth:3554110,skyDay:2437692,skyDusk:3024691,skyNight:461586},city:{floor:3948864,floorAlt:4672587,hill:5659736,rock:6119782,tree:4544568,plinth:2961459,skyDay:2370602,skyDusk:2892324,skyNight:461323}};function qe(s,e){let t=Math.sin(s*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}function Yh(s){if(!Array.isArray(s))return"0";let e=2166136261;for(let t=0;t<s.length;t++){let n=s[t];if(n)if(typeof n=="string")for(let i=0;i<n.length;i++)e^=n.charCodeAt(i),e=Math.imul(e,16777619);else for(let i=0;i<n.length;i++){let r=String(n[i]||"");e^=r.charCodeAt(0)||0,e=Math.imul(e,16777619)}}return(e>>>0).toString(36)}function Pi(s){return Pl[s]||Pl.wasteland}function hs(s,e,t,n,i,r){if(!s)return!1;if(s.inCityHub)return s.inCityHub!=="ghost_city"?!0:!!(r&&r[t*n+e]&&r[t*n+e]!==" ");if(!s.explored)return!1;if(r&&r[t*n+e]&&r[t*n+e]!==" ")return!0;let o=s.sector&&!(s.dungeonLevel>0)?`${s.sector.x},${s.sector.y}:`:"";return!!(s.explored[o+e+","+t]||s.explored[e+","+t])}function ea(s){let e=String(s?.equip?.body?.id||s?.equip?.armor?.id||"");return e.includes("power")?{torso:9741240,accent:3718648,trim:4674921,isPower:!0}:e.includes("combat")?{torso:4153874,accent:3800852,trim:1715717,isPower:!1}:e.includes("leather")?{torso:7877903,accent:14251782,trim:4528643,isPower:!1}:{torso:2450411,accent:16436245,trim:1981066,isPower:!1}}function Il(s){let e=s?.equip?.weapon;if(!e)return{kind:"melee",col:9741240,glow:0};let t=String(e.id||"");return t.includes("plasma")||t.includes("alien")?{kind:"energy",col:3359061,glow:3800852}:t.includes("laser")||t.includes("gauss")?{kind:"energy",col:4674921,glow:3718648}:e.ammoType?t.includes("rifle")||t.includes("sniper")||t.includes("shotgun")||t.includes("minigun")?{kind:"rifle",col:4144966,glow:0}:{kind:"pistol",col:5395035,glow:0}:{kind:"melee",col:10265519,glow:0}}function qh(s){return s==="radstorm"?8702998:s==="rain"?6809849:s==="sandstorm"?16498468:11006928}function Zh(s){if(!s)return"raider";if(s.id)return String(s.id);let e=String(s.name||"").toLowerCase();return e.includes("kakerlake")||e.includes("roach")?"radRoach":e.includes("blähfliege")||e.includes("bloatfly")?"bloatfly":e.includes("cazador")?"cazador":e.includes("skorpion")||e.includes("scorp")?"radScorpion":e.includes("mirelurk")?"mirelurk":e.includes("todeskralle")||e.includes("deathclaw")?"deathclaw":e.includes("wachbot")||e.includes("sentry")?"sentryBot":e.includes("protectron")?"protectron":e.includes("supermutant")?"superMutant":e.includes("ghul")||e.includes("ghoul")?"ghoul":e.includes("yao guai")?"yaoGuai":e.includes("gecko")?"gecko":e.includes("nachtpirscher")||e.includes("nightstalker")?"nightstalker":e.includes("schlinger")||e.includes("gulper")?"gulper":e.includes("zentaur")||e.includes("centaur")?"centaur":e.includes("hund")||e.includes("dog")?"wildDog":e.includes("maulwurf")||e.includes("mole")?"moleRat":e.includes("söldner")||e.includes("gunner")?"gunner":"raider"}function $h(){return{geo:{box1:new X(.98,1,.98),hillTop:new X(.99,.62,.99),roadFlat:new X(.94,.08,.94),waterTile:new X(1,.24,1),bridgeDeck:new X(.88,.16,.96),wallBlock:new X(.92,1.35,.92),rockPass:new j(.45,.56,1.04,6),rockPeak:new j(.38,.54,1.54,6),coneLow:new De(.54,1.45,6),coneTall:new De(.42,2.05,6),trunk:new j(.08,.11,.48,5),pineLow:new De(.38,.72,6),pineHigh:new De(.28,.62,6),canopyRound:new bt(.42,1),palmLeaf:new De(.14,.56,4),pebble:new hn(.11,0),bush:new bt(.16,0),orb:new bt(.5,1),beacon:new lt(.22,0),crate:new X(.46,.36,.46),ring:new dn(.38,.48,24)},mat:{water:new H({color:947344,emissive:537412,emissiveIntensity:.45,roughness:.25,metalness:.15,transparent:!0,opacity:.88}),road:new H({color:3882820,roughness:.95,flatShading:!0}),bridge:new H({color:7883829,roughness:.85,flatShading:!0}),wall:new H({color:6054762,roughness:.9,flatShading:!0}),trunk:new H({color:6045224,roughness:.92,flatShading:!0}),snowCap:new H({color:14412542,roughness:.65,flatShading:!0}),fogTile:new H({color:463370,roughness:1,flatShading:!0}),pebble:new H({color:7041664,roughness:.9,flatShading:!0}),hover:new et({color:3800852,side:Et,transparent:!0,opacity:.9})}}}function Ii(s){let e=new Se,t=ea(s),n=Il(s),i=new X(.11,.24,.12),r=new H({color:t.trim,roughness:.8,flatShading:!0}),o=new w(i,r);o.position.set(-.09,.12,0),o.castShadow=!0,e.add(o);let a=new w(i,r);a.position.set(.09,.12,0),a.castShadow=!0,e.add(a),e.userData.legL=o,e.userData.legR=a;let c=new w(new j(t.isPower?.25:.19,t.isPower?.28:.21,.42,7),new H({color:t.torso,roughness:.65,flatShading:!0}));c.position.y=.44,c.castShadow=!0,e.add(c);let l=new w(new X(.24,.28,.14),new H({color:t.isPower?6583435:7877903,roughness:.75,flatShading:!0}));if(l.position.set(0,.46,.2),l.castShadow=!0,e.add(l),t.isPower){let u=new X(.14,.14,.2),x=new H({color:13358561,roughness:.45,metalness:.35,flatShading:!0}),m=new w(u,x);m.position.set(-.26,.58,0),e.add(m);let g=new w(u,x);g.position.set(.26,.58,0),e.add(g);let _=new w(new j(.07,.07,.1,8),new H({color:3718648,emissive:3718648,emissiveIntensity:1.5}));_.rotation.x=Math.PI/2,_.position.set(0,.5,.28),e.add(_)}let h=new w(new bt(t.isPower?.19:.16,1),new H({color:t.isPower?13358561:16639626,roughness:.6,flatShading:!0}));h.position.y=.78,h.castShadow=!0,e.add(h);let p=new w(new X(.2,.08,.12),new H({color:t.accent,emissive:t.accent,emissiveIntensity:.85}));p.position.set(0,.78,-.14),e.add(p);let d=new w(new X(.09,.09,.12),new H({color:3800852,emissive:3800852,emissiveIntensity:1.5}));d.position.set(-.23,.43,-.06),e.add(d);let f=new Se;if(n.kind==="melee"){let u=new w(new X(.06,.48,.06),new H({color:n.col,metalness:.5,roughness:.4,flatShading:!0}));u.rotation.x=-Math.PI/4,u.position.set(0,.14,-.14),f.add(u)}else{let u=n.kind==="pistol"?.26:.48,x=new w(new X(.07,.09,u),new H({color:n.col,metalness:.4,roughness:.5,flatShading:!0}));if(x.position.set(0,0,-u/2),f.add(x),n.glow){let m=new w(new X(.05,.05,.12),new H({color:n.glow,emissive:n.glow,emissiveIntensity:1.8}));m.position.set(0,.02,-u+.04),f.add(m)}}return f.position.set(.24,.42,-.08),e.add(f),e.userData.weaponGroup=f,e}function Li(s){let e=new Se,t=String(s?.id||"");if(t.includes("bot")||t.includes("robo")||t.includes("ed")){let i=new w(new bt(.2,1),new H({color:9741240,metalness:.45,roughness:.45,flatShading:!0}));i.position.y=.55,i.castShadow=!0,e.add(i);let r=new w(new Be(.07,8,6),new H({color:3718648,emissive:3718648,emissiveIntensity:1.6}));r.position.set(0,.56,-.17),e.add(r);let o=new w(new j(.015,.02,.25,4),new H({color:15381256,emissive:15381256,emissiveIntensity:.6}));o.position.y=.82,e.add(o),e.userData.isBot=!0}else{let i=new H({color:9584654,roughness:.85,flatShading:!0}),r=new w(new X(.22,.18,.36),i);r.position.y=.22,r.castShadow=!0,e.add(r);let o=new w(new X(.24,.1,.1),new H({color:14427686,roughness:.7,flatShading:!0}));o.position.set(0,.26,-.14),e.add(o);let a=new w(new X(.18,.16,.2),i);a.position.set(0,.34,-.22),a.castShadow=!0,e.add(a);let c=new De(.04,.1,4),l=new w(c,i);l.position.set(-.06,.45,-.18),e.add(l);let h=new w(c,i);h.position.set(.06,.45,-.18),e.add(h);let p=new X(.06,.14,.06);for(let[f,u]of[[-.08,-.12],[.08,-.12],[-.08,.12],[.08,.12]]){let x=new w(p,i);x.position.set(f,.07,u),e.add(x)}let d=new w(new X(.05,.05,.16),i);d.position.set(0,.28,.22),d.rotation.x=.5,e.add(d),e.userData.tail=d}return e}function Jh(s,e){let t=new Se,n=(s*7+e*13)%4;if(n===0){let i=new H({color:12131356,emissive:4524554,emissiveIntensity:.35,roughness:.65,flatShading:!0}),r=new w(new j(.24,.28,.22,6),i);r.position.y=.2,r.castShadow=!0,t.add(r);let o=new X(.1,.09,.26),a=new w(o,i);a.position.set(-.22,.28,-.2),a.rotation.y=.3,t.add(a);let c=new w(o,i);c.position.set(.22,.28,-.2),c.rotation.y=-.3,t.add(c);let l=new w(new De(.08,.35,5),new H({color:16436245,emissive:13273604,emissiveIntensity:.7,flatShading:!0}));l.position.set(0,.45,.18),l.rotation.x=-.6,t.add(l)}else if(n===1){let i=new w(new bt(.22,0),new H({color:10033947,emissive:4524554,emissiveIntensity:.45,roughness:.6,flatShading:!0}));i.position.y=.56,i.castShadow=!0,t.add(i);let r=new X(.38,.03,.18),o=new H({color:16557477,transparent:!0,opacity:.75,flatShading:!0}),a=new w(r,o);a.position.set(-.26,.62,0),t.add(a);let c=new w(r,o);c.position.set(.26,.62,0),t.add(c),t.userData.wingL=a,t.userData.wingR=c}else if(n===2){let i=new H({color:10105874,emissive:4396039,emissiveIntensity:.4,roughness:.5,flatShading:!0}),r=new w(new X(.34,.18,.46),i);r.position.y=.18,r.castShadow=!0,t.add(r);let o=new X(.26,.04,.05);for(let l of[-.14,0,.14]){let h=new w(o,i);h.position.set(-.2,.12,l),h.rotation.z=.4,t.add(h);let p=new w(o,i);p.position.set(.2,.12,l),p.rotation.z=-.4,t.add(p)}let a=new w(new X(.03,.03,.22),new H({color:3800852,emissive:3800852,emissiveIntensity:.8}));a.position.set(-.08,.24,-.28),a.rotation.x=-.3,t.add(a);let c=a.clone();c.position.x=.08,t.add(c)}else{let i=new H({color:15680580,emissive:4524554,emissiveIntensity:.45,roughness:.7,flatShading:!0}),r=new w(new j(.22,.24,.46,6),i);r.position.y=.36,r.castShadow=!0,t.add(r);let o=new w(new bt(.16,0),i);o.position.y=.68,o.castShadow=!0,t.add(o);let a=new w(new X(.18,.07,.08),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));a.position.set(0,.68,-.14),t.add(a)}return t}function Mn(s=165063,e=7877903){let t=new Se,n=new w(new j(.18,.24,.52,6),new H({color:s,roughness:.75,flatShading:!0}));n.position.y=.28,n.castShadow=!0,t.add(n);let i=new w(new bt(.15,0),new H({color:16639626,roughness:.7,flatShading:!0}));i.position.y=.64,t.add(i);let r=new w(new De(.24,.16,6),new H({color:e,roughness:.85,flatShading:!0}));r.position.y=.78,t.add(r);let o=new w(new j(.02,.025,.85,4),new H({color:9584654,roughness:.9}));return o.position.set(.23,.42,0),t.add(o),t}function ta(s=null){let e={antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0};s&&(e.canvas=s);let t=new di(e);return t.setPixelRatio(Math.min(typeof window<"u"&&window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Ln,"outputColorSpace"in t&&St&&(t.outputColorSpace=St),t}function jh(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}var Kh={main:{look:[0,.55,0],offset:[.3,3.1,4.9]},cooking:{look:[.65,.45,.3],offset:[.9,1.85,2.75]},storage:{look:[-1.15,.42,.45],offset:[-1.5,1.75,2.65]},sleep:{look:[-.25,.72,-1.05],offset:[.7,2.1,2.8]}},Qh={rusty_springs:{city:{look:[0,.7,0],offset:[.2,4.4,7.6]},shop:{look:[-2.4,.9,-.6],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.8],offset:[2.3,2.3,3.5]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.75,.3],offset:[.4,2.3,3.8]},bounties:{look:[0,1.1,-2.2],offset:[0,2.1,1.5]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5.1]}},new_arroyo:{city:{look:[0,.7,0],offset:[.2,4.5,7.8]},shop:{look:[-2.4,.9,-.5],offset:[-2.1,2.3,3.6]},clinic:{look:[2.4,.85,-.6],offset:[2.2,2.3,3.6]},crafting:{look:[-2,.7,1.9],offset:[-1.8,2,4.7]},town_square:{look:[0,.6,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.05,-2.2],offset:[0,2.1,1.6]},companions:{look:[1.8,.75,1.8],offset:[2.1,2.1,4.8]},caravan_travel:{look:[2.8,.9,1.4],offset:[4.1,2.6,5]}},steel_citadel:{city:{look:[0,.85,0],offset:[.3,4.7,8]},shop:{look:[-2.5,.95,-.5],offset:[-2.2,2.4,3.6]},clinic:{look:[2.4,.95,-.7],offset:[2.2,2.4,3.5]},crafting:{look:[-2.1,.75,1.9],offset:[-1.9,2.1,4.8]},citadel_arena:{look:[0,.75,.4],offset:[.2,2.9,4.2]},town_square:{look:[0,.8,.2],offset:[.3,2.4,3.9]},bounties:{look:[0,1.15,-2.3],offset:[0,2.2,1.6]},companions:{look:[1.9,.75,1.9],offset:[2.2,2.1,4.8]},caravan_travel:{look:[2.9,.9,1.4],offset:[4.2,2.6,5]}},ghost_city:{ghost_city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]},city:{look:[0,.95,-.2],offset:[.3,4.3,7.4]}}};function Ll(s,e={}){if(s==="minigame")return{look:[0,.48,0],offset:[0,1.38,3.05]};if(s==="char")return{look:[0,.72,0],offset:[.12,1.15,2.85]};if(s==="camp"){let r=String(e.subView||"main");return Kh[r]||Kh.main}let t=e.cityId==="ghost_city"||s==="ghost_city"?"ghost_city":Qh[e.cityId]?e.cityId:"rusty_springs",n=Qh[t],i=String(e.subView||"city");return n[i]||n.city||n.ghost_city}function ed(s,e={},t=null){jh(s);let n=e.biome||t?.currentBiome||"wasteland",i=Pi(n),r=Math.max(1,Math.min(10,Number(e.campLevel)||Number(t?.camp?.level)||1)),o=String(e.subView||"main"),a=String(e.cookMethod||"grill"),c={flames:[],embers:[],chestLid:null,pot:null,fireLight:null,companions:[],player:null},l=new w(new j(3.8,3.3,.55,10),new H({color:i.floor,roughness:.92,flatShading:!0}));l.position.y=-.28,l.receiveShadow=!0,s.add(l);let h=new w(new De(3.25,1.8,8),new H({color:i.plinth,roughness:.96,flatShading:!0}));h.rotation.x=Math.PI,h.position.y=-1.42,s.add(h);let p=new H({color:i.tree,roughness:.85,flatShading:!0}),d=new H({color:6045224,roughness:.9,flatShading:!0});for(let[z,ee,xe]of[[-2.5,-2,1],[2.4,-1.9,.85],[2.7,1.1,.72]]){let Z=new Se,oe=new w(new j(.08,.12,.55,5),d);oe.position.y=.27,oe.castShadow=!0,Z.add(oe);let Me=new w(new De(.48*xe,1.05*xe,6),p);Me.position.y=.82,Me.castShadow=!0,Z.add(Me),Z.position.set(z,0,ee),s.add(Z)}let f=.92+(r-1)*.045,u=new Se,x=r>=7?1409085:r>=4?10576391:11817737,m=new w(new De(.95*f,1.25*f,4),new H({color:x,roughness:.82,flatShading:!0}));m.rotation.y=Math.PI/4,m.position.y=.62*f,m.castShadow=!0,m.receiveShadow=!0,u.add(m);let g=new w(new X(.42,.55,.08),new H({color:593162,roughness:1}));g.position.set(0,.28,.58*f),u.add(g);let _=new w(new X(.46,.09,.78),new H({color:1981066,roughness:.85,flatShading:!0}));if(_.position.set(0,.05,.82),_.receiveShadow=!0,u.add(_),r>=4){let z=new w(new X(.55,.05,.35),new H({color:165063,metalness:.35,roughness:.3,flatShading:!0}));z.position.set(.45,.75*f,0),z.rotation.z=-.5,u.add(z)}if(r>=7){let z=new w(new j(.025,.03,1.75,5),d);z.position.set(-.78,.87,-.2),u.add(z);let ee=new w(new X(.42,.22,.03),new H({color:3800852,emissive:1332013,emissiveIntensity:.8}));ee.position.set(-.56,1.56,-.2),u.add(ee)}u.position.set(-.25,0,-1.15),s.add(u);let M=new Se,y=new H({color:6583435,roughness:.9,flatShading:!0});for(let z=0;z<8;z++){let ee=z/8*Math.PI*2,xe=new w(new hn(.11,0),y);xe.position.set(Math.cos(ee)*.42,.07,Math.sin(ee)*.42),xe.castShadow=!0,M.add(xe)}for(let z=0;z<3;z++){let ee=new w(new j(.05,.06,.56,5),d);ee.position.y=.08,ee.rotation.z=Math.PI/2,ee.rotation.y=z*Math.PI/3,M.add(ee)}let R=new w(new De(.22,.52,5),new H({color:16347926,emissive:15357964,emissiveIntensity:1.9,transparent:!0,opacity:.88}));R.position.y=.3,M.add(R),c.flames.push({mesh:R,speed:5.5,baseY:.3});let T=new w(new lt(.14,0),new H({color:16707722,emissive:16436245,emissiveIntensity:2.2}));T.position.y=.24,M.add(T),c.flames.push({mesh:T,speed:8.2,baseY:.24});let E=new H({color:3359061,metalness:.45,roughness:.55}),v=new w(new j(.025,.03,.92,4),E);v.position.set(-.44,.44,0),v.rotation.z=-.18,M.add(v);let I=v.clone();I.position.x=.44,I.rotation.z=.18,M.add(I);let C=new w(new j(.022,.022,.88,5),E);C.rotation.z=Math.PI/2,C.position.y=.85,M.add(C);let N=new Se;if(a==="grill"){let z=new w(new X(.54,.03,.42),E);z.position.y=.46,N.add(z);let ee=new w(new X(.24,.08,.16),new H({color:10033947,roughness:.65,flatShading:!0}));ee.position.set(-.06,.51,0),N.add(ee)}else{let z=a==="boil",ee=new w(new j(.22,.18,.26,8),new H({color:z?4674921:1976635,metalness:.5,roughness:.45}));ee.position.y=.58,N.add(ee);let xe=new w(new j(.19,.19,.04,8),new H({color:z?3718648:16096779,emissive:z?165063:14251782,emissiveIntensity:.8}));xe.position.y=.7,N.add(xe)}M.add(N),c.pot=N;let U=new et({color:e.cookingActive?3800852:16498468});for(let z=0;z<8;z++){let ee=new w(new X(.05,.05,.05),U);ee.position.set(Math.sin(z*2.1)*.18,.35+z*.14,Math.cos(z*1.7)*.18),M.add(ee),c.embers.push({mesh:ee,phase:z*.9,baseX:ee.position.x,baseZ:ee.position.z})}let O=new $t(16347926,e.cookingActive?4.2:3,9);O.position.set(0,.75,0),M.add(O),c.fireLight=O,M.position.set(.68,0,.35),s.add(M);let L=new Se,P=new H({color:r>=5?4674921:7877903,roughness:.75,flatShading:!0}),V=new H({color:r>=5?16436245:9741240,metalness:.5,roughness:.4}),q=new w(new X(.76,.38,.48),P);q.position.y=.19,q.castShadow=!0,L.add(q);let B=new w(new X(.14,.16,.06),V);B.position.set(0,.28,.25),L.add(B);let A=new Se;A.position.set(0,.38,-.24);let F=new w(new X(.78,.14,.5),P);if(F.position.set(0,.07,.24),F.castShadow=!0,A.add(F),o==="storage"){A.rotation.x=-.85;let z=new w(new X(.56,.06,.32),new H({color:3800852,emissive:3800852,emissiveIntensity:1.2}));z.position.set(0,.39,0),L.add(z)}if(L.add(A),c.chestLid=A,L.position.set(-1.18,0,.48),L.rotation.y=.35,s.add(L),t){let z=Ii(t);if(z.position.set(-.22,0,.88),z.rotation.y=-.55,s.add(z),c.player=z,t.companion&&t.companion.id){let ee=Li(t.companion);ee.position.set(1.42,0,.85),ee.rotation.y=.8,s.add(ee),c.companions.push(ee)}}return c}function td(s,e={},t=null){jh(s);let n=e.cityId==="ghost_city"?"ghost_city":e.cityId||t?.currentCityId||"rusty_springs",i=String(e.subView||"city"),r=n==="ghost_city",o=n==="new_arroyo",a=n==="steel_citadel",c={radarDish:null,spores:[],lights:[],companions:[],beacons:[],scanBar:null,sparkCore:null};if(!r&&(i==="clinic"||i==="crafting"||i==="shop")){let u=Ll("town",{cityId:n,subView:i}),x=u.look[0],m=u.look[2],g=new Se;g.position.set(x,0,m);let _=i==="clinic"?992284:i==="crafting"?1975339:3877918,M=new w(new X(3.8,.22,2.8),new H({color:_,roughness:.85,flatShading:!0}));M.position.y=-.11,M.receiveShadow=!0,g.add(M);let y=i==="clinic"?13358561:i==="crafting"?3359061:5716774,R=new w(new X(3.8,1.85,.16),new H({color:y,roughness:.82,flatShading:!0}));if(R.position.set(0,.92,-1.32),g.add(R),i==="clinic"){let T=new w(new X(1.65,.34,.72),new H({color:3359061,roughness:.65,flatShading:!0}));T.position.set(-.25,.25,.1),g.add(T);let E=new w(new X(.32,.12,.56),new H({color:14870768,roughness:.8}));E.position.set(-.85,.48,.1),g.add(E);let v=new H({color:2282478,emissive:561586,emissiveIntensity:.8}),I=new w(new rt(.62,.05,6,14,Math.PI),v);I.rotation.y=Math.PI/2,I.position.set(-.25,.42,.1),g.add(I);let C=new w(new X(.12,.05,.74),new H({color:3800852,emissive:3800852,emissiveIntensity:1.6}));C.position.set(-.25,.92,.1),g.add(C),c.scanBar=C;let N=new H({color:15680580,emissive:14427686,emissiveIntensity:1.2}),U=new w(new X(.54,.16,.06),N);U.position.set(0,1.35,-1.2),g.add(U);let O=new w(new X(.16,.54,.06),N);O.position.set(0,1.35,-1.2),g.add(O);let L=Mn(16317180,9741240);L.position.set(1.05,0,-.35),L.rotation.y=-.35,g.add(L);let P=new $t(2282478,2.8,7);P.position.set(0,1.8,.4),g.add(P),c.lights.push(P)}else if(i==="crafting"){let T=new w(new X(2.15,.16,.95),new H({color:7877903,roughness:.78,flatShading:!0}));T.position.set(0,.58,.08),g.add(T);for(let[L,P]of[[-.9,-.3],[.9,-.3],[-.9,.45],[.9,.45]]){let V=new w(new X(.12,.56,.12),new H({color:4674921}));V.position.set(L,.28,P),g.add(V)}let E=new w(new X(.3,.22,.24),new H({color:14427686,metalness:.55,roughness:.35}));E.position.set(-.72,.77,.28),g.add(E);let v=new w(new X(.82,.03,.54),new H({color:165063,emissive:2282478,emissiveIntensity:.75}));v.position.set(.38,.68,.12),g.add(v);let I=new w(new X(.68,.14,.1),new H({color:9741240,metalness:.75,roughness:.25}));I.position.set(-.08,.75,.14),g.add(I);let C=new w(new j(.08,.1,.72,8),new H({color:6583435,metalness:.6}));C.position.set(-.22,1,-.25),C.rotation.x=.45,g.add(C);let N=new w(new lt(.12,0),new H({color:16436245,emissive:16347926,emissiveIntensity:2}));N.position.set(-.08,.88,.14),g.add(N),c.sparkCore=N;let U=new w(new X(1.75,.72,.06),new H({color:1976635,roughness:.9}));U.position.set(0,1.25,-1.2),g.add(U);let O=new $t(16436245,2.6,6);O.position.set(0,1.5,.5),g.add(O),c.lights.push(O)}else{let T=new w(new X(2.35,.74,.68),new H({color:8138002,roughness:.85,flatShading:!0}));T.position.set(0,.37,.22),g.add(T);let E=new w(new X(.42,.28,.32),new H({color:13273604,metalness:.6,roughness:.35}));E.position.set(.58,.88,.22),g.add(E);let v=new w(new X(.45,.28,.36),new H({color:1467700,roughness:.75,flatShading:!0}));v.position.set(-.55,.88,.22),g.add(v);let I=new w(new X(2.2,1.15,.32),new H({color:4528643,roughness:.88,flatShading:!0}));I.position.set(0,.85,-1.05),g.add(I);for(let[U,O]of[[-.65,15680580],[-.2,3800852],[.25,2282478],[.7,16436245]]){let L=new w(new j(.06,.08,.28,8),new H({color:O,emissive:O,emissiveIntensity:.7}));L.position.set(U,1.18,-.88),g.add(L)}let C=Mn(14251782,4528643);C.position.set(0,0,-.45),g.add(C);let N=new $t(16707722,2.8,7);N.position.set(0,1.85,.55),g.add(N),c.lights.push(N)}return s.add(g),c}let l=r?1971752:o?2905652:a?3357508:6048309,h=r?1182236:o?2308135:a?1975597:3878176,p=new w(new j(5.6,5.1,.65,12),new H({color:l,roughness:.9,flatShading:!0}));p.position.y=-.33,p.receiveShadow=!0,s.add(p);let d=new w(new De(4.9,2.5,8),new H({color:h,roughness:.98,flatShading:!0}));d.rotation.x=Math.PI,d.position.y=-1.9,s.add(d);let f=new H({color:a?4674921:r?3223169:o?7886138:7033668,roughness:.85,metalness:a?.35:.08,flatShading:!0});for(let u=-3;u<=3;u++){if(u===0)continue;let x=a?1.8:r?1.1+Math.abs(u%2)*.9:1.15,m=new w(new X(.95,x,.36),f);m.position.set(u*1.15,x/2,-3.55),r&&(m.rotation.z=u%2===0?.12:-.1),m.castShadow=!0,s.add(m)}if(r){let u=new H({color:2761784,roughness:.92,flatShading:!0});for(let[M,y,R,T,E,v]of[[-2.5,-1.2,1.5,2.8,1.4,.08],[2.5,-1.3,1.6,3.2,1.5,-.09],[-1.9,1.9,1.2,1.6,1.2,.05],[2.1,1.8,1.3,1.9,1.1,-.06]]){let I=new w(new X(R,T,E),u);I.position.set(M,T/2,y),I.rotation.z=v,I.castShadow=!0,s.add(I);let C=new w(new X(R*.45,.25,E+.05),new H({color:3800852,emissive:3800852,emissiveIntensity:1.1}));C.position.set(M,T*.65,y),C.rotation.z=v,s.add(C)}let x=new w(new j(.12,.26,2.4,6),new H({color:4674921,metalness:.4,roughness:.6}));x.position.set(0,1.2,-.6),s.add(x);let m=new w(new lt(.28,0),new H({color:12616956,emissive:11032055,emissiveIntensity:1.8}));m.position.set(0,2.55,-.6),s.add(m),c.beacons.push(m);let g=new et({color:3800852,transparent:!0,opacity:.85});for(let M=0;M<18;M++){let y=new w(new X(.08,.08,.08),g);y.position.set(Math.sin(M*1.9)*3.8,.4+M%5*.42,Math.cos(M*2.3)*3.4),s.add(y),c.spores.push({mesh:y,phase:M*.65,baseY:y.position.y})}let _=new $t(11032055,3.2,12);_.position.set(0,2.8,0),s.add(_),c.lights.push(_)}else{let u=new Se,x=new w(new X(1.55,1.15,1.2),new H({color:a?3359061:o?8736014:8138002,roughness:.8,flatShading:!0}));x.position.y=.58,x.castShadow=!0,u.add(x);let m=new w(new X(1.72,.14,.72),new H({color:o?1483594:a?165063:15381256,roughness:.7,flatShading:!0}));m.position.set(0,1.06,.62),m.rotation.x=.25,u.add(m);let g=new w(new X(.95,.24,.08),new H({color:16436245,emissive:13273604,emissiveIntensity:1}));g.position.set(0,1.38,.45),u.add(g);let _=Mn(14251782,4528643);_.position.set(0,0,.78),u.add(_),u.position.set(-2.45,0,-.65),u.rotation.y=.35,s.add(u);let M=new Se,y=new w(new X(1.5,1.12,1.25),new H({color:a?4674921:14870768,roughness:.75,flatShading:!0}));y.position.y=.56,y.castShadow=!0,M.add(y);let R=new H({color:15680580,emissive:14427686,emissiveIntensity:1.1}),T=new w(new X(.46,.14,.06),R);T.position.set(0,.92,.64),M.add(T);let E=new w(new X(.14,.46,.06),R);E.position.set(0,.92,.64),M.add(E);let v=Mn(16317180,9741240);v.position.set(0,0,.8),M.add(v),M.position.set(2.45,0,-.7),M.rotation.y=-.35,s.add(M);let I=new Se,C=new w(new X(1.25,.14,.62),new H({color:7877903,roughness:.8,flatShading:!0}));C.position.y=.58,C.castShadow=!0,I.add(C);for(let[B,A]of[[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]]){let F=new w(new X(.1,.56,.1),f);F.position.set(B,.28,A),I.add(F)}let N=new w(new X(.32,.22,.2),new H({color:1976635,metalness:.65,roughness:.35}));N.position.set(-.28,.74,0),I.add(N);let U=new w(new Be(.1,6,5),new H({color:3800852,emissive:3800852,emissiveIntensity:1.5}));U.position.set(.38,.85,-.15),I.add(U),I.position.set(-2.05,0,1.9),I.rotation.y=.55,s.add(I);let O=new Se,L=new w(new X(1.25,.95,.12),new H({color:7421714,roughness:.85,flatShading:!0}));L.position.y=1.05,L.castShadow=!0,O.add(L);for(let B of[-.36,0,.36]){let A=new w(new X(.24,.32,.03),new H({color:16708551,emissive:7877903,emissiveIntensity:.2}));A.position.set(B,1.06,.07),O.add(A)}O.position.set(0,0,-2.25),s.add(O);let P=new Se,V=new w(new X(1.1,.62,.72),new H({color:9584654,roughness:.85,flatShading:!0}));V.position.y=.52,V.castShadow=!0,P.add(V);let q=new w(new j(.38,.38,1.08,6,1,!1,0,Math.PI),new H({color:14078929,roughness:.9,flatShading:!0}));if(q.rotation.z=Math.PI/2,q.position.y=.82,P.add(q),P.position.set(2.95,0,1.45),P.rotation.y=-.65,s.add(P),o){let B=new w(new j(1.05,1.05,.14,14),new H({color:959977,emissive:223649,emissiveIntensity:.55,roughness:.2,transparent:!0,opacity:.9}));B.position.set(0,.04,.25),s.add(B);let A=new w(new Be(.85,8,6,0,Math.PI*2,0,Math.PI/2),new H({color:8843180,emissive:1409085,emissiveIntensity:.45,transparent:!0,opacity:.55,flatShading:!0}));A.position.set(-1.3,0,-2.1),s.add(A)}else if(a){let B=new w(new rt(1.18,.11,6,16),new H({color:9741240,metalness:.65,roughness:.35,flatShading:!0}));B.rotation.x=Math.PI/2,B.position.set(0,.12,.4),s.add(B);let A=new w(new j(.32,.45,2.2,6),new H({color:4674921,metalness:.5,roughness:.45,flatShading:!0}));A.position.set(1.65,1.1,-2.55),A.castShadow=!0,s.add(A);let F=new w(new De(.42,.28,8),new H({color:3718648,emissive:165063,emissiveIntensity:.7,flatShading:!0}));F.position.set(1.65,2.35,-2.55),F.rotation.x=.7,s.add(F),c.radarDish=F}else{let B=new H({color:4674921,roughness:.8});for(let[z,ee]of[[-.28,-.28],[.28,-.28],[-.28,.28],[.28,.28]]){let xe=new w(new j(.04,.05,1.65,4),B);xe.position.set(-1.35+z,.82,-2.45+ee),s.add(xe)}let A=new w(new j(.54,.54,.82,8),new H({color:9741240,roughness:.65,flatShading:!0}));A.position.set(-1.35,1.92,-2.45),A.castShadow=!0,s.add(A);let F=new w(new lt(.2,0),new H({color:16347926,emissive:16347926,emissiveIntensity:1.8}));F.position.set(0,.24,.35),s.add(F),c.beacons.push(F)}}if(t){let u=Ii(t);if(u.position.set(0,0,1.35),s.add(u),t.companion&&t.companion.id){let x=Li(t.companion);x.position.set(1.75,0,1.85),x.rotation.y=-.6,s.add(x),c.companions.push(x)}}return c}function nd(s){let e=new Se,t=new H({color:3359061,metalness:.55,roughness:.45,flatShading:!0}),n=new H({color:1976635,roughness:.78,flatShading:!0}),i=new H({color:16436245,emissive:8736014,emissiveIntensity:.45,roughness:.45,flatShading:!0}),r=new H({color:1920728,roughness:.55,flatShading:!0}),o=new w(new X(6,.3,18),n);o.position.set(0,-1.65,-7),e.add(o);let a=new w(new X(6,.3,18),n);a.position.set(0,2.35,-7),e.add(a);let c=new w(new X(.4,4.2,18),n);c.position.set(-2.9,.35,-7),e.add(c);let l=c.clone();l.position.x=2.9,e.add(l);for(let y=-2;y>=-14;y-=3){let R=new w(new X(5.6,.25,.35),t);R.position.set(0,2.1,y),e.add(R);let T=new w(new X(1.4,.08,.24),new H({color:8843180,emissive:3800852,emissiveIntensity:1.5}));T.position.set(0,1.98,y),e.add(T)}let h=new w(new X(1.2,4.4,1.2),t);h.position.set(-2.4,.35,0),e.add(h);let p=h.clone();p.position.x=2.4,e.add(p);let d=new w(new X(6.2,1.1,1.2),t);d.position.set(0,2.25,0),e.add(d);let f=new Se;f.position.set(0,.2,.15);let u=new w(new j(1.65,1.65,.55,16),t);u.rotation.x=Math.PI/2,u.castShadow=!0,f.add(u);let x=new w(new rt(1.08,.12,6,16),i);x.position.z=.28,f.add(x);let m=new w(new j(.68,.68,.64,12),r);m.rotation.x=Math.PI/2,f.add(m);for(let y=0;y<8;y++){let R=y/8*Math.PI*2,T=new w(new X(.42,.42,.58),t);T.position.set(Math.cos(R)*1.72,Math.sin(R)*1.72,0),T.rotation.z=R,f.add(T)}let g=new w(new Be(.18,8,6),new H({color:16436245,emissive:16096779,emissiveIntensity:2}));g.position.set(0,1.72,.68),e.add(g);let _=new $t(16436245,3.6,10);_.position.set(0,1.6,1.4),e.add(_);let M=new $t(3800852,2.8,16);return M.position.set(0,1.2,-5.5),e.add(M),e.add(f),s.add(e),{group:e,doorPivot:f,beacon:g,warnLight:_}}function zm(s,e=3800852){if(typeof s=="string"&&s.startsWith("#")){let t=parseInt(s.slice(1),16);if(Number.isFinite(t))return t}return e}function id(s,e,t,n=50,i=50,r=null){if(!s||!t||!t.inCityHub)return;let o=t.inCityHub,a=o==="ghost_city",c=t.townStations?Object.values(t.townStations):[],l=Array.isArray(t.townProps)?t.townProps:[];e&&(e.cityRings=[],e.cityRadars=[]);let h=(m,g)=>[m-n/2+.5,g-i/2+.5],p=(m,g)=>typeof r=="function"?r(Math.round(m),Math.round(g)):!0,d=new H({color:4674921,metalness:.48,roughness:.45,flatShading:!0}),f=new H({color:1976635,metalness:.55,roughness:.4,flatShading:!0}),u=new H({color:7877903,roughness:.85,flatShading:!0}),x=new H({color:o==="new_arroyo"?14251782:o==="steel_citadel"?6583435:a?3621201:10576391,roughness:.85,flatShading:!0});for(let m of c){if(!m||!p(m.x,m.y))continue;let g=zm(m.color,3800852),[_,M]=h(m.x,m.y),[y,R]=h(m.bx,m.by),T=new Se,E=new w(new rt(.42,.05,6,16),new H({color:g,emissive:g,emissiveIntensity:1.35}));E.rotation.x=Math.PI/2,E.position.y=.05,T.add(E);let v=new w(new lt(.16,0),new H({color:g,emissive:g,emissiveIntensity:1.5,flatShading:!0}));v.position.y=.72,T.add(v),T.position.set(_,0,M),s.add(T),e&&e.cityRings&&e.cityRings.push({gem:v,ring:E,baseY:.72,phase:m.x*.4+m.y*.7});let I=new Se;if(I.position.set(y,0,R),m.kind==="gate"){let C=new w(new X(.9,2.8,.9),d);C.position.set(-1.15,1.4,0),C.castShadow=!0,I.add(C);let N=C.clone();N.position.x=1.15,I.add(N);let U=new w(new X(3.4,.7,1),f);U.position.set(0,2.95,0),U.castShadow=!0,I.add(U);let O=new w(new X(1.6,.35,.2),new H({color:g,emissive:g,emissiveIntensity:1.3}));O.position.set(0,2.95,-.52),I.add(O)}else if(m.kind==="shop"){let C=new w(new X(2.8,2,3.2),x);C.position.y=1,C.castShadow=!0,I.add(C);let N=new w(new X(3.2,.28,3.6),new H({color:o==="steel_citadel"?1920728:o==="new_arroyo"?1409085:11817737,roughness:.7,flatShading:!0}));N.position.y=2.12,N.castShadow=!0,I.add(N);let U=new w(new X(.9,.12,2.4),new H({color:g,emissive:g,emissiveIntensity:.45,roughness:.5}));U.position.set(1.65,1.45,0),U.rotation.z=-.25,I.add(U)}else if(m.kind==="clinic"){let C=new w(new X(2.8,2.1,3.2),new H({color:14870768,roughness:.75,flatShading:!0}));C.position.y=1.05,C.castShadow=!0,I.add(C);let N=new w(new X(3,.25,3.4),d);N.position.y=2.22,I.add(N);let U=new H({color:15680580,emissive:15680580,emissiveIntensity:1.25}),O=new w(new X(.95,.35,.22),U);O.position.set(0,2.58,0);let L=new w(new X(.35,.95,.22),U);L.position.set(0,2.58,0),I.add(O,L)}else if(m.kind==="crafting"){let C=new w(new X(2.6,1.5,2.4),f);C.position.y=.75,C.castShadow=!0,I.add(C);let N=new w(new X(2.9,.22,2.7),u);N.position.y=2.15,I.add(N);let U=new w(new Be(.32,7,5),new H({color:16347926,emissive:16347926,emissiveIntensity:1.7}));U.position.set(0,1.68,.6),I.add(U)}else if(m.kind==="town_hall"){let C=new w(new X(4.4,2.35,2.8),x);C.position.y=1.18,C.castShadow=!0,I.add(C);let N=new w(new De(2.6,1.2,4),new H({color:g,emissive:g,emissiveIntensity:.35,roughness:.65,flatShading:!0}));N.rotation.y=Math.PI/4,N.position.y=2.95,I.add(N)}else if(m.kind==="bounties"){let C=new w(new X(2.4,2.1,.45),u);C.position.y=1.1,C.castShadow=!0,I.add(C);for(let N of[-.65,0,.65]){let U=new w(new X(.42,.56,.08),new H({color:16708551,emissive:7877903,emissiveIntensity:.35}));U.position.set(N,1.25,.26),I.add(U)}}else if(m.kind==="companions"){let C=new w(new De(1.6,2.1,5),new H({color:7020968,roughness:.85,flatShading:!0}));C.position.y=1.05,C.castShadow=!0,I.add(C)}else if(m.kind==="caravan"){let C=new w(new X(2.4,1.3,1.8),u);C.position.y=.85,C.castShadow=!0,I.add(C);let N=new w(new j(.95,.95,2.3,8,1,!1,0,Math.PI),new H({color:947344,roughness:.8,flatShading:!0}));N.rotation.z=Math.PI/2,N.position.y=1.5,I.add(N)}else if(m.kind==="arena"){let C=new w(new j(2.5,2.7,.32,8),f);C.position.y=.16,C.receiveShadow=!0,I.add(C);for(let U=0;U<8;U++){let O=U/8*Math.PI*2,L=new w(new j(.1,.12,1.9,6),d);L.position.set(Math.cos(O)*2.3,1.05,Math.sin(O)*2.3),L.castShadow=!0,I.add(L)}let N=new w(new rt(2.25,.08,6,16),new H({color:15680580,emissive:15680580,emissiveIntensity:1.15}));N.rotation.x=Math.PI/2,N.position.y=1.92,I.add(N)}else if(m.kind==="supply_crate"){let C=new w(new X(1.1,.95,1.1),u);C.position.set(-.35,.48,0);let N=new w(new X(.95,.85,.95),d);N.position.set(.45,.43,.25),I.add(C,N)}else if(m.kind==="spring"){let C=new w(new rt(.85,.14,6,14),new H({color:2282478,emissive:440020,emissiveIntensity:1.15}));C.rotation.x=Math.PI/2,C.position.y=.12,I.add(C)}else if(m.kind==="ghost_reactor"){let C=new w(new j(1.6,1.9,1.2,8),f);C.position.y=.6;let N=new w(new j(.82,.82,2.7,10),new H({color:4906624,emissive:3800852,emissiveIntensity:1.75}));N.position.y=1.65,I.add(C,N)}else if(m.kind==="ghost_terminal"){let C=new w(new X(1.8,1.9,1.4),f);C.position.y=.95;let N=new w(new X(1.1,.65,.1),new H({color:12616956,emissive:11032055,emissiveIntensity:1.5}));N.position.set(.92,1.25,0),N.rotation.y=Math.PI/2,I.add(C,N)}else if(m.kind==="ghost_locker"){let C=new w(new X(1.6,2.1,2.6),d);C.position.y=1.05,I.add(C)}else if(m.kind==="ghost_meds"){let C=new w(new X(1.5,1.1,1.5),new H({color:1467700,roughness:.7}));C.position.y=.55,I.add(C)}s.add(I)}for(let m of l){if(!m||!p(m.x,m.y))continue;let[g,_]=h(m.x,m.y),M=new Se;if(M.position.set(g,0,_),m.kind==="watertower"){for(let[T,E]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]]){let v=new w(new j(.11,.14,3.1,6),d);v.position.set(T,1.55,E),v.castShadow=!0,M.add(v)}let y=new w(new j(1.35,1.35,1.75,10),new H({color:9584654,roughness:.75,flatShading:!0}));y.position.y=3.85,y.castShadow=!0,M.add(y);let R=new w(new De(1.5,.9,10),f);R.position.y=5.15,M.add(R)}else if(m.kind==="greenhouse"){let y=new w(new Be(2.1,12,8,0,Math.PI*2,0,Math.PI/2),new H({color:3462041,emissive:366185,emissiveIntensity:.5,transparent:!0,opacity:.65,flatShading:!0}));y.position.y=1.9,M.add(y)}else if(m.kind==="radar_tower"){let y=new w(new j(.32,.65,3.6,8),f);y.position.y=2.3,M.add(y);let R=new w(new De(1.05,.55,8,1,!0),new H({color:9741240,side:Et,metalness:.55,roughness:.35}));R.position.y=4.35,R.rotation.x=Math.PI*.68,M.add(R),e&&e.cityRadars&&e.cityRadars.push(R)}else if(m.kind==="lamp"){let y=new w(new j(.06,.09,2.2,6),f);y.position.y=1.1;let R=a?11032055:16707722,T=new w(new Be(.18,6,5),new H({color:R,emissive:R,emissiveIntensity:1.7}));T.position.y=2.25,M.add(y,T)}else if(m.kind==="ghost_ruin"){let y=new w(new X(1.4,2.9,1.4),x);y.position.y=1.45,y.rotation.z=.09,y.castShadow=!0,M.add(y)}else if(m.kind==="beacon"){let y=new w(new j(.08,.16,3.1,6),d);y.position.y=1.55;let R=new w(new Be(.24,8,6),new H({color:12616956,emissive:11032055,emissiveIntensity:1.8}));R.position.y=3.2,M.add(y,R)}s.add(M)}}function Dl(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function km(s,e){let t=String(e?.props?.color||s?.color||""),n=String(e?.props?.rarity||s?.rarity||""),i=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),r=Number(e?.props?.modCount||0);return t.includes("yellow")||t.includes("amber")||n==="legendary"?16436245:t.includes("cyan")||t.includes("purple")||n==="rare"||n==="epic"||i>0||r>0?2282478:3800852}function sd(s,e={},t=null){Dl(s);let n=t||{},i=n.equip||{},o=ea(n).isPower?3718648:3800852,a=new Se;s.add(a);let c=new w(new j(1.15,1.32,.22,16),new H({color:728848,roughness:.75,metalness:.25,flatShading:!0}));c.position.y=-.11,c.receiveShadow=!0,a.add(c);let l=new w(new rt(1.06,.03,8,24),new H({color:o,emissive:o,emissiveIntensity:1.5}));l.rotation.x=Math.PI/2,l.position.y=.02,a.add(l);let h=new w(new rt(.68,.015,6,24),new H({color:o,emissive:o,emissiveIntensity:1.8,transparent:!0,opacity:.55}));h.rotation.x=Math.PI/2,h.position.y=.35,s.add(h);let p=Ii(n);p.scale.setScalar(1.38);let d=String(i.head?.id||"").toLowerCase();if(d){let u=new Se;if(d.includes("mask")||d.includes("gas")){let x=new H({color:3359061,metalness:.45,roughness:.4,flatShading:!0}),m=new w(new j(.055,.055,.08,8),x);m.rotation.x=Math.PI/2,m.position.set(-.07,.72,-.17),u.add(m);let g=new w(new j(.055,.055,.08,8),x);g.rotation.x=Math.PI/2,g.position.set(.07,.72,-.17),u.add(g)}else if(d.includes("hat")||d.includes("hut")||d.includes("cap")){let x=new H({color:7877903,roughness:.85,flatShading:!0}),m=new w(new j(.28,.28,.03,12),x);m.position.set(0,.9,0),u.add(m);let g=new w(new j(.15,.17,.14,10),x);g.position.set(0,.97,0),u.add(g)}else{let x=d.includes("power")?13358561:d.includes("combat")?4153874:5722958,m=new w(new Be(.21,10,8,0,Math.PI*2,0,Math.PI*.65),new H({color:x,metalness:.35,roughness:.5,flatShading:!0}));m.position.set(0,.8,0),u.add(m)}p.add(u)}if(i.arms){let u=String(i.arms.id||"").includes("power")?9741240:7877903,x=new H({color:u,metalness:.35,roughness:.55,flatShading:!0});for(let m of[-.24,.24]){let g=new w(new X(.09,.22,.11),x);g.position.set(m,.45,0),p.add(g)}}if(i.legs||i.feet){let u=new H({color:i.feet?3359061:5722958,metalness:.3,roughness:.6,flatShading:!0});for(let x of[-.09,.09]){if(i.legs){let m=new w(new X(.13,.11,.14),u);m.position.set(x,.2,-.02),p.add(m)}if(i.feet){let m=new w(new X(.13,.08,.19),u);m.position.set(x,.04,-.03),p.add(m)}}}if(i.back){let u=String(i.back.id||"").toLowerCase(),x=u.includes("expedition")||u.includes("vault")||u.includes("military")||u.includes("tactical"),m=new w(new j(.06,.06,x?.34:.24,8),new H({color:x?1409085:9584654,roughness:.8,flatShading:!0}));m.rotation.z=Math.PI/2,m.position.set(0,.63,.21),p.add(m)}a.add(p);let f=null;return n.companion&&(f=Li(n.companion),f.scale.setScalar(1.15),f.position.set(-.62,0,.28),f.rotation.y=.25,a.add(f)),{kind:"char",turntable:a,player:p,companion:f,scanRing:l,scanBeam:h}}function Vm(s,e,t){let n=new Se,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.name||"").toLowerCase(),o=Number(e?.upgradeLevel||e?.props?.upgradeLevel||0),a=Number(e?.props?.modCount||0),c=new H({color:3359061,metalness:.65,roughness:.35,flatShading:!0}),l=new H({color:9741240,metalness:.72,roughness:.3,flatShading:!0}),h=new H({color:8142620,roughness:.8,flatShading:!0}),p=i.includes("laser")||i.includes("plasma")||i.includes("gauss")||i.includes("alien")||i.includes("tesla"),d=i.includes("minigun")||i.includes("launcher")||i.includes("flamer")||i.includes("fatman")||i.includes("gatling");if(!s?.ammoType&&(i.includes("knife")||i.includes("sword")||i.includes("machete")||i.includes("bat")||i.includes("hammer")||i.includes("sledge")||i.includes("club")||i.includes("blade")||i.includes("fist")||i.includes("ripper")||i.includes("spear")||!i.includes("gun")&&!i.includes("pistol")&&!i.includes("rifle")&&!p)){if(i.includes("hammer")||i.includes("sledge")||r.includes("hammer")){let u=new w(new j(.045,.055,1.35,8),h);u.position.y=-.15,n.add(u);let x=new w(new X(.54,.3,.32),c);x.position.y=.5,n.add(x);let m=new w(new j(.09,.11,.16,8),new H({color:16347926,emissive:15357964,emissiveIntensity:1.2}));m.rotation.z=Math.PI/2,m.position.set(.3,.5,0),n.add(m)}else if(i.includes("bat")||i.includes("club")||r.includes("schläger")){let u=new w(new j(.08,.035,1.25,10),h);n.add(u);let x=new w(new j(.09,.09,.14,10),l);x.position.y=.38,n.add(x)}else{let u=new w(new j(.04,.045,.32,8),h);u.position.y=-.45,n.add(u);let x=new w(new X(.32,.05,.1),c);x.position.y=-.27,n.add(x);let m=i.includes("sword")||i.includes("machete")?.96:.62,g=new w(new X(.09,m,.03),l);g.position.y=-.22+m/2,n.add(g)}n.rotation.z=-.42}else if(d){let u=new w(new X(.36,.32,.85),c);n.add(u);let x=new w(new j(.2,.2,.32,10),h);x.rotation.z=Math.PI/2,x.position.set(0,-.22,.1),n.add(x);for(let m=0;m<4;m++){let g=m/4*Math.PI*2,_=new w(new j(.035,.035,.88,6),l);_.rotation.x=Math.PI/2,_.position.set(Math.cos(g)*.09,Math.sin(g)*.09,-.78),n.add(_)}n.rotation.y=.45}else if(p){let u=i.includes("plasma")||i.includes("alien")?3800852:3718648,x=new H({color:u,emissive:u,emissiveIntensity:1.6}),m=new w(new X(.18,.22,.72),c);n.add(m);let g=new w(new X(.13,.2,.38),h);g.position.set(0,-.05,.48),n.add(g);let _=new w(new j(.06,.07,.56,8),l);_.rotation.x=Math.PI/2,_.position.set(0,.03,-.58),n.add(_);for(let y of[-.42,-.6,-.76]){let R=new w(new rt(.09,.02,6,12),x);R.position.set(0,.03,y),n.add(R)}let M=new w(new j(.055,.055,.24,8),x);M.position.set(0,-.18,-.05),n.add(M),n.rotation.y=.55}else{let u=i.includes("pistol")||i.includes("revolver")||i.includes("10mm")||i.includes("44"),x=u?.46:.78,m=u?.34:.68,g=new w(new X(.14,.17,x),c);n.add(g);let _=new w(new X(.11,.28,.13),h);if(_.position.set(0,-.19,x*.25),_.rotation.x=.22,n.add(_),!u){let R=new w(new X(.11,.18,.38),h);if(R.position.set(0,-.04,x/2+.16),n.add(R),i.includes("sniper")||i.includes("marksman")){let T=new w(new j(.04,.04,.36,8),l);T.rotation.x=Math.PI/2,T.position.set(0,.15,-.05),n.add(T)}}let M=new w(new j(.035,.04,m,8),l);M.rotation.x=Math.PI/2,M.position.set(0,.03,-(x/2+m/2-.04)),n.add(M);let y=new w(new X(.08,.24,.11),l);y.position.set(0,-.18,-.08),y.rotation.x=-.15,n.add(y),n.rotation.y=.55}if(o>0||a>0){let u=new w(new rt(.16,.02,6,16),new H({color:t,emissive:t,emissiveIntensity:1.5}));u.position.set(0,.24,0),n.add(u)}return n}function Wm(s,e,t){let n=new Se,i=String(s?.type||""),r=String(e?.id||s?.id||"").toLowerCase(),o=r.includes("power"),a=r.includes("combat"),c=o?9741240:a?4153874:r.includes("vault")?2450411:7877903,l=new H({color:c,metalness:o?.55:.2,roughness:o?.4:.72,flatShading:!0}),h=new H({color:3359061,metalness:.4,roughness:.5,flatShading:!0}),p=new H({color:t,emissive:t,emissiveIntensity:1.3});if(i==="head")if(r.includes("mask")||r.includes("gas")){let d=new w(new bt(.32,1),h);n.add(d);for(let u of[-.14,.14]){let x=new w(new j(.07,.07,.06,8),p);x.rotation.x=Math.PI/2,x.position.set(u,.06,-.28),n.add(x)}let f=new w(new j(.1,.12,.16,8),l);f.rotation.x=Math.PI/2,f.position.set(0,-.14,-.3),n.add(f)}else{let d=new w(new Be(.36,12,8),l);n.add(d);let f=new w(new X(.42,.14,.16),p);f.position.set(0,.03,-.28),n.add(f)}else if(i==="body"){let d=new w(new j(.34,.3,.68,8),l);n.add(d);for(let u of[-.42,.42]){let x=new w(new X(.2,.22,.28),o?l:h);x.position.set(u,.22,0),n.add(x)}let f=new w(new X(.24,.14,.08),p);f.position.set(0,.12,-.32),n.add(f)}else if(i==="back"){let d=new w(new X(.5,.62,.3),l);n.add(d);let f=new w(new X(.36,.26,.12),h);f.position.set(0,-.12,-.18),n.add(f);let u=new w(new j(.1,.1,.56,8),p);u.rotation.z=Math.PI/2,u.position.set(0,.36,0),n.add(u)}else if(i==="feet")for(let d of[-.2,.2]){let f=new w(new j(.11,.13,.38,8),l);f.position.set(d,.06,.06),n.add(f);let u=new w(new X(.24,.12,.42),h);u.position.set(d,-.16,-.04),n.add(u)}else for(let d of[-.22,.22]){let f=new w(new j(.13,.15,.48,7),l);f.position.set(d,0,0),n.add(f);let u=new w(new rt(.145,.025,6,12),h);u.rotation.x=Math.PI/2,u.position.set(d,.1,0),n.add(u)}return n}function Xm(s,e,t){let n=new Se,i=String(e?.id||s?.id||"").toLowerCase(),r=String(s?.type||"");if(i.includes("stimpack")||i.includes("radaway")||i.includes("radx")||r==="consumable"&&!i.includes("cola")&&!i.includes("water")&&!s?.raw){let c=i.includes("rad")?16096779:i.includes("buff")||i.includes("jet")?2282478:15680580,l=new w(new j(.14,.14,.56,10),new H({color:c,emissive:c,emissiveIntensity:.9,flatShading:!0}));n.add(l);let h=new w(new j(.16,.16,.1,10),new H({color:9741240,metalness:.6,roughness:.35}));h.position.y=.31,n.add(h);let p=new w(new j(.02,.02,.34,6),new H({color:14870768,metalness:.85,roughness:.2}));return p.position.y=-.42,n.add(p),n.rotation.z=-.35,n}if(i.includes("cola")||i.includes("water")||i.includes("quantum")){let c=i.includes("quantum")?3718648:i.includes("water")?6333946:14427686,l=new w(new j(.18,.22,.55,10),new H({color:c,emissive:c,emissiveIntensity:i.includes("quantum")?1.4:.45,roughness:.25}));n.add(l);let h=new w(new j(.08,.16,.26,10),new H({color:c,emissive:c,emissiveIntensity:.5,roughness:.25}));h.position.y=.38,n.add(h);let p=new w(new j(.09,.09,.06,10),new H({color:16436245,metalness:.6,roughness:.3}));return p.position.y=.52,n.add(p),n}if(r==="ammo"){let c=new w(new X(.56,.34,.36),new H({color:4153874,roughness:.7,flatShading:!0}));c.position.y=-.05,n.add(c);let l=new H({color:15381256,metalness:.75,roughness:.3});for(let h of[-.14,0,.14]){let p=new w(new j(.045,.05,.28,8),l);p.position.set(h,.24,.04),n.add(p)}return n}if(r==="weapon_mod"||r==="armor_mod"){let c=new w(new j(.32,.32,.14,8),new H({color:6583435,metalness:.7,roughness:.35,flatShading:!0}));c.rotation.x=Math.PI/2,n.add(c);let l=new w(new Be(.14,8,8),new H({color:t,emissive:t,emissiveIntensity:1.5}));return n.add(l),n}if(r==="grenade"||i.includes("grenade")||i.includes("mine")){let c=new w(new bt(.28,1),new H({color:3560212,roughness:.6,flatShading:!0}));n.add(c);let l=new w(new rt(.09,.02,6,12),new H({color:16436245,metalness:.8,roughness:.2}));return l.position.set(.14,.28,0),n.add(l),n}if(s?.raw||i.includes("steak")||i.includes("meat")||i.includes("stew")||i.includes("cake")||i.includes("roast")){let c=new w(new j(.42,.36,.08,12),new H({color:9741240,metalness:.5,roughness:.4}));c.position.y=-.18,n.add(c);let l=new w(new hn(.26,0),new H({color:s?.raw?12131356:9584654,roughness:.78,flatShading:!0}));return l.scale.set(1.25,.62,.95),l.position.y=-.02,n.add(l),n}let o=new w(new X(.52,.44,.44),new H({color:4674921,metalness:.45,roughness:.55,flatShading:!0}));n.add(o);let a=new w(new X(.55,.1,.47),new H({color:t,emissive:t,emissiveIntensity:.8}));return n.add(a),n}function rd(s,e,t=null){Dl(s);let n=km(e,t),i=new Se;s.add(i);let r=new w(new j(.75,.88,.14,16),new H({color:465420,roughness:.7,metalness:.3,flatShading:!0}));r.position.y=-.58,i.add(r);let o=new w(new rt(.72,.022,8,24),new H({color:n,emissive:n,emissiveIntensity:1.6}));o.rotation.x=Math.PI/2,o.position.y=-.49,i.add(o);let a=String(e?.type||""),c;return a==="weapon"?c=Vm(e,t,n):["head","body","arms","legs","feet","back"].includes(a)?c=Wm(e,t,n):c=Xm(e,t,n),c.position.y=.08,i.add(c),{kind:"item",turntable:i,itemMesh:c,scanRing:o}}function od(s){Dl(s);let e=new Se,t=new w(new j(1.05,1.2,.16,14),new H({color:4930086,roughness:.92,flatShading:!0}));t.position.y=-.45,e.add(t);let n=new w(new X(.95,.44,.62),new H({color:7877903,roughness:.85,flatShading:!0}));n.position.set(-.22,-.02,-.15),e.add(n);let i=new w(new j(.34,.34,.92,6,1,!1,0,Math.PI),new H({color:15197668,roughness:.9,flatShading:!0}));i.rotation.z=Math.PI/2,i.position.set(-.22,.2,-.15),e.add(i);for(let[a,c]of[[-.55,.19],[.12,.19],[-.55,-.49],[.12,-.49]]){let l=new w(new j(.18,.18,.06,10),new H({color:4528643,roughness:.85}));l.rotation.x=Math.PI/2,l.position.set(a,-.19,c),e.add(l)}let r=new w(new lt(.09,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.8}));r.position.set(.32,.25,.14),e.add(r);let o=Mn(14251782,4528643);return o.position.set(.45,-.37,.22),o.rotation.y=-.35,o.scale.setScalar(.75),e.add(o),s.add(e),{kind:"caravan",itemMesh:e}}var ad={market:{floorA:3361609,floorB:2636601,wallCol:8142632,wallAccent:3718648,plinthTop:2240560,plinthCore:1120794,skyCol:726552,ambientInt:.78,sunInt:.65,wallHeight:.98},tower:{floorA:2239805,floorB:1647152,wallCol:3359061,wallAccent:2282478,plinthTop:1581616,plinthCore:725274,skyCol:528412,ambientInt:.68,sunInt:.58,wallHeight:1.08},military:{floorA:2831938,floorB:2107699,wallCol:4674921,wallAccent:16436245,plinthTop:1976635,plinthCore:988970,skyCol:659736,ambientInt:.72,sunInt:.6,wallHeight:1.06},raider:{floorA:4008479,floorB:3088407,wallCol:7027236,wallAccent:16347926,plinthTop:2693650,plinthCore:1445129,skyCol:1444872,ambientInt:.74,sunInt:.62,wallHeight:1.02},cave:{floorA:2893345,floorB:2235673,wallCol:4932155,wallAccent:3800852,plinthTop:2038551,plinthCore:1117708,skyCol:594186,ambientInt:.62,sunInt:.48,wallHeight:1.05}};function ds(s="cave",e=1){let t=ad[s]||ad.cave,n=Math.max(0,Math.min(4,Number(e||1)-1));return Object.assign({},t,{ambientInt:Math.max(.45,t.ambientInt-n*.04)})}function Hl(s,e="cave"){let t=new Se,n=ds(e);if(s==="v"){let i=new H({color:3359061,roughness:.6,metalness:.35,flatShading:!0}),r=new w(new X(.92,.14,.92),i);r.position.y=.07,t.add(r);let o=new w(new X(.66,.16,.66),new H({color:132631,emissive:4988309,emissiveIntensity:.4}));o.position.y=.08,t.add(o);for(let l=0;l<3;l++){let h=new w(new X(.58,.06,.16),i);h.position.set(0,.09-l*.04,-.18+l*.18),t.add(h)}let a=new H({color:16436245,roughness:.5,flatShading:!0});for(let l of[-.4,.4]){let h=new w(new j(.03,.03,.42,6),a);h.position.set(l,.25,-.35),t.add(h)}let c=new w(new De(.18,.36,4),new H({color:11032055,emissive:11032055,emissiveIntensity:1.5,flatShading:!0}));return c.rotation.x=Math.PI,c.position.y=.72,t.add(c),t}if(s==="E"){let i=new H({color:4674921,metalness:.4,roughness:.5,flatShading:!0});for(let a of[-.42,.42]){let c=new w(new X(.16,1.12,.24),i);c.position.set(a,.56,0),c.castShadow=!0,t.add(c)}let r=new w(new X(1.04,.2,.28),i);r.position.set(0,1.15,0),t.add(r);let o=new w(new X(.68,.96,.08),new H({color:2282478,emissive:2282478,emissiveIntensity:1.2,transparent:!0,opacity:.85}));return o.position.set(0,.52,0),t.add(o),t}if(s==="X"||s==="B"){let i=s==="B",r=new H({color:i?4674921:7877903,metalness:.45,roughness:.55,flatShading:!0}),o=new H({color:i?6583435:16436245,metalness:.65,roughness:.35,flatShading:!0}),a=new w(new X(.76,.36,.52),r);a.position.y=.18,a.castShadow=!0,t.add(a);let c=new w(new X(.78,.12,.54),o);if(i?(c.rotation.x=-1.25,c.position.set(0,.52,-.24)):c.position.set(0,.42,0),t.add(c),!i){let l=new w(new X(.14,.14,.08),new H({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.5}));l.position.set(0,.26,.27),t.add(l);let h=new w(new lt(.15,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));h.position.y=.78,t.add(h)}return t}return t}function ld(s,e,t,n,i,r){if(!s||!t||!Array.isArray(t.currentMap))return;e.dungeonPulses||(e.dungeonPulses=[]),e.dungeonFlames||(e.dungeonFlames=[]);let o=String(t.dungeonType||"cave"),a=ds(o,t.dungeonLevel||1),c=t.currentMap,l=0;for(let h=2;h<i-2&&l<26;h++){let p=c[h];if(p)for(let d=2;d<n-2&&l<26;d++){let f=p[d];if(!(f==="#"||f==="^")||r&&!r(d,h)||qe(d*13+7,h*19+3)<.9||!(c[h-1]?.[d]==="."||c[h+1]?.[d]==="."||p[d-1]==="."||p[d+1]==="."))continue;let g=d-n/2+.5,_=h-i/2+.5,M=new Se;if(o==="cave"){let y=new w(new lt(.2,0),new H({color:3800852,emissive:3800852,emissiveIntensity:1.4,flatShading:!0}));y.scale.set(.85,1.55,.85),y.position.y=1.08,M.add(y),e.dungeonPulses.push({mesh:y,baseY:1.08,phase:d+h})}else if(o==="raider"){let y=new w(new j(.18,.2,.44,8),new H({color:8138002,roughness:.85,flatShading:!0}));y.position.y=1.15,M.add(y);let R=new w(new lt(.16,0),new H({color:16486972,emissive:16347926,emissiveIntensity:1.9}));R.position.y=1.48,M.add(R),e.dungeonFlames.push({mesh:R,baseY:1.48,phase:d*.7+h})}else{let y=new w(new X(.24,.12,.24),new H({color:a.wallAccent,emissive:a.wallAccent,emissiveIntensity:1.4}));y.position.y=a.wallHeight*1.15+.08,M.add(y),e.dungeonPulses.push({mesh:y,baseY:y.position.y,phase:d+h})}M.position.set(g,0,_),s.add(M),l++}}}function cd(s,e="cave"){for(;s.children.length>0;){let h=s.children[0];s.remove(h)}let t=String(e||"cave"),n=ds(t,1),i=new Se,r=new w(new j(1.1,1.25,.22,12),new H({color:n.floorA,roughness:.9,flatShading:!0}));r.position.y=-.34,i.add(r);let o=new H({color:n.wallCol,roughness:.78,flatShading:!0});for(let h of[-.72,.72]){let p=new w(new X(.36,n.wallHeight*1.1,.36),o);p.position.set(h,n.wallHeight*1.1/2-.23,-.25),i.add(p)}let a=new w(new X(1.85,.24,.38),o);a.position.set(0,n.wallHeight*1.1-.12,-.25),i.add(a);let c=new w(new X(.95,.12,.42),new H({color:n.wallAccent,emissive:n.wallAccent,emissiveIntensity:1.3}));c.position.set(0,n.wallHeight*1.1-.12,-.24),i.add(c);let l=Hl("v",t);return l.position.set(0,-.22,.28),l.scale.setScalar(.88),i.add(l),s.add(i),{itemMesh:i,theme:n}}function hd(s){if(s)for(;s.children.length>0;){let e=s.children[0];s.remove(e),e.traverse&&e.traverse(t=>{if(t.geometry&&typeof t.geometry.dispose=="function"&&t.geometry.dispose(),t.material){let n=Array.isArray(t.material)?t.material:[t.material];for(let i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}function dd(s,e={}){hd(s);let t=String(e.minigameType||"hacking"),n=e.mgState||{},i=new w(new X(3.4,.18,2.2),new H({color:1976635,roughness:.85,metalness:.25,flatShading:!0}));i.position.y=-.1,i.receiveShadow=!0,s.add(i);let r={kind:"minigame",minigameType:t,updateState:null};if(t==="lockpicking"){let l=new w(new j(.72,.72,.28,16),new H({color:6583435,metalness:.65,roughness:.35,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.62,-.15),s.add(l);let h=new Se;h.position.set(0,.62,.02);let p=new w(new j(.42,.42,.16,14),new H({color:11817737,metalness:.7,roughness:.3,flatShading:!0}));p.rotation.x=Math.PI/2,h.add(p);let d=new w(new X(.08,.34,.18),new H({color:132631}));h.add(d);let f=new w(new X(.06,.65,.05),new H({color:9741240,metalness:.75,roughness:.25}));f.position.set(0,-.35,.12),h.add(f),s.add(h);let u=new Se;u.position.set(0,.62,.14);let x=new w(new j(.022,.022,.86,6),new H({color:14870768,metalness:.85,roughness:.2}));x.position.y=.38,u.add(x);let m=new w(new X(.1,.14,.04),new H({color:16436245,emissive:7421714,emissiveIntensity:.5}));return m.position.y=.8,u.add(m),s.add(u),r.lockCylinder=h,r.pinPivot=u,r.updateState=g=>{if(!g)return;let _=(Number(g.currentAngle)||0)*Math.PI/180,M=(Number(g.lockAngle)||0)*Math.PI/180;u.rotation.z=-_,h.rotation.z=-M},r.updateState(n),r}if(t==="hacking"){let l=new w(new X(1.55,1.12,.92),new H({color:3359061,roughness:.65,metalness:.3,flatShading:!0}));l.position.set(0,.56,-.15),s.add(l);let h=new H({color:339478,emissive:3800852,emissiveIntensity:.75}),p=new w(new X(1.24,.82,.06),h);p.position.set(0,.6,.3),s.add(p);let d=new w(new X(1.42,.12,.45),new H({color:4674921,roughness:.7,flatShading:!0}));d.position.set(0,.06,.55),d.rotation.x=.14,s.add(d);let f=[];for(let u=0;u<4;u++){let x=new w(new X(.14,.08,.08),new H({color:16436245,emissive:16436245,emissiveIntensity:1.3}));x.position.set(-.42+u*.28,1.18,.22),s.add(x),f.push(x)}return r.screen=p,r.attemptLeds=f,r.updateState=u=>{let x=Math.max(0,Number(u?.attempts??4));f.forEach((m,g)=>{let _=g<x;m.material.color.setHex(_?3800852:8330525),m.material.emissive.setHex(_?3800852:4524554),m.material.emissiveIntensity=_?1.4:.3})},r.updateState(n),r}if(t==="dice"){let l=new w(new X(2.6,.08,1.5),new H({color:1332013,roughness:.9}));l.position.y=.03,s.add(l);let h=[],p=new H({color:16707722,roughness:.35,metalness:.15,flatShading:!0});for(let d=0;d<3;d++){let f=new w(new X(.42,.42,.42),p);f.position.set(-.68+d*.68,.32,0),f.castShadow=!0,s.add(f),h.push(f)}return r.diceMeshes=h,r.rolling=!!n.rolling,r.updateState=d=>{if(r.rolling=!!d?.rolling,!r.rolling&&d){let f=[Number(d.d1)||1,Number(d.d2)||1,Number(d.d3)||1];h.forEach((u,x)=>{u.position.y=.32,u.rotation.set(f[x]*.7,f[x]*1.1,0)})}},r.updateState(n),r}if(t==="defusal"){let l=new w(new X(1.7,.56,.96),new H({color:8330525,metalness:.4,roughness:.55,flatShading:!0}));l.position.y=.28,s.add(l);let h=[],p=[15680580,16436245,3800852];for(let f=0;f<3;f++){let u=new w(new rt(.24,.035,6,14,Math.PI),new H({color:p[f],emissive:p[f],emissiveIntensity:.7}));u.position.set(-.48+f*.48,.56,0),s.add(u),h.push(u)}let d=new w(new De(.1,.3,4),new H({color:16436245,emissive:16436245,emissiveIntensity:1.4}));return d.rotation.x=Math.PI,d.position.set(0,1,0),s.add(d),r.wires=h,r.cutter=d,r.updateState=f=>{let u=Number(f?.round||1);h.forEach((m,g)=>{let _=g+1<u;m.visible=!_});let x=Math.max(0,Math.min(100,Number(f?.cursor||50)));d.position.x=(x/100-.5)*1.4},r.updateState(n),r}if(t==="memory"){let l=new w(new X(1.55,.36,1.45),new H({color:1976635,roughness:.6,metalness:.4,flatShading:!0}));l.position.y=.2,l.rotation.x=.22,s.add(l);let h=[];for(let p=0;p<3;p++)for(let d=0;d<3;d++){let f=new H({color:413243,emissive:3800852,emissiveIntensity:.15,flatShading:!0}),u=new w(new X(.32,.16,.32),f);u.position.set(-.42+d*.42,.4-(p-1)*.08,-.36+p*.38),s.add(u),h.push(u)}return r.memButtons=h,r.updateState=p=>{let d=p&&typeof p.activeCell=="number"?p.activeCell:-1;h.forEach((f,u)=>{let x=u===d;f.material.color.setHex(x?3800852:413243),f.material.emissiveIntensity=x?1.8:.15,f.scale.y=x?1.4:1})},r.updateState(n),r}if(t==="wiring"){let l=new w(new X(1.9,.24,1.65),new H({color:988970,roughness:.7,metalness:.3,flatShading:!0}));l.position.y=.12,s.add(l);let h=new Se;return h.position.y=.28,s.add(h),r.cellsGroup=h,r.updateState=p=>{hd(h);let d=Array.isArray(p?.grid)?p.grid:[],f=d.length||3,u=1.35/f;for(let x=0;x<f;x++)for(let m=0;m<f;m++){let _=!!d[x]?.[m]?.powered,M=_?3800852:1467700,y=new w(new X(u*.72,.1,u*.72),new H({color:M,emissive:M,emissiveIntensity:_?1.2:.15,flatShading:!0}));y.position.set((m-(f-1)/2)*u,0,(x-(f-1)/2)*u),h.add(y)}},r.updateState(n),r}let o=new w(new j(.88,.92,.3,14),new H({color:4674921,metalness:.55,roughness:.4,flatShading:!0}));o.rotation.x=Math.PI/2,o.position.set(0,.65,-.18),s.add(o);let a=[],c=Math.max(3,Math.min(5,Number(n.digits||n.guess?.length||3)));for(let l=0;l<c;l++){let h=new w(new j(.18,.18,.14,10),new H({color:11817737,metalness:.65,roughness:.35,flatShading:!0}));h.rotation.z=Math.PI/2,h.position.set((l-(c-1)/2)*.42,.68,.08),s.add(h),a.push(h)}return r.dials=a,r.updateState=l=>{let h=Array.isArray(l?.guess)?l.guess:[],p=Number(l?.cursor??-1);a.forEach((d,f)=>{let u=Number(h[f]||0);d.rotation.x=u/10*Math.PI*2;let x=f===p;d.material.color.setHex(x?16436245:11817737),d.material.emissive.setHex(x?7421714:0),d.material.emissiveIntensity=x?.9:0})},r.updateState(n),r}var Nl=class{constructor(){this.mounted=!1,this.container=null,this.renderer=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.ambientLight=null,this.sunLight=null,this.flashlight=null,this.flashTarget=null,this.campLight=null,this.hoverRing=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=null,this.wadeRing=null,this.playerGroup=null,this.radarCanvas=null,this.radarCtx=null,this._lastNavYaw=null,this.orbit={yaw:.55,pitch:.78,distance:18,targetX:0,targetZ:0},this.pointer={active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},this.raycaster=new Os,this.groundPlane=new jt(new W(0,1,0),0),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this.entityCache={animatedWaterBase:[],towerLights:[],radOrbs:[],campFlames:[],ambientBugs:[],cityRings:[],cityRadars:[],dungeonPulses:[],dungeonFlames:[],stepDust:[],ambientSparks:[],weatherPts:null,weatherKind:"",monsters:[],companions:[],wanderers:[],coopPartners:[]},this.dialogCam={active:!1,targetTx:null,targetTy:null,blend:0,savedYaw:null,savedPitch:null,savedDist:null},this._sharedGeo={},this._sharedMat={},this._boundResize=()=>this.resize(),this.holo={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,terrainGroup:null,markerGroup:null,hoverRing:null,tooltipEl:null,terrainMesh:null,playerBeacon:null,caravanPin:null,poiMeshes:[],radCloudMeshes:[],weatherBands:[],orbit:{yaw:.42,pitch:.74,distance:34,targetX:0,targetZ:0},pointer:{active:new Map,pinchDist:0,down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},lastSig:"",rafId:null,boundResize:()=>this.resizeWorldMap()},this.vats={mounted:!1,container:null,renderer:null,scene:null,camera:null,stageGroup:null,enemyGroup:null,beamGroup:null,ringMesh:null,targetBracket:null,partMap:new Map,focusedPart:"torso",enemySig:"",hitShake:0,hitFlash:0,orbit:{yaw:.35,pitch:.25,distance:3.3},pointer:{down:!1,dragging:!1,startX:0,startY:0,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeVats()},this.sceneStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,kind:"",sig:"",anim:null,lookTarget:new W(0,.7,0),desiredLook:new W(0,.7,0),desiredOffset:new W(.3,3.8,6.6),orbitYawOffset:0,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizeScene()},this.vaultStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,parts:null,startedAt:0,rafId:null,boundResize:()=>this.resizeVault()},this.previewStage={mounted:!1,container:null,renderer:null,scene:null,camera:null,rootGroup:null,anim:null,sig:"",orbitYaw:.45,orbitPitch:.25,pointer:{down:!1,lastX:0,lastY:0},rafId:null,boundResize:()=>this.resizePreview()}}_getTileElevationY(e,t=!1){return t?0:e==="Y"?1.54:e==="^"?1.04:e==="h"?.58:e==="~"?-.14:e==="+"?.1:0}isMounted(){return!!(this.mounted&&this.container&&this.container.parentElement)}isWorldMapMounted(){return!!(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement)}isVatsMounted(){return!!(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement)}isSceneMounted(){return!!(this.sceneStage.mounted&&this.sceneStage.container&&this.sceneStage.container.parentElement)}isVaultMounted(){return!!(this.vaultStage.mounted&&this.vaultStage.container&&this.vaultStage.container.parentElement)}_ensureSharedAssets(){if(this._sharedGeo.box1)return;let e=$h();this._sharedGeo=e.geo,this._sharedMat=e.mat}mount(){if(typeof document>"u")return!1;let e=document.getElementById("map-view");if(!e)return!1;if(this.mounted&&this.container&&this.container.parentElement===e)return this.container.classList.remove("hidden"),this.resize(),!0;this._ensureSharedAssets(),this.unmount(!0);let t=document.createElement("div");t.id="world3d-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none";let n;try{n=new di({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(I){throw new Error("WebGLRenderer init failed: "+(I&&I.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.shadowMap.enabled=!0,n.shadowMap.type=Ln,n.outputColorSpace=St,n.domElement.id="world3d-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("button");i.id="world3d-radar-btn",i.type="button",i.className="no-joystick absolute top-6 sm:top-8 right-3 z-20 p-0 bg-black/85 border border-[#39ff14]/75 rounded shadow-[0_0_12px_rgba(57,255,20,0.35)] cursor-pointer hover:border-yellow-400",i.title="Weltkarte öffnen";let r=document.createElement("canvas");r.id="world3d-radar-canvas",r.width=152,r.height=152,r.className="block w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",i.appendChild(r),i.onclick=()=>{typeof UI<"u"&&typeof UI.switchView=="function"&&UI.switchView("worldmap")},t.appendChild(i);let o=document.createElement("div");o.className="hidden md:flex items-center gap-2 absolute top-2 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/75 border border-green-800/70 rounded-full text-[11px] font-mono text-green-300/90 pointer-events-none whitespace-nowrap",o.textContent="Ziehen: Kamera drehen · Scrollen: Zoom · Klick: Laufen",t.appendChild(o),e.insertBefore(t,e.firstChild);let a=new Rn;a.background=new Ie(1451037),a.fog=new Xn(1451037,.015);let c=new _t(44,1,.3,180),l=new In(14680036,2499099,1.05);a.add(l);let h=new un(16774358,1.35);h.position.set(-18,28,-14),h.castShadow=!0,h.shadow.mapSize.width=1024,h.shadow.mapSize.height=1024,h.shadow.camera.near=2,h.shadow.camera.far=90;let p=28;h.shadow.camera.left=-p,h.shadow.camera.right=p,h.shadow.camera.top=p,h.shadow.camera.bottom=-p,h.shadow.bias=-5e-4,a.add(h);let d=new Fs(16775620,0,15,Math.PI/4,.46,1.15),f=new gt;a.add(f),d.target=f,a.add(d);let u=new $t(16486972,0,10,1.5);a.add(u);let x=new Se,m=new Se,g=new Se;a.add(x),a.add(m),a.add(g);let _=new w(this._sharedGeo.ring,this._sharedMat.hover);_.rotation.x=-Math.PI/2,_.position.y=.06,_.visible=!1,a.add(_);let M=new Se;a.add(M);let y=new Se,R=new H({color:3800852,emissive:3800852,emissiveIntensity:1.5,roughness:.25}),T=new w(new De(.16,.34,6),R);T.rotation.x=-Math.PI/2,T.position.z=-.18,y.add(T);let E=new w(new X(.08,.06,.26),R);E.position.z=.05,y.add(E),y.visible=!1,a.add(y);let v=new w(new dn(.28,.42,20),new et({color:12248829,side:Et,transparent:!0,opacity:.72}));return v.rotation.x=-Math.PI/2,v.visible=!1,a.add(v),this.container=t,this.renderer=n,this.scene=a,this.camera=c,this.ambientLight=l,this.sunLight=h,this.flashlight=d,this.flashTarget=f,this.campLight=u,this.staticGroup=x,this.dynamicGroup=m,this.fxGroup=g,this.hoverRing=_,this.pathGroup=M,this._hoverPathTile=null,this._lastPathSig="",this.navArrowGroup=y,this.wadeRing=v,this.radarCanvas=r,this.radarCtx=r.getContext("2d"),this.lastStaticSig="",this.lastDynamicSig="",this.lastPlayerPos={x:null,y:null},this._lastNavYaw=null,this.mounted=!0,this._bindCanvasInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this._boundResize),this.resize(),!0}unmount(e=!1){if(typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this._boundResize),this.mounted=!1,this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.renderer){try{this.renderer.dispose()}catch{}this.renderer=null}if(this.container&&this.container.id==="world3d-stage"&&this.container.parentElement&&this.container.parentElement.removeChild(this.container),this.container=null,this.scene=null,this.camera=null,this.staticGroup=null,this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.dynamicGroup=null,this.fxGroup=null,this.pathGroup=null,this._hoverPathTile=null,this._lastPathSig="",this.playerGroup=null,this.waterMesh=null,this.navArrowGroup=null,this.wadeRing=null,this.campLight=null,this.entityCache.weatherPts=null,this.entityCache.weatherKind="",this.entityCache.ambientBugs=[],this.entityCache.stepDust=[],this.entityCache.ambientSparks=[],this.radarCanvas=null,this.radarCtx=null,this.lastStaticSig="",this.lastDynamicSig="",!e&&typeof document<"u"){let t=document.getElementById("map-tile-tooltip");t&&t.classList.add("hidden")}}resize(){if(!this.renderer||!this.camera||!this.container)return;let e=this.container.clientWidth||800,t=this.container.clientHeight||600;e<=0||t<=0||(this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1))}zoom(e){let t=Math.max(8,Math.min(34,this.orbit.distance-(Number(e)||0)*14));return this.orbit.distance=t,t}resetZoom(){return this.orbit.distance=18,this.orbit.yaw=.55,this.orbit.pitch=.78,18}_screenToMapTile(e,t){if(!this.renderer||!this.camera||typeof Game>"u"||!Game.state||!Game.state.currentMap)return null;let n=this.renderer.domElement.getBoundingClientRect();if(!n||n.width<=0||n.height<=0)return null;let i=new ke((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.raycaster.setFromCamera(i,this.camera);let r=Game.MAP_W||50,o=Game.MAP_H||50,a=[];if(this.rockHighMesh&&a.push(this.rockHighMesh),this.rockLowMesh&&a.push(this.rockLowMesh),this.hillMesh&&a.push(this.hillMesh),this.waterMesh&&a.push(this.waterMesh),this.floorMesh&&a.push(this.floorMesh),a.length>0&&typeof this.raycaster.intersectObjects=="function"){let p=this.raycaster.intersectObjects(a,!1);if(p&&p.length>0){let d=p[0].point,f=Math.floor(d.x+r/2),u=Math.floor(d.z+o/2);if(f>=0&&f<r&&u>=0&&u<o)return{x:f,y:u}}}let c=new W;if(!this.raycaster.ray.intersectPlane(this.groundPlane,c))return null;let l=Math.floor(c.x+r/2),h=Math.floor(c.z+o/2);return l<0||l>=r||h<0||h>=o?null:{x:l,y:h}}_bindCanvasInput(e){e.addEventListener("wheel",n=>{if(!this.isMounted())return;n.preventDefault();let i=n.deltaY<0?.14:-.14;this.zoom(i)},{passive:!1}),e.addEventListener("pointerdown",n=>{if(!(!this.isMounted()||n.button===2)){if(this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let i=[...this.pointer.active.values()];this.pointer.pinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y),this.pointer.dragging=!0;return}this.pointer.down=!0,this.pointer.dragging=!1,this.pointer.startX=n.clientX,this.pointer.startY=n.clientY,this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY}}),e.addEventListener("pointermove",n=>{if(!this.isMounted())return;if(this.pointer.active.has(n.pointerId)&&this.pointer.active.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointer.active.size>=2){let p=[...this.pointer.active.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(this.pointer.pinchDist>0){let f=(d-this.pointer.pinchDist)*.008;this.zoom(f)}this.pointer.pinchDist=d,this.pointer.dragging=!0;return}if(this.pointer.down){let p=n.clientX-this.pointer.lastX,d=n.clientY-this.pointer.lastY;Math.hypot(n.clientX-this.pointer.startX,n.clientY-this.pointer.startY)>5&&(this.pointer.dragging=!0),this.pointer.dragging&&(this.orbit.yaw-=p*.008,this.orbit.pitch=Math.max(.38,Math.min(1.26,this.orbit.pitch+d*.006))),this.pointer.lastX=n.clientX,this.pointer.lastY=n.clientY;return}let i=this._screenToMapTile(n.clientX,n.clientY),r=document.getElementById("map-tile-tooltip");if(!i){this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1),r&&r.classList.add("hidden");return}this._hoverPathTile={x:i.x,y:i.y};let o=Game.MAP_W||50,a=Game.MAP_H||50,c=Game.state?.currentMap?.[i.y],l=c&&c[i.x],h=(Game.state?.dungeonLevel||0)>0;if(this.hoverRing){let p=this._getTileElevationY(l,h)+.06;if(this.hoverRing.position.set(i.x-o/2+.5,p,i.y-a/2+.5),this.hoverRing.material&&this.hoverRing.material.color){let d=l==="M"?15680580:["C","N","W","D","U","V","O","R","T","B","K","A","L","I","J"].includes(l)?16436245:l==="~"?3718648:l==="#"||l==="Y"?9741240:3800852;this.hoverRing.material.color.setHex(d)}this.hoverRing.visible=!0}if(typeof UI<"u"&&typeof UI._describeMapTile=="function"){let p=UI._describeMapTile(i.x,i.y);p&&p.label&&r?(r.textContent=p.label,r.classList.remove("hidden")):r&&r.classList.add("hidden")}});let t=n=>{if(this.pointer.active.delete(n.pointerId),this.pointer.active.size>0){this.pointer.pinchDist=0;return}if(!this.pointer.down)return;let i=this.pointer.dragging;if(this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,!i&&n.type==="pointerup"&&typeof UI<"u"&&typeof UI._startSectorAutoWalk=="function"){let r=this._screenToMapTile(n.clientX,n.clientY);r&&UI._startSectorAutoWalk(r.x,r.y)}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{this.pointer.active.clear(),this.pointer.down=!1,this.pointer.dragging=!1,this.pointer.pinchDist=0,this._hoverPathTile=null,this.hoverRing&&(this.hoverRing.visible=!1);let n=document.getElementById("map-tile-tooltip");n&&n.classList.add("hidden")})}_clearGroup(e){if(e)for(;e.children.length>0;){let t=e.children.pop();e.remove(t)}}_computeStaticSignature(e){let t=e.state,n=t.sector?`${t.sector.x},${t.sector.y}`:"0,0",i=t.inCityHub?String(t.inCityHub):"",r=i?`city:${i}`:t.dungeonLevel>0?`d:${t.dungeonLevel}`:`s:${n}`,o=t.explored&&t.explored[r]?String(t.explored[r]):"",a=`${o.length}:${o.slice(-16)}`,c=!i&&typeof window<"u"&&window.TerrainSystem&&!(t.dungeonLevel>0)?window.TerrainSystem.getSectorEvents(t).map(h=>`${h.type}:${h.x},${h.y}:${h.triggered?1:0}`).join("|"):"",l=Yh(t.currentMap);return`${i}|${n}|${t.dungeonLevel||0}|${t.dungeonType||""}|${t.currentBiome||""}|${a}|${l}|${c}`}_buildStaticTerrain(e){this._clearGroup(this.staticGroup),this.entityCache.towerLights=[],this.entityCache.animatedWaterBase=[],this.entityCache.ambientBugs=[],this.entityCache.cityRings=[],this.entityCache.cityRadars=[],this.entityCache.dungeonPulses=[],this.entityCache.dungeonFlames=[],this.floorMesh=null,this.hillMesh=null,this.rockLowMesh=null,this.rockHighMesh=null,this.waterMesh=null;let t=e.state,n=t.currentMap,i=e.MAP_W||50,r=e.MAP_H||50,o=t.currentBiome||"wasteland",a=Pi(o),c=(t.dungeonLevel||0)>0,l=c?ds(t.dungeonType,t.dungeonLevel):null,h=!!t.inCityHub,p=new w(new X(i+1.2,.9,r+1.2),new H({color:l?l.plinthTop:a.plinth,roughness:.92,flatShading:!0}));p.position.set(0,-.95,0),p.receiveShadow=!0,this.staticGroup.add(p);let d=new w(new j(i*.62,i*.34,4.2,8),new H({color:l?l.plinthCore:2366743,roughness:.98,flatShading:!0}));if(d.rotation.y=Math.PI/8,d.position.set(0,-3.5,0),this.staticGroup.add(d),!c){let B=[{x:-34,y:2.2,z:-26,s:2.6},{x:35,y:3.4,z:-22,s:2.1},{x:32,y:1.6,z:29,s:1.9}];for(let A of B){let F=new Se,z=new w(new De(A.s,A.s*1.4,6),new H({color:a.plinth,roughness:.95,flatShading:!0}));z.rotation.x=Math.PI,F.add(z);let ee=new w(new j(A.s*.98,A.s*.98,.4,6),new H({color:a.hill,roughness:.9,flatShading:!0}));ee.position.y=A.s*.7,F.add(ee);let xe=new w(this._sharedGeo.pineLow,new H({color:a.tree,roughness:.85,flatShading:!0}));xe.position.y=A.s*1.15,F.add(xe),F.position.set(A.x,A.y,A.z),this.staticGroup.add(F)}}let f=h?`city:${t.inCityHub}`:c?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",u=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[f]?window.ExploredCodec.decodeGrid(t.explored[f],i*r):null,x=[],m=[],g=[],_=[],M=[],y=[],R=[],T=[],E=[],v=[],I=[],C=[],N=[],U=[];for(let B=0;B<r;B++){let A=n[B];if(A)for(let F=0;F<i;F++){let z=F-i/2+.5,ee=B-r/2+.5;if(!hs(t,F,B,i,r,u)){g.push({x:z,z:ee});continue}let Z=A[F];if(Z==="~"||Z==="b"||Z==="p"){M.push({x:z,z:ee,isDeep:Z==="~"}),qe(F*11,B*13)>.91&&U.length<18&&U.push({x:z,y:.35,z:ee,flyer:!0});continue}if(Z==="+"){M.push({x:z,z:ee,isDeep:!0}),y.push({x:z,z:ee});continue}if(Z==="h"&&!c){m.push({x:z,z:ee,tx:F,ty:B});let oe=qe(F+3,B+7);oe>.84&&I.push({x:z+(oe-.88)*2.5,z:ee+(qe(B,F)-.5)*.4,y:.62,tx:F,ty:B});continue}if(x.push({x:z,z:ee,tx:F,ty:B}),Z==="."||Z==='"'||Z==="_"){let oe=qe(F*3+1,B*5+2);oe>.88?I.push({x:z+(oe-.92)*3,z:ee+(qe(B,F)-.5)*.5,y:.05,tx:F,ty:B}):oe<.09&&o!=="city"&&!c?C.push({x:z+(qe(F,B)-.5)*.45,z:ee+(oe-.04)*4,y:.12,tx:F,ty:B}):oe>.48&&oe<.505&&U.length<18&&U.push({x:z,y:.06,z:ee,flyer:o==="swamp"||o==="jungle"})}Z==="="?_.push({x:z,z:ee}):Z==="#"||c&&Z==="^"?R.push({x:z,z:ee,tx:F,ty:B}):Z==="^"?T.push({x:z,z:ee,tx:F,ty:B}):Z==="Y"?E.push({x:z,z:ee,tx:F,ty:B}):Z==="t"?v.push({x:z,z:ee,tx:F,ty:B}):["V","C","O","Z","G","S","H","A","R","K","N","X","B","!","v","E"].includes(Z)&&N.push({ch:Z,x:z,z:ee,tx:F,ty:B})}}let O=new gt,L=new Ie,P=(B,A,F,z,ee=!1,xe=!0)=>{if(!B.length)return null;let Z=new Ei(A,F,B.length);Z.castShadow=ee,Z.receiveShadow=xe;for(let oe=0;oe<B.length;oe++)z(B[oe],O,L,oe),O.updateMatrix(),Z.setMatrixAt(oe,O.matrix);return Z.instanceMatrix.needsUpdate=!0,this.staticGroup.add(Z),Z};if(x.length){let B=new H({color:16777215,roughness:c?.82:.94,flatShading:!0}),A=new Ei(this._sharedGeo.box1,B,x.length);A.receiveShadow=!0;for(let F=0;F<x.length;F++){let z=x[F],ee=qe(z.tx,z.ty);O.position.set(z.x,-.25,z.z),O.scale.set(1,.5,1),O.rotation.set(0,0,0),O.updateMatrix(),A.setMatrixAt(F,O.matrix),l?L.setHex(ee>.5?l.floorA:l.floorB):L.setHex(ee>.5?a.floor:a.floorAlt),A.setColorAt(F,L)}A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,this.floorMesh=A,this.staticGroup.add(A)}if(m.length){let B=new H({color:a.hill,roughness:.88,flatShading:!0});this.hillMesh=P(m,this._sharedGeo.hillTop,B,(A,F)=>{F.position.set(A.x,.28,A.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0)}if(P(g,this._sharedGeo.box1,this._sharedMat.fogTile,(B,A)=>{A.position.set(B.x,-.32,B.z),A.scale.set(1,.36,1),A.rotation.set(0,0,0)},!1,!1),P(_,this._sharedGeo.roadFlat,this._sharedMat.road,(B,A)=>{A.position.set(B.x,.03,B.z),A.scale.set(1,1,1),A.rotation.set(0,0,0)},!1,!0),P(y,this._sharedGeo.bridgeDeck,this._sharedMat.bridge,(B,A)=>{A.position.set(B.x,.02,B.z),A.scale.set(1,1,1),A.rotation.set(0,0,0)},!0,!0),P(I,this._sharedGeo.pebble,this._sharedMat.pebble,(B,A)=>{let F=.7+qe(B.tx,B.ty)*.7;A.position.set(B.x,B.y,B.z),A.scale.set(F,F*.65,F),A.rotation.set(qe(B.tx,1),qe(1,B.ty)*3,0)},!0,!0),C.length){let B=new H({color:a.tree,roughness:.9,flatShading:!0});P(C,this._sharedGeo.bush,B,(A,F)=>{let z=.8+qe(A.tx,A.ty)*.6;F.position.set(A.x,A.y,A.z),F.scale.set(z,z*.85,z),F.rotation.set(0,qe(A.ty,A.tx)*3,0)},!0,!0)}if(M.length){let B=new Ei(this._sharedGeo.waterTile,this._sharedMat.water,M.length);B.receiveShadow=!0;for(let A=0;A<M.length;A++){let F=M[A];O.position.set(F.x,F.isDeep?-.22:-.18,F.z),O.scale.set(1,1,1),O.rotation.set(0,0,0),O.updateMatrix(),B.setMatrixAt(A,O.matrix),this.entityCache.animatedWaterBase.push({i:A,x:F.x,z:F.z,baseY:F.isDeep?-.22:-.18})}B.instanceMatrix.needsUpdate=!0,this.waterMesh=B,this.staticGroup.add(B)}let V=l?new H({color:l.wallCol,roughness:.78,flatShading:!0}):this._sharedMat.wall;P(R,this._sharedGeo.wallBlock,V,(B,A)=>{let F=l?l.wallHeight*(.92+qe(B.tx,B.ty)*.16):.8+qe(B.tx,B.ty)*.65;A.position.set(B.x,1.35*F/2,B.z),A.scale.set(1,F,1),A.rotation.set(0,0,0)},!0,!0);let q=new H({color:a.rock,roughness:.9,flatShading:!0});if(this.rockLowMesh=P(T,this._sharedGeo.rockPass,q,(B,A)=>{A.position.set(B.x,.52,B.z),A.scale.set(1,1,1),A.rotation.set(0,qe(B.ty,B.tx)*Math.PI,0)},!0,!0),this.rockHighMesh=P(E,this._sharedGeo.rockPeak,q,(B,A)=>{A.position.set(B.x,.77,B.z),A.scale.set(1,1,1),A.rotation.set(0,qe(B.ty,B.tx)*Math.PI,0)},!0,!0),E.length&&P(E,this._sharedGeo.pineHigh,this._sharedMat.snowCap,(B,A)=>{A.position.set(B.x-.16,1.62,B.z-.14),A.scale.set(.55,.48,.55),A.rotation.set(0,qe(B.ty,B.tx)*Math.PI,0)},!1,!0),v.length){let B=new H({color:a.tree,roughness:.85,flatShading:!0});if(o==="desert"){P(v,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.45,A.z),F.scale.set(.8,1.9,.8),F.rotation.set(.08,qe(A.tx,A.ty)*Math.PI,0)},!0,!0);for(let A=0;A<4;A++){let F=A*Math.PI/2;P(v,this._sharedGeo.palmLeaf,B,(z,ee)=>{let xe=qe(z.tx,z.ty)*Math.PI+F;ee.position.set(z.x+Math.sin(xe)*.24,.92,z.z+Math.cos(xe)*.24),ee.scale.set(1,1,.4),ee.rotation.set(.95,xe,0)},!0,!0)}}else o==="wasteland"||o==="city"?(P(v,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.36,A.z),F.scale.set(1.1,1.5,1.1),F.rotation.set(.12,qe(A.tx,A.ty)*Math.PI,0)},!0,!0),P(v,this._sharedGeo.canopyRound,B,(A,F)=>{let z=.72+qe(A.tx,A.ty)*.3;F.position.set(A.x,.85,A.z),F.scale.set(z,z*.7,z),F.rotation.set(0,qe(A.tx,A.ty)*Math.PI,0)},!0,!0)):o==="jungle"||o==="swamp"?(P(v,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.32,A.z),F.scale.set(1.2,1.35,1.2),F.rotation.set(0,0,0)},!0,!0),P(v,this._sharedGeo.canopyRound,B,(A,F)=>{let z=1+qe(A.tx,A.ty)*.3;F.position.set(A.x,.82,A.z),F.scale.set(z*1.1,z*.8,z*1.1),F.rotation.set(0,qe(A.tx,A.ty)*Math.PI,0)},!0,!0),P(v,this._sharedGeo.canopyRound,B,(A,F)=>{let z=.68+qe(A.ty,A.tx)*.25;F.position.set(A.x+.12,1.15,A.z-.1),F.scale.set(z,z*.8,z),F.rotation.set(0,0,0)},!0,!0)):(P(v,this._sharedGeo.trunk,this._sharedMat.trunk,(A,F)=>{F.position.set(A.x,.24,A.z),F.scale.set(1,1,1),F.rotation.set(0,0,0)},!0,!0),P(v,this._sharedGeo.pineLow,B,(A,F)=>{let z=.9+qe(A.tx,A.ty)*.35;F.position.set(A.x,.68,A.z),F.scale.set(z,z,z),F.rotation.set(0,qe(A.tx,A.ty)*Math.PI,0)},!0,!0),P(v,this._sharedGeo.pineHigh,B,(A,F)=>{let z=.88+qe(A.tx,A.ty)*.35;F.position.set(A.x,1.08,A.z),F.scale.set(z,z,z),F.rotation.set(0,qe(A.ty,A.tx)*Math.PI,0)},!0,!0),P(v,this._sharedGeo.pineHigh,B,(A,F)=>{let z=.62+qe(A.tx,A.ty)*.2;F.position.set(A.x,1.42,A.z),F.scale.set(z,z,z),F.rotation.set(0,qe(A.tx,A.ty)*Math.PI,0)},!0,!0))}for(let B of N){let A=c&&["v","E","X","B"].includes(B.ch)?Hl(B.ch,t.dungeonType):this._createPoiProp(B.ch);A.position.set(B.x,0,B.z),this.staticGroup.add(A)}if(h&&id(this.staticGroup,this.entityCache,t,i,r,(B,A)=>hs(t,B,A,i,r,u)),c&&ld(this.staticGroup,this.entityCache,t,i,r,(B,A)=>hs(t,B,A,i,r,u)),!c&&!h&&typeof window<"u"&&window.TerrainSystem){let B=window.TerrainSystem.getSectorEvents(t);for(let A of B){if(!A||!hs(t,A.x,A.y,i,r,u)||A.type==="buried_cache"&&A.triggered)continue;let F=A.x-i/2+.5,z=A.y-r/2+.5,ee=n[A.y]&&n[A.y][A.x]==="h"?.58:0;if(A.type==="radio_tower"){let xe=new Se,Z=new w(new j(.05,.14,2.2,6),new H({color:9741240,metalness:.4,roughness:.5,flatShading:!0}));Z.position.y=1.1,Z.castShadow=!0,xe.add(Z);let oe=new w(new X(.6,.08,.14),new H({color:6583435,roughness:.6}));oe.position.y=1.65,xe.add(oe);let Me=A.triggered?3800852:2282478,Ce=new w(this._sharedGeo.beacon,new H({color:Me,emissive:Me,emissiveIntensity:1.4,roughness:.2}));Ce.position.y=2.3,xe.add(Ce),this.entityCache.towerLights.push({mesh:Ce,baseY:2.3,phase:A.x+A.y}),xe.position.set(F,ee,z),this.staticGroup.add(xe)}else if(A.type==="buried_cache"){let xe=new Se,Z=new w(this._sharedGeo.crate,new H({color:10576391,emissive:4333574,emissiveIntensity:.4,roughness:.8,flatShading:!0}));Z.position.y=.2,Z.rotation.y=.35,Z.castShadow=!0,xe.add(Z);let oe=new w(this._sharedGeo.beacon,new H({color:16436245,emissive:16436245,emissiveIntensity:1.1}));oe.scale.setScalar(.55),oe.position.y=.62,xe.add(oe),xe.position.set(F,ee,z),this.staticGroup.add(xe)}}}if(!c)for(let B=0;B<U.length;B++){let A=U[B],F=new Se;if(A.flyer){let z=new w(new X(.06,.05,.09),new H({color:8702998,emissive:3800852,emissiveIntensity:1.1}));F.add(z)}else{let z=new w(new X(.11,.06,.14),new H({color:7421714,roughness:.5,metalness:.2,flatShading:!0}));F.add(z);let ee=new w(new X(.09,.02,.05),new H({color:3800852,emissive:3800852,emissiveIntensity:.6}));ee.position.z=-.09,F.add(ee)}F.position.set(A.x,A.y,A.z),this.staticGroup.add(F),this.entityCache.ambientBugs.push({mesh:F,cx:A.x,cy:A.y,cz:A.z,flyer:A.flyer,phase:B*1.7})}}_createPoiProp(e){let t=new Se;if(e==="V"){let c=new w(new X(.95,.95,.95),new H({color:4674921,roughness:.65,metalness:.2,flatShading:!0}));c.position.y=.48,c.castShadow=!0,t.add(c);let l=new w(new j(.38,.38,.14,10),new H({color:15381256,emissive:7421714,emissiveIntensity:.5,roughness:.4,flatShading:!0}));l.rotation.x=Math.PI/2,l.position.set(0,.5,.46),t.add(l);let h=new w(new X(.24,.08,.08),new H({color:3800852,emissive:3800852,emissiveIntensity:1.4}));return h.position.set(0,.92,.44),t.add(h),t}if(e==="X"||e==="B"){let c=e==="B"?16096779:9584654,l=new w(this._sharedGeo.crate,new H({color:c,roughness:.75,flatShading:!0}));return l.position.y=.22,l.castShadow=!0,t.add(l),t}if(e==="!"||e==="v"||e==="E"){let c=e==="E"?2282478:e==="v"?11032055:16436245,l=new w(this._sharedGeo.beacon,new H({color:c,emissive:c,emissiveIntensity:1,flatShading:!0}));return l.position.y=.55,t.add(l),t}if(e==="N"){let c=new w(new X(.84,.36,.54),new H({color:7877903,roughness:.85,flatShading:!0}));c.position.set(-.08,.3,-.08),c.castShadow=!0,t.add(c);let l=new w(new j(.28,.28,.8,6,1,!1,0,Math.PI),new H({color:15197668,roughness:.9,flatShading:!0}));l.rotation.z=Math.PI/2,l.position.set(-.08,.48,-.08),l.castShadow=!0,t.add(l);for(let[d,f]of[[-.36,.2],[.2,.2],[-.36,-.36],[.2,-.36]]){let u=new w(new j(.15,.15,.05,8),new H({color:4528643,roughness:.85}));u.rotation.x=Math.PI/2,u.position.set(d,.15,f),t.add(u)}let h=new w(new lt(.08,0),new H({color:16436245,emissive:16436245,emissiveIntensity:1.8}));h.position.set(.38,.54,.14),t.add(h);let p=Mn(14251782,4528643);return p.position.set(.32,0,.3),p.scale.setScalar(.86),t.add(p),t}let n=e==="O"?959977:e==="Z"?9741240:6583435,i=new w(new X(.86,.98,.86),new H({color:n,roughness:.78,flatShading:!0}));i.position.y=.49,i.castShadow=!0,t.add(i);let r=new H({color:16707722,emissive:16498468,emissiveIntensity:.9});for(let[c,l]of[[-.2,.44],[.2,.44],[-.2,-.44],[.2,-.44]]){let h=new w(new X(.16,.2,.04),r);h.position.set(c,.54,l),t.add(h)}let o=new w(new De(.68,.55,4),new H({color:3359061,roughness:.85,flatShading:!0}));o.rotation.y=Math.PI/4,o.position.y=1.24,o.castShadow=!0,t.add(o);let a=new w(this._sharedGeo.beacon,new H({color:16707722,emissive:16436245,emissiveIntensity:1.1}));return a.scale.setScalar(.5),a.position.y=1.66,t.add(a),t}_buildPlayerGroup(e){return Ii(e)}_buildCompanionGroup(e){return Li(e)}_buildMonsterGroup(e,t){return Jh(e,t)}_buildWandererGroup(e,t){return Mn(e,t)}_syncDynamicEntities(e){let t=e.state,n=e.MAP_W||50,i=e.MAP_H||50,r=t.currentMap||[],o=(t.dungeonLevel||0)>0,a=!!t.inCityHub,c=a?`city:${t.inCityHub}`:o?`d:${t.dungeonLevel}`:t.sector?`s:${t.sector.x},${t.sector.y}`:"",l=typeof window<"u"&&window.ExploredCodec&&t.explored&&t.explored[c]?window.ExploredCodec.decodeGrid(t.explored[c],n*i):null,h=[],p=[];for(let y=0;y<i;y++){let R=r[y];if(R)for(let T=0;T<n;T++){let E=R[T];E!=="M"&&E!=="W"||hs(t,T,y,n,i,l)&&(E==="M"?h.push({x:T,y}):p.push({x:T,y}))}}let d=!a&&typeof e.radWolkenImSektor=="function"?e.radWolkenImSektor():!a&&Array.isArray(t.radClouds)?t.radClouds.filter(y=>y&&y.sektor&&t.sector&&y.sektor.x===t.sector.x&&y.sektor.y===t.sector.y):[],f=!!(!o&&!a&&t.camp&&t.camp.sector&&t.sector&&t.camp.sector.x===t.sector.x&&t.camp.sector.y===t.sector.y),u=t?.equip?.body?.id||t?.equip?.armor?.id||"",x=t?.equip?.weapon?.id||"",m=t?.companion?.id||"",g=typeof window<"u"&&window.CoopSession&&typeof window.CoopSession.getPartnerPosition=="function"?window.CoopSession.getPartnerPosition():null,_=g&&Number.isInteger(g.x)?`${g.x},${g.y}`:"",M=`${u}|${x}|${m}|${_}|${f?`${t.camp.x},${t.camp.y}`:""}|M:${h.map(y=>`${y.x},${y.y}`).join(";")}|W:${p.map(y=>`${y.x},${y.y}`).join(";")}|C:${d.map(y=>`${y.x},${y.y},${y.radius}`).join(";")}`;if(!(M===this.lastDynamicSig&&this.playerGroup)){if(this.lastDynamicSig=M,this._clearGroup(this.dynamicGroup),this.entityCache.radOrbs=[],this.entityCache.campFlames=[],this.entityCache.monsters=[],this.playerGroup=this._buildPlayerGroup(t),this.dynamicGroup.add(this.playerGroup),t.companion&&t.companion.id){let y=this._buildCompanionGroup(t.companion);this.dynamicGroup.add(y),this.entityCache.companions=[y]}else this.entityCache.companions=[];if(g&&Number.isInteger(g.x)&&Number.isInteger(g.y)){let y=Mn(440020,947344),R=new w(new rt(.24,.025,6,16),new H({color:2282478,emissive:2282478,emissiveIntensity:1.6}));R.rotation.x=Math.PI/2,R.position.y=1.05,y.add(R);let T=this._getTileElevationY(r[g.y]&&r[g.y][g.x],o);y.position.set(g.x-n/2+.5,T,g.y-i/2+.5),this.dynamicGroup.add(y)}for(let y of h){let R=this._buildMonsterGroup(y.x,y.y),T=this._getTileElevationY(r[y.y]&&r[y.y][y.x],o);R.position.set(y.x-n/2+.5,T,y.y-i/2+.5),this.dynamicGroup.add(R),this.entityCache.monsters.push({group:R,baseY:T,x:y.x-n/2+.5,z:y.y-i/2+.5,phase:y.x*1.3+y.y})}for(let y of p){let R=this._buildWandererGroup(),T=this._getTileElevationY(r[y.y]&&r[y.y][y.x],o);R.position.set(y.x-n/2+.5,T,y.y-i/2+.5),this.dynamicGroup.add(R)}if(f){let y=new Se,R=new w(new De(.55,.65,4),new H({color:11817737,roughness:.85,flatShading:!0}));R.rotation.y=Math.PI/4,R.position.y=.33,R.castShadow=!0,y.add(R);let T=new w(new lt(.16,0),new H({color:16486972,emissive:16347926,emissiveIntensity:1.8}));T.position.set(.42,.22,.36),y.add(T),this.entityCache.campFlames.push(T);let E=this._getTileElevationY(r[t.camp.y]&&r[t.camp.y][t.camp.x],o),v=t.camp.x-n/2+.5,I=t.camp.y-i/2+.5;y.position.set(v,E,I),this.dynamicGroup.add(y),this.campLight&&(this.campLight.position.set(v+.42,E+.65,I+.36),this.campLight.intensity=2.4)}else this.campLight&&(this.campLight.intensity=0);for(let y of d){let R=Math.max(1.2,Number(y.radius)||2.5),T=new w(this._sharedGeo.orb,new H({color:8702998,emissive:3800852,emissiveIntensity:.75,transparent:!0,opacity:.26,roughness:.2,depthWrite:!1}));T.scale.set(R*1.5,R*.75,R*1.5),T.position.set(y.x-n/2+.5,.45,y.y-i/2+.5),this.dynamicGroup.add(T),this.entityCache.radOrbs.push({mesh:T,baseScale:R,phase:y.x+y.y})}}}_syncWeatherParticles(e,t){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){this.entityCache.weatherPts&&(this._clearGroup(this.fxGroup),this.entityCache.weatherPts=null,this.entityCache.stepDust=[]);return}let i=e&&e.kind?e.kind:"clear";if(!this.entityCache.weatherPts||this.entityCache.weatherKind!==i){this._clearGroup(this.fxGroup),this.entityCache.stepDust=[];let o=160,a=new Float32Array(o*3);for(let p=0;p<o;p++)a[p*3]=(qe(p,1)-.5)*46,a[p*3+1]=.6+qe(p,2)*8.5,a[p*3+2]=(qe(p,3)-.5)*46;let c=new Tt;typeof c.setAttribute=="function"&&c.setAttribute("position",new qt(a,3));let l=new es({color:qh(i),size:i==="rain"?.14:.2,transparent:!0,opacity:i==="clear"?.35:.75}),h=new Is(c,l);this.fxGroup.add(h),this.entityCache.weatherPts=h,this.entityCache.weatherKind=i}let r=this.entityCache.weatherPts;if(r&&r.geometry&&r.geometry.attributes&&r.geometry.attributes.position){let o=r.geometry.attributes.position.array,a=i==="rain"?.16:i==="radstorm"?.08:.02,c=i==="sandstorm"?.12:.015;for(let l=0;l<o.length;l+=3)o[l]+=c,o[l+1]-=a,o[l]>23&&(o[l]=-23),o[l+1]<.3&&(o[l+1]=9);r.geometry.attributes.position.needsUpdate=!0,i==="clear"&&(r.rotation.y=t*8e-5)}}_updateStepDust(e,t,n,i){if(!this.fxGroup)return;let r=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"));if(i&&r&&this.entityCache.stepDust.length<14){let o=new w(new hn(.08,0),new et({color:10741301,transparent:!0,opacity:.55}));o.position.set(e+(Math.random()-.5)*.25,t+.08,n+(Math.random()-.5)*.25),this.fxGroup.add(o),this.entityCache.stepDust.push({mesh:o,life:1})}for(let o=this.entityCache.stepDust.length-1;o>=0;o--){let a=this.entityCache.stepDust[o];a.life-=.06,a.mesh.position.y+=.014,a.mesh.scale.setScalar(1+(1-a.life)*.8),a.mesh.material&&(a.mesh.material.opacity=Math.max(0,a.life*.55)),a.life<=0&&(this.fxGroup.remove(a.mesh),this.entityCache.stepDust.splice(o,1))}}_updateAmbientSparks(e){if(!this.fxGroup)return;if(!!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("particles"))){for(let n of this.entityCache.ambientSparks)this.fxGroup.remove(n.mesh);this.entityCache.ambientSparks=[];return}if(this.entityCache.ambientSparks.length<18){if(this.entityCache.campFlames.length&&this.campLight&&this.campLight.intensity>0&&e%3===0){let n=new w(new lt(.045,0),new et({color:16486972,transparent:!0,opacity:.9}));n.position.set(this.campLight.position.x+(Math.random()-.5)*.24,this.campLight.position.y-.25,this.campLight.position.z+(Math.random()-.5)*.24),this.fxGroup.add(n),this.entityCache.ambientSparks.push({mesh:n,life:1,vy:.032,drift:(Math.random()-.5)*.01})}else if(this.entityCache.radOrbs.length&&e%5===0){let n=this.entityCache.radOrbs[Math.floor(Math.random()*this.entityCache.radOrbs.length)];if(n&&n.mesh){let i=new w(new lt(.055,0),new et({color:3800852,transparent:!0,opacity:.78})),r=n.baseScale*.75;i.position.set(n.mesh.position.x+(Math.random()-.5)*r,.28+Math.random()*.4,n.mesh.position.z+(Math.random()-.5)*r),this.fxGroup.add(i),this.entityCache.ambientSparks.push({mesh:i,life:1,vy:.018,drift:(Math.random()-.5)*.015})}}}for(let n=this.entityCache.ambientSparks.length-1;n>=0;n--){let i=this.entityCache.ambientSparks[n];i.life-=.035,i.mesh.position.y+=i.vy,i.mesh.position.x+=i.drift,i.mesh.rotation.y+=.08,i.mesh.material&&(i.mesh.material.opacity=Math.max(0,i.life*.85)),i.life<=0&&(this.fxGroup.remove(i.mesh),this.entityCache.ambientSparks.splice(n,1))}}_updateAtmosphere(e,t,n){let i=e.state,r=(i?.dungeonLevel||0)>0,o=r?ds(i?.dungeonType,i?.dungeonLevel):null,a=Pi(i?.currentBiome),c=!(typeof window<"u"&&window.PipSettings&&!window.PipSettings.get("dayNightLighting")),l=typeof t=="number"?t:.5,h=0;if(r)h=.62;else if(c){let x=l*1440;x>=1200||x<360?h=.85:x>=360&&x<480?h=.85-(x-360)/120*.85:x>=1080&&x<1200&&(h=(x-1080)/120*.85)}let p=new Ie(o?o.skyCol:a.skyDay),d=new Ie(o?o.skyCol:a.skyNight),f=new Ie(o?o.skyCol:a.skyDusk),u=h>.45?f.clone().lerp(d,(h-.45)/.4):p.clone().lerp(f,h/.45);!r&&n&&n.kind==="radstorm"?u.lerp(new Ie(2046481),.5):!r&&n&&n.kind==="sandstorm"&&u.lerp(new Ie(6046243),.45),this.scene&&(this.scene.background=u,this.scene.fog&&this.scene.fog.color.copy(u)),this.ambientLight&&(this.ambientLight.intensity=o?o.ambientInt:1.15-h*.72),this.sunLight&&(this.sunLight.intensity=o?o.sunInt:1.35-h*1.15),this.flashlight&&(this.flashlight.intensity=r||h>.12?Math.max(.55,h)*4.4:0)}_drawMinimapRadar(e,t){if(!this.radarCtx||!this.radarCanvas||typeof e.drawSectorRadar!="function")return;let n=this.radarCtx;n.clearRect(0,0,this.radarCanvas.width,this.radarCanvas.height);let i=700,r=(this.radarCanvas.width||76)/76,o=e._lastRadarRect;n.save(),r!==1&&typeof n.scale=="function"&&n.scale(r,r),n.translate(-(i-76-14),-36);try{e.drawSectorRadar(n,i,400,t,{cameraYaw:this.orbit.yaw})}catch{}n.restore(),e._lastRadarRect=o}_syncPathPreview(e,t){if(!this.pathGroup)return;let n=e&&e.state;if(!n||!n.currentMap||!n.player)return;let i=e.MAP_W||50,r=e.MAP_H||50,o=n.currentMap,a=(n.dungeonLevel||0)>0,c=typeof window<"u"&&Array.isArray(window.__pipMapPath)&&window.__pipMapPath.length>0?window.__pipMapPath:null,l=c,h=!!c;if(!l&&this._hoverPathTile&&!n.inDialog&&typeof UI<"u"&&typeof UI._findSectorPath=="function"&&(this._hoverPathTile.x!==n.player.x||this._hoverPathTile.y!==n.player.y)){let d=UI._findSectorPath(n.player.x,n.player.y,this._hoverPathTile.x,this._hoverPathTile.y);Array.isArray(d)&&d.length>0&&d.length<=42&&(l=d)}let p=l?`${h?"A":"H"}:${n.player.x},${n.player.y}>${l.map(d=>`${d.x},${d.y}`).join(";")}`:"";if(p!==this._lastPathSig&&(this._lastPathSig=p,this._clearGroup(this.pathGroup),l&&l.length>0)){let d=h?3800852:2282478,f=new et({color:d,transparent:!0,opacity:h?.9:.65}),u=new lt(h?.11:.085,0);for(let x=0;x<l.length;x++){let m=l[x],g=o[m.y],_=g?g[m.x]:".",M=this._getTileElevationY(_,a)+.18,y=m.x-i/2+.5,R=m.y-r/2+.5,T=new w(u,f);T.position.set(y,M,R),T.userData.baseY=M,T.userData.stepIdx=x,this.pathGroup.add(T)}}if(this.pathGroup.children.length>0)for(let d of this.pathGroup.children){let f=d.userData.stepIdx||0,u=d.userData.baseY??.18;d.position.y=u+Math.sin(t*.008-f*.45)*.04,d.rotation.y=t*.003+f*.3}}sync(e,t,n,i){if(!this.isMounted()||!this.renderer||!this.scene||!this.camera)return!1;let r=e.state;if(!r||!r.currentMap||!r.player)return!1;let o=Date.now(),a=this._computeStaticSignature(e);a!==this.lastStaticSig&&(this.lastStaticSig=a,this._buildStaticTerrain(e)),this._syncDynamicEntities(e),this._syncPathPreview(e,o),this._syncWeatherParticles(i,o),this._updateAtmosphere(e,n,i);let c=e.MAP_W||50,l=e.MAP_H||50,h=r.currentMap,p=(r.dungeonLevel||0)>0,d=t&&typeof t.x=="number"?t.x:r.player.x,f=t&&typeof t.y=="number"?t.y:r.player.y,u=d-c/2+.5,x=f-l/2+.5,m=Math.max(0,Math.min(c-1,Math.round(d))),g=Math.max(0,Math.min(l-1,Math.round(f))),_=h[g]?h[g][m]:".",M=this._getTileElevationY(_,p),y=Math.abs(d-r.player.x)>.02||Math.abs(f-r.player.y)>.02||this.lastPlayerPos.x!==null&&(Math.abs(this.lastPlayerPos.x-d)>.03||Math.abs(this.lastPlayerPos.y-f)>.03);if(this.lastPlayerPos.x=d,this.lastPlayerPos.y=f,this._updateStepDust(u,M,x,y),this._updateAmbientSparks(o),this.wadeRing)if(_==="~"&&!p){this.wadeRing.visible=!0,this.wadeRing.position.set(u,-.05,x);let P=1+Math.sin(o*.008)*.16;this.wadeRing.scale.set(P,P,1)}else this.wadeRing.visible=!1;if(this.navArrowGroup){let P=typeof Navigation<"u"&&typeof Navigation.richtung=="function"?Navigation.richtung():null,V=typeof Navigation<"u"&&typeof Navigation.angekommen=="function"?Navigation.angekommen():!1;if(P&&!V){let q=P.grad*Math.PI/180,B=Math.sin(q),A=-Math.cos(q);this.navArrowGroup.visible=!0,this.navArrowGroup.position.set(u+B*.95,M+.3+Math.sin(o*.006)*.04,x+A*.95),this.navArrowGroup.rotation.y=-q}else this.navArrowGroup.visible=!1}(this._lastNavYaw===null||Math.abs(this._lastNavYaw-this.orbit.yaw)>.025)&&(this._lastNavYaw=this.orbit.yaw,typeof Navigation<"u"&&typeof Navigation.aktualisiere=="function"&&Navigation.aktualisiere());let R=y?Math.abs(Math.sin(o*.015))*.07:Math.sin(o*.003)*.015;if(this.playerGroup&&(this.playerGroup.position.set(u,M+R,x),this.playerGroup.rotation.y=-(r.player.rot||0),this.playerGroup.userData.legL&&this.playerGroup.userData.legR)){let P=y?Math.sin(o*.02)*.55:0;this.playerGroup.userData.legL.rotation.x=P,this.playerGroup.userData.legR.rotation.x=-P}if(this.entityCache.companions.length){let P=this.entityCache.companions[0],V=P.userData.isBot?Math.sin(o*.005)*.08:0;P.position.set(u-.55,M+V,x+.45),P.rotation.y=-(r.player.rot||0),P.userData.tail&&(P.userData.tail.rotation.y=Math.sin(o*.016)*.45)}if(this.flashlight&&this.flashTarget){let P=r.player.rot||0;this.flashlight.position.set(u,M+.9,x),this.flashTarget.position.set(u+Math.sin(P)*6,M,x-Math.cos(P)*6),this.flashTarget.updateMatrixWorld()}if(this.waterMesh&&this.entityCache.animatedWaterBase.length){let P=new gt;for(let V of this.entityCache.animatedWaterBase){let q=Math.sin(o*.0028+V.x*.7+V.z*.5)*.035;P.position.set(V.x,V.baseY+q,V.z),P.scale.set(1,1,1),P.updateMatrix(),this.waterMesh.setMatrixAt(V.i,P.matrix)}this.waterMesh.instanceMatrix.needsUpdate=!0}for(let P of this.entityCache.towerLights)P.mesh.rotation.y=o*.002+P.phase,P.mesh.position.y=P.baseY+Math.sin(o*.004+P.phase)*.06;for(let P of this.entityCache.radOrbs){let V=1+Math.sin(o*.0025+P.phase)*.08;P.mesh.scale.set(P.baseScale*1.5*V,P.baseScale*.75*V,P.baseScale*1.5*V),P.mesh.rotation.y=o*5e-4}for(let P of this.entityCache.campFlames)P.scale.setScalar(.85+Math.sin(o*.015)*.25),P.rotation.y=o*.004;this.campLight&&this.campLight.intensity>0&&(this.campLight.intensity=2.1+Math.sin(o*.018)*.45);for(let P of this.entityCache.monsters){let V=u-P.x,q=x-P.z,B=V*V+q*q,A=B<20.25,F=A?.065:.035,z=A?.0085:.0038;if(P.group.position.y=P.baseY+Math.abs(Math.sin(o*z+P.phase))*F,B<64?P.group.rotation.y=Math.atan2(-V,-q):P.group.rotation.y=Math.sin(o*8e-4+P.phase)*.55,P.group.userData.wingL&&P.group.userData.wingR){let ee=Math.sin(o*(A?.035:.022)+P.phase)*.45;P.group.userData.wingL.rotation.z=ee,P.group.userData.wingR.rotation.z=-ee}}for(let P of this.entityCache.ambientBugs){let V=o*.003+P.phase,q=P.flyer?.35:.22,B=P.cx+Math.cos(V)*q,A=P.cz+Math.sin(V*1.3)*q,F=P.cy+(P.flyer?Math.sin(V*3.1)*.14:0);P.mesh.position.set(B,F,A),P.mesh.rotation.y=-V}if(this.entityCache.cityRings){for(let P of this.entityCache.cityRings)if(P.gem&&(P.gem.rotation.y=o*.0025+P.phase,P.gem.position.y=P.baseY+Math.sin(o*.004+P.phase)*.1),P.ring){let V=1+Math.sin(o*.0045+P.phase)*.12;P.ring.scale.set(V,V,1)}}if(this.entityCache.cityRadars)for(let P of this.entityCache.cityRadars)P.rotation.y=o*.0011;if(this.entityCache.dungeonPulses)for(let P of this.entityCache.dungeonPulses){let V=.92+Math.sin(o*.0045+P.phase)*.14;P.mesh.scale.y=(P.mesh.geometry?.type==="OctahedronGeometry"?1.55:1)*V,P.mesh.rotation.y=o*.0015+P.phase}if(this.entityCache.dungeonFlames)for(let P of this.entityCache.dungeonFlames)P.mesh.scale.setScalar(.85+Math.sin(o*.016+P.phase)*.25),P.mesh.rotation.y=o*.005;let T=!!(this.dialogCam.active||r.inDialog&&r.view==="map"&&r._encounterTarget),E=u,v=x,I=this.orbit.yaw,C=this.orbit.pitch,N=this.orbit.distance;if(T){let P=this.dialogCam.targetTx!==null&&this.dialogCam.targetTy!==null?{x:this.dialogCam.targetTx,y:this.dialogCam.targetTy}:r._encounterTarget;if(P&&typeof P.x=="number"&&typeof P.y=="number"){let V=P.x-c/2+.5,q=P.y-l/2+.5;E=(u+V)*.5,v=(x+q)*.5;let B=V-u,A=q-x;B*B+A*A>.01&&(I=Math.atan2(-B,-A)+.55)}this.dialogCam.blend=Math.min(1,this.dialogCam.blend+.12),C=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,N=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend}else this.dialogCam.blend=Math.max(0,this.dialogCam.blend-.12),this.dialogCam.blend>.01&&(C=this.orbit.pitch+(.36-this.orbit.pitch)*this.dialogCam.blend,N=this.orbit.distance+(4.4-this.orbit.distance)*this.dialogCam.blend);this.orbit.targetX+=(E-this.orbit.targetX)*.16,this.orbit.targetZ+=(v-this.orbit.targetZ)*.16;let U=T?this.orbit.yaw+(I-this.orbit.yaw)*this.dialogCam.blend*.35:this.orbit.yaw,O=Math.cos(C)*N,L=Math.sin(C)*N;return this.camera.position.set(this.orbit.targetX+Math.sin(U)*O,M+L,this.orbit.targetZ+Math.cos(U)*O),this.camera.lookAt(this.orbit.targetX,M+(T?.52:.35),this.orbit.targetZ),this.renderer.render(this.scene,this.camera),this._drawMinimapRadar(e,o),!0}focusEncounter(e,t){return this.dialogCam.active=!0,this.dialogCam.targetTx=Number.isFinite(e)?e:null,this.dialogCam.targetTy=Number.isFinite(t)?t:null,!0}clearEncounterFocus(){return this.dialogCam.active=!1,this.dialogCam.targetTx=null,this.dialogCam.targetTy=null,!0}mountWorldMap(){if(typeof document>"u")return!1;let e=document.querySelector(".worldmap-stage");if(!e)return!1;if(this.holo.mounted&&this.holo.container&&this.holo.container.parentElement===e)return this.holo.container.classList.remove("hidden"),this.resizeWorldMap(),!0;this.unmountWorldMap();let t=document.createElement("div");t.id="worldmap-holo-stage",t.className="absolute inset-0 z-[5] overflow-hidden select-none bg-[#020a04]";let n;try{n=new di({antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!0})}catch(u){throw new Error("WorldMap WebGL init failed: "+(u&&u.message))}n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.outputColorSpace=St,n.domElement.id="worldmap-holo-canvas",n.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",t.appendChild(n.domElement);let i=document.createElement("div");i.id="worldmap-holo-tooltip",i.className="hidden absolute top-11 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 bg-black/85 border border-yellow-400/75 rounded text-[11px] font-mono text-yellow-200 pointer-events-none whitespace-nowrap",t.appendChild(i);let r=document.createElement("div");r.className="hidden sm:flex items-center gap-2 absolute bottom-2 right-3 z-10 px-2.5 py-0.5 bg-black/80 border border-cyan-700/70 rounded text-[11px] font-mono text-cyan-300 pointer-events-none",r.textContent="3D-HOLOGRAMM · Ziehen: Drehen · Scrollen: Zoom · Klick: Ziel",t.appendChild(r),e.insertBefore(t,e.querySelector(".worldmap-hud-tl"));let o=new Rn;o.background=new Ie(133637),o.fog=new Xn(133637,.011);let a=new _t(42,1,.5,220),c=new In(8843180,339478,1.1);o.add(c);let l=new un(14482663,1.25);l.position.set(-22,32,-18),o.add(l);let h=new Se,p=new Se,d=new Se;h.add(p),h.add(d),o.add(h);let f=new w(new dn(1.1,1.38,4),new et({color:16436245,side:Et}));return f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.visible=!1,o.add(f),this.holo.container=t,this.holo.renderer=n,this.holo.scene=o,this.holo.camera=a,this.holo.rootGroup=h,this.holo.terrainGroup=p,this.holo.markerGroup=d,this.holo.hoverRing=f,this.holo.tooltipEl=i,this.holo.lastSig="",this.holo.mounted=!0,this._bindWorldMapInput(n.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.holo.boundResize),this.resizeWorldMap(),this.centerWorldMapOnPlayer(),this._startWorldMapLoop(),!0}unmountWorldMap(){if(this.holo.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.holo.rafId),this.holo.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.holo.boundResize),this.holo.mounted=!1,this.holo.pointer.active.clear(),this.holo.pointer.down=!1,this.holo.pointer.dragging=!1,this.holo.renderer){try{this.holo.renderer.dispose()}catch{}this.holo.renderer=null}this.holo.container&&this.holo.container.id==="worldmap-holo-stage"&&this.holo.container.parentElement&&this.holo.container.parentElement.removeChild(this.holo.container),this.holo.container=null,this.holo.scene=null,this.holo.camera=null,this.holo.terrainGroup=null,this.holo.markerGroup=null,this.holo.tooltipEl=null,this.holo.terrainMesh=null,this.holo.playerBeacon=null,this.holo.caravanPin=null,this.holo.poiMeshes=[],this.holo.radCloudMeshes=[],this.holo.weatherBands=[],this.holo.lastSig=""}resizeWorldMap(){let e=this.holo;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||800,n=e.container.clientHeight||600;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}zoomWorldMap(e){let t=Number(e)||1;return this.holo.orbit.distance=Math.max(12,Math.min(58,this.holo.orbit.distance/t)),this.holo.orbit.distance}centerWorldMapOnPlayer(){let e=typeof Game<"u"&&Game.state&&Game.state.sector?Game.state.sector:{x:4,y:4},t=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.x:25,n=typeof Game<"u"&&Game.state&&Game.state.player?Game.state.player.y:25,i=typeof Game<"u"&&Game.WORLD_W?Game.WORLD_W:10,r=typeof Game<"u"&&Game.WORLD_H?Game.WORLD_H:10,o=typeof Game<"u"&&Game.MAP_W?Game.MAP_W:50,a=typeof Game<"u"&&Game.MAP_H?Game.MAP_H:50,c=3;this.holo.orbit.targetX=(e.x+t/o-i/2)*c,this.holo.orbit.targetZ=(e.y+n/a-r/2)*c,this.holo.orbit.distance=28}_screenToWorldSector(e,t){let n=this.holo;if(!n.renderer||!n.camera||typeof Game>"u")return null;let i=n.renderer.domElement.getBoundingClientRect();if(!i||i.width<=0||i.height<=0)return null;let r=new ke((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);if(this.raycaster.setFromCamera(r,n.camera),n.terrainMesh&&typeof this.raycaster.intersectObject=="function"){let p=this.raycaster.intersectObject(n.terrainMesh,!1);if(p&&p.length>0){let d=p[0].point,f=Game.WORLD_W||10,u=Game.WORLD_H||10,x=Math.floor(d.x/3+f/2),m=Math.floor(d.z/3+u/2);if(x>=0&&x<f&&m>=0&&m<u)return{sx:x,sy:m,point:d}}}let o=new W;if(!this.raycaster.ray.intersectPlane(this.groundPlane,o))return null;let a=Game.WORLD_W||10,c=Game.WORLD_H||10,l=Math.floor(o.x/3+a/2),h=Math.floor(o.z/3+c/2);return l<0||l>=a||h<0||h>=c?null:{sx:l,sy:h,point:o}}_bindWorldMapInput(e){let t=this.holo;e.addEventListener("wheel",i=>{this.isWorldMapMounted()&&(i.preventDefault(),this.zoomWorldMap(i.deltaY<0?1.15:.87))},{passive:!1}),e.addEventListener("pointerdown",i=>{if(!(!this.isWorldMapMounted()||i.button===2)){if(t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let r=[...t.pointer.active.values()];t.pointer.pinchDist=Math.hypot(r[0].x-r[1].x,r[0].y-r[1].y),t.pointer.dragging=!0;return}t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY}}),e.addEventListener("pointermove",i=>{if(!this.isWorldMapMounted())return;if(t.pointer.active.has(i.pointerId)&&t.pointer.active.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.pointer.active.size>=2){let l=[...t.pointer.active.values()],h=Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y);if(t.pointer.pinchDist>0){let p=h>t.pointer.pinchDist?1.04:.96;Math.abs(h-t.pointer.pinchDist)>1.5&&this.zoomWorldMap(p)}t.pointer.pinchDist=h,t.pointer.dragging=!0;return}if(t.pointer.down){let l=i.clientX-t.pointer.lastX,h=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.pointer.dragging&&(t.orbit.yaw-=l*.008,t.orbit.pitch=Math.max(.28,Math.min(1.38,t.orbit.pitch+h*.006))),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY;return}let r=this._screenToWorldSector(i.clientX,i.clientY);if(!r||!t.hoverRing){t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden");return}let o=Game.WORLD_W||10,a=Game.WORLD_H||10,c=r.point?r.point.y:.4;if(t.hoverRing.position.set((r.sx+.5-o/2)*3,Math.max(.25,c+.2),(r.sy+.5-a/2)*3),t.hoverRing.visible=!0,t.tooltipEl){let l=typeof window<"u"&&window.WorldGen?window.WorldGen:null,h=l&&typeof l.getSectorBiome=="function"?l.getSectorBiome(r.sx,r.sy):"wasteland",p=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(r.sx,r.sy):null,d=Math.max(0,Math.round(c*180));t.tooltipEl.textContent=`[${r.sx}, ${r.sy}] · ${p?p.name:h.toUpperCase()} · ${d} m`,t.tooltipEl.classList.remove("hidden")}});let n=i=>{if(t.pointer.active.delete(i.pointerId),t.pointer.active.size>0){t.pointer.pinchDist=0;return}if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,!r&&i.type==="pointerup"){let o=this._screenToWorldSector(i.clientX,i.clientY);if(!o)return;let a=typeof UI<"u"&&typeof UI.resolveWorldPoiAt=="function"?UI.resolveWorldPoiAt(o.sx,o.sy):null;a&&typeof UI<"u"&&typeof UI.promptWorldPoiNavigation=="function"?UI.promptWorldPoiNavigation(a):typeof Navigation<"u"&&typeof Navigation.bestaetigungZeigen=="function"&&(Navigation.marker={x:o.sx,y:o.sy},Navigation.bestaetigungZeigen())}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.active.clear(),t.pointer.down=!1,t.pointer.dragging=!1,t.pointer.pinchDist=0,t.hoverRing&&(t.hoverRing.visible=!1),t.tooltipEl&&t.tooltipEl.classList.add("hidden")})}_buildWorldMapRelief(e,t){let n=this.holo;this._clearGroup(n.terrainGroup),this._clearGroup(n.markerGroup),n.poiMeshes=[],n.radCloudMeshes=[],n.weatherBands=[],n.playerBeacon=null,n.caravanPin=null;let i=t.state,r=t.WORLD_W||10,o=t.WORLD_H||10,a=t.MAP_W||50,c=t.MAP_H||50,l=r*a,h=o*c,p=100,d=r*3,f=typeof window<"u"&&window.WorldGen?window.WorldGen:null,u=new vi(d,d,p,p);u.rotateX(-Math.PI/2);let x=u.attributes.position,m=x.count,g=new Float32Array(m*3),_=new Ie;for(let U=0;U<m;U++){let O=x.getX(U),L=x.getZ(U),P=O/d+.5,V=L/d+.5,q=Math.max(0,Math.min(l-1,Math.floor(P*l))),B=Math.max(0,Math.min(h-1,Math.floor(V*h))),A=Math.max(0,Math.min(r-1,Math.floor(q/a))),F=Math.max(0,Math.min(o-1,Math.floor(B/c))),z=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(q,B):.35,ee=!!(f&&typeof f.isGlobalRiver=="function"&&f.isGlobalRiver(q,B)),xe=ee?-.35:Math.pow(Math.max(0,z),1.45)*4.6;x.setY(U,xe);let Z=`s:${A},${F}`,oe=!!(i.explored&&i.explored[Z]);if(ee)_.setHex(oe?959977:805486);else if(oe)if(z>.72)_.setHex(14870768);else if(z>.58)_.setHex(8702998);else{let Me=f&&typeof f.getSectorBiome=="function"?f.getSectorBiome(A,F):"wasteland",Ce=Pi(Me);_.setHex(Ce.hill)}else{let Me=.16+z*.55;_.setRGB(.03,Me,.08+z*.12)}g[U*3]=_.r,g[U*3+1]=_.g,g[U*3+2]=_.b}typeof u.setAttribute=="function"&&u.setAttribute("color",new qt(g,3)),u.computeVertexNormals();let M=new H({vertexColors:!0,roughness:.72,metalness:.12,flatShading:!0}),y=new w(u,M);n.terrainMesh=y,n.terrainGroup.add(y);let R=new et({color:3800852,wireframe:!0,transparent:!0,opacity:.14}),T=new w(u,R);T.position.y=.02,n.terrainGroup.add(T);let E=new w(new X(d+.8,.7,d+.8),new H({color:339478,emissive:413243,emissiveIntensity:.35,roughness:.8}));E.position.y=-.75,n.terrainGroup.add(E);let v=new Gs(d,r,3800852,1332013);v.position.y=.04,v.material.transparent=!0,v.material.opacity=.25,n.terrainGroup.add(v);let I=(U,O,L=.5,P=.5)=>{let V=Math.max(0,Math.min(l-1,Math.floor((U+L)*a))),q=Math.max(0,Math.min(h-1,Math.floor((O+P)*c))),B=f&&typeof f.getElevationAtGlobal=="function"?f.getElevationAtGlobal(V,q):.35,A=Math.pow(Math.max(0,B),1.45)*4.6;return new W((U+L-r/2)*3,A,(O+P-o/2)*3)};if(i.sector&&i.player){let U=I(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),O=new Se,L=new w(new j(.08,.08,3.2,6),new et({color:3800852,transparent:!0,opacity:.55}));L.position.y=1.6,O.add(L);let P=new w(new lt(.42,0),new H({color:3800852,emissive:3800852,emissiveIntensity:1.6}));P.position.y=3.2,O.add(P),O.position.copy(U),n.markerGroup.add(O),n.playerBeacon=P}if(e&&typeof e.collectWorldPois=="function"){let U=e.collectWorldPois();for(let O of U){if(O.isSectorHint)continue;let L=I(O.x,O.y,.5,.5),P=O.type==="VAULT"?3718648:O.type==="CAMP"?16486972:16436245,V=new w(new lt(.35,0),new H({color:P,emissive:P,emissiveIntensity:1.3}));V.position.set(L.x,L.y+1.1,L.z),n.markerGroup.add(V);let q=new w(new j(.04,.04,1,5),new et({color:P,transparent:!0,opacity:.7}));q.position.set(L.x,L.y+.5,L.z),n.markerGroup.add(q),n.poiMeshes.push({mesh:V,baseY:L.y+1.1})}}if(f&&typeof f.getCaravanRoute=="function"){let U=f.getCaravanRoute();if(Array.isArray(U)&&U.length>1){let O=U.map(V=>{let q=I(V.x,V.y,.5,.5);return q.y+=.35,q}),L=new Tt().setFromPoints(O),P=new Mi(L,new ri({color:16638023,transparent:!0,opacity:.65}));n.markerGroup.add(P)}if(typeof f.getActiveCaravanSector=="function"){let O=f.getActiveCaravanSector(i.worldMinutes||0);if(O){let L=I(O.x,O.y,.5,.5),P=new w(new lt(.32,0),new H({color:16638023,emissive:15381256,emissiveIntensity:1.5}));P.position.set(L.x,L.y+.85,L.z),n.markerGroup.add(P),n.caravanPin=P}}}let C=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null;if(C&&i.sector){let U=I(i.sector.x,i.sector.y,i.player.x/a,i.player.y/c),O=I(C.x,C.y,.5,.5);U.y+=.45,O.y+=.45;let L=new Tt().setFromPoints([U,O]);n.markerGroup.add(new Mi(L,new ri({color:2282478})));let P=new W().subVectors(O,U);if(P.length()>.25){let q=new w(new De(.28,.72,6),new H({color:2282478,emissive:2282478,emissiveIntensity:1.4})),B=new W().lerpVectors(U,O,.78);q.position.copy(B),q.quaternion.setFromUnitVectors(new W(0,1,0),P.normalize()),n.markerGroup.add(q)}let V=new w(new dn(.65,.9,16),new et({color:2282478,side:Et}));V.rotation.x=-Math.PI/2,V.position.set(O.x,O.y+.1,O.z),n.markerGroup.add(V)}if(Array.isArray(i.radClouds)&&i.radClouds.length>0){let U=new H({color:8702998,emissive:3800852,emissiveIntensity:.9,transparent:!0,opacity:.42,depthWrite:!1});for(let O of i.radClouds){if(!O||!O.sektor)continue;let L=I(O.sektor.x,O.sektor.y,(O.x||25)/a,(O.y||25)/c),P=Math.max(.32,Math.min(1.1,(Number(O.radius)||2.5)*.16)),V=new w(new Be(P,10,8),U);V.scale.set(1.25,.55,1.25),V.position.set(L.x,L.y+.55,L.z),n.markerGroup.add(V),n.radCloudMeshes.push({mesh:V,baseScale:1,phase:(O.x||0)+(O.y||0)})}}let N=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(i):null;if(N&&N.kind&&N.kind!=="clear"){let U=N.kind==="radstorm"?8702998:N.kind==="rain"?3718648:14251782,O=new et({color:U,transparent:!0,opacity:.24,depthWrite:!1});for(let L=0;L<4;L++){let P=new w(new X(d*.46,.22,d*.16),O),V=(L-1.5)*(d*.22);P.position.set((L-1.5)*4.5,5.1+L%2*.55,V),P.rotation.y=-.32,n.markerGroup.add(P),n.weatherBands.push({mesh:P,span:d*.52,speed:.0022+L*4e-4,offset:L*5.2})}}}_startWorldMapLoop(){let e=this.holo,t=()=>{if(!this.isWorldMapMounted()){e.rafId=null;return}this.renderWorldMapFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderWorldMapFrame(){let e=this.holo;if(!this.isWorldMapMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();e.playerBeacon&&(e.playerBeacon.rotation.y=t*.0025,e.playerBeacon.position.y=3.2+Math.sin(t*.004)*.18),e.caravanPin&&(e.caravanPin.rotation.y=-t*.003);for(let r=0;r<e.poiMeshes.length;r++){let o=e.poiMeshes[r];o.mesh.rotation.y=t*.0018+r,o.mesh.position.y=o.baseY+Math.sin(t*.003+r)*.08}for(let r of e.radCloudMeshes){let o=1+Math.sin(t*.0035+r.phase)*.16;r.mesh.scale.set(1.25*o,.55*o,1.25*o),r.mesh.rotation.y=t*8e-4}for(let r of e.weatherBands){let o=r.span||15;r.mesh.position.x=(t*r.speed+r.offset)%(o*2)-o}let n=Math.cos(e.orbit.pitch)*e.orbit.distance,i=Math.sin(e.orbit.pitch)*e.orbit.distance;return e.camera.position.set(e.orbit.targetX+Math.sin(e.orbit.yaw)*n,i,e.orbit.targetZ+Math.cos(e.orbit.yaw)*n),e.camera.lookAt(e.orbit.targetX,.8,e.orbit.targetZ),e.renderer.render(e.scene,e.camera),!0}syncWorldMap(e,t){if(!this.isWorldMapMounted()||!t||!t.state)return!1;let n=t.state,i=typeof window<"u"&&window.WorldGen&&Number.isFinite(Number(window.WorldGen._seed))?Number(window.WorldGen._seed):n.worldSeed||1,r=typeof Navigation<"u"&&typeof Navigation.stand=="function"?Navigation.stand():null,o=r?`${r.x},${r.y}`:"",a=n.explored?Object.keys(n.explored).length:0,c=typeof window<"u"&&window.WorldGen&&typeof window.WorldGen.getActiveCaravanSector=="function"?window.WorldGen.getActiveCaravanSector(n.worldMinutes||0):null,l=c?`${c.x},${c.y}`:"",h=typeof window<"u"&&window.WorldWeather&&typeof window.WorldWeather.getStatus=="function"?window.WorldWeather.getStatus(n):null,p=h&&h.kind||"clear",d=Array.isArray(n.radClouds)?n.radClouds.length:0,f=`${i}|${n.sector?.x},${n.sector?.y}|${n.player?.x},${n.player?.y}|${a}|${o}|${l}|${p}|${d}`;return f!==this.holo.lastSig&&(this.holo.lastSig=f,this._buildWorldMapRelief(e,t)),this.renderWorldMapFrame()}mountVats(e){if(typeof document>"u")return!1;let t=document.querySelector(".vats-monster-frame");if(!t)return!1;if(this.vats.mounted&&this.vats.container&&this.vats.container.parentElement===t)return this.vats.container.classList.remove("hidden"),this.resizeVats(),this.syncVatsEnemy(e),!0;this.unmountVats();let n=document.createElement("div");n.id="vats-3d-stage",n.className="absolute inset-0 z-[12] overflow-hidden";let i;try{i=new di({antialias:!0,powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!0})}catch(I){throw new Error("VATS WebGL init failed: "+(I&&I.message))}i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.shadowMap.enabled=!0,i.shadowMap.type=Ln,i.outputColorSpace=St,i.domElement.id="vats-3d-canvas",i.domElement.className="w-full h-full block cursor-grab active:cursor-grabbing touch-none",n.appendChild(i.domElement),t.insertBefore(n,t.querySelector("#vats-status-overlay")||null);let r=document.getElementById("enemy-img");r&&r.classList.add("opacity-0");let o=typeof Game<"u"&&Game.state&&Game.state.currentBiome?Game.state.currentBiome:"wasteland",a=Pi(o),c=new Rn,l=new _t(40,1,.2,40),h=new In(14482663,339478,1.25);c.add(h);let p=new un(16776171,1.55);p.position.set(-2.6,4.8,3.2),p.castShadow=!0,p.shadow.mapSize.width=512,p.shadow.mapSize.height=512,p.shadow.camera.near=.5,p.shadow.camera.far=15,p.shadow.bias=-.001,c.add(p);let d=new un(3800852,1.05);d.position.set(2.8,2.2,-2.6),c.add(d);let f=new $t(2282478,.65,5);f.position.set(0,-.5,1.6),c.add(f);let u=new Se,x=new w(new j(1.75,1.95,.14,24),new H({color:a.plinth,roughness:.9,flatShading:!0}));x.position.y=-.98,x.receiveShadow=!0,u.add(x);let m=new w(new j(.84,.98,.16,16),new H({color:413243,emissive:339478,emissiveIntensity:.55,roughness:.45,metalness:.25,flatShading:!0}));m.position.y=-.84,m.receiveShadow=!0,u.add(m);let g=new w(new dn(.88,1.04,32),new et({color:3800852,side:Et,transparent:!0,opacity:.52}));g.rotation.x=-Math.PI/2,g.position.y=-.75,u.add(g);let _=new w(new dn(1.36,1.42,32),new et({color:2282478,side:Et,transparent:!0,opacity:.3}));_.rotation.x=-Math.PI/2,_.position.y=-.89,u.add(_);let M=new j(.03,.05,.24,6),y=new H({color:3359061,metalness:.4,roughness:.5}),R=new H({color:3800852,emissive:3800852,emissiveIntensity:1.4});for(let I=0;I<4;I++){let C=I*Math.PI/2+Math.PI/4,N=Math.cos(C)*1.48,U=Math.sin(C)*1.48,O=new w(M,y);O.position.set(N,-.79,U),u.add(O);let L=new w(new lt(.04,0),R);L.position.set(N,-.64,U),u.add(L)}let T=new H({color:a.rock,roughness:.88,flatShading:!0});for(let[I,C,N]of[[-1.35,-.85,.24],[1.28,-.95,.28],[.95,-1.32,.19],[-1.05,-1.25,.2]]){let U=new w(new hn(N,0),T);U.position.set(I,-.86+N*.45,C),U.rotation.set(I,C,.4),U.receiveShadow=!0,U.castShadow=!0,u.add(U)}let E=new w(new rt(.24,.016,6,20),new et({color:16436245,transparent:!0,opacity:.9}));E.visible=!1,u.add(E),c.add(u);let v=new Se;return c.add(v),this.vats.container=n,this.vats.renderer=i,this.vats.scene=c,this.vats.camera=l,this.vats.stageGroup=u,this.vats.ringMesh=g,this.vats.targetBracket=E,this.vats.beamGroup=v,this.vats.enemySig="",this.vats.mounted=!0,this._bindVatsInput(i.domElement),typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("resize",this.vats.boundResize),this.resizeVats(),e&&this.syncVatsEnemy(e),this._startVatsLoop(),!0}unmountVats(){if(this.vats.rafId&&typeof cancelAnimationFrame=="function"&&(cancelAnimationFrame(this.vats.rafId),this.vats.rafId=null),typeof window<"u"&&typeof window.removeEventListener=="function"&&window.removeEventListener("resize",this.vats.boundResize),this.vats.mounted=!1,this.vats.pointer.down=!1,this.vats.renderer){try{this.vats.renderer.dispose()}catch{}this.vats.renderer=null}if(this.vats.container&&this.vats.container.id==="vats-3d-stage"&&this.vats.container.parentElement&&this.vats.container.parentElement.removeChild(this.vats.container),typeof document<"u"){let e=document.getElementById("enemy-img");e&&e.classList.remove("opacity-0")}this.vats.container=null,this.vats.scene=null,this.vats.camera=null,this.vats.stageGroup=null,this.vats.enemyGroup=null,this.vats.targetBracket=null,this.vats.beamGroup=null,this.vats.partMap.clear(),this.vats.enemySig=""}resizeVats(){let e=this.vats;if(!e.renderer||!e.camera||!e.container)return;let t=e.container.clientWidth||320,n=e.container.clientHeight||320;t<=0||n<=0||(e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1))}_bindVatsInput(e){let t=this.vats;e.addEventListener("pointerdown",i=>{!this.isVatsMounted()||i.button===2||(t.pointer.down=!0,t.pointer.dragging=!1,t.pointer.startX=i.clientX,t.pointer.startY=i.clientY,t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY)}),e.addEventListener("pointermove",i=>{if(!this.isVatsMounted()||!t.pointer.down)return;let r=i.clientX-t.pointer.lastX,o=i.clientY-t.pointer.lastY;Math.hypot(i.clientX-t.pointer.startX,i.clientY-t.pointer.startY)>5&&(t.pointer.dragging=!0),t.orbit.yaw+=r*.012,t.orbit.pitch=Math.max(-.2,Math.min(.85,t.orbit.pitch+o*.008)),t.pointer.lastX=i.clientX,t.pointer.lastY=i.clientY});let n=i=>{if(!t.pointer.down)return;let r=t.pointer.dragging;if(t.pointer.down=!1,t.pointer.dragging=!1,!r&&i&&i.type==="pointerup"&&t.enemyGroup&&t.camera&&typeof this.raycaster.intersectObjects=="function"){let o=e.getBoundingClientRect();if(o&&o.width>0&&o.height>0){let a=new ke((i.clientX-o.left)/o.width*2-1,-((i.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,t.camera);let c=this.raycaster.intersectObjects(t.enemyGroup.children,!0);if(c&&c.length>0){let l=c[0].object?.userData?.vatsPartKey;if(l&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let h=Combat.bodyParts.findIndex(p=>p.key===l);h>=0&&typeof UI<"u"&&(Combat.selectedPart===h&&typeof UI.triggerVatsAttack=="function"&&typeof Combat.calculateHitChance=="function"?UI.triggerVatsAttack(h,Combat.calculateHitChance(h)):typeof UI.focusVatsPart=="function"&&UI.focusVatsPart(h))}}}}};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",()=>{t.pointer.down=!1,t.pointer.dragging=!1}),e.addEventListener("wheel",i=>{this.isVatsMounted()&&(i.preventDefault(),t.orbit.distance=Math.max(2.1,Math.min(5.2,t.orbit.distance+(i.deltaY>0?.25:-.25))))},{passive:!1})}_buildVatsEnemyModel(e){let t=Zh(e),n=new Se,i=new Map,r=(l,h)=>(h.castShadow=!0,h.receiveShadow=!0,h.userData.vatsPartKey=l,i.has(l)||i.set(l,[]),i.get(l).push(h),h.material&&h.material.emissive&&(h.userData.baseEmissive=h.material.emissive.getHex(),h.userData.baseEmissiveIntensity=h.material.emissiveIntensity||0),h),o=(l,h=339478,p=.22,d=null)=>new H({color:l,emissive:h,emissiveIntensity:p,roughness:d?.roughness??.55,metalness:d?.metalness??.08,transparent:!!d?.transparent,opacity:d?.opacity??1,flatShading:d?.flatShading??!0}),a=(l,h,p,d,f,u,x=339478,m=.22,g=null)=>{let _=new w(h,o(u,x,m,g));return _.position.set(p,d,f),g?.rot&&_.rotation.set(g.rot[0]||0,g.rot[1]||0,g.rot[2]||0),g?.scale&&_.scale.set(g.scale[0]||1,g.scale[1]||1,g.scale[2]||1),n.add(_),r(l,_)},c=(l,h,p,d,f=15680580,u=.042)=>{let x=new Be(u,8,6);a(l,x,-h,p,d,f,f,1.5),a(l,x,h,p,d,f,f,1.5)};if(t==="radRoach"||t==="radScorpion"||t==="mirelurk"){let l=t==="radScorpion",h=t==="mirelurk",p=l?10033947:h?1013358:7877903,d=l?4524554:h?1265226:4528643,f=l?14427686:h?3003583:10576391;a("shell",new Be(h?.56:.44,12,8),0,-.24,-.02,d,266760,.2,{scale:[h?1.05:.85,.52,h?1.15:1.32]});for(let x of[-.28,-.04,.2])a("shell",new rt(h?.44:.32,.045,6,12,Math.PI),0,-.22,x,f,339478,.22,{rot:[0,0,0]});a("belly",new j(.28,.34,.85,10),0,-.42,.02,p,339478,.2,{rot:[Math.PI/2,0,0],scale:[1.05,1,.55]}),a("head",new bt(.22,1),0,-.26,.54,p,339478,.2,{scale:[1.1,.78,1]}),c("head",.11,-.2,.68,h?16436245:15680580,.045),a("weak",new Be(.11,8,6),0,-.28,.72,16436245,13273604,.9,{scale:[1.1,.7,.9]});for(let x of[-1,1])a("head",new De(.035,.18,5),x*.12,-.34,.74,16708551,7421714,.2,{rot:[Math.PI/2.2,0,x*-.25]});let u=l?[-.34,-.12,.1,.3]:[-.28,0,.26];for(let x of u)for(let m of[-1,1])a("legs",new j(.032,.025,.34,6),m*.44,-.34,x,p,339478,.2,{rot:[0,0,m*.9]}),a("legs",new De(.028,.28,5),m*.6,-.52,x,d,339478,.2,{rot:[Math.PI,0,m*.2]});if(!l&&!h)for(let x of[-1,1])a("head",new j(.012,.02,.56,5),x*.18,-.1,.84,3800852,3800852,.6,{rot:[.9,0,x*.35]});if(l||h)for(let x of[-1,1]){let m=h&&x===1?1.25:1;a("claws",new j(.055,.048,.36,7),x*.38,-.24,.52,p,339478,.2,{rot:[1.1,x*-.4,0]}),a("claws",new Be(.14*m,8,6),x*.48,-.18,.74,f,339478,.25,{scale:[.95,.75,1.45]}),a("claws",new De(.055*m,.26,6),x*.43,-.16,.94,16708551,7421714,.2,{rot:[Math.PI/2,0,x*.25]}),a("claws",new De(.045*m,.22,6),x*.54,-.2,.92,16708551,7421714,.2,{rot:[Math.PI/2,0,x*-.2]})}if(l){let x=[[0,-.12,-.52],[0,.08,-.62],[0,.32,-.52],[0,.5,-.3]];for(let[m,g,_]of x)a("stinger",new Be(.095,8,6),m,g,_,p,339478,.25);a("stinger",new Be(.13,10,8),0,.58,-.06,16436245,13273604,.95),a("stinger",new De(.055,.3,6),0,.56,.16,16707722,13273604,.85,{rot:[Math.PI/1.85,0,0]})}}else if(t==="bloatfly"||t==="cazador"){let l=t==="cazador",h=l?8330525:4153874,p=l?16347926:10741301;if(a("torso",new Be(.28,10,8),0,.08,.06,h,339478,.25,{scale:[.92,.85,1.3]}),l)for(let g=0;g<4;g++)a("belly",new Be(.24-g*.03,10,8),0,.02-g*.06,-.32-g*.18,g%2===0?16347926:1841431,g%2===0?8138002:0,.4);else a("belly",new Be(.36,12,10),0,-.04,-.4,8702998,3800852,.55,{scale:[.98,.92,1.2]});a("head",new Be(.19,10,8),0,.14,.48,h,339478,.25),c("sensor",.12,.18,.56,l?16436245:15680580,.085),a("head",new De(.03,.28,5),0,.02,.68,1841431,0,.1,{rot:[Math.PI/1.7,0,0]});let d=l?16486972:14285213,f=l?10105874:3560212,u=new j(.14,.06,.92,6),x=new j(.1,.05,.62,6),m=g=>{let _=new Se;_.position.set(g*.22,.18,.08);let M=g*(-Math.PI/2.6);_.rotation.set(.18,g*-.22,M),_.userData.baseRotZ=M;let y=new w(u,o(d,f,.45,{transparent:!0,opacity:.72}));y.position.set(0,.46,0),y.scale.set(1.25,1,.14),_.add(y),r("wings",y);let R=new w(x,o(d,f,.38,{transparent:!0,opacity:.62}));return R.position.set(g*-.06,.3,-.18),R.rotation.x=-.35,R.scale.set(1.15,1,.12),_.add(R),r("wings",R),n.add(_),_};n.userData.wingL=m(-1),n.userData.wingR=m(1);for(let g of[-1,1])a("legs",new j(.02,.015,.36,5),g*.22,-.22,.22,h,339478,.2,{rot:[.6,0,g*.25]}),a("legs",new j(.02,.015,.36,5),g*.24,-.25,-.05,h,339478,.2,{rot:[.7,0,g*.3]});a("stinger",new De(.055,.42,6),0,-.18,-.96,p,8736014,.75,{rot:[-Math.PI/2.1,0,0]})}else if(t==="protectron"||t==="sentryBot"){let l=t==="sentryBot",h=l?4674921:9741240,p=1976635,d={metalness:.65,roughness:.35};if(l){a("shell",new j(.46,.56,.62,8),0,.14,0,h,339478,.15,d),a("torso",new j(.38,.42,.52,8),0,.12,.05,p,339478,.2,d);for(let f of[-1,1])a("shell",new Be(.24,8,6),f*.54,.34,0,h,339478,.15,d);a("head",new j(.24,.28,.26,8),0,.54,.08,p,339478,.2,d),a("sensor",new X(.28,.09,.12),0,.55,.28,15680580,15680580,1.5),a("arms",new j(.11,.11,.42,8),.62,.12,.16,p,339478,.2,{...d,rot:[Math.PI/2,0,0]});for(let[f,u]of[[0,.05],[-.045,-.03],[.045,-.03]])a("arms",new j(.024,.024,.56,6),.62+f,.12+u,.48,9741240,0,.1,{...d,rot:[Math.PI/2,0,0]});a("arms",new X(.26,.26,.48),-.62,.16,.22,4153874,339478,.2,d),a("arms",new j(.045,.045,.06,6),-.56,.2,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("arms",new j(.045,.045,.06,6),-.68,.12,.46,15680580,8330525,.6,{rot:[Math.PI/2,0,0]}),a("core",new j(.18,.18,.28,10),0,.22,-.44,3800852,3800852,1.5,{rot:[Math.PI/2,0,0]});for(let[f,u]of[[-.36,.24],[.36,.24],[0,-.34]])a("legs",new j(.08,.1,.48,6),f,-.42,u,h,339478,.2,d),a("legs",new j(.15,.15,.14,10),f,-.66,u,1120295,0,.1,{rot:[0,0,Math.PI/2]})}else{a("torso",new j(.32,.28,.64,12),0,.06,0,h,339478,.2,d),a("shell",new rt(.31,.045,6,14),0,.22,0,15381256,7421714,.35,{rot:[Math.PI/2,0,0]}),a("shell",new X(.36,.22,.12),0,.06,.28,p,339478,.25,d),a("sensor",new Be(.24,12,10),0,.56,.02,12248829,959977,.5,{transparent:!0,opacity:.48,metalness:.2,roughness:.1}),a("sensor",new Be(.1,8,8),0,.54,.08,3718648,3718648,1.7),a("head",new j(.25,.26,.12,10),0,.42,.02,p,339478,.2,d);for(let f of[-1,1])a("arms",new Be(.11,8,6),f*.4,.26,0,p,339478,.2,d),a("arms",new j(.08,.07,.38,8),f*.44,.06,.12,h,339478,.2,{...d,rot:[-.55,0,0]}),a("arms",new De(.045,.16,5),f*.42,-.1,.32,15680580,10033947,.6,{rot:[Math.PI/2,0,0]});a("core",new j(.13,.13,.24,8),0,.14,-.32,3800852,3800852,1.4,{rot:[Math.PI/2,0,0]});for(let f of[-1,1])a("legs",new j(.11,.12,.48,8),f*.19,-.48,0,p,339478,.2,d),a("legs",new X(.22,.1,.32),f*.19,-.72,.06,h,339478,.2,d)}}else if(t==="wildDog"||t==="moleRat"||t==="gecko"||t==="nightstalker"){let l=t==="gecko",h=t==="nightstalker",p=t==="moleRat",d=l?6660877:h?4988309:p?11817737:7877903,f=l?14285213:h?8141549:p?14078929:4528643;if(a("torso",new j(.2,.24,.78,10),0,-.14,0,d,339478,.2,{rot:[Math.PI/2,0,0],scale:[1,1,.85]}),a("belly",new Be(.21,8,6),0,-.22,.02,f,339478,.15,{scale:[.9,.65,1.65]}),a("head",new Be(.19,10,8),0,.08,.48,d,339478,.22),a("head",new j(.08,.14,.28,8),0,.02,.68,d,339478,.22,{rot:[Math.PI/2,0,0]}),c("head",.09,.14,.6,h?3800852:l?16436245:15680580,.038),p)for(let u of[-1,1])a("head",new X(.04,.12,.03),u*.04,-.08,.8,16708551,7421714,.2);else if(l){a("head",new j(.32,.2,.04,10),0,.06,.36,16347926,8138002,.45,{rot:[Math.PI/2.3,0,0]});for(let u of[-.25,-.05,.15])a("torso",new De(.05,.18,4),0,.12,u,16436245,7421714,.35)}else if(h)for(let u of[-1,1])a("head",new De(.025,.14,5),u*.06,-.08,.78,16708551,0,.1,{rot:[Math.PI,0,0]}),a("head",new De(.05,.18,4),u*.14,.24,.42,3800852,1467700,.5,{rot:[-.3,0,u*-.4]});else{a("torso",new rt(.18,.035,6,12),0,0,.34,14427686,4524554,.35,{rot:[.4,0,0]});for(let u of[-1,1])a("head",new De(.055,.16,4),u*.11,.26,.44,d,339478,.2)}for(let[u,x,m]of[[-.19,.28,"arms"],[.19,.28,"arms"],[-.19,-.28,"legs"],[.19,-.28,"legs"]])a(m,new j(.065,.05,.44,7),u,-.44,x,d,339478,.2),a(m,new Be(.075,6,5),u,-.68,x+.04,f,339478,.2,{scale:[1,.6,1.3]});if(a("stinger",new j(.04,.065,.52,6),0,-.06,-.6,d,339478,.2,{rot:[Math.PI/2.6,0,0]}),h)for(let u=0;u<3;u++)a("stinger",new Be(.065-u*.01,7,5),0,.06+u*.04,-.84-u*.08,16436245,8736014,.7)}else{let l=t==="deathclaw",h=t==="superMutant",p=t==="yaoGuai",d=t==="gulper",f=t==="centaur",u=t==="ghoul",x=t==="gunner",m=l?8330525:h?5078031:p?7877903:d?1409085:f?10424889:u?9584654:x?3560212:5722958,g=l?4524554:h?4144966:x?3359061:7421714,_=l?1.18:h||p?1.12:1;if(a("torso",new j(.29*_,.23*_,.62*_,9),0,.08,0,m,339478,.2,{scale:[1.08,1,.72]}),a("belly",new Be(.24*_,8,6),0,-.14,.06,d?10741301:m,339478,.2,{scale:[1,.85,.8]}),l||p||d)for(let y=0;y<4;y++)a("shell",new De(.06*_,.26*_,5),0,.36-y*.16,-.24-y*.02,l?16708551:g,4524554,.35,{rot:[-.85,0,0]});else!u&&!f&&(a("shell",new X(.56*_,.34*_,.38*_),0,.16,0,g,339478,.18,{metalness:.35,roughness:.55}),a("shell",new Be(.16*_,8,6),-.34*_,.28,0,g,339478,.2,{metalness:.4}),a("shell",new Be(.16*_,8,6),.34*_,.28,0,g,339478,.2,{metalness:.4}),t==="raider"&&(a("shell",new De(.035,.2,5),-.4,.44,0,13948120,0,.1,{rot:[0,0,.35]}),a("shell",new De(.035,.2,5),.4,.44,0,13948120,0,.1,{rot:[0,0,-.35]})));let M=.56*_;if(l){a("head",new bt(.21,1),0,M,.1,m,4524554,.3,{scale:[.95,.9,1.3]}),a("head",new X(.18,.08,.22),0,M-.1,.24,g,0,.1),c("head",.09,M+.04,.26,15680580,.042);for(let y of[-1,1])a("head",new De(.055,.44,6),y*.22,M+.22,-.06,16708551,7421714,.25,{rot:[.55,0,y*-.45]}),a("head",new De(.025,.1,4),y*.06,M-.06,.34,16777215,0,.1,{rot:[Math.PI,0,0]})}else if(p){a("head",new Be(.22,10,8),0,M-.04,.14,m,339478,.2),a("head",new j(.1,.14,.22,8),0,M-.1,.32,4528643,0,.1,{rot:[Math.PI/2,0,0]}),c("head",.09,M,.28,15680580,.04);for(let y of[-1,1])a("head",new Be(.06,6,5),y*.17,M+.14,.1,m,339478,.2)}else if(d){a("head",new Be(.25,10,8),0,M-.04,.14,m,1332013,.35,{scale:[1.35,.72,1.15]}),c("head",.18,M+.04,.24,16436245,.052);for(let y of[-1,1])a("head",new De(.05,.18,4),y*.34,M-.04,.04,10741301,3800852,.6,{rot:[0,0,y*-1.2]})}else if(f){a("head",new bt(.22,1),0,M-.06,.12,12456508,4982041,.35,{scale:[1.2,.9,1]}),c("head",.1,M,.26,16436245,.045);for(let y of[-.08,0,.08])a("head",new j(.025,.015,.36,5),y,M-.24,.28,16007006,8917815,.4,{rot:[.8,0,y*2]})}else{let y=h?6660877:u?10576391:14078929;a("head",new Be(.18*_,10,8),0,M,.04,y,339478,.2),x||t==="raider"?(a("head",new Be(.2,10,8,0,Math.PI*2,0,Math.PI*.55),0,M+.02,.04,x?1976635:5722958,339478,.2),a("head",new X(.22,.08,.12),0,M+.01,.18,x?3718648:15680580,x?165063:10033947,1.1)):c("head",.075*_,M+.02,.19*_,u?3800852:16707722,.036)}for(let y of[-1,1])if(a("arms",new j(.095*_,.08*_,.46*_,8),y*.4*_,.08,.06,m,339478,.2,{rot:[-.25,0,y*.12]}),l||p){a("claws",new Be(.11*_,7,5),y*.43*_,-.18,.16,m,339478,.2);for(let R of[-.06,0,.06])a("claws",new De(.026*_,.28*_,5),y*.43*_+R,-.26,.28,16708551,7421714,.3,{rot:[Math.PI/2.2,0,0]})}else a("claws",new Be(.09*_,7,5),y*.42*_,-.16,.16,m,339478,.2);if(t==="raider"||x||h){let y=h?.72:.54;a("arms",new X(.09,.12,y),.42*_,-.1,.38,2565930,0,.1,{metalness:.6,roughness:.4}),x&&a("arms",new X(.05,.05,.16),.42*_,-.06,.6,3718648,3718648,1.4)}f&&a("arms",new j(.05,.04,.38,6),.18,.24,.26,12456508,4982041,.3,{rot:[.9,0,-.4]});for(let y of[-1,1])a("legs",new j(.11*_,.09*_,.52*_,8),y*.17*_,-.46,0,3359061,339478,.2),a("legs",new X(.18*_,.11,.28*_),y*.17*_,-.72,.05,1976635,0,.15)}if(e&&(e.isBoss||e.isLegendary)){let l=e.isBoss?15680580:16436245,h=new w(new rt(.46,.025,6,24),new et({color:l,transparent:!0,opacity:.85}));h.rotation.x=Math.PI/2,h.position.y=.92,n.add(h)}return{group:n,partMap:i}}syncVatsEnemy(e){if(!this.isVatsMounted()||!this.vats.stageGroup||!e)return!1;let t=`${e.id||""}|${e.name||""}|${e.isBoss?1:0}|${e.isLegendary?1:0}`;if(t!==this.vats.enemySig){this.vats.enemySig=t,this.vats.enemyGroup&&this.vats.stageGroup.remove(this.vats.enemyGroup);let n=this._buildVatsEnemyModel(e);this.vats.enemyGroup=n.group,this.vats.partMap=n.partMap,this.vats.stageGroup.add(n.group),this.setVatsPartFocus(this.vats.focusedPart||"torso")}return!0}_getMeshWorldPoint(e,t){let n=t||new W;if(e&&typeof e.getWorldPosition=="function")return e.getWorldPosition(n),n;let i=e&&e.position?e.position:{x:0,y:0,z:0};return typeof n.set=="function"?n.set(Number(i.x)||0,Number(i.y)||0,Number(i.z)||0):(n.x=Number(i.x)||0,n.y=Number(i.y)||0,n.z=Number(i.z)||0),n}_resolveVatsPartFocusPoint(e){let t=this.vats;if(!t.partMap)return null;let n=t.partMap.get(e);if(!n||!n.length)return null;t.enemyGroup&&typeof t.enemyGroup.updateMatrixWorld=="function"&&t.enemyGroup.updateMatrixWorld(!0);let i=n.map(h=>this._getMeshWorldPoint(h,new W));if(i.length===1)return i[0];let r=1/0,o=-1/0;for(let h of i)h.x<r&&(r=h.x),h.x>o&&(o=h.x);if(o-r>.45&&["wings","arms","claws","legs"].includes(e)){let h=t.camera&&t.camera.position?t.camera.position:{x:0,y:0,z:3},p=i.filter(u=>u.x<0),d=i.filter(u=>u.x>=0),f=u=>{let x={x:0,y:0,z:0};for(let g of u)x.x+=g.x,x.y+=g.y,x.z+=g.z;let m=u.length||1;return x.x/=m,x.y/=m,x.z/=m,x};if(p.length&&d.length){let u=f(p),x=f(d),m=Math.hypot(u.x-(h.x||0),u.y-(h.y||0),u.z-(h.z||0)),_=Math.hypot(x.x-(h.x||0),x.y-(h.y||0),x.z-(h.z||0))<=m+.08?x:u;return new W(_.x,_.y,_.z)}}let a=0,c=0,l=0;for(let h of i)a+=h.x,c+=h.y,l+=h.z;return new W(a/i.length,c/i.length,l/i.length)}getVatsProjectedAnchors(e){let t=this.vats;if(!this.isVatsMounted()||!t.camera||!t.camera.matrixWorldInverse?.elements||!t.camera.projectionMatrix?.elements||!t.partMap||!Array.isArray(e)||typeof W!="function")return null;let n=[];for(let i=0;i<e.length;i++){let r=e[i],o=this._resolveVatsPartFocusPoint(r&&r.key);if(!o||typeof o.project!="function"){n.push(null);continue}let a=o.clone().project(t.camera);if(!Number.isFinite(a.x)||!Number.isFinite(a.y)){n.push(null);continue}let c=Math.max(8,Math.min(92,Math.round((a.x+1)*.5*1e3)/10)),l=Math.max(8,Math.min(92,Math.round((1-a.y)*.5*1e3)/10));n.push({idx:i,ax:c,ay:l})}return n}setVatsPartFocus(e){let t=this.vats;if(t.focusedPart=e||"torso",!t.partMap)return;let n=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,i=Array.isArray(n?.crippledParts)?n.crippledParts:[];for(let[r,o]of t.partMap.entries()){let a=r===t.focusedPart,c=i.includes(r);for(let l of o)!l.material||!l.material.emissive||(a?(l.material.emissive.setHex(16436245),l.material.emissiveIntensity=1.25):c?(l.material.emissive.setHex(14427686),l.material.emissiveIntensity=.85):(l.material.emissive.setHex(l.userData.baseEmissive??339478),l.material.emissiveIntensity=l.userData.baseEmissiveIntensity??.22))}if(t.targetBracket){let r=this._resolveVatsPartFocusPoint(t.focusedPart);r?(t.targetBracket.position.set(r.x,r.y,r.z+.14),t.targetBracket.visible=!0):t.targetBracket.visible=!1}}triggerVatsHit(e,t,n){let i=this.vats;if(!this.isVatsMounted())return!1;if(t!=="miss"&&(i.hitShake=t==="crit"?1:.6,i.hitFlash=1),i.beamGroup){this._clearGroup(i.beamGroup);let r=this._resolveVatsPartFocusPoint(n||i.focusedPart)||new W(0,.1,0);if(t==="miss"){let o=new w(new j(.018,.025,2.5,6),new et({color:9741240,transparent:!0,opacity:.75}));o.position.set(r.x+.42,r.y+.28,r.z+.9),o.rotation.set(Math.PI/2,0,-.28),i.beamGroup.add(o)}else if(e==="flame")for(let o=0;o<3;o++){let a=o===0?16707722:o===1?16347926:14427686,c=new w(new De(.14+o*.08,1.5-o*.2,7),new et({color:a,transparent:!0,opacity:.85-o*.15}));c.position.set(r.x,r.y,r.z+.75-o*.15),c.rotation.x=-Math.PI/2,i.beamGroup.add(c)}else if(e==="emp"){let o=new w(new j(.032,.032,2.3,6),new et({color:2282478}));o.position.set(r.x,r.y,r.z+1.05),o.rotation.x=Math.PI/2,i.beamGroup.add(o);for(let a of[.26,.42]){let c=new w(new rt(a,.024,6,16),new et({color:3718648,transparent:!0,opacity:.9}));c.position.copy(r),i.beamGroup.add(c)}}else if(e==="melee"){let o=new w(new rt(.36,.035,6,14,Math.PI*.85),new et({color:t==="crit"?16436245:16317180}));o.position.set(r.x,r.y,r.z+.16),o.rotation.z=-Math.PI*.2,i.beamGroup.add(o)}else{let o=e==="plasma"?3800852:e==="laser"?15680580:16436245,a=e==="plasma"?.05:e==="laser"?.022:.028,c=new w(new j(a,a*1.2,2.3,6),new et({color:o}));c.position.set(r.x,r.y,r.z+1.05),c.rotation.x=Math.PI/2,i.beamGroup.add(c);let l=new w(new lt(t==="crit"?.26:.16,0),new et({color:t==="crit"?16436245:o,transparent:!0,opacity:.92}));l.position.copy(r),i.beamGroup.add(l)}if(t==="crit"){let o=new w(new dn(.45,.72,24),new et({color:16436245,side:Et,transparent:!0,opacity:.92}));o.rotation.x=-Math.PI/2,o.position.set(0,-.73,0),i.beamGroup.add(o)}setTimeout(()=>{i.beamGroup&&this._clearGroup(i.beamGroup)},220)}return!0}_startVatsLoop(){let e=this.vats,t=()=>{if(!this.isVatsMounted()){e.rafId=null;return}this.renderVatsFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderVatsFrame(){let e=this.vats;if(!this.isVatsMounted()||!e.renderer||!e.scene||!e.camera)return!1;let t=Date.now();if(e.enemyGroup){e.pointer.down||(e.orbit.yaw+=.004);let r=0;if(e.hitShake>.02?(r=Math.sin(t*.08)*e.hitShake*.12,e.hitShake*=.85):e.hitShake=0,e.enemyGroup.position.set(r,Math.sin(t*.003)*.03,0),e.enemyGroup.userData.wingL&&e.enemyGroup.userData.wingR){let o=Math.sin(t*.03)*.28,a=e.enemyGroup.userData.wingL.userData?.baseRotZ??Math.PI/2.6,c=e.enemyGroup.userData.wingR.userData?.baseRotZ??-Math.PI/2.6;e.enemyGroup.userData.wingL.rotation.z=a+o,e.enemyGroup.userData.wingR.rotation.z=c-o}}if(e.ringMesh){e.ringMesh.rotation.z=t*.0012;let r=typeof Combat<"u"&&Combat.enemy&&Combat.enemy._vatsDebuffs?Combat.enemy._vatsDebuffs:typeof Game<"u"&&Game.state&&Game.state.enemy?Game.state.enemy._vatsDebuffs:null,o=Number(r?.bleedTurns||0)>0;e.ringMesh.material&&e.ringMesh.material.color&&(e.ringMesh.material.color.setHex(o?15680580:3800852),e.ringMesh.material.opacity=o?.55+Math.sin(t*.012)*.25:.52)}if(e.hitFlash>.02){e.hitFlash*=.82;let r=e.partMap?e.partMap.get(e.focusedPart||"torso"):null;if(r)for(let o of r)o.material&&o.material.emissive&&(o.material.emissive.setHex(16777215),o.material.emissiveIntensity=1.25+e.hitFlash*1.4)}else e.hitFlash>0&&(e.hitFlash=0,this.setVatsPartFocus(e.focusedPart||"torso"));let n=Math.cos(e.orbit.pitch)*e.orbit.distance,i=Math.sin(e.orbit.pitch)*e.orbit.distance;if(e.camera.position.set(Math.sin(e.orbit.yaw)*n,i+.1,Math.cos(e.orbit.yaw)*n),e.camera.lookAt(0,0,0),e.camera&&typeof e.camera.updateMatrixWorld=="function"&&e.camera.updateMatrixWorld(!0),e.targetBracket&&e.targetBracket.visible){let r=this._resolveVatsPartFocusPoint(e.focusedPart||"torso");if(r){let a=Number(e.camera.position.x)||0,c=Number(e.camera.position.y)||0,l=Number(e.camera.position.z)||0,h=a-r.x,p=c-r.y,d=l-r.z,f=Math.hypot(h,p,d)||1;e.targetBracket.position.set(r.x+h/f*.16,r.y+p/f*.16,r.z+d/f*.16)}let o=.92+Math.sin(t*.008)*.12;e.targetBracket.scale.setScalar(o),typeof e.targetBracket.lookAt=="function"&&e.targetBracket.lookAt(e.camera.position)}if(typeof UI<"u"&&typeof UI.updateVats3dAnchors=="function"&&typeof Combat<"u"&&Array.isArray(Combat.bodyParts)){let r=this.getVatsProjectedAnchors(Combat.bodyParts);r&&UI.updateVats3dAnchors(r)}return e.renderer.render(e.scene,e.camera),!0}mountScene(e,t,n={}){if(typeof document>"u"||!e)return!1;let i=this.sceneStage;if(i.mounted&&i.container===e&&i.renderer)return this.syncScene(t,n);this.unmountScene();let r=document.createElement("canvas");r.id="scene-3d-canvas",r.className="w-full h-full block cursor-grab active:cursor-grabbing";let o;try{o=ta(r)}catch{return!1}let a=new Rn,c=t==="ghost_city"||n.cityId==="ghost_city",l=c?721940:397322;a.background=new Ie(l),a.fog=new Xn(l,c?.065:.032);let h=Math.max(240,e.clientWidth||440),p=Math.max(140,e.clientHeight||200),d=new _t(44,h/p,.1,80),f=new In(c?12616956:12318672,988970,.95);a.add(f);let u=new un(c?14202110:16708551,1.35);u.position.set(4.5,8.5,5.5),u.castShadow=!0,u.shadow.mapSize.set(512,512),a.add(u);let x=new Se;return a.add(x),e.innerHTML="",e.appendChild(r),o.setSize(h,p,!1),i.mounted=!0,i.container=e,i.renderer=o,i.scene=a,i.camera=d,i.rootGroup=x,i.kind=t,i.sig="",i.orbitYawOffset=0,this._bindSceneInput(r),typeof window<"u"&&window.addEventListener("resize",i.boundResize),this.syncScene(t,n,!0),this._startSceneLoop(),!0}_bindSceneInput(e){let t=this.sceneStage,n=(o,a)=>{t.pointer.down=!0,t.pointer.lastX=o,t.pointer.lastY=a},i=(o,a)=>{if(!t.pointer.down)return;let c=o-t.pointer.lastX;t.pointer.lastX=o,t.pointer.lastY=a,t.kind==="char"?t.orbitYawOffset-=c*.012:t.orbitYawOffset=Math.max(-1.6,Math.min(1.6,t.orbitYawOffset-c*.009))},r=()=>{t.pointer.down=!1};e.addEventListener("pointerdown",o=>n(o.clientX,o.clientY)),e.addEventListener("pointermove",o=>i(o.clientX,o.clientY)),e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",r)}resizeScene(){let e=this.sceneStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(240,e.container.clientWidth||440),n=Math.max(140,e.container.clientHeight||200);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}syncScene(e,t={},n=!1){let i=this.sceneStage;if(!i.mounted||!i.rootGroup||!i.scene)return!1;let r=typeof Game<"u"&&Game.state?Game.state:null,o=t.cityId||r?.currentCityId||"rusty_springs",a=t.subView||(e==="camp"?"main":e),c=Number(t.campLevel||r?.camp?.level||1),l=t.cookMethod||"grill",h=!!t.cookingActive,p=t.biome||r?.currentBiome||"wasteland",d=r?.equip?.body?.id||r?.equip?.armor?.id||"",f=r?.equip?.head?.id||"",u=r?.equip?.arms?.id||"",x=r?.equip?.legs?.id||"",m=r?.equip?.feet?.id||"",g=r?.equip?.back?.id||"",_=r?.equip?.weapon?.id||"",M=r?.companion?.id||"",y=e==="ghost_city"||o==="ghost_city",R=y?721940:e==="char"||e==="minigame"?200965:397322;i.scene.background&&typeof i.scene.background.setHex=="function"&&i.scene.background.setHex(R),i.scene.fog&&i.scene.fog.color&&typeof i.scene.fog.color.setHex=="function"&&(i.scene.fog.color.setHex(R),i.scene.fog.density=y?.065:e==="char"||e==="minigame"?.02:.032);let T=e==="minigame"?String(t.minigameType||"hacking"):"",E=e==="minigame"?Number(t.mgState?.digits||t.mgState?.guess?.length||0):0,v=e==="minigame"?`minigame|${T}|${E}`:`${e}|${o}|${a}|${c}|${l}|${h?1:0}|${p}|${f}|${d}|${u}|${x}|${m}|${g}|${_}|${M}`;v!==i.sig?(i.sig=v,i.kind=e,e==="minigame"?i.anim=dd(i.rootGroup,{minigameType:T,mgState:t.mgState}):e==="char"?i.anim=sd(i.rootGroup,t,r):e==="camp"?i.anim=ed(i.rootGroup,{biome:p,campLevel:c,subView:a,cookMethod:l,cookingActive:h},r):i.anim=td(i.rootGroup,{cityId:y?"ghost_city":o,subView:a},r)):e==="minigame"&&i.anim&&typeof i.anim.updateState=="function"&&i.anim.updateState(t.mgState);let I=Ll(e,{cityId:y?"ghost_city":o,subView:a});return i.desiredLook.set(I.look[0],I.look[1],I.look[2]),i.desiredOffset.set(I.offset[0],I.offset[1],I.offset[2]),n&&i.camera&&(i.lookTarget.copy(i.desiredLook),i.camera.position.copy(i.desiredLook).add(i.desiredOffset),i.camera.lookAt(i.lookTarget)),!0}_startSceneLoop(){let e=this.sceneStage;if(e.rafId)return;let t=()=>{if(!e.mounted){e.rafId=null;return}this.renderSceneFrame(),typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))};typeof requestAnimationFrame=="function"&&(e.rafId=requestAnimationFrame(t))}renderSceneFrame(){let e=this.sceneStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=e.anim;if(n){if(Array.isArray(n.flames))for(let h of n.flames){let p=Math.sin(t*.001*h.speed);h.mesh.scale.set(1+p*.14,1+Math.cos(t*.0014*h.speed)*.2,1-p*.12),h.mesh.position.y=h.baseY+p*.03}if(Array.isArray(n.embers))for(let h of n.embers){let p=(t*8e-4+h.phase)%1;h.mesh.position.y=.32+p*1.15,h.mesh.position.x=h.baseX+Math.sin(t*.003+h.phase)*.08,h.mesh.position.z=h.baseZ+Math.cos(t*.0028+h.phase)*.08}if(n.fireLight&&(n.fireLight.intensity=2.8+Math.sin(t*.012)*.55+Math.cos(t*.019)*.35),n.radarDish&&(n.radarDish.rotation.y=t*9e-4),Array.isArray(n.beacons))for(let h of n.beacons){h.rotation.y=t*.002;let p=.92+Math.sin(t*.006)*.14;h.scale.setScalar(p)}if(Array.isArray(n.spores))for(let h of n.spores)h.mesh.position.y=h.baseY+Math.sin(t*.0018+h.phase)*.25;if(n.scanBar&&(n.scanBar.position.x=-.25+Math.sin(t*.0025)*.55),n.sparkCore&&(n.sparkCore.scale.setScalar(.8+Math.abs(Math.sin(t*.02))*.75),n.sparkCore.rotation.y=t*.01),Array.isArray(n.companions))for(let h of n.companions)h.userData?.tail&&(h.userData.tail.rotation.y=Math.sin(t*.01)*.4),h.userData?.isBot&&(h.position.y=Math.sin(t*.004)*.08);n.kind==="char"&&(n.scanBeam&&(n.scanBeam.position.y=.2+(Math.sin(t*.0022)+1)*.5*1.15),n.scanRing&&(n.scanRing.rotation.z=t*.0012),n.player&&(n.player.position.y=Math.sin(t*.0025)*.025),n.companion&&(n.companion.userData?.tail&&(n.companion.userData.tail.rotation.y=Math.sin(t*.01)*.4),n.companion.userData?.isBot&&(n.companion.position.y=Math.sin(t*.004)*.08))),n.kind==="minigame"&&n.rolling&&Array.isArray(n.diceMeshes)&&n.diceMeshes.forEach((h,p)=>{h.rotation.x=t*.014+p*1.1,h.rotation.y=t*.018+p*.7,h.position.y=.46+Math.abs(Math.sin(t*.01+p))*.35})}e.lookTarget.lerp(e.desiredLook,.12);let i=e.orbitYawOffset+Math.sin(t*35e-5)*.07,r=Math.cos(i),o=Math.sin(i),a=e.desiredOffset.x*r+e.desiredOffset.z*o,c=-e.desiredOffset.x*o+e.desiredOffset.z*r,l=new W(e.lookTarget.x+a,e.lookTarget.y+e.desiredOffset.y,e.lookTarget.z+c);return e.camera.position.lerp(l,.12),e.camera.lookAt(e.lookTarget),e.renderer.render(e.scene,e.camera),!0}unmountScene(){let e=this.sceneStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}mountVault(e){if(typeof document>"u"||!e)return!1;this.unmountVault();let t=document.createElement("canvas");t.id="vault-3d-canvas",t.className="absolute inset-0 w-full h-full block z-[2] pointer-events-none";let n;try{n=ta(t)}catch{return!1}let i=new Rn;i.background=new Ie(264454),i.fog=new Xn(264454,.055);let r=Math.max(320,e.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),o=Math.max(240,e.clientHeight||(typeof window<"u"?window.innerHeight:480)||480),a=new _t(48,r/o,.1,60);a.position.set(0,.3,6.2),i.add(new In(8843180,988970,.85));let c=new un(16707722,1.3);c.position.set(3,5,6),i.add(c);let l=nd(i);e.appendChild(t),n.setSize(r,o,!1);let h=this.vaultStage;h.mounted=!0,h.container=e,h.renderer=n,h.scene=i,h.camera=a,h.parts=l,h.startedAt=typeof performance<"u"&&performance.now?performance.now():Date.now(),typeof window<"u"&&window.addEventListener("resize",h.boundResize),this.renderVaultFrame();let p=()=>{if(!h.mounted){h.rafId=null;return}this.renderVaultFrame(),typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(p))};return typeof requestAnimationFrame=="function"&&(h.rafId=requestAnimationFrame(p)),!0}resizeVault(){let e=this.vaultStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(320,e.container.clientWidth||(typeof window<"u"?window.innerWidth:640)||640),n=Math.max(240,e.container.clientHeight||(typeof window<"u"?window.innerHeight:480)||480);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderVaultFrame(){let e=this.vaultStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera||!e.parts)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now(),n=Math.max(0,(t-e.startedAt)/1e3),i=n<.7?Math.sin(n*42)*.035:0,r=Math.max(0,Math.min(1,(n-.65)/2.7)),o=r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2;e.parts.doorPivot.position.x=-o*3.15+i,e.parts.doorPivot.position.z=.15+Math.sin(r*Math.PI)*.35,e.parts.doorPivot.rotation.z=o*2.15;let a=Math.max(0,Math.min(1,(n-1.9)/2.8)),c=a*a*(3-2*a);return e.camera.position.set(i*.5,.3-c*.1,6.2-c*8.4),e.camera.lookAt(0,.2,-5),e.parts.warnLight&&(e.parts.warnLight.intensity=2+Math.max(0,Math.sin(n*9))*3.2),e.renderer.render(e.scene,e.camera),!0}unmountVault(){let e=this.vaultStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}let t=document.getElementById("vault-3d-canvas");t&&t.parentElement&&t.parentElement.removeChild(t),e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.parts=null}isPreviewMounted(){let e=this.previewStage;return!!(e.mounted&&e.container&&e.container.parentElement)}mountPreview(e,t,n=null){if(typeof document>"u"||!e||!t)return!1;this.unmountPreview();let i=document.createElement("canvas");i.id="preview-3d-canvas",i.className="w-full h-full block cursor-grab active:cursor-grabbing";let r;try{r=ta(i)}catch{return!1}let o=new Rn;o.background=new Ie(200965),o.fog=new Xn(200965,.04);let a=Math.max(160,e.clientWidth||220),c=Math.max(130,e.clientHeight||160),l=new _t(40,a/c,.1,40);o.add(new In(8843180,988970,1.05));let h=new un(16708551,1.45);h.position.set(2.5,4.5,3.5),o.add(h);let p=new un(3800852,.55);p.position.set(-3,2,-3),o.add(p);let d=new Se;o.add(d);let f;if(t.__dungeonPortal)f=cd(d,t.dungeonType);else if(t.__caravanPreview)f=od(d);else if(t.__monsterPreview){let M=t.isApex?16096779:t.isBoss?15680580:3800852,y=new Se,R=new w(new j(.85,.98,.14,16),new H({color:465420,roughness:.72,metalness:.25,flatShading:!0}));R.position.y=-.58,y.add(R);let T=new w(new rt(.82,.024,8,24),new H({color:M,emissive:M,emissiveIntensity:1.6}));T.rotation.x=Math.PI/2,T.position.y=-.49,y.add(T);let v=this._buildVatsEnemyModel({id:t.enemyId||"raider",name:t.name||""})?.group||new Se;try{let C=new cn().setFromObject(v),N=new W,U=new W;C.getSize(N),C.getCenter(U);let L=1.18/Math.max(.5,N.x,N.y,N.z);v.scale.setScalar(L),v.position.set(-U.x*L,-C.min.y*L-.5,-U.z*L)}catch{v.scale.setScalar(.55),v.position.set(0,-.48,0)}let I=new Se;I.add(v),y.add(I),d.add(y),f={kind:"monster",turntable:y,itemMesh:I,staticY:!0}}else f=rd(d,t,n);e.innerHTML="",e.appendChild(i),r.setSize(a,c,!1);let u=this.previewStage;u.mounted=!0,u.container=e,u.renderer=r,u.scene=o,u.camera=l,u.rootGroup=d,u.anim=f,u.orbitYaw=.45,u.orbitPitch=.25,u.sig=`${t.id||t.name||""}|${n?.upgradeLevel||0}|${n?.props?.modCount||0}`;let x=(M,y)=>{u.pointer.down=!0,u.pointer.lastX=M,u.pointer.lastY=y},m=(M,y)=>{if(!u.pointer.down)return;let R=M-u.pointer.lastX,T=y-u.pointer.lastY;u.pointer.lastX=M,u.pointer.lastY=y,u.orbitYaw-=R*.015,u.orbitPitch=Math.max(-.45,Math.min(.85,u.orbitPitch+T*.01))},g=()=>{u.pointer.down=!1};i.addEventListener("pointerdown",M=>x(M.clientX,M.clientY)),i.addEventListener("pointermove",M=>m(M.clientX,M.clientY)),i.addEventListener("pointerup",g),i.addEventListener("pointercancel",g),i.addEventListener("pointerleave",g),typeof window<"u"&&window.addEventListener("resize",u.boundResize),this.renderPreviewFrame();let _=()=>{if(!u.mounted){u.rafId=null;return}this.renderPreviewFrame(),typeof requestAnimationFrame=="function"&&(u.rafId=requestAnimationFrame(_))};return typeof requestAnimationFrame=="function"&&(u.rafId=requestAnimationFrame(_)),!0}resizePreview(){let e=this.previewStage;if(!e.mounted||!e.container||!e.renderer||!e.camera)return;let t=Math.max(160,e.container.clientWidth||220),n=Math.max(130,e.container.clientHeight||160);e.camera.aspect=t/n,e.camera.updateProjectionMatrix(),e.renderer.setSize(t,n,!1)}renderPreviewFrame(){let e=this.previewStage;if(!e.mounted||!e.renderer||!e.scene||!e.camera)return!1;let t=typeof performance<"u"&&performance.now?performance.now():Date.now();e.anim&&e.anim.itemMesh&&(e.anim.staticY||(e.anim.itemMesh.position.y=.08+Math.sin(t*.0028)*.04),e.pointer.down||(e.anim.itemMesh.rotation.y=t*.0011));let n=2.25,i=Math.cos(e.orbitPitch);return e.camera.position.set(Math.sin(e.orbitYaw)*i*n,Math.sin(e.orbitPitch)*n+.12,Math.cos(e.orbitYaw)*i*n),e.camera.lookAt(0,.02,0),e.renderer.render(e.scene,e.camera),!0}unmountPreview(){let e=this.previewStage;if(e.rafId&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e.rafId),e.rafId=null,typeof window<"u"&&window.removeEventListener("resize",e.boundResize),e.renderer)try{e.renderer.dispose()}catch{}if(e.container)try{e.container.innerHTML=""}catch{}e.mounted=!1,e.container=null,e.renderer=null,e.scene=null,e.camera=null,e.rootGroup=null,e.anim=null,e.sig=""}};window.World3DEngine=new Nl;})();
