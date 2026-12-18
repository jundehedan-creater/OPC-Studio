(()=>{var Ld=0,Hh=1,Dd=2;var Gh=1,Ud=2,Li=3,Qi=0,An=1,ei=2,ir=0,jr=1,ra=2,Wh=3,Xh=4,Nd=5,Tr=100,Fd=101,Bd=102,Od=103,kd=104,zd=200,Vd=201,Hd=202,Gd=203,nl=204,il=205,Wd=206,Xd=207,qd=208,$d=209,Yd=210,Zd=211,Jd=212,Kd=213,jd=214,Ul=0,Nl=1,Fl=2,Qr=3,Bl=4,Ol=5,kl=6,zl=7,qh=0,Qd=1,ef=2,rr=0,tf=1,nf=2,rf=3,sf=4,of=5,af=6,lf=7;var $h=300,ls=301,cs=302,Vl=303,Hl=304,sa=306,rl=1e3,wr=1001,sl=1002,jn=1003,cf=1004;var oa=1005;var xi=1006,Gl=1007;var Ir=1008;var Di=1009,Yh=1010,Zh=1011,Qs=1012,Wl=1013,Lr=1014,Ui=1015,eo=1016,Xl=1017,ql=1018,to=1020,Jh=35902,Kh=35899,jh=1021,Qh=1022,ti=1023,qs=1026,no=1027,eu=1028,$l=1029,tu=1030,Yl=1031;var Zl=1033,aa=33776,la=33777,ca=33778,ha=33779,Jl=35840,Kl=35841,jl=35842,Ql=35843,ec=36196,tc=37492,nc=37496,ic=37808,rc=37809,sc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,vc=36492,xc=36494,yc=36495,_c=36283,Mc=36284,bc=36285,Sc=36286;var Do=2300,ol=2301,tl=2302,Lh=2400,Dh=2401,Uh=2402;var hf=3200,uf=3201;var df=0,ff=1,sr="",kn="srgb",es="srgb-linear",Uo="linear",wt="srgb";var Jr=7680;var Nh=519,pf=512,mf=513,gf=514,nu=515,vf=516,xf=517,yf=518,_f=519,al=35044;var iu="300 es",vi=2e3,No=2001;var er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,ll=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function B0(n,e){return(n%e+e)%e}function ah(n,e,t){return(1-t)*n+t*e}function Pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=v;return}if(d!==v||l!==f||c!==h||u!==m){let g=1-a,p=l*f+c*h+u*m+d*v,A=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),S=Math.atan2(T,p*A);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let y=a*A;if(l=l*g+f*y,c=c*g+h*y,u=u*g+m*y,d=d*g+v*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-a*h,e[t+2]=c*m+u*h+a*f-l*d,e[t+3]=u*m-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new G,cd=new Kt,lt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],m=i[8],v=r[0],g=r[3],p=r[6],A=r[1],M=r[4],y=r[7],T=r[2],S=r[5],b=r[8];return s[0]=o*v+a*A+l*T,s[3]=o*g+a*M+l*S,s[6]=o*p+a*y+l*b,s[1]=c*v+u*A+d*T,s[4]=c*g+u*M+d*S,s[7]=c*p+u*y+d*b,s[2]=f*v+h*A+m*T,s[5]=f*g+h*M+m*S,s[8]=f*p+h*y+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,m=t*d+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ch.makeScale(e,t)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,t){return this.premultiply(ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ch=new lt;function ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mf(){let n=Fo("canvas");return n.style.display="block",n}var hd={};function $s(n){n in hd||(hd[n]=!0,console.warn(n))}function bf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var ud=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let n={enabled:!0,workingColorSpace:es,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Xs(r.r),r.g=Xs(r.g),r.b=Xs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sr?Uo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return $s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return $s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[es]:{primaries:e,whitePoint:i,transfer:Uo,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}var vt=O0();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=Fo("canvas")),Ds.width=e.width,Ds.height=e.height;let r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ji(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k0=0,Ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hh(r[o].image)):s.push(hh(r[o]))}else s=hh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var z0=0,uh=new G,Ln=class n extends er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wr,r=wr,s=xi,o=Ir,a=ti,l=Di,c=n.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ki(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rl:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rl:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=$h;Ln.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(h+1)/2,T=(p+1)/2,S=(u+f)/4,b=(d+v)/4,L=(m+g)/4;return M>y&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=b/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=L/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=b/s,r=L/s),this.set(i,r,s,t),this}let A=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(d-v)/A,this.z=(f-u)/A,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends er{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ln(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Bo=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Da.subVectors(this.max,Eo),Us.subVectors(e.a,Eo),Ns.subVectors(e.b,Eo),Fs.subVectors(e.c,Eo),vr.subVectors(Ns,Us),xr.subVectors(Fs,Ns),qr.subVectors(Us,Fs);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-qr.z,qr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,qr.z,0,-qr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-qr.y,qr.x,0];return!dh(t,Us,Ns,Fs,Da)||(t=[1,0,0,0,1,0,0,0,1],!dh(t,Us,Ns,Fs,Da))?!1:(Ua.crossVectors(vr,xr),t=[Ua.x,Ua.y,Ua.z],dh(t,Us,Ns,Fs,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new G,new G,new G,new G,new G,new G,new G,new G],pi=new G,La=new Er,Us=new G,Ns=new G,Fs=new G,vr=new G,xr=new G,qr=new G,Eo=new G,Da=new G,Ua=new G,$r=new G;function dh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){$r.fromArray(n,s);let a=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),c=t.dot($r),u=i.dot($r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var V0=new Er,Ao=new G,fh=new G,ts=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):V0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ao,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(fh)),this.expandByPoint(Ao.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new G,ph=new G,Na=new G,yr=new G,mh=new G,Fa=new G,gh=new G,Oo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ph.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(ph);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=yr.dot(this.direction),l=-yr.dot(Na),c=yr.lengthSq(),u=Math.abs(1-o*o),d,f,h,m;if(u>0)if(d=o*l-a,f=o*a-l,m=s*u,d>=0)if(f>=-m)if(f<=m){let v=1/u;d*=v,f*=v,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ph).addScaledVector(Na,f),h}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),r=$i.dot($i)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,r,s){mh.subVectors(t,e),Fa.subVectors(i,e),gh.crossVectors(mh,Fa);let o=this.direction.dot(gh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yr.subVectors(this.origin,e);let l=a*this.direction.dot(Fa.crossVectors(yr,Fa));if(l<0)return null;let c=a*this.direction.dot(mh.cross(yr));if(c<0||l+c>o)return null;let u=-a*yr.dot(gh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class n{constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,m,v,g)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,m=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,m=c*u,v=c*d;t[0]=f+v*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,m=c*u,v=c*d;t[0]=f-v*a,t[4]=-o*d,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,m=a*u,v=a*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-f*d,t[8]=m*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-v*d}else if(e.order==="XZY"){let f=o*l,h=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=o*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=a*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H0,e,G0)}lookAt(e,t,i){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),_r.crossVectors(i,Bn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),_r.crossVectors(i,Bn)),_r.normalize(),Ba.crossVectors(Bn,_r),r[0]=_r.x,r[4]=Ba.x,r[8]=Bn.x,r[1]=_r.y,r[5]=Ba.y,r[9]=Bn.y,r[2]=_r.z,r[6]=Ba.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],A=i[3],M=i[7],y=i[11],T=i[15],S=r[0],b=r[4],L=r[8],w=r[12],_=r[1],C=r[5],I=r[9],B=r[13],U=r[2],F=r[6],O=r[10],V=r[14],z=r[3],Y=r[7],ge=r[11],ve=r[15];return s[0]=o*S+a*_+l*U+c*z,s[4]=o*b+a*C+l*F+c*Y,s[8]=o*L+a*I+l*O+c*ge,s[12]=o*w+a*B+l*V+c*ve,s[1]=u*S+d*_+f*U+h*z,s[5]=u*b+d*C+f*F+h*Y,s[9]=u*L+d*I+f*O+h*ge,s[13]=u*w+d*B+f*V+h*ve,s[2]=m*S+v*_+g*U+p*z,s[6]=m*b+v*C+g*F+p*Y,s[10]=m*L+v*I+g*O+p*ge,s[14]=m*w+v*B+g*V+p*ve,s[3]=A*S+M*_+y*U+T*z,s[7]=A*b+M*C+y*F+T*Y,s[11]=A*L+M*I+y*O+T*ge,s[15]=A*w+M*B+y*V+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*h-i*l*h)+v*(+t*l*h-t*c*f+s*o*f-r*o*h+r*c*u-s*l*u)+g*(+t*c*d-t*a*h-s*o*d+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],A=d*g*c-v*f*c+v*l*h-a*g*h-d*l*p+a*f*p,M=m*f*c-u*g*c-m*l*h+o*g*h+u*l*p-o*f*p,y=u*v*c-m*d*c+m*a*h-o*v*h-u*a*p+o*d*p,T=m*d*l-u*v*l-m*a*f+o*v*f+u*a*g-o*d*g,S=t*A+i*M+r*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=A*b,e[1]=(v*f*s-d*g*s-v*r*h+i*g*h+d*r*p-i*f*p)*b,e[2]=(a*g*s-v*l*s+v*r*c-i*g*c-a*r*p+i*l*p)*b,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*h-i*l*h)*b,e[4]=M*b,e[5]=(u*g*s-m*f*s+m*r*h-t*g*h-u*r*p+t*f*p)*b,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*b,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*h+t*l*h)*b,e[8]=y*b,e[9]=(m*d*s-u*v*s-m*i*h+t*v*h+u*i*p-t*d*p)*b,e[10]=(o*v*s-m*a*s+m*i*c-t*v*c-o*i*p+t*a*p)*b,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*h-t*a*h)*b,e[12]=T*b,e[13]=(u*v*r-m*d*r+m*i*f-t*v*f-u*i*g+t*d*g)*b,e[14]=(m*a*r-o*v*r-m*i*l+t*v*l+o*i*g-t*a*g)*b,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*b,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,m=s*d,v=o*u,g=o*d,p=a*d,A=l*c,M=l*u,y=l*d,T=i.x,S=i.y,b=i.z;return r[0]=(1-(v+p))*T,r[1]=(h+y)*T,r[2]=(m-M)*T,r[3]=0,r[4]=(h-y)*S,r[5]=(1-(f+p))*S,r[6]=(g+A)*S,r[7]=0,r[8]=(m+M)*b,r[9]=(g-A)*b,r[10]=(1-(f+v))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Bs.set(r[0],r[1],r[2]).length(),o=Bs.set(r[4],r[5],r[6]).length(),a=Bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mi.copy(this);let c=1/s,u=1/o,d=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=vi,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(a===vi)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===No)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=vi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),m,v;if(l)m=1/(o-s),v=o/(o-s);else if(a===vi)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===No)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new G,mi=new Zt,H0=new G(0,0,0),G0=new G(1,1,1),_r=new G,Ba=new G,Bn=new G,fd=new Zt,pd=new Kt,fn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,md=new G,Os=new Kt,Yi=new Zt,Oa=new G,Co=new G,X0=new G,q0=new Kt,gd=new G(1,0,0),vd=new G(0,1,0),xd=new G(0,0,1),yd={type:"added"},$0={type:"removed"},ks={type:"childadded",child:null},vh={type:"childremoved",child:null},zn=class n extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new fn,i=new Kt,r=new G(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Zt},normalMatrix:{value:new lt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Co,Oa,this.up):Yi.lookAt(Oa,Co,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Os.setFromRotationMatrix(Yi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,q0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};zn.DEFAULT_UP=new G(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new G,Zi=new G,xh=new G,Ji=new G,zs=new G,Vs=new G,_d=new G,yh=new G,_h=new G,Mh=new G,bh=new Ot,Sh=new Ot,wh=new Ot,Sr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),gi.subVectors(e,t),r.cross(gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){gi.subVectors(r,t),Zi.subVectors(i,t),xh.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Zi),l=gi.dot(xh),c=Zi.dot(Zi),u=Zi.dot(xh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bh,s.x),o.addScaledVector(Sh,s.y),o.addScaledVector(wh,s.z),o}static isFrontFacing(e,t,i,r){return gi.subVectors(i,t),Zi.subVectors(e,t),gi.cross(Zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;zs.subVectors(r,i),Vs.subVectors(s,i),yh.subVectors(e,i);let l=zs.dot(yh),c=Vs.dot(yh);if(l<=0&&c<=0)return t.copy(i);_h.subVectors(e,r);let u=zs.dot(_h),d=Vs.dot(_h);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(zs,o);Mh.subVectors(e,s);let h=zs.dot(Mh),m=Vs.dot(Mh);if(m>=0&&h<=m)return t.copy(s);let v=h*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Vs,a);let g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return _d.subVectors(s,r),a=(d-u)/(d-u+(h-m)),t.copy(r).addScaledVector(_d,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(zs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=B0(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Th(o,s,e+1/3),this.g=Th(o,s,e),this.b=Th(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=kn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let i=Sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return vt.workingToColorSpace(yn.copy(this),e),Math.round(pt(yn.r*255,0,255))*65536+Math.round(pt(yn.g*255,0,255))*256+Math.round(pt(yn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(yn.copy(this),t);let i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=kn){vt.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,r=yn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(ka);let i=ah(Mr.h,ka.h,t),r=ah(Mr.s,ka.s,t),s=ah(Mr.l,ka.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new _t;_t.NAMES=Sf;var Y0=0,Ar=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=jr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==Tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ns=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new G,za=new We,Z0=0,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}};var zo=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vo=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Jt=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},J0=0,Kn=new Zt,Eh=new zn,Hs=new G,On=new Er,Ro=new Er,an=new G,cn=class n extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(On.min,Ro.min),On.expandByPoint(an),an.addVectors(On.max,Ro.max),On.expandByPoint(an)):(On.expandByPoint(Ro.min),On.expandByPoint(Ro.max))}On.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),an.add(Hs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new G,l[L]=new G;let c=new G,u=new G,d=new G,f=new We,h=new We,m=new We,v=new G,g=new G;function p(L,w,_){c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,_),f.fromBufferAttribute(s,L),h.fromBufferAttribute(s,w),m.fromBufferAttribute(s,_),u.sub(c),d.sub(c),h.sub(f),m.sub(f);let C=1/(h.x*m.y-m.x*h.y);isFinite(C)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(C),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(C),a[L].add(v),a[w].add(v),a[_].add(v),l[L].add(g),l[w].add(g),l[_].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,w=A.length;L<w;++L){let _=A[L],C=_.start,I=_.count;for(let B=C,U=C+I;B<U;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new G,y=new G,T=new G,S=new G;function b(L){T.fromBufferAttribute(r,L),S.copy(T);let w=a[L];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,w=A.length;L<w;++L){let _=A[L],C=_.start,I=_.count;for(let B=C,U=C+I;B<U;B+=3)b(e.getX(B+0)),b(e.getX(B+1)),b(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let f=0,h=e.count;f<h;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[h++]}return new _n(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new Zt,Yr=new Oo,Va=new ts,bd=new G,Ha=new G,Ga=new G,Wa=new G,Ah=new G,Xa=new G,Sd=new G,qa=new G,Pt=class extends zn{constructor(e=new cn,t=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Xa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Ah.fromBufferAttribute(d,e),o?Xa.addScaledVector(Ah,u):Xa.addScaledVector(Ah.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(Va.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Va,bd)===null||Yr.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(Md.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Md),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let y=A,T=M;y<T;y+=3){let S=a.getX(y),b=a.getX(y+1),L=a.getX(y+2);r=$a(this,p,e,i,c,u,d,S,b,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){let A=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);r=$a(this,o,e,i,c,u,d,A,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],A=Math.max(g.start,h.start),M=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=A,T=M;y<T;y+=3){let S=y,b=y+1,L=y+2;r=$a(this,p,e,i,c,u,d,S,b,L),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){let A=g,M=g+1,y=g+2;r=$a(this,o,e,i,c,u,d,A,M,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function K0(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Qi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:n}}function $a(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ha),n.getVertexPosition(l,Ga),n.getVertexPosition(c,Wa);let u=K0(n,e,t,i,Ha,Ga,Wa,Sd);if(u){let d=new G;Sr.getBarycoord(Sd,Ha,Ga,Wa,d),r&&(u.uv=Sr.getInterpolatedAttribute(r,a,l,c,d,new We)),s&&(u.uv1=Sr.getInterpolatedAttribute(s,a,l,c,d,new We)),o&&(u.normal=Sr.getInterpolatedAttribute(o,a,l,c,d,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};Sr.getNormal(Ha,Ga,Wa,f.normal),u.face=f,u.barycoord=d}return u}var Qn=class n extends cn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(d,2));function m(v,g,p,A,M,y,T,S,b,L,w){let _=y/b,C=T/L,I=y/2,B=T/2,U=S/2,F=b+1,O=L+1,V=0,z=0,Y=new G;for(let ge=0;ge<O;ge++){let ve=ge*C-B;for(let Ce=0;Ce<F;Ce++){let Ge=Ce*_-I;Y[v]=Ge*A,Y[g]=ve*M,Y[p]=U,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[p]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ce/b),d.push(1-ge/L),V+=1}}for(let ge=0;ge<L;ge++)for(let ve=0;ve<b;ve++){let Ce=f+ve+F*ge,Ge=f+ve+F*(ge+1),ke=f+(ve+1)+F*(ge+1),se=f+(ve+1)+F*ge;l.push(Ce,Ge,se),l.push(Ge,ke,se),z+=6}a.addGroup(h,z,w),h+=z,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=hs(n[t]);for(let r in i)e[r]=i[r]}return e}function j0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function su(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var wf={clone:hs,merge:Mn},Q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q0,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ho=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},br=new G,wd=new We,Td=new We,ln=class extends Ho{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Td),t.subVectors(Td,wd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Ws=1,dl=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let s=new ln(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new ln(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new ln(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let l=new ln(Gs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new ln(Gs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Go=class extends Ln{constructor(e=[],t=ls,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fl=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Go(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qn(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:ir});s.uniforms.tEquirect.value=t;let o=new Pt(r,s),a=t.minFilter;return t.minFilter===Ir&&(t.minFilter=xi),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Yt=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var is=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new G,Js=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _n(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ch=new G,nm=new G,im=new lt,Ri=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ch.subVectors(i,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||im.getNormalMatrix(e),r=this.coplanarPoint(Ch).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new ts,rm=new We(.5,.5),Ya=new G,Xo=class{constructor(e=new Ri,t=new Ri,i=new Ri,r=new Ri,s=new Ri,o=new Ri){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],m=s[8],v=s[9],g=s[10],p=s[11],A=s[12],M=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,h-u,p-m,T-A).normalize(),r[1].setComponents(c+o,h+u,p+m,T+A).normalize(),r[2].setComponents(c+a,h+d,p+v,T+M).normalize(),r[3].setComponents(c-a,h-d,p-v,T-M).normalize(),i)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,h-f,p-g,T-y).normalize();else if(r[4].setComponents(c-l,h-f,p-g,T-y).normalize(),t===vi)r[5].setComponents(c+l,h+f,p+g,T+y).normalize();else if(t===No)r[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=rm.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pl=class extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ed=new Zt,Fh=new Oo,Za=new ts,Ja=new G,tr=class extends zn{constructor(e=new cn,t=new pl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;Ed.copy(r).invert(),Fh.copy(e.ray).applyMatrix4(Ed);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=f,v=h;m<v;m++){let g=c.getX(m);Ja.fromBufferAttribute(d,g),Ad(Ja,g,l,r,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let m=f,v=h;m<v;m++)Ja.fromBufferAttribute(d,m),Ad(Ja,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ad(n,e,t,i,r,s,o){let a=Fh.distanceSqToPoint(n);if(a<t){let l=new G;Fh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vn=class extends Ln{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qo=class extends Ln{constructor(e,t,i=Lr,r,s,o,a=jn,l=jn,c,u=qs,d=1){if(u!==qs&&u!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$o=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yo=class n extends cn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],m=0,v=[],g=i/2,p=0;A(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(h,2));function A(){let y=new G,T=new G,S=0,b=(t-e)/i;for(let L=0;L<=s;L++){let w=[],_=L/s,C=_*(t-e)+e;for(let I=0;I<=r;I++){let B=I/r,U=B*l+a,F=Math.sin(U),O=Math.cos(U);T.x=C*F,T.y=-_*i+g,T.z=C*O,d.push(T.x,T.y,T.z),y.set(F,b,O).normalize(),f.push(y.x,y.y,y.z),h.push(B,1-_),w.push(m++)}v.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){let _=v[w][L],C=v[w+1][L],I=v[w+1][L+1],B=v[w][L+1];(e>0||w!==0)&&(u.push(_,C,B),S+=3),(t>0||w!==s-1)&&(u.push(C,I,B),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){let T=m,S=new We,b=new G,L=0,w=y===!0?e:t,_=y===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,g*_,0),f.push(0,_,0),h.push(.5,.5),m++;let C=m;for(let I=0;I<=r;I++){let U=I/r*l+a,F=Math.cos(U),O=Math.sin(U);b.x=w*O,b.y=g*_,b.z=w*F,d.push(b.x,b.y,b.z),f.push(0,_,0),S.x=F*.5+.5,S.y=O*.5*_+.5,h.push(S.x,S.y),m++}for(let I=0;I<r;I++){let B=T+I,U=C+I;y===!0?u.push(U,U+1,B):u.push(U+1,U,B),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new We:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,r=[],s=[],o=[],a=new G,l=new Zt;for(let h=0;h<=e;h++){let m=h/e;r[h]=this.getTangentAt(m,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(pt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ks=class extends Hn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new We){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ml=class extends Ks{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Ka=new G,Rh=new ou,Ph=new ou,Ih=new ou,gl=class extends Hn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new G){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ka.subVectors(r[0],r[1]).add(r[0]),c=Ka);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ka.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Rh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,v,g),Ph.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,v,g),Ih.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Ph.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Ih.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Rh.calc(l),Ph.calc(l),Ih.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function sm(n,e){let t=1-n;return t*t*e}function om(n,e){return 2*(1-n)*n*e}function am(n,e){return n*n*e}function Io(n,e,t,i){return sm(n,e)+om(n,t)+am(n,i)}function lm(n,e){let t=1-n;return t*t*t*e}function cm(n,e){let t=1-n;return 3*t*t*n*e}function hm(n,e){return 3*(1-n)*n*n*e}function um(n,e){return n*n*n*e}function Lo(n,e,t,i,r){return lm(n,e)+cm(n,t)+hm(n,i)+um(n,r)}var Zo=class extends Hn{constructor(e=new We,t=new We,i=new We,r=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new We){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends Hn{constructor(e=new G,t=new G,i=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new G){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Lo(e,r.x,s.x,o.x,a.x),Lo(e,r.y,s.y,o.y,a.y),Lo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends Hn{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends Hn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Hn{constructor(e=new We,t=new We,i=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new We){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Io(e,r.x,s.x,o.x),Io(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends Hn{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Io(e,r.x,s.x,o.x),Io(e,r.y,s.y,o.y),Io(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Cd(a,l.x,c.x,u.x,d.x),Cd(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new We().fromArray(r))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:gl,CubicBezierCurve:Zo,CubicBezierCurve3:vl,EllipseCurve:Ks,LineCurve:Jo,LineCurve3:xl,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:yl,SplineCurve:jo}),_l=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Bh[r.type]().fromJSON(r))}return this}},Qo=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Jo(this.currentPoint.clone(),new We(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Ko(this.currentPoint.clone(),new We(e,t),new We(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Zo(this.currentPoint.clone(),new We(e,t),new We(i,r),new We(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new jo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ks(e,t,i,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Cr=class extends Qo{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Qo().fromJSON(r))}return this}};function dm(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Tf(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=vm(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let f=t;f<r;f+=t){let h=n[f],m=n[f+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>d&&(d=m)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return ea(s,o,t,a,l,c,0),o}function Tf(n,e,t,i,r){let s;if(r===Cm(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Rd(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Rd(o/i|0,n[o],n[o+1],s);return s&&js(s,s.next)&&(na(s),s=s.next),s}function rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(js(t,t.next)||Vt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ea(n,e,t,i,r,s,o){if(!n)return;!o&&s&&bm(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?pm(n,i,r,s):fm(n)){e.push(l.i,n.i,c.i),na(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=mm(rs(n),e),ea(n,e,t,i,r,s,2)):o===2&&gm(n,e,t,i,r,s):ea(rs(n),e,t,i,r,s,1);break}}}function fm(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),d=Math.min(a,l,c),f=Math.max(r,s,o),h=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&Po(r,a,s,l,o,c,m.x,m.y)&&Vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pm(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,h=Math.min(a,l,c),m=Math.min(u,d,f),v=Math.max(a,l,c),g=Math.max(u,d,f),p=Oh(h,m,e,t,i),A=Oh(v,g,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=A;){if(M.x>=h&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Po(a,u,l,d,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=h&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Po(a,u,l,d,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=h&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==o&&Po(a,u,l,d,c,f,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=A;){if(y.x>=h&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&Po(a,u,l,d,c,f,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mm(n,e){let t=n;do{let i=t.prev,r=t.next.next;!js(i,r)&&Af(i,t,t.next,r)&&ta(i,r)&&ta(r,i)&&(e.push(i.i,t.i,r.i),na(t),na(t.next),t=n=r),t=t.next}while(t!==n);return rs(t)}function gm(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let l=Cf(o,a);o=rs(o,o.next),l=rs(l,l.next),ea(o,e,t,i,r,s,0),ea(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function vm(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Tf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(wm(c))}r.sort(xm);for(let s=0;s<r.length;s++)t=ym(r[s],t);return t}function xm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ym(n,e){let t=_m(n,e);if(!t)return e;let i=Cf(t,n);return rs(i,i.next),rs(t,t.next)}function _m(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(js(n,t))return t;do{if(js(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ef(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);ta(t,n)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&Mm(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function Mm(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function bm(n,e,t,i){let r=n;do r.z===0&&(r.z=Oh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Sm(r)}function Sm(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Oh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ef(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Po(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ef(n,e,t,i,r,s,o,a)}function Tm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Em(n,e)&&(ta(n,e)&&ta(e,n)&&Am(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||js(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function js(n,e){return n.x===e.x&&n.y===e.y}function Af(n,e,t,i){let r=Qa(Vt(n,e,t)),s=Qa(Vt(n,e,i)),o=Qa(Vt(t,i,n)),a=Qa(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&ja(n,t,e)||s===0&&ja(n,i,e)||o===0&&ja(t,n,i)||a===0&&ja(t,e,i))}function ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qa(n){return n>0?1:n<0?-1:0}function Em(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Af(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ta(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Am(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Cf(n,e){let t=kh(n.i,n.x,n.y),i=kh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Rd(n,e,t,i){let r=kh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var zh=class{static triangulate(e,t,i=2){return dm(e,t,i)}},Kr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Pd(e),Id(i,e);let o=e.length;t.forEach(Pd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Id(i,t[l]);let a=zh.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Pd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Id(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ss=class n extends cn{constructor(e=new Cr([new We(.5,.5),new We(-.5,.5),new We(-.5,-.5),new We(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Jt(r,3)),this.setAttribute("uv",new Jt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Rm,M,y=!1,T,S,b,L;p&&(M=p.getSpacedPoints(u),y=!0,f=!1,T=p.computeFrenetFrames(u,!1),S=new G,b=new G,L=new G),f||(g=0,h=0,m=0,v=0);let w=a.extractPoints(c),_=w.shape,C=w.holes;if(!Kr.isClockWise(_)){_=_.reverse();for(let J=0,Z=C.length;J<Z;J++){let te=C[J];Kr.isClockWise(te)&&(C[J]=te.reverse())}}function B(J){let te=10000000000000001e-36,ce=J[0];for(let Te=1;Te<=J.length;Te++){let re=Te%J.length,me=J[re],Xe=me.x-ce.x,Ne=me.y-ce.y,D=Xe*Xe+Ne*Ne,E=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(ce.x),Math.abs(ce.y)),K=te*E*E;if(D<=K){J.splice(re,1),Te--;continue}ce=me}}B(_),C.forEach(B);let U=C.length,F=_;for(let J=0;J<U;J++){let Z=C[J];_=_.concat(Z)}function O(J,Z,te){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(Z,te)}let V=_.length;function z(J,Z,te){let ce,Te,re,me=J.x-Z.x,Xe=J.y-Z.y,Ne=te.x-J.x,D=te.y-J.y,E=me*me+Xe*Xe,K=me*D-Xe*Ne;if(Math.abs(K)>Number.EPSILON){let ne=Math.sqrt(E),xe=Math.sqrt(Ne*Ne+D*D),N=Z.x-Xe/ne,oe=Z.y+me/ne,ae=te.x-D/xe,Ee=te.y+Ne/xe,Le=((ae-N)*D-(Ee-oe)*Ne)/(me*D-Xe*Ne);ce=N+me*Le-J.x,Te=oe+Xe*Le-J.y;let _e=ce*ce+Te*Te;if(_e<=2)return new We(ce,Te);re=Math.sqrt(_e/2)}else{let ne=!1;me>Number.EPSILON?Ne>Number.EPSILON&&(ne=!0):me<-Number.EPSILON?Ne<-Number.EPSILON&&(ne=!0):Math.sign(Xe)===Math.sign(D)&&(ne=!0),ne?(ce=-Xe,Te=me,re=Math.sqrt(E)):(ce=me,Te=Xe,re=Math.sqrt(E/2))}return new We(ce/re,Te/re)}let Y=[];for(let J=0,Z=F.length,te=Z-1,ce=J+1;J<Z;J++,te++,ce++)te===Z&&(te=0),ce===Z&&(ce=0),Y[J]=z(F[J],F[te],F[ce]);let ge=[],ve,Ce=Y.concat();for(let J=0,Z=U;J<Z;J++){let te=C[J];ve=[];for(let ce=0,Te=te.length,re=Te-1,me=ce+1;ce<Te;ce++,re++,me++)re===Te&&(re=0),me===Te&&(me=0),ve[ce]=z(te[ce],te[re],te[me]);ge.push(ve),Ce=Ce.concat(ve)}let Ge;if(g===0)Ge=Kr.triangulateShape(F,C);else{let J=[],Z=[];for(let te=0;te<g;te++){let ce=te/g,Te=h*Math.cos(ce*Math.PI/2),re=m*Math.sin(ce*Math.PI/2)+v;for(let me=0,Xe=F.length;me<Xe;me++){let Ne=O(F[me],Y[me],re);Se(Ne.x,Ne.y,-Te),ce===0&&J.push(Ne)}for(let me=0,Xe=U;me<Xe;me++){let Ne=C[me];ve=ge[me];let D=[];for(let E=0,K=Ne.length;E<K;E++){let ne=O(Ne[E],ve[E],re);Se(ne.x,ne.y,-Te),ce===0&&D.push(ne)}ce===0&&Z.push(D)}}Ge=Kr.triangulateShape(J,Z)}let ke=Ge.length,se=m+v;for(let J=0;J<V;J++){let Z=f?O(_[J],Ce[J],se):_[J];y?(b.copy(T.normals[0]).multiplyScalar(Z.x),S.copy(T.binormals[0]).multiplyScalar(Z.y),L.copy(M[0]).add(b).add(S),Se(L.x,L.y,L.z)):Se(Z.x,Z.y,0)}for(let J=1;J<=u;J++)for(let Z=0;Z<V;Z++){let te=f?O(_[Z],Ce[Z],se):_[Z];y?(b.copy(T.normals[J]).multiplyScalar(te.x),S.copy(T.binormals[J]).multiplyScalar(te.y),L.copy(M[J]).add(b).add(S),Se(L.x,L.y,L.z)):Se(te.x,te.y,d/u*J)}for(let J=g-1;J>=0;J--){let Z=J/g,te=h*Math.cos(Z*Math.PI/2),ce=m*Math.sin(Z*Math.PI/2)+v;for(let Te=0,re=F.length;Te<re;Te++){let me=O(F[Te],Y[Te],ce);Se(me.x,me.y,d+te)}for(let Te=0,re=C.length;Te<re;Te++){let me=C[Te];ve=ge[Te];for(let Xe=0,Ne=me.length;Xe<Ne;Xe++){let D=O(me[Xe],ve[Xe],ce);y?Se(D.x,D.y+M[u-1].y,M[u-1].x+te):Se(D.x,D.y,d+te)}}}q(),j();function q(){let J=r.length/3;if(f){let Z=0,te=V*Z;for(let ce=0;ce<ke;ce++){let Te=Ge[ce];W(Te[2]+te,Te[1]+te,Te[0]+te)}Z=u+g*2,te=V*Z;for(let ce=0;ce<ke;ce++){let Te=Ge[ce];W(Te[0]+te,Te[1]+te,Te[2]+te)}}else{for(let Z=0;Z<ke;Z++){let te=Ge[Z];W(te[2],te[1],te[0])}for(let Z=0;Z<ke;Z++){let te=Ge[Z];W(te[0]+V*u,te[1]+V*u,te[2]+V*u)}}i.addGroup(J,r.length/3-J,0)}function j(){let J=r.length/3,Z=0;Me(F,Z),Z+=F.length;for(let te=0,ce=C.length;te<ce;te++){let Te=C[te];Me(Te,Z),Z+=Te.length}i.addGroup(J,r.length/3-J,1)}function Me(J,Z){let te=J.length;for(;--te>=0;){let ce=te,Te=te-1;Te<0&&(Te=J.length-1);for(let re=0,me=u+g*2;re<me;re++){let Xe=V*re,Ne=V*(re+1),D=Z+ce+Xe,E=Z+Te+Xe,K=Z+Te+Ne,ne=Z+ce+Ne;we(D,E,K,ne)}}}function Se(J,Z,te){l.push(J),l.push(Z),l.push(te)}function W(J,Z,te){ue(J),ue(Z),ue(te);let ce=r.length/3,Te=A.generateTopUV(i,r,ce-3,ce-2,ce-1);R(Te[0]),R(Te[1]),R(Te[2])}function we(J,Z,te,ce){ue(J),ue(Z),ue(ce),ue(Z),ue(te),ue(ce);let Te=r.length/3,re=A.generateSideWallUV(i,r,Te-6,Te-3,Te-2,Te-1);R(re[0]),R(re[1]),R(re[3]),R(re[1]),R(re[2]),R(re[3])}function ue(J){r.push(l[J*3+0]),r.push(l[J*3+1]),r.push(l[J*3+2])}function R(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Pm(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Bh[r.type]().fromJSON(r)),new n(i,e.options)}},Rm={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new We(s,o),new We(a,l),new We(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],h=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new We(o,1-l),new We(c,1-d),new We(f,1-m),new We(v,1-p)]:[new We(a,1-l),new We(u,1-d),new We(h,1-m),new We(g,1-p)]}};function Pm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class n extends cn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let A=p*f-o;for(let M=0;M<c;M++){let y=M*d-s;m.push(y,-A,0),v.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let M=A+c*p,y=A+c*(p+1),T=A+1+c*(p+1),S=A+1+c*p;h.push(M,y,S),h.push(y,T,S)}this.setIndex(h),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var os=class n extends cn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new G,f=new G,h=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let A=[],M=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+M*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(S+y,1-M),A.push(c++)}u.push(A)}for(let p=0;p<i;p++)for(let A=0;A<t;A++){let M=u[p][A+1],y=u[p][A],T=u[p+1][A],S=u[p+1][A+1];(p!==0||o>0)&&h.push(M,y,S),(p!==i-1||l<Math.PI)&&h.push(y,T,S)}this.setIndex(h),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ml=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bl=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function el(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Im(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var as=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends as{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:s=e,a=2*t-i;break;case Uh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=e,l=2*i-t;break;case Uh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(i-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,A=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-h)*g+(1.5+h)*v+.5*m,y=h*g-h*v;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+A*o[c+T]+M*o[l+T]+y*o[d+T];return s}},wl=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},Tl=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case ol:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Im(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===tl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let m=0;m!==i;++m){let v=t[d+m];if(v!==t[f+m]||v!==t[h+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ol;var Rr=class extends Gn{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Do;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};El.prototype.ValueTypeName="color";var Al=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};Al.prototype.ValueTypeName="number";var Cl=class extends as{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kt.slerpFlat(s,0,o,c-a,o,c,l);return s}},ia=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Gn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Do;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Gn{constructor(e,t,i,r){super(e,t,i,r)}};Rl.prototype.ValueTypeName="vector";var Pl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rf=new Pl,Il=class{constructor(e){this.manager=e!==void 0?e:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ll=class extends Ho{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Dl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",Lm=new RegExp("["+au+"]","g"),lu="[^"+au+"]",Dm="[^"+au.replace("\\.","")+"]",Um=/((?:WC+[\/:])*)/.source.replace("WC",lu),Nm=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),Om=new RegExp("^"+Um+Nm+Fm+Bm+"$"),km=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Om.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);km.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Vh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);function cu(n,e,t,i){let r=zm(i);switch(t){case jh:return n*e;case eu:return n*e/r.components*r.byteLength;case $l:return n*e/r.components*r.byteLength;case tu:return n*e*2/r.components*r.byteLength;case Yl:return n*e*2/r.components*r.byteLength;case Qh:return n*e*3/r.components*r.byteLength;case ti:return n*e*4/r.components*r.byteLength;case Zl:return n*e*4/r.components*r.byteLength;case aa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Ql:return Math.max(n,16)*Math.max(e,8)/4;case Jl:case jl:return Math.max(n,8)*Math.max(e,8)/2;case ec:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vc:case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _c:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(n){switch(n){case Di:case Yh:return{byteLength:1,components:1};case Qs:case Zh:case eo:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Lr:case Wl:case Ui:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Hm(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){let m=d[f],v=d[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){let v=d[h];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,fg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pg=`#ifdef USE_GRADIENTMAP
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
}`,Ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,A1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,Z1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gv=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,xv=`#include <common>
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
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_v=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Gm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:$m,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:Km,batching_vertex:jm,begin_vertex:Qm,beginnormal_vertex:eg,bsdfs:tg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:rg,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:dg,cube_uv_reflection_fragment:fg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:vg,emissivemap_pars_fragment:xg,colorspace_fragment:yg,colorspace_pars_fragment:_g,envmap_fragment:Mg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Sg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ng,envmap_vertex:Tg,fog_vertex:Eg,fog_pars_vertex:Ag,fog_fragment:Cg,fog_pars_fragment:Rg,gradientmap_pars_fragment:Pg,lightmap_pars_fragment:Ig,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ug,lights_toon_fragment:Fg,lights_toon_pars_fragment:Bg,lights_phong_fragment:Og,lights_phong_pars_fragment:kg,lights_physical_fragment:zg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Hg,lights_fragment_maps:Gg,lights_fragment_end:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:Kg,map_particle_pars_fragment:jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:e1,morphinstance_vertex:t1,morphcolor_vertex:n1,morphnormal_vertex:i1,morphtarget_pars_vertex:r1,morphtarget_vertex:s1,normal_fragment_begin:o1,normal_fragment_maps:a1,normal_pars_fragment:l1,normal_pars_vertex:c1,normal_vertex:h1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:f1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:g1,packing:v1,premultiplied_alpha_fragment:x1,project_vertex:y1,dithering_fragment:_1,dithering_pars_fragment:M1,roughnessmap_fragment:b1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:w1,shadowmap_pars_vertex:T1,shadowmap_vertex:E1,shadowmask_pars_fragment:A1,skinbase_vertex:C1,skinning_pars_vertex:R1,skinning_vertex:P1,skinnormal_vertex:I1,specularmap_fragment:L1,specularmap_pars_fragment:D1,tonemapping_fragment:U1,tonemapping_pars_fragment:N1,transmission_fragment:F1,transmission_pars_fragment:B1,uv_pars_fragment:O1,uv_pars_vertex:k1,uv_vertex:z1,worldpos_vertex:V1,background_vert:H1,background_frag:G1,backgroundCube_vert:W1,backgroundCube_frag:X1,cube_vert:q1,cube_frag:$1,depth_vert:Y1,depth_frag:Z1,distanceRGBA_vert:J1,distanceRGBA_frag:K1,equirect_vert:j1,equirect_frag:Q1,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:rv,meshlambert_frag:sv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:vv,shadow_vert:xv,shadow_frag:yv,sprite_vert:_v,sprite_frag:Mv},Ve={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ni={basic:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new _t(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Mn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Mn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Mn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new _t(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Mn([Ve.points,Ve.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Mn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Mn([Ve.common,Ve.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Mn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Mn([Ve.sprite,Ve.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Mn([Ve.common,Ve.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Mn([Ve.lights,Ve.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ni.physical={uniforms:Mn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var wc={r:0,b:0,g:0},us=new fn,bv=new Zt;function Sv(n,e,t,i,r,s,o){let a=new _t(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function v(M){let y=!1,T=m(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,y){let T=m(y);T&&(T.isCubeTexture||T.mapping===sa)?(u===void 0&&(u=new Pt(new Qn(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:hs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(us)),u.material.toneMapped=vt.getTransfer(T.colorSpace)!==wt,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Pt(new nr(2,2),new It({name:"BackgroundMaterial",uniforms:hs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=vt.getTransfer(T.colorSpace)!==wt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(wc,su(n)),i.buffers.color.setClear(wc.r,wc.g,wc.b,y,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:v,addToRenderList:g,dispose:A}}function wv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(_,C,I,B,U){let F=!1,O=d(B,I,C);s!==O&&(s=O,c(s.object)),F=h(_,B,I,U),F&&m(_,B,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(_,C,I,B),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,C,I){let B=I.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let F=U[C.id];F===void 0&&(F={},U[C.id]=F);let O=F[B];return O===void 0&&(O=f(l()),F[B]=O),O}function f(_){let C=[],I=[],B=[];for(let U=0;U<t;U++)C[U]=0,I[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:B,object:_,attributes:{},index:null}}function h(_,C,I,B){let U=s.attributes,F=C.attributes,O=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let ge=U[z],ve=F[z];if(ve===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ve=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ve=_.instanceColor)),ge===void 0||ge.attribute!==ve||ve&&ge.data!==ve.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function m(_,C,I,B){let U={},F=C.attributes,O=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let ge=F[z];ge===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor));let ve={};ve.attribute=ge,ge&&ge.data&&(ve.data=ge.data),U[z]=ve,O++}s.attributes=U,s.attributesNum=O,s.index=B}function v(){let _=s.newAttributes;for(let C=0,I=_.length;C<I;C++)_[C]=0}function g(_){p(_,0)}function p(_,C){let I=s.newAttributes,B=s.enabledAttributes,U=s.attributeDivisors;I[_]=1,B[_]===0&&(n.enableVertexAttribArray(_),B[_]=1),U[_]!==C&&(n.vertexAttribDivisor(_,C),U[_]=C)}function A(){let _=s.newAttributes,C=s.enabledAttributes;for(let I=0,B=C.length;I<B;I++)C[I]!==_[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function M(_,C,I,B,U,F,O){O===!0?n.vertexAttribIPointer(_,C,I,U,F):n.vertexAttribPointer(_,C,I,B,U,F)}function y(_,C,I,B){v();let U=B.attributes,F=I.getAttributes(),O=C.defaultAttributeValues;for(let V in F){let z=F[V];if(z.location>=0){let Y=U[V];if(Y===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),Y!==void 0){let ge=Y.normalized,ve=Y.itemSize,Ce=e.get(Y);if(Ce===void 0)continue;let Ge=Ce.buffer,ke=Ce.type,se=Ce.bytesPerElement,q=ke===n.INT||ke===n.UNSIGNED_INT||Y.gpuType===Wl;if(Y.isInterleavedBufferAttribute){let j=Y.data,Me=j.stride,Se=Y.offset;if(j.isInstancedInterleavedBuffer){for(let W=0;W<z.locationSize;W++)p(z.location+W,j.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<z.locationSize;W++)g(z.location+W);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let W=0;W<z.locationSize;W++)M(z.location+W,ve/z.locationSize,ke,ge,Me*se,(Se+ve/z.locationSize*W)*se,q)}else{if(Y.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,Y.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<z.locationSize;j++)g(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let j=0;j<z.locationSize;j++)M(z.location+j,ve/z.locationSize,ke,ge,ve*se,ve/z.locationSize*j*se,q)}}else if(O!==void 0){let ge=O[V];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(z.location,ge);break;case 3:n.vertexAttrib3fv(z.location,ge);break;case 4:n.vertexAttrib4fv(z.location,ge);break;default:n.vertexAttrib1fv(z.location,ge)}}}}A()}function T(){L();for(let _ in i){let C=i[_];for(let I in C){let B=C[I];for(let U in B)u(B[U].object),delete B[U];delete C[I]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let I in C){let B=C[I];for(let U in B)u(B[U].object),delete B[U];delete C[I]}delete i[_.id]}function b(_){for(let C in i){let I=i[C];if(I[_.id]===void 0)continue;let B=I[_.id];for(let U in B)u(B[U].object),delete B[U];delete I[_.id]}}function L(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:A}}function Tv(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let m=0;m<d;m++)h+=u[m];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v]*f[v];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ev(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==ti&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let L=b===eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Di&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ui&&!L)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function Av(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ri,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let A=s?0:i,M=A*4,y=p.clippingState||null;l.value=y,y=u(m,f,M,h);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=h+v*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=h;M!==v;++M,y+=4)o.copy(d[M]).applyMatrix4(A,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Cv(n){let e=new WeakMap;function t(o,a){return a===Vl?o.mapping=ls:a===Hl&&(o.mapping=cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vl||a===Hl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new fl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ro=4,Pf=[.125,.215,.35,.446,.526,.582],ps=20,hu=new Ll,If=new _t,uu=null,du=0,fu=0,pu=!1,fs=(1+Math.sqrt(5))/2,io=1/fs,Lf=[new G(-fs,io,0),new G(fs,io,0),new G(-io,0,fs),new G(io,0,fs),new G(0,fs,-io),new G(0,fs,io),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Rv=new G,Ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Rv}=s;uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=pu,e.scissorTest=!1,Tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:eo,format:ti,colorSpace:es,depthBuffer:!1},r=Df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(s)),this._blurMaterial=Iv(s,e,t)}return r}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,i,r,s){let l=new ln(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(If),d.toneMapping=rr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let v=new ns({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),g=new Pt(new Qn,v),p=!1,A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,p=!0):(v.color.copy(If),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));let T=this._cubeSize;Tc(r,y*T,M>2?T:0,T,T),d.setRenderTarget(r),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ls||e.mapping===cs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Tc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,hu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Lf[(r-s-1)%Lf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Pt(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*ps-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ps;g>ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ps}`);let p=[],A=0;for(let b=0;b<ps;++b){let L=b/v,w=Math.exp(-L*L/2);p.push(w),b===0?A+=w:b<g&&(A+=2*w)}for(let b=0;b<p.length;b++)p[b]=p[b]/A;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-i;let y=this._sizeLods[r],T=3*y*(r>M-ro?r-M+ro:0),S=4*(this._cubeSize-y);Tc(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(d,hu)}};function Pv(n){let e=[],t=[],i=[],r=n,s=n-ro+1+Pf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ro?l=Pf[o-n+ro-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,m=6,v=3,g=2,p=1,A=new Float32Array(v*m*h),M=new Float32Array(g*m*h),y=new Float32Array(p*m*h);for(let S=0;S<h;S++){let b=S%3*2/3-1,L=S>2?0:-1,w=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];A.set(w,v*m*S),M.set(f,g*m*S);let _=[S,S,S,S,S,S];y.set(_,p*m*S)}let T=new cn;T.setAttribute("position",new _n(A,v)),T.setAttribute("uv",new _n(M,g)),T.setAttribute("faceIndex",new _n(y,p)),e.push(T),r>ro&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Df(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Iv(n,e,t){let i=new Float32Array(ps),r=new G(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Uf(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function Nf(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ir,depthTest:!1,depthWrite:!1})}function wu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vl||l===Hl,u=l===ls||l===cs;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ac(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Ac(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Dv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Uv(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){let f=[],h=d.index,m=d.attributes.position,v=0;if(h!==null){let A=h.array;v=h.version;for(let M=0,y=A.length;M<y;M+=3){let T=A[M+0],S=A[M+1],b=A[M+2];f.push(T,S,S,b,b,T)}}else if(m!==void 0){let A=m.array;v=m.version;for(let M=0,y=A.length/3-1;M<y;M+=3){let T=M+0,S=M+1,b=M+2;f.push(T,S,S,b,b,T)}}else return;let g=new(ru(f)?Vo:zo)(f,1);g.version=v;let p=s.get(d);p&&e.remove(p),s.set(d,g)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Nv(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,f*o,m),t.update(h,i,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,i,1)}function d(f,h,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,v,0,m);let p=0;for(let A=0;A<m;A++)p+=h[A]*v[A];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Bv(n,e,t){let i=new WeakMap,r=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let w=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;h===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*d),b=new Bo(S,y,T,d);b.type=Ui,b.needsUpdate=!0;let L=M*4;for(let _=0;_<d;_++){let C=g[_],I=p[_],B=A[_],U=y*T*4*_;for(let F=0;F<C.count;F++){let O=F*L;h===!0&&(r.fromBufferAttribute(C,F),S[U+O+0]=r.x,S[U+O+1]=r.y,S[U+O+2]=r.z,S[U+O+3]=0),m===!0&&(r.fromBufferAttribute(I,F),S[U+O+4]=r.x,S[U+O+5]=r.y,S[U+O+6]=r.z,S[U+O+7]=0),v===!0&&(r.fromBufferAttribute(B,F),S[U+O+8]=r.x,S[U+O+9]=r.y,S[U+O+10]=r.z,S[U+O+11]=B.itemSize===4?r.w:1)}}f={count:d,texture:b,size:new We(y,T)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ov(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ep=new Ln,Ff=new qo(1,1),tp=new Bo,np=new ul,ip=new Go,Bf=[],Of=[],kf=new Float32Array(16),zf=new Float32Array(9),Vf=new Float32Array(4);function ao(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bf[r];if(s===void 0&&(s=new Float32Array(r),Bf[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cc(n,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function Gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),rn(t,i)}}function Wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),rn(t,i)}}function Xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),rn(t,i)}}function qv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function Jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function ex(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=nu,s=Ff):s=ep,t.setTexture2D(e||s,r)}function tx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||np,r)}function nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ip,r)}function ix(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||tp,r)}function rx(n){switch(n){case 5126:return kv;case 35664:return zv;case 35665:return Vv;case 35666:return Hv;case 35674:return Gv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return $v;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Kv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function sx(n,e){n.uniform1fv(this.addr,e)}function ox(n,e){let t=ao(e,this.size,2);n.uniform2fv(this.addr,t)}function ax(n,e){let t=ao(e,this.size,3);n.uniform3fv(this.addr,t)}function lx(n,e){let t=ao(e,this.size,4);n.uniform4fv(this.addr,t)}function cx(n,e){let t=ao(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hx(n,e){let t=ao(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ux(n,e){let t=ao(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dx(n,e){n.uniform1iv(this.addr,e)}function fx(n,e){n.uniform2iv(this.addr,e)}function px(n,e){n.uniform3iv(this.addr,e)}function mx(n,e){n.uniform4iv(this.addr,e)}function gx(n,e){n.uniform1uiv(this.addr,e)}function vx(n,e){n.uniform2uiv(this.addr,e)}function xx(n,e){n.uniform3uiv(this.addr,e)}function yx(n,e){n.uniform4uiv(this.addr,e)}function _x(n,e,t){let i=this.cache,r=e.length,s=Cc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ep,s[o])}function Mx(n,e,t){let i=this.cache,r=e.length,s=Cc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||np,s[o])}function bx(n,e,t){let i=this.cache,r=e.length,s=Cc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ip,s[o])}function Sx(n,e,t){let i=this.cache,r=e.length,s=Cc(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||tp,s[o])}function wx(n){switch(n){case 5126:return sx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return vx;case 36295:return xx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}var gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function Tx(n,e,t){let i=n.name,r=i.length;for(mu.lastIndex=0;;){let s=mu.exec(i),o=mu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Hf(t,c===void 0?new gu(a,n,e):new vu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new xu(a),Hf(t,d)),t=d}}}var so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Tx(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ex=37297,Ax=0;function Cx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Wf=new lt;function Rx(n){vt._getMatrix(Wf,vt.workingColorSpace,n);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Uo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Cx(n.getShaderSource(e),a)}else return s}function Px(n,e){let t=Rx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ix(n,e){let t;switch(e){case tf:t="Linear";break;case nf:t="Reinhard";break;case rf:t="Cineon";break;case sf:t="ACESFilmic";break;case af:t="AgX";break;case lf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new G;function Lx(){vt.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function Ux(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ua(n){return n!==""}function qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(Fx,Ox)}var Bx=new Map;function Ox(n,e){let t=ht[e];if(t===void 0){let i=Bx.get(e);if(i!==void 0)t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(kx,zx)}function zx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Vx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Hx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gx(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cs&&(e="ENVMAP_MODE_REFRACTION"),e}function Wx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qh:e="ENVMAP_BLENDING_MULTIPLY";break;case Qd:e="ENVMAP_BLENDING_MIX";break;case ef:e="ENVMAP_BLENDING_ADD";break}return e}function Xx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function qx(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Vx(t),c=Hx(t),u=Gx(t),d=Wx(t),f=Xx(t),h=Dx(t),m=Ux(s),v=r.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(g=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?ht.tonemapping_pars_fragment:"",t.toneMapping!==rr?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=yu(o),o=qf(o,t),o=$f(o,t),a=yu(a),a=qf(a,t),a=$f(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=A+g+o,y=A+p+a,T=Gf(r,r.VERTEX_SHADER,M),S=Gf(r,r.FRAGMENT_SHADER,y);r.attachShader(v,T),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function b(C){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(v)||"",B=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(S)||"",F=I.trim(),O=B.trim(),V=U.trim(),z=!0,Y=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,S);else{let ge=Xf(r,T,"vertex"),ve=Xf(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ge+`
`+ve)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||V==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:p}})}r.deleteShader(T),r.deleteShader(S),L=new so(r,v),w=Nx(r,v)}let L;this.getUniforms=function(){return L===void 0&&b(this),L};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Ex)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}var $x=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mu(e),t.set(e,i)),i}},Mu=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Yx(n,e,t,i,r,s,o){let a=new ko,l=new _u,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,_,C,I,B){let U=I.fog,F=B.geometry,O=w.isMeshStandardMaterial?I.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),z=V&&V.mapping===sa?V.image.height:null,Y=m[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let ge=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ve=ge!==void 0?ge.length:0,Ce=0;F.morphAttributes.position!==void 0&&(Ce=1),F.morphAttributes.normal!==void 0&&(Ce=2),F.morphAttributes.color!==void 0&&(Ce=3);let Ge,ke,se,q;if(Y){let X=Ni[Y];Ge=X.vertexShader,ke=X.fragmentShader}else Ge=w.vertexShader,ke=w.fragmentShader,l.update(w),se=l.getVertexShaderID(w),q=l.getFragmentShaderID(w);let j=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Se=B.isInstancedMesh===!0,W=B.isBatchedMesh===!0,we=!!w.map,ue=!!w.matcap,R=!!V,J=!!w.aoMap,Z=!!w.lightMap,te=!!w.bumpMap,ce=!!w.normalMap,Te=!!w.displacementMap,re=!!w.emissiveMap,me=!!w.metalnessMap,Xe=!!w.roughnessMap,Ne=w.anisotropy>0,D=w.clearcoat>0,E=w.dispersion>0,K=w.iridescence>0,ne=w.sheen>0,xe=w.transmission>0,N=Ne&&!!w.anisotropyMap,oe=D&&!!w.clearcoatMap,ae=D&&!!w.clearcoatNormalMap,Ee=D&&!!w.clearcoatRoughnessMap,Le=K&&!!w.iridescenceMap,_e=K&&!!w.iridescenceThicknessMap,Ue=ne&&!!w.sheenColorMap,Ye=ne&&!!w.sheenRoughnessMap,qe=!!w.specularMap,De=!!w.specularColorMap,nt=!!w.specularIntensityMap,H=xe&&!!w.transmissionMap,Ae=xe&&!!w.thicknessMap,k=!!w.gradientMap,le=!!w.alphaMap,pe=w.alphaTest>0,de=!!w.alphaHash,ze=!!w.extensions,Fe=rr;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let Oe={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Ge,fragmentShader:ke,defines:w.defines,customVertexShaderID:se,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:W,batchingColor:W&&B._colorsTexture!==null,instancing:Se,instancingColor:Se&&B.instanceColor!==null,instancingMorph:Se&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:es,alphaToCoverage:!!w.alphaToCoverage,map:we,matcap:ue,envMap:R,envMapMode:R&&V.mapping,envMapCubeUVHeight:z,aoMap:J,lightMap:Z,bumpMap:te,normalMap:ce,displacementMap:f&&Te,emissiveMap:re,normalMapObjectSpace:ce&&w.normalMapType===ff,normalMapTangentSpace:ce&&w.normalMapType===df,metalnessMap:me,roughnessMap:Xe,anisotropy:Ne,anisotropyMap:N,clearcoat:D,clearcoatMap:oe,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:E,iridescence:K,iridescenceMap:Le,iridescenceThicknessMap:_e,sheen:ne,sheenColorMap:Ue,sheenRoughnessMap:Ye,specularMap:qe,specularColorMap:De,specularIntensityMap:nt,transmission:xe,transmissionMap:H,thicknessMap:Ae,gradientMap:k,opaque:w.transparent===!1&&w.blending===jr&&w.alphaToCoverage===!1,alphaMap:le,alphaTest:pe,alphaHash:de,combine:w.combine,mapUv:we&&v(w.map.channel),aoMapUv:J&&v(w.aoMap.channel),lightMapUv:Z&&v(w.lightMap.channel),bumpMapUv:te&&v(w.bumpMap.channel),normalMapUv:ce&&v(w.normalMap.channel),displacementMapUv:Te&&v(w.displacementMap.channel),emissiveMapUv:re&&v(w.emissiveMap.channel),metalnessMapUv:me&&v(w.metalnessMap.channel),roughnessMapUv:Xe&&v(w.roughnessMap.channel),anisotropyMapUv:N&&v(w.anisotropyMap.channel),clearcoatMapUv:oe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&v(w.sheenRoughnessMap.channel),specularMapUv:qe&&v(w.specularMap.channel),specularColorMapUv:De&&v(w.specularColorMap.channel),specularIntensityMapUv:nt&&v(w.specularIntensityMap.channel),transmissionMapUv:H&&v(w.transmissionMap.channel),thicknessMapUv:Ae&&v(w.thicknessMap.channel),alphaMapUv:le&&v(w.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ce||Ne),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(we||le),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:we&&w.map.isVideoTexture===!0&&vt.getTransfer(w.map.colorSpace)===wt,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&vt.getTransfer(w.emissiveMap.colorSpace)===wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ei,flipSided:w.side===An,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ze&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&w.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(A(_,w),M(_,w),_.push(n.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function A(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function M(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let _=m[w.type],C;if(_){let I=Ni[_];C=wf.clone(I.uniforms)}else C=w.uniforms;return C}function T(w,_){let C;for(let I=0,B=u.length;I<B;I++){let U=u[I];if(U.cacheKey===_){C=U,++C.usedTimes;break}}return C===void 0&&(C=new qx(n,_,w,s),u.push(C)),C}function S(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function b(w){l.remove(w)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:L}}function Zx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Jx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,h,m,v,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),e++,p}function a(d,f,h,m,v,g){let p=o(d,f,h,m,v,g);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(d,f,h,m,v,g){let p=o(d,f,h,m,v,g);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||Jx),i.length>1&&i.sort(f||Jf),r.length>1&&r.sort(f||Jf)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Kx(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Kf,n.set(i,[o])):r>=s.length?(o=new Kf,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new _t};break;case"SpotLight":t={position:new G,direction:new G,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function Qx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ey=0;function ty(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ny(n){let e=new jx,t=Qx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let r=new G,s=new Zt,o=new Zt;function a(c){let u=0,d=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,A=0,M=0,y=0,T=0,S=0,b=0;c.sort(ty);for(let w=0,_=c.length;w<_;w++){let C=c[w],I=C.color,B=C.intensity,U=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*B,d+=I.g*B,f+=I.b*B;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],B);b++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,z=t.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.directionalShadow[h]=z,i.directionalShadowMap[h]=F,i.directionalShadowMatrix[h]=C.shadow.matrix,A++}i.directional[h]=O,h++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(B),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;let V=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,V.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=V.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=F,y++}v++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(I).multiplyScalar(B),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=O,g++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let V=C.shadow,z=t.get(C);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=O,m++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(B),O.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==h||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==T||L.numLightProbes!==b)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=b,L.directionalLength=h,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=T,L.numLightProbes=b,i.version=ey++)}function l(c,u){let d=0,f=0,h=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(M.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function jf(n){let e=new ny(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function iy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jf(n),e.set(r,[a])):s>=o.length?(a=new jf(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function oy(n,e,t){let i=new Xo,r=new We,s=new We,o=new Ot,a=new Ml({depthPacking:uf}),l=new bl,c={},u=t.maxTextureSize,d={[Qi]:An,[An]:Qi,[ei]:ei},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:ry,fragmentShader:sy}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let m=new cn;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(S,b,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ir),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let B=p!==Li&&this.type===Li,U=p===Li&&this.type!==Li;for(let F=0,O=S.length;F<O;F++){let V=S[F],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Y=z.getFrameExtents();if(r.multiply(Y),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,z.mapSize.y=s.y)),z.map===null||B===!0||U===!0){let ve=this.type!==Li?{minFilter:jn,magFilter:jn}:{};z.map!==null&&z.map.dispose(),z.map=new Ii(r.x,r.y,ve),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ge=z.getViewportCount();for(let ve=0;ve<ge;ve++){let Ce=z.getViewport(ve);o.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),I.viewport(o),z.updateMatrices(V,ve),i=z.getFrustum(),y(b,L,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Li&&A(z,L),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,_,C)};function A(S,b){let L=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ii(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,L,f,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,L,h,v,null)}function M(S,b,L,w){let _=null,C=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)_=C;else if(_=L.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=_.uuid,B=b.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let F=U[B];F===void 0&&(F=_.clone(),U[B]=F,b.addEventListener("dispose",T)),_=F}if(_.visible=b.visible,_.wireframe=b.wireframe,w===Li?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:d[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=n.properties.get(_);I.light=L}return _}function y(S,b,L,w,_){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Li)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let B=e.update(S),U=S.material;if(Array.isArray(U)){let F=B.groups;for(let O=0,V=F.length;O<V;O++){let z=F[O],Y=U[z.materialIndex];if(Y&&Y.visible){let ge=M(S,Y,w,_);S.onBeforeShadow(n,S,b,L,B,ge,z),n.renderBufferDirect(L,null,B,ge,S,z),S.onAfterShadow(n,S,b,L,B,ge,z)}}}else if(U.visible){let F=M(S,U,w,_);S.onBeforeShadow(n,S,b,L,B,F,null),n.renderBufferDirect(L,null,B,F,S,null),S.onAfterShadow(n,S,b,L,B,F,null)}}let I=S.children;for(let B=0,U=I.length;B<U;B++)y(I[B],b,L,w,_)}function T(S){S.target.removeEventListener("dispose",T);for(let L in c){let w=c[L],_=S.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var ay={[Ul]:Nl,[Fl]:kl,[Bl]:zl,[Qr]:Ol,[Nl]:Ul,[kl]:Fl,[zl]:Bl,[Ol]:Qr};function ly(n,e){function t(){let H=!1,Ae=new Ot,k=null,le=new Ot(0,0,0,0);return{setMask:function(pe){k!==pe&&!H&&(n.colorMask(pe,pe,pe,pe),k=pe)},setLocked:function(pe){H=pe},setClear:function(pe,de,ze,Fe,Oe){Oe===!0&&(pe*=Fe,de*=Fe,ze*=Fe),Ae.set(pe,de,ze,Fe),le.equals(Ae)===!1&&(n.clearColor(pe,de,ze,Fe),le.copy(Ae))},reset:function(){H=!1,k=null,le.set(-1,0,0,0)}}}function i(){let H=!1,Ae=!1,k=null,le=null,pe=null;return{setReversed:function(de){if(Ae!==de){let ze=e.get("EXT_clip_control");de?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Ae=de;let Fe=pe;pe=null,this.setClear(Fe)}},getReversed:function(){return Ae},setTest:function(de){de?j(n.DEPTH_TEST):Me(n.DEPTH_TEST)},setMask:function(de){k!==de&&!H&&(n.depthMask(de),k=de)},setFunc:function(de){if(Ae&&(de=ay[de]),le!==de){switch(de){case Ul:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case Ol:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=de}},setLocked:function(de){H=de},setClear:function(de){pe!==de&&(Ae&&(de=1-de),n.clearDepth(de),pe=de)},reset:function(){H=!1,k=null,le=null,pe=null,Ae=!1}}}function r(){let H=!1,Ae=null,k=null,le=null,pe=null,de=null,ze=null,Fe=null,Oe=null;return{setTest:function(X){H||(X?j(n.STENCIL_TEST):Me(n.STENCIL_TEST))},setMask:function(X){Ae!==X&&!H&&(n.stencilMask(X),Ae=X)},setFunc:function(X,be,Ke){(k!==X||le!==be||pe!==Ke)&&(n.stencilFunc(X,be,Ke),k=X,le=be,pe=Ke)},setOp:function(X,be,Ke){(de!==X||ze!==be||Fe!==Ke)&&(n.stencilOp(X,be,Ke),de=X,ze=be,Fe=Ke)},setLocked:function(X){H=X},setClear:function(X){Oe!==X&&(n.clearStencil(X),Oe=X)},reset:function(){H=!1,Ae=null,k=null,le=null,pe=null,de=null,ze=null,Fe=null,Oe=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],m=null,v=!1,g=null,p=null,A=null,M=null,y=null,T=null,S=null,b=new _t(0,0,0),L=0,w=!1,_=null,C=null,I=null,B=null,U=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=V>=2);let Y=null,ge={},ve=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Ge=new Ot().fromArray(ve),ke=new Ot().fromArray(Ce);function se(H,Ae,k,le){let pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(H,de),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<k;ze++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(Ae+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}let q={};q[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Qr),te(!1),ce(Hh),j(n.CULL_FACE),J(ir);function j(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Me(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Se(H,Ae){return d[H]!==Ae?(n.bindFramebuffer(H,Ae),d[H]=Ae,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ae),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function W(H,Ae){let k=h,le=!1;if(H){k=f.get(Ae),k===void 0&&(k=[],f.set(Ae,k));let pe=H.textures;if(k.length!==pe.length||k[0]!==n.COLOR_ATTACHMENT0){for(let de=0,ze=pe.length;de<ze;de++)k[de]=n.COLOR_ATTACHMENT0+de;k.length=pe.length,le=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,le=!0);le&&n.drawBuffers(k)}function we(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let ue={[Tr]:n.FUNC_ADD,[Fd]:n.FUNC_SUBTRACT,[Bd]:n.FUNC_REVERSE_SUBTRACT};ue[Od]=n.MIN,ue[kd]=n.MAX;let R={[zd]:n.ZERO,[Vd]:n.ONE,[Hd]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[qd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Gd]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function J(H,Ae,k,le,pe,de,ze,Fe,Oe,X){if(H===ir){v===!0&&(Me(n.BLEND),v=!1);return}if(v===!1&&(j(n.BLEND),v=!0),H!==Nd){if(H!==g||X!==w){if((p!==Tr||y!==Tr)&&(n.blendEquation(n.FUNC_ADD),p=Tr,y=Tr),X)switch(H){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}A=null,M=null,T=null,S=null,b.set(0,0,0),L=0,g=H,w=X}return}pe=pe||Ae,de=de||k,ze=ze||le,(Ae!==p||pe!==y)&&(n.blendEquationSeparate(ue[Ae],ue[pe]),p=Ae,y=pe),(k!==A||le!==M||de!==T||ze!==S)&&(n.blendFuncSeparate(R[k],R[le],R[de],R[ze]),A=k,M=le,T=de,S=ze),(Fe.equals(b)===!1||Oe!==L)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Oe),b.copy(Fe),L=Oe),g=H,w=!1}function Z(H,Ae){H.side===ei?Me(n.CULL_FACE):j(n.CULL_FACE);let k=H.side===An;Ae&&(k=!k),te(k),H.blending===jr&&H.transparent===!1?J(ir):J(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let le=H.stencilWrite;a.setTest(le),le&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),re(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):Me(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function ce(H){H!==Ld?(j(n.CULL_FACE),H!==C&&(H===Hh?n.cullFace(n.BACK):H===Dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Me(n.CULL_FACE),C=H}function Te(H){H!==I&&(O&&n.lineWidth(H),I=H)}function re(H,Ae,k){H?(j(n.POLYGON_OFFSET_FILL),(B!==Ae||U!==k)&&(n.polygonOffset(Ae,k),B=Ae,U=k)):Me(n.POLYGON_OFFSET_FILL)}function me(H){H?j(n.SCISSOR_TEST):Me(n.SCISSOR_TEST)}function Xe(H){H===void 0&&(H=n.TEXTURE0+F-1),Y!==H&&(n.activeTexture(H),Y=H)}function Ne(H,Ae,k){k===void 0&&(Y===null?k=n.TEXTURE0+F-1:k=Y);let le=ge[k];le===void 0&&(le={type:void 0,texture:void 0},ge[k]=le),(le.type!==H||le.texture!==Ae)&&(Y!==k&&(n.activeTexture(k),Y=k),n.bindTexture(H,Ae||q[H]),le.type=H,le.texture=Ae)}function D(){let H=ge[Y];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function N(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(H){Ge.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Ge.copy(H))}function Ye(H){ke.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ke.copy(H))}function qe(H,Ae){let k=c.get(Ae);k===void 0&&(k=new WeakMap,c.set(Ae,k));let le=k.get(H);le===void 0&&(le=n.getUniformBlockIndex(Ae,H.name),k.set(H,le))}function De(H,Ae){let le=c.get(Ae).get(H);l.get(Ae)!==le&&(n.uniformBlockBinding(Ae,le,H.__bindingPointIndex),l.set(Ae,le))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,ge={},d={},f=new WeakMap,h=[],m=null,v=!1,g=null,p=null,A=null,M=null,y=null,T=null,S=null,b=new _t(0,0,0),L=0,w=!1,_=null,C=null,I=null,B=null,U=null,Ge.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:Me,bindFramebuffer:Se,drawBuffers:W,useProgram:we,setBlending:J,setMaterial:Z,setFlipSided:te,setCullFace:ce,setLineWidth:Te,setPolygonOffset:re,setScissorTest:me,activeTexture:Xe,bindTexture:Ne,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:K,texImage2D:Le,texImage3D:_e,updateUBOMapping:qe,uniformBlockBinding:De,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:ne,texSubImage3D:xe,compressedTexSubImage2D:N,compressedTexSubImage3D:oe,scissor:Ue,viewport:Ye,reset:nt}}function cy(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return h?new OffscreenCanvas(D,E):Fo("canvas")}function v(D,E,K){let ne=1,xe=Ne(D);if((xe.width>K||xe.height>K)&&(ne=K/Math.max(xe.width,xe.height)),ne<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let N=Math.floor(ne*xe.width),oe=Math.floor(ne*xe.height);d===void 0&&(d=m(N,oe));let ae=E?m(N,oe):d;return ae.width=N,ae.height=oe,ae.getContext("2d").drawImage(D,0,0,N,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+N+"x"+oe+")."),ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,E,K,ne,xe=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let N=E;if(E===n.RED&&(K===n.FLOAT&&(N=n.R32F),K===n.HALF_FLOAT&&(N=n.R16F),K===n.UNSIGNED_BYTE&&(N=n.R8)),E===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(N=n.R8UI),K===n.UNSIGNED_SHORT&&(N=n.R16UI),K===n.UNSIGNED_INT&&(N=n.R32UI),K===n.BYTE&&(N=n.R8I),K===n.SHORT&&(N=n.R16I),K===n.INT&&(N=n.R32I)),E===n.RG&&(K===n.FLOAT&&(N=n.RG32F),K===n.HALF_FLOAT&&(N=n.RG16F),K===n.UNSIGNED_BYTE&&(N=n.RG8)),E===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(N=n.RG8UI),K===n.UNSIGNED_SHORT&&(N=n.RG16UI),K===n.UNSIGNED_INT&&(N=n.RG32UI),K===n.BYTE&&(N=n.RG8I),K===n.SHORT&&(N=n.RG16I),K===n.INT&&(N=n.RG32I)),E===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(N=n.RGB8UI),K===n.UNSIGNED_SHORT&&(N=n.RGB16UI),K===n.UNSIGNED_INT&&(N=n.RGB32UI),K===n.BYTE&&(N=n.RGB8I),K===n.SHORT&&(N=n.RGB16I),K===n.INT&&(N=n.RGB32I)),E===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),K===n.UNSIGNED_INT&&(N=n.RGBA32UI),K===n.BYTE&&(N=n.RGBA8I),K===n.SHORT&&(N=n.RGBA16I),K===n.INT&&(N=n.RGBA32I)),E===n.RGB&&(K===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),E===n.RGBA){let oe=xe?Uo:vt.getTransfer(ne);K===n.FLOAT&&(N=n.RGBA32F),K===n.HALF_FLOAT&&(N=n.RGBA16F),K===n.UNSIGNED_BYTE&&(N=oe===wt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function y(D,E){let K;return D?E===null||E===Lr||E===to?K=n.DEPTH24_STENCIL8:E===Ui?K=n.DEPTH32F_STENCIL8:E===Qs&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Lr||E===to?K=n.DEPTH_COMPONENT24:E===Ui?K=n.DEPTH_COMPONENT32F:E===Qs&&(K=n.DEPTH_COMPONENT16),K}function T(D,E){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==jn&&D.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),L(E),E.isVideoTexture&&u.delete(E)}function b(D){let E=D.target;E.removeEventListener("dispose",b),_(E)}function L(D){let E=i.get(D);if(E.__webglInit===void 0)return;let K=D.source,ne=f.get(K);if(ne){let xe=ne[E.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&w(D),Object.keys(ne).length===0&&f.delete(K)}i.remove(D)}function w(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let K=D.source,ne=f.get(K);delete ne[E.__cacheKey],o.memory.textures--}function _(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let xe=0;xe<E.__webglFramebuffer[ne].length;xe++)n.deleteFramebuffer(E.__webglFramebuffer[ne][xe]);else n.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)n.deleteFramebuffer(E.__webglFramebuffer[ne]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let K=D.textures;for(let ne=0,xe=K.length;ne<xe;ne++){let N=i.get(K[ne]);N.__webglTexture&&(n.deleteTexture(N.__webglTexture),o.memory.textures--),i.remove(K[ne])}i.remove(D)}let C=0;function I(){C=0}function B(){let D=C;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),C+=1,D}function U(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function F(D,E){let K=i.get(D);if(D.isVideoTexture&&me(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let ne=D.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(K,D,E);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+E)}function O(D,E){let K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){q(K,D,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+E)}function V(D,E){let K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){q(K,D,E);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+E)}function z(D,E){let K=i.get(D);if(D.version>0&&K.__version!==D.version){j(K,D,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+E)}let Y={[rl]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},ge={[jn]:n.NEAREST,[cf]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[Ir]:n.LINEAR_MIPMAP_LINEAR},ve={[pf]:n.NEVER,[_f]:n.ALWAYS,[mf]:n.LESS,[nu]:n.LEQUAL,[gf]:n.EQUAL,[yf]:n.GEQUAL,[vf]:n.GREATER,[xf]:n.NOTEQUAL};function Ce(D,E){if(E.type===Ui&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===xi||E.magFilter===Gl||E.magFilter===oa||E.magFilter===Ir||E.minFilter===xi||E.minFilter===Gl||E.minFilter===oa||E.minFilter===Ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Y[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Y[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Y[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ge[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ge[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jn||E.minFilter!==oa&&E.minFilter!==Ir||E.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ge(D,E){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let ne=E.source,xe=f.get(ne);xe===void 0&&(xe={},f.set(ne,xe));let N=U(E);if(N!==D.__cacheKey){xe[N]===void 0&&(xe[N]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),xe[N].usedTimes++;let oe=xe[D.__cacheKey];oe!==void 0&&(xe[D.__cacheKey].usedTimes--,oe.usedTimes===0&&w(E)),D.__cacheKey=N,D.__webglTexture=xe[N].texture}return K}function ke(D,E,K){return Math.floor(Math.floor(D/K)/E)}function se(D,E,K,ne){let N=D.updateRanges;if(N.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,K,ne,E.data);else{N.sort((_e,Ue)=>_e.start-Ue.start);let oe=0;for(let _e=1;_e<N.length;_e++){let Ue=N[oe],Ye=N[_e],qe=Ue.start+Ue.count,De=ke(Ye.start,E.width,4),nt=ke(Ue.start,E.width,4);Ye.start<=qe+1&&De===nt&&ke(Ye.start+Ye.count-1,E.width,4)===De?Ue.count=Math.max(Ue.count,Ye.start+Ye.count-Ue.start):(++oe,N[oe]=Ye)}N.length=oe+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Ee=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let _e=0,Ue=N.length;_e<Ue;_e++){let Ye=N[_e],qe=Math.floor(Ye.start/4),De=Math.ceil(Ye.count/4),nt=qe%E.width,H=Math.floor(qe/E.width),Ae=De,k=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,nt,H,Ae,k,K,ne,E.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function q(D,E,K){let ne=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=n.TEXTURE_3D);let xe=Ge(D,E),N=E.source;t.bindTexture(ne,D.__webglTexture,n.TEXTURE0+K);let oe=i.get(N);if(N.version!==oe.__version||xe===!0){t.activeTexture(n.TEXTURE0+K);let ae=vt.getPrimaries(vt.workingColorSpace),Ee=E.colorSpace===sr?null:vt.getPrimaries(E.colorSpace),Le=E.colorSpace===sr||ae===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let _e=v(E.image,!1,r.maxTextureSize);_e=Xe(E,_e);let Ue=s.convert(E.format,E.colorSpace),Ye=s.convert(E.type),qe=M(E.internalFormat,Ue,Ye,E.colorSpace,E.isVideoTexture);Ce(ne,E);let De,nt=E.mipmaps,H=E.isVideoTexture!==!0,Ae=oe.__version===void 0||xe===!0,k=N.dataReady,le=T(E,_e);if(E.isDepthTexture)qe=y(E.format===no,E.type),Ae&&(H?t.texStorage2D(n.TEXTURE_2D,1,qe,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,qe,_e.width,_e.height,0,Ue,Ye,null));else if(E.isDataTexture)if(nt.length>0){H&&Ae&&t.texStorage2D(n.TEXTURE_2D,le,qe,nt[0].width,nt[0].height);for(let pe=0,de=nt.length;pe<de;pe++)De=nt[pe],H?k&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,De.width,De.height,Ue,Ye,De.data):t.texImage2D(n.TEXTURE_2D,pe,qe,De.width,De.height,0,Ue,Ye,De.data);E.generateMipmaps=!1}else H?(Ae&&t.texStorage2D(n.TEXTURE_2D,le,qe,_e.width,_e.height),k&&se(E,_e,Ue,Ye)):t.texImage2D(n.TEXTURE_2D,0,qe,_e.width,_e.height,0,Ue,Ye,_e.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){H&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,qe,nt[0].width,nt[0].height,_e.depth);for(let pe=0,de=nt.length;pe<de;pe++)if(De=nt[pe],E.format!==ti)if(Ue!==null)if(H){if(k)if(E.layerUpdates.size>0){let ze=cu(De.width,De.height,E.format,E.type);for(let Fe of E.layerUpdates){let Oe=De.data.subarray(Fe*ze/De.data.BYTES_PER_ELEMENT,(Fe+1)*ze/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Fe,De.width,De.height,1,Ue,Oe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,_e.depth,Ue,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,qe,De.width,De.height,_e.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,De.width,De.height,_e.depth,Ue,Ye,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,qe,De.width,De.height,_e.depth,0,Ue,Ye,De.data)}else{H&&Ae&&t.texStorage2D(n.TEXTURE_2D,le,qe,nt[0].width,nt[0].height);for(let pe=0,de=nt.length;pe<de;pe++)De=nt[pe],E.format!==ti?Ue!==null?H?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,De.width,De.height,Ue,De.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,qe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?k&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,De.width,De.height,Ue,Ye,De.data):t.texImage2D(n.TEXTURE_2D,pe,qe,De.width,De.height,0,Ue,Ye,De.data)}else if(E.isDataArrayTexture)if(H){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,qe,_e.width,_e.height,_e.depth),k)if(E.layerUpdates.size>0){let pe=cu(_e.width,_e.height,E.format,E.type);for(let de of E.layerUpdates){let ze=_e.data.subarray(de*pe/_e.data.BYTES_PER_ELEMENT,(de+1)*pe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,_e.width,_e.height,1,Ue,Ye,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ue,Ye,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,_e.width,_e.height,_e.depth,0,Ue,Ye,_e.data);else if(E.isData3DTexture)H?(Ae&&t.texStorage3D(n.TEXTURE_3D,le,qe,_e.width,_e.height,_e.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ue,Ye,_e.data)):t.texImage3D(n.TEXTURE_3D,0,qe,_e.width,_e.height,_e.depth,0,Ue,Ye,_e.data);else if(E.isFramebufferTexture){if(Ae)if(H)t.texStorage2D(n.TEXTURE_2D,le,qe,_e.width,_e.height);else{let pe=_e.width,de=_e.height;for(let ze=0;ze<le;ze++)t.texImage2D(n.TEXTURE_2D,ze,qe,pe,de,0,Ue,Ye,null),pe>>=1,de>>=1}}else if(nt.length>0){if(H&&Ae){let pe=Ne(nt[0]);t.texStorage2D(n.TEXTURE_2D,le,qe,pe.width,pe.height)}for(let pe=0,de=nt.length;pe<de;pe++)De=nt[pe],H?k&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ue,Ye,De):t.texImage2D(n.TEXTURE_2D,pe,qe,Ue,Ye,De);E.generateMipmaps=!1}else if(H){if(Ae){let pe=Ne(_e);t.texStorage2D(n.TEXTURE_2D,le,qe,pe.width,pe.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ue,Ye,_e)}else t.texImage2D(n.TEXTURE_2D,0,qe,Ue,Ye,_e);g(E)&&p(ne),oe.__version=N.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,K){if(E.image.length!==6)return;let ne=Ge(D,E),xe=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+K);let N=i.get(xe);if(xe.version!==N.__version||ne===!0){t.activeTexture(n.TEXTURE0+K);let oe=vt.getPrimaries(vt.workingColorSpace),ae=E.colorSpace===sr?null:vt.getPrimaries(E.colorSpace),Ee=E.colorSpace===sr||oe===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Le=E.isCompressedTexture||E.image[0].isCompressedTexture,_e=E.image[0]&&E.image[0].isDataTexture,Ue=[];for(let de=0;de<6;de++)!Le&&!_e?Ue[de]=v(E.image[de],!0,r.maxCubemapSize):Ue[de]=_e?E.image[de].image:E.image[de],Ue[de]=Xe(E,Ue[de]);let Ye=Ue[0],qe=s.convert(E.format,E.colorSpace),De=s.convert(E.type),nt=M(E.internalFormat,qe,De,E.colorSpace),H=E.isVideoTexture!==!0,Ae=N.__version===void 0||ne===!0,k=xe.dataReady,le=T(E,Ye);Ce(n.TEXTURE_CUBE_MAP,E);let pe;if(Le){H&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,nt,Ye.width,Ye.height);for(let de=0;de<6;de++){pe=Ue[de].mipmaps;for(let ze=0;ze<pe.length;ze++){let Fe=pe[ze];E.format!==ti?qe!==null?H?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze,0,0,Fe.width,Fe.height,qe,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze,nt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze,0,0,Fe.width,Fe.height,qe,De,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze,nt,Fe.width,Fe.height,0,qe,De,Fe.data)}}}else{if(pe=E.mipmaps,H&&Ae){pe.length>0&&le++;let de=Ne(Ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,nt,de.width,de.height)}for(let de=0;de<6;de++)if(_e){H?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue[de].width,Ue[de].height,qe,De,Ue[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Ue[de].width,Ue[de].height,0,qe,De,Ue[de].data);for(let ze=0;ze<pe.length;ze++){let Oe=pe[ze].image[de].image;H?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze+1,0,0,Oe.width,Oe.height,qe,De,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze+1,nt,Oe.width,Oe.height,0,qe,De,Oe.data)}}else{H?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,qe,De,Ue[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,qe,De,Ue[de]);for(let ze=0;ze<pe.length;ze++){let Fe=pe[ze];H?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze+1,0,0,qe,De,Fe.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ze+1,nt,qe,De,Fe.image[de])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),N.__version=xe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Me(D,E,K,ne,xe,N){let oe=s.convert(K.format,K.colorSpace),ae=s.convert(K.type),Ee=M(K.internalFormat,oe,ae,K.colorSpace),Le=i.get(E),_e=i.get(K);if(_e.__renderTarget=E,!Le.__hasExternalTextures){let Ue=Math.max(1,E.width>>N),Ye=Math.max(1,E.height>>N);xe===n.TEXTURE_3D||xe===n.TEXTURE_2D_ARRAY?t.texImage3D(xe,N,Ee,Ue,Ye,E.depth,0,oe,ae,null):t.texImage2D(xe,N,Ee,Ue,Ye,0,oe,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,xe,_e.__webglTexture,0,Te(E)):(xe===n.TEXTURE_2D||xe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,xe,_e.__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(D,E,K){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let ne=E.depthTexture,xe=ne&&ne.isDepthTexture?ne.type:null,N=y(E.stencilBuffer,xe),oe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=Te(E);re(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,N,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,N,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,N,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,D)}else{let ne=E.textures;for(let xe=0;xe<ne.length;xe++){let N=ne[xe],oe=s.convert(N.format,N.colorSpace),ae=s.convert(N.type),Ee=M(N.internalFormat,oe,ae,N.colorSpace),Le=Te(E);K&&re(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Ee,E.width,E.height):re(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=i.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let xe=ne.__webglTexture,N=Te(E);if(E.depthTexture.format===qs)re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xe,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,xe,0);else if(E.depthTexture.format===no)re(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xe,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function we(D){let E=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ne=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){let xe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",xe)};ne.addEventListener("dispose",xe),E.__depthDisposeCallback=xe}E.__boundDepthTexture=ne}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ne=D.texture.mipmaps;ne&&ne.length>0?W(E.__webglFramebuffer[0],D):W(E.__webglFramebuffer,D)}else if(K){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=n.createRenderbuffer(),Se(E.__webglDepthbuffer[ne],D,!1);else{let xe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,N)}}else{let ne=D.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Se(E.__webglDepthbuffer,D,!1);else{let xe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,N)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(D,E,K){let ne=i.get(D);E!==void 0&&Me(ne.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&we(D)}function R(D){let E=D.texture,K=i.get(D),ne=i.get(E);D.addEventListener("dispose",b);let xe=D.textures,N=D.isWebGLCubeRenderTarget===!0,oe=xe.length>1;if(oe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=E.version,o.memory.textures++),N){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)K.__webglFramebuffer[ae][Ee]=n.createFramebuffer()}else K.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)K.__webglFramebuffer[ae]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(oe)for(let ae=0,Ee=xe.length;ae<Ee;ae++){let Le=i.get(xe[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&re(D)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<xe.length;ae++){let Ee=xe[ae];K.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Le=s.convert(Ee.format,Ee.colorSpace),_e=s.convert(Ee.type),Ue=M(Ee.internalFormat,Le,_e,Ee.colorSpace,D.isXRRenderTarget===!0),Ye=Te(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ue,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Me(K.__webglFramebuffer[ae][Ee],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else Me(K.__webglFramebuffer[ae],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let ae=0,Ee=xe.length;ae<Ee;ae++){let Le=xe[ae],_e=i.get(Le),Ue=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ue=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,_e.__webglTexture),Ce(Ue,Le),Me(K.__webglFramebuffer,D,Le,n.COLOR_ATTACHMENT0+ae,Ue,0),g(Le)&&p(Ue)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,ne.__webglTexture),Ce(ae,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Me(K.__webglFramebuffer[Ee],D,E,n.COLOR_ATTACHMENT0,ae,Ee);else Me(K.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ae,0);g(E)&&p(ae),t.unbindTexture()}D.depthBuffer&&we(D)}function J(D){let E=D.textures;for(let K=0,ne=E.length;K<ne;K++){let xe=E[K];if(g(xe)){let N=A(D),oe=i.get(xe).__webglTexture;t.bindTexture(N,oe),p(N),t.unbindTexture()}}}let Z=[],te=[];function ce(D){if(D.samples>0){if(re(D)===!1){let E=D.textures,K=D.width,ne=D.height,xe=n.COLOR_BUFFER_BIT,N=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(D),ae=E.length>1;if(ae)for(let Le=0;Le<E.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let Ee=D.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Le=0;Le<E.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Le]);let _e=i.get(E[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,K,ne,0,0,K,ne,xe,n.NEAREST),l===!0&&(Z.length=0,te.length=0,Z.push(n.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Z.push(N),te.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<E.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,oe.__webglColorRenderbuffer[Le]);let _e=i.get(E[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Te(D){return Math.min(r.maxSamples,D.samples)}function re(D){let E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function me(D){let E=o.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Xe(D,E){let K=D.colorSpace,ne=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==es&&K!==sr&&(vt.getTransfer(K)===wt?(ne!==ti||xe!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=ue,this.setupRenderTarget=R,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=re}function hy(n,e){function t(i,r=sr){let s,o=vt.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Wl)return n.INT;if(i===Lr)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===eo)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Qh)return n.RGB;if(i===ti)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===aa||i===la||i===ca||i===ha)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===Kl||i===jl||i===Ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===tc||i===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ec||i===tc)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===nc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ic||i===rc||i===sc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ic)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===xc||i===yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===vc)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_c||i===Mc||i===bc||i===Sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dy=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:uy,fragmentShader:dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends er{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,m=null,v=typeof XRWebGLBinding<"u",g=new bu,p={},A=t.getContextAttributes(),M=null,y=null,T=[],S=[],b=new We,L=null,w=new ln;w.viewport=new Ot;let _=new ln;_.viewport=new Ot;let C=[w,_],I=new Dl,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=T[q];return j===void 0&&(j=new Zs,T[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=T[q];return j===void 0&&(j=new Zs,T[q]=j),j.getGripSpace()},this.getHand=function(q){let j=T[q];return j===void 0&&(j=new Zs,T[q]=j),j.getHandSpace()};function F(q){let j=S.indexOf(q.inputSource);if(j===-1)return;let Me=T[j];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||o),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",V);for(let q=0;q<T.length;q++){let j=S[q];j!==null&&(S[q]=null,T[q].disconnect(j))}B=null,U=null,g.reset();for(let q in p)delete p[q];e.setRenderTarget(M),h=null,f=null,d=null,r=null,y=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",V),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Se=null,W=null;A.depth&&(W=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=A.stencil?no:qs,Se=A.stencil?to:Lr);let we={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(we),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ii(f.textureWidth,f.textureHeight,{format:ti,type:Di,depthTexture:new qo(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ii(h.framebufferWidth,h.framebufferHeight,{format:ti,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(q){for(let j=0;j<q.removed.length;j++){let Me=q.removed[j],Se=S.indexOf(Me);Se>=0&&(S[Se]=null,T[Se].disconnect(Me))}for(let j=0;j<q.added.length;j++){let Me=q.added[j],Se=S.indexOf(Me);if(Se===-1){for(let we=0;we<T.length;we++)if(we>=S.length){S.push(Me),Se=we;break}else if(S[we]===null){S[we]=Me,Se=we;break}if(Se===-1)break}let W=T[Se];W&&W.connect(Me)}}let z=new G,Y=new G;function ge(q,j,Me){z.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(Me.matrixWorld);let Se=z.distanceTo(Y),W=j.projectionMatrix.elements,we=Me.projectionMatrix.elements,ue=W[14]/(W[10]-1),R=W[14]/(W[10]+1),J=(W[9]+1)/W[5],Z=(W[9]-1)/W[5],te=(W[8]-1)/W[0],ce=(we[8]+1)/we[0],Te=ue*te,re=ue*ce,me=Se/(-te+ce),Xe=me*-te;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Xe),q.translateZ(me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),W[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ne=ue+me,D=R+me,E=Te-Xe,K=re+(Se-Xe),ne=J*R/D*Ne,xe=Z*R/D*Ne;q.projectionMatrix.makePerspective(E,K,ne,xe,Ne,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ve(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let j=q.near,Me=q.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),I.near=_.near=w.near=j,I.far=_.far=w.far=Me,(B!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,U=I.far),I.layers.mask=q.layers.mask|6,w.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let Se=q.parent,W=I.cameras;ve(I,Se);for(let we=0;we<W.length;we++)ve(W[we],Se);W.length===2?ge(I,w,_):I.projectionMatrix.copy(w.projectionMatrix),Ce(q,I,Se)};function Ce(q,j,Me){Me===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ll*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(q){return p[q]};let Ge=null;function ke(q,j){if(u=j.getViewerPose(c||o),m=j,u!==null){let Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Se=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,Se=!0);for(let R=0;R<Me.length;R++){let J=Me[R],Z=null;if(h!==null)Z=h.getViewport(J);else{let ce=d.getViewSubImage(f,J);Z=ce.viewport,R===0&&(e.setRenderTargetTextures(y,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(y))}let te=C[R];te===void 0&&(te=new ln,te.layers.enable(R),te.viewport=new Ot,C[R]=te),te.matrix.fromArray(J.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(J.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Z.x,Z.y,Z.width,Z.height),R===0&&(I.matrix.copy(te.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Se===!0&&I.cameras.push(te)}let W=r.enabledFeatures;if(W&&W.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let R=d.getDepthInformation(Me[0]);R&&R.isValid&&R.texture&&g.init(R,r.renderState)}if(W&&W.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let R=0;R<Me.length;R++){let J=Me[R].camera;if(J){let Z=p[J];Z||(Z=new $o,p[J]=Z);let te=d.getCameraImage(J);Z.sourceTexture=te}}}}for(let Me=0;Me<T.length;Me++){let Se=S[Me],W=T[Me];Se!==null&&W!==void 0&&W.update(Se,j,c||o)}Ge&&Ge(q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let se=new Qf;se.setAnimationLoop(ke),this.setAnimationLoop=function(q){Ge=q},this.dispose=function(){}}},ds=new fn,fy=new Zt;function py(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,su(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,A,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===An&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===An&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),M=A.envMap,y=A.envMapRotation;M&&(g.envMap.value=M,ds.copy(y),ds.x*=-1,ds.y*=-1,ds.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(ds)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function my(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,M){let y=M.program;i.uniformBlockBinding(A,y)}function c(A,M){let y=r[A.id];y===void 0&&(m(A),y=u(A),r[A.id]=y,A.addEventListener("dispose",g));let T=M.program;i.updateUBOMapping(A,T);let S=e.render.frame;s[A.id]!==S&&(f(A),s[A.id]=S)}function u(A){let M=d();A.__bindingPointIndex=M;let y=n.createBuffer(),T=A.__size,S=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let M=r[A.id],y=A.uniforms,T=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,b=y.length;S<b;S++){let L=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,_=L.length;w<_;w++){let C=L[w];if(h(C,S,w,T)===!0){let I=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],U=0;for(let F=0;F<B.length;F++){let O=B[F],V=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,I+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(A,M,y,T){let S=A.value,b=M+"_"+y;if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:T[b]=S.clone(),!0;{let L=T[b];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return T[b]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function m(A){let M=A.uniforms,y=0,T=16;for(let b=0,L=M.length;b<L;b++){let w=Array.isArray(M[b])?M[b]:[M[b]];for(let _=0,C=w.length;_<C;_++){let I=w[_],B=Array.isArray(I.value)?I.value:[I.value];for(let U=0,F=B.length;U<F;U++){let O=B[U],V=v(O),z=y%T,Y=z%V.boundary,ge=z+Y;y+=Y,ge!==0&&T-ge<V.storage&&(y+=T-ge),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=V.storage}}}let S=y%T;return S>0&&(y+=T-S),A.__size=y,A.__cache={},this}function v(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function g(A){let M=A.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var oo=class{constructor(e={}){let{canvas:t=Mf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,A=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=kn;let S=0,b=0,L=null,w=-1,_=null,C=new Ot,I=new Ot,B=null,U=new _t(0),F=0,O=t.width,V=t.height,z=1,Y=null,ge=null,ve=new Ot(0,0,O,V),Ce=new Ot(0,0,O,V),Ge=!1,ke=new Xo,se=!1,q=!1,j=new Zt,Me=new G,Se=new Ot,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function ue(){return L===null?z:1}let R=i;function J(P,Q){return t.getContext(P,Q)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",pe,!1),R===null){let Q="webgl2";if(R=J(Q,P),R===null)throw J(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Z,te,ce,Te,re,me,Xe,Ne,D,E,K,ne,xe,N,oe,ae,Ee,Le,_e,Ue,Ye,qe,De,nt;function H(){Z=new Dv(R),Z.init(),qe=new hy(R,Z),te=new Ev(R,Z,e,qe),ce=new ly(R,Z),te.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),Te=new Fv(R),re=new Zx,me=new cy(R,Z,ce,re,te,qe,Te),Xe=new Cv(y),Ne=new Lv(y),D=new Hm(R),De=new wv(R,D),E=new Uv(R,D,Te,De),K=new Ov(R,E,D,Te),_e=new Bv(R,te,me),ae=new Av(re),ne=new Yx(y,Xe,Ne,Z,te,De,ae),xe=new py(y,re),N=new Kx,oe=new iy(Z),Le=new Sv(y,Xe,Ne,ce,K,h,l),Ee=new oy(y,K,te),nt=new my(R,Te,te,ce),Ue=new Tv(R,Z,Te),Ye=new Nv(R,Z,Te),Te.programs=ne.programs,y.capabilities=te,y.extensions=Z,y.properties=re,y.renderLists=N,y.shadowMap=Ee,y.state=ce,y.info=Te}H();let Ae=new Su(y,R);this.xr=Ae,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let P=Z.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Z.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(O,V,!1))},this.getSize=function(P){return P.set(O,V)},this.setSize=function(P,Q,he=!0){if(Ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,V=Q,t.width=Math.floor(P*z),t.height=Math.floor(Q*z),he===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(O*z,V*z).floor()},this.setDrawingBufferSize=function(P,Q,he){O=P,V=Q,z=he,t.width=Math.floor(P*he),t.height=Math.floor(Q*he),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ve)},this.setViewport=function(P,Q,he,fe){P.isVector4?ve.set(P.x,P.y,P.z,P.w):ve.set(P,Q,he,fe),ce.viewport(C.copy(ve).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(Ce)},this.setScissor=function(P,Q,he,fe){P.isVector4?Ce.set(P.x,P.y,P.z,P.w):Ce.set(P,Q,he,fe),ce.scissor(I.copy(Ce).multiplyScalar(z).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(P){ce.setScissorTest(Ge=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){ge=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,he=!0){let fe=0;if(P){let ee=!1;if(L!==null){let Re=L.texture.format;ee=Re===Zl||Re===Yl||Re===$l}if(ee){let Re=L.texture.type,He=Re===Di||Re===Lr||Re===Qs||Re===to||Re===Xl||Re===ql,Ze=Le.getClearColor(),$e=Le.getClearAlpha(),it=Ze.r,ot=Ze.g,je=Ze.b;He?(m[0]=it,m[1]=ot,m[2]=je,m[3]=$e,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=it,v[1]=ot,v[2]=je,v[3]=$e,R.clearBufferiv(R.COLOR,0,v))}else fe|=R.COLOR_BUFFER_BIT}Q&&(fe|=R.DEPTH_BUFFER_BIT),he&&(fe|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Le.dispose(),N.dispose(),oe.dispose(),re.dispose(),Xe.dispose(),Ne.dispose(),K.dispose(),De.dispose(),nt.dispose(),ne.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Ke),Ae.removeEventListener("sessionend",Xt),Pn.stop()};function k(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=Te.autoReset,Q=Ee.enabled,he=Ee.autoUpdate,fe=Ee.needsUpdate,ee=Ee.type;H(),Te.autoReset=P,Ee.enabled=Q,Ee.autoUpdate=he,Ee.needsUpdate=fe,Ee.type=ee}function pe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let Q=P.target;Q.removeEventListener("dispose",de),ze(Q)}function ze(P){Fe(P),re.remove(P)}function Fe(P){let Q=re.get(P).programs;Q!==void 0&&(Q.forEach(function(he){ne.releaseProgram(he)}),P.isShaderMaterial&&ne.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,he,fe,ee,Re){Q===null&&(Q=W);let He=ee.isMesh&&ee.matrixWorld.determinant()<0,Ze=Is(P,Q,he,fe,ee);ce.setMaterial(fe,He);let $e=he.index,it=1;if(fe.wireframe===!0){if($e=E.getWireframeAttribute(he),$e===void 0)return;it=2}let ot=he.drawRange,je=he.attributes.position,mt=ot.start*it,Et=(ot.start+ot.count)*it;Re!==null&&(mt=Math.max(mt,Re.start*it),Et=Math.min(Et,(Re.start+Re.count)*it)),$e!==null?(mt=Math.max(mt,0),Et=Math.min(Et,$e.count)):je!=null&&(mt=Math.max(mt,0),Et=Math.min(Et,je.count));let qt=Et-mt;if(qt<0||qt===1/0)return;De.setup(ee,fe,Ze,he,$e);let Ut,Rt=Ue;if($e!==null&&(Ut=D.get($e),Rt=Ye,Rt.setIndex(Ut)),ee.isMesh)fe.wireframe===!0?(ce.setLineWidth(fe.wireframeLinewidth*ue()),Rt.setMode(R.LINES)):Rt.setMode(R.TRIANGLES);else if(ee.isLine){let et=fe.linewidth;et===void 0&&(et=1),ce.setLineWidth(et*ue()),ee.isLineSegments?Rt.setMode(R.LINES):ee.isLineLoop?Rt.setMode(R.LINE_LOOP):Rt.setMode(R.LINE_STRIP)}else ee.isPoints?Rt.setMode(R.POINTS):ee.isSprite&&Rt.setMode(R.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let et=ee._multiDrawStarts,kt=ee._multiDrawCounts,yt=ee._multiDrawCount,Nn=$e?D.get($e).bytesPerElement:1,Ls=re.get(fe).currentProgram.getUniforms();for(let Fn=0;Fn<yt;Fn++)Ls.setValue(R,"_gl_DrawID",Fn),Rt.render(et[Fn]/Nn,kt[Fn])}else if(ee.isInstancedMesh)Rt.renderInstances(mt,qt,ee.count);else if(he.isInstancedBufferGeometry){let et=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,kt=Math.min(he.instanceCount,et);Rt.renderInstances(mt,qt,kt)}else Rt.render(mt,qt)};function Oe(P,Q,he){P.transparent===!0&&P.side===ei&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,Ci(P,Q,he),P.side=Qi,P.needsUpdate=!0,Ci(P,Q,he),P.side=ei):Ci(P,Q,he)}this.compile=function(P,Q,he=null){he===null&&(he=P),p=oe.get(he),p.init(Q),M.push(p),he.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),P!==he&&P.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let fe=new Set;return P.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Re=ee.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){let Ze=Re[He];Oe(Ze,he,ee),fe.add(Ze)}else Oe(Re,he,ee),fe.add(Re)}),p=M.pop(),fe},this.compileAsync=function(P,Q,he=null){let fe=this.compile(P,Q,he);return new Promise(ee=>{function Re(){if(fe.forEach(function(He){re.get(He).currentProgram.isReady()&&fe.delete(He)}),fe.size===0){ee(P);return}setTimeout(Re,10)}Z.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let X=null;function be(P){X&&X(P)}function Ke(){Pn.stop()}function Xt(){Pn.start()}let Pn=new Qf;Pn.setAnimationLoop(be),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(P){X=P,Ae.setAnimationLoop(P),P===null?Pn.stop():Pn.start()},Ae.addEventListener("sessionstart",Ke),Ae.addEventListener("sessionend",Xt),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(Q),Q=Ae.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Q,L),p=oe.get(P,M.length),p.init(Q),M.push(p),j.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ke.setFromProjectionMatrix(j,vi,Q.reversedDepth),q=this.localClippingEnabled,se=ae.init(this.clippingPlanes,q),g=N.get(P,A.length),g.init(),A.push(g),Ae.enabled===!0&&Ae.isPresenting===!0){let Re=y.xr.getDepthSensingMesh();Re!==null&&pr(Re,Q,-1/0,y.sortObjects)}pr(P,Q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Y,ge),we=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,we&&Le.addToRenderList(g,P),this.info.render.frame++,se===!0&&ae.beginShadows();let he=p.state.shadowsArray;Ee.render(he,P,Q),se===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,ee=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let Re=Q.cameras;if(ee.length>0)for(let He=0,Ze=Re.length;He<Ze;He++){let $e=Re[He];gr(fe,ee,P,$e)}we&&Le.render(P);for(let He=0,Ze=Re.length;He<Ze;He++){let $e=Re[He];mr(g,P,$e,$e.viewport)}}else ee.length>0&&gr(fe,ee,P,Q),we&&Le.render(P),mr(g,P,Q);L!==null&&b===0&&(me.updateMultisampleRenderTarget(L),me.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(y,P,Q),De.resetDefaultState(),w=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],se===!0&&ae.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function pr(P,Q,he,fe){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)he=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ke.intersectsSprite(P)){fe&&Se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);let He=K.update(P),Ze=P.material;Ze.visible&&g.push(P,He,Ze,he,Se.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ke.intersectsObject(P))){let He=K.update(P),Ze=P.material;if(fe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Se.copy(P.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Se.copy(He.boundingSphere.center)),Se.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Ze)){let $e=He.groups;for(let it=0,ot=$e.length;it<ot;it++){let je=$e[it],mt=Ze[je.materialIndex];mt&&mt.visible&&g.push(P,He,mt,he,Se.z,je)}}else Ze.visible&&g.push(P,He,Ze,he,Se.z,null)}}let Re=P.children;for(let He=0,Ze=Re.length;He<Ze;He++)pr(Re[He],Q,he,fe)}function mr(P,Q,he,fe){let ee=P.opaque,Re=P.transmissive,He=P.transparent;p.setupLightsView(he),se===!0&&ae.setGlobalState(y.clippingPlanes,he),fe&&ce.viewport(C.copy(fe)),ee.length>0&&Ei(ee,Q,he),Re.length>0&&Ei(Re,Q,he),He.length>0&&Ei(He,Q,he),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function gr(P,Q,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[fe.id]===void 0&&(p.state.transmissionRenderTarget[fe.id]=new Ii(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?eo:Di,minFilter:Ir,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Re=p.state.transmissionRenderTarget[fe.id],He=fe.viewport||C;Re.setSize(He.z*y.transmissionResolutionScale,He.w*y.transmissionResolutionScale);let Ze=y.getRenderTarget(),$e=y.getActiveCubeFace(),it=y.getActiveMipmapLevel();y.setRenderTarget(Re),y.getClearColor(U),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),we&&Le.render(he);let ot=y.toneMapping;y.toneMapping=rr;let je=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),p.setupLightsView(fe),se===!0&&ae.setGlobalState(y.clippingPlanes,fe),Ei(P,he,fe),me.updateMultisampleRenderTarget(Re),me.updateRenderTargetMipmap(Re),Z.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Et=0,qt=Q.length;Et<qt;Et++){let Ut=Q[Et],Rt=Ut.object,et=Ut.geometry,kt=Ut.material,yt=Ut.group;if(kt.side===ei&&Rt.layers.test(fe.layers)){let Nn=kt.side;kt.side=An,kt.needsUpdate=!0,Ai(Rt,he,fe,et,kt,yt),kt.side=Nn,kt.needsUpdate=!0,mt=!0}}mt===!0&&(me.updateMultisampleRenderTarget(Re),me.updateRenderTargetMipmap(Re))}y.setRenderTarget(Ze,$e,it),y.setClearColor(U,F),je!==void 0&&(fe.viewport=je),y.toneMapping=ot}function Ei(P,Q,he){let fe=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Re=P.length;ee<Re;ee++){let He=P[ee],Ze=He.object,$e=He.geometry,it=He.group,ot=He.material;ot.allowOverride===!0&&fe!==null&&(ot=fe),Ze.layers.test(he.layers)&&Ai(Ze,Q,he,$e,ot,it)}}function Ai(P,Q,he,fe,ee,Re){P.onBeforeRender(y,Q,he,fe,ee,Re),P.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(y,Q,he,fe,P,Re),ee.transparent===!0&&ee.side===ei&&ee.forceSinglePass===!1?(ee.side=An,ee.needsUpdate=!0,y.renderBufferDirect(he,Q,fe,ee,P,Re),ee.side=Qi,ee.needsUpdate=!0,y.renderBufferDirect(he,Q,fe,ee,P,Re),ee.side=ei):y.renderBufferDirect(he,Q,fe,ee,P,Re),P.onAfterRender(y,Q,he,fe,ee,Re)}function Ci(P,Q,he){Q.isScene!==!0&&(Q=W);let fe=re.get(P),ee=p.state.lights,Re=p.state.shadowsArray,He=ee.state.version,Ze=ne.getParameters(P,ee.state,Re,Q,he),$e=ne.getProgramCacheKey(Ze),it=fe.programs;fe.environment=P.isMeshStandardMaterial?Q.environment:null,fe.fog=Q.fog,fe.envMap=(P.isMeshStandardMaterial?Ne:Xe).get(P.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,it===void 0&&(P.addEventListener("dispose",de),it=new Map,fe.programs=it);let ot=it.get($e);if(ot!==void 0){if(fe.currentProgram===ot&&fe.lightsStateVersion===He)return Xi(P,Ze),ot}else Ze.uniforms=ne.getUniforms(P),P.onBeforeCompile(Ze,y),ot=ne.acquireProgram(Ze,$e),it.set($e,ot),fe.uniforms=Ze.uniforms;let je=fe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=ae.uniform),Xi(P,Ze),fe.needsLights=D0(P),fe.lightsStateVersion=He,fe.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.lightProbe.value=ee.state.probe,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.directionalShadowMap.value=ee.state.directionalShadowMap,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotShadowMap.value=ee.state.spotShadowMap,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMap.value=ee.state.pointShadowMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),fe.currentProgram=ot,fe.uniformsList=null,ot}function Yn(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=so.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Xi(P,Q){let he=re.get(P);he.outputColorSpace=Q.outputColorSpace,he.batching=Q.batching,he.batchingColor=Q.batchingColor,he.instancing=Q.instancing,he.instancingColor=Q.instancingColor,he.instancingMorph=Q.instancingMorph,he.skinning=Q.skinning,he.morphTargets=Q.morphTargets,he.morphNormals=Q.morphNormals,he.morphColors=Q.morphColors,he.morphTargetsCount=Q.morphTargetsCount,he.numClippingPlanes=Q.numClippingPlanes,he.numIntersection=Q.numClipIntersection,he.vertexAlphas=Q.vertexAlphas,he.vertexTangents=Q.vertexTangents,he.toneMapping=Q.toneMapping}function Is(P,Q,he,fe,ee){Q.isScene!==!0&&(Q=W),me.resetTextureUnits();let Re=Q.fog,He=fe.isMeshStandardMaterial?Q.environment:null,Ze=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:es,$e=(fe.isMeshStandardMaterial?Ne:Xe).get(fe.envMap||He),it=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ot=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),je=!!he.morphAttributes.position,mt=!!he.morphAttributes.normal,Et=!!he.morphAttributes.color,qt=rr;fe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Ut=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Rt=Ut!==void 0?Ut.length:0,et=re.get(fe),kt=p.state.lights;if(se===!0&&(q===!0||P!==_)){let Tn=P===_&&fe.id===w;ae.setState(fe,P,Tn)}let yt=!1;fe.version===et.__version?(et.needsLights&&et.lightsStateVersion!==kt.state.version||et.outputColorSpace!==Ze||ee.isBatchedMesh&&et.batching===!1||!ee.isBatchedMesh&&et.batching===!0||ee.isBatchedMesh&&et.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&et.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&et.instancing===!1||!ee.isInstancedMesh&&et.instancing===!0||ee.isSkinnedMesh&&et.skinning===!1||!ee.isSkinnedMesh&&et.skinning===!0||ee.isInstancedMesh&&et.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&et.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&et.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&et.instancingMorph===!1&&ee.morphTexture!==null||et.envMap!==$e||fe.fog===!0&&et.fog!==Re||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ae.numPlanes||et.numIntersection!==ae.numIntersection)||et.vertexAlphas!==it||et.vertexTangents!==ot||et.morphTargets!==je||et.morphNormals!==mt||et.morphColors!==Et||et.toneMapping!==qt||et.morphTargetsCount!==Rt)&&(yt=!0):(yt=!0,et.__version=fe.version);let Nn=et.currentProgram;yt===!0&&(Nn=Ci(fe,Q,ee));let Ls=!1,Fn=!1,To=!1,zt=Nn.getUniforms(),Zn=et.uniforms;if(ce.useProgram(Nn.program)&&(Ls=!0,Fn=!0,To=!0),fe.id!==w&&(w=fe.id,Fn=!0),Ls||_!==P){ce.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),zt.setValue(R,"projectionMatrix",P.projectionMatrix),zt.setValue(R,"viewMatrix",P.matrixWorldInverse);let In=zt.map.cameraPosition;In!==void 0&&In.setValue(R,Me.setFromMatrixPosition(P.matrixWorld)),te.logarithmicDepthBuffer&&zt.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&zt.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,Fn=!0,To=!0)}if(ee.isSkinnedMesh){zt.setOptional(R,ee,"bindMatrix"),zt.setOptional(R,ee,"bindMatrixInverse");let Tn=ee.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),zt.setValue(R,"boneTexture",Tn.boneTexture,me))}ee.isBatchedMesh&&(zt.setOptional(R,ee,"batchingTexture"),zt.setValue(R,"batchingTexture",ee._matricesTexture,me),zt.setOptional(R,ee,"batchingIdTexture"),zt.setValue(R,"batchingIdTexture",ee._indirectTexture,me),zt.setOptional(R,ee,"batchingColorTexture"),ee._colorsTexture!==null&&zt.setValue(R,"batchingColorTexture",ee._colorsTexture,me));let Jn=he.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&_e.update(ee,he,Nn),(Fn||et.receiveShadow!==ee.receiveShadow)&&(et.receiveShadow=ee.receiveShadow,zt.setValue(R,"receiveShadow",ee.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(Zn.envMap.value=$e,Zn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&Q.environment!==null&&(Zn.envMapIntensity.value=Q.environmentIntensity),Fn&&(zt.setValue(R,"toneMappingExposure",y.toneMappingExposure),et.needsLights&&L0(Zn,To),Re&&fe.fog===!0&&xe.refreshFogUniforms(Zn,Re),xe.refreshMaterialUniforms(Zn,fe,z,V,p.state.transmissionRenderTarget[P.id]),so.upload(R,Yn(et),Zn,me)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(so.upload(R,Yn(et),Zn,me),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&zt.setValue(R,"center",ee.center),zt.setValue(R,"modelViewMatrix",ee.modelViewMatrix),zt.setValue(R,"normalMatrix",ee.normalMatrix),zt.setValue(R,"modelMatrix",ee.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Tn=fe.uniformsGroups;for(let In=0,sh=Tn.length;In<sh;In++){let Xr=Tn[In];nt.update(Xr,Nn),nt.bind(Xr,Nn)}}return Nn}function L0(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function D0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,Q,he){let fe=re.get(P);fe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),re.get(P.texture).__webglTexture=Q,re.get(P.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:he,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let he=re.get(P);he.__webglFramebuffer=Q,he.__useDefaultFramebuffer=Q===void 0};let U0=R.createFramebuffer();this.setRenderTarget=function(P,Q=0,he=0){L=P,S=Q,b=he;let fe=!0,ee=null,Re=!1,He=!1;if(P){let $e=re.get(P);if($e.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(R.FRAMEBUFFER,null),fe=!1;else if($e.__webglFramebuffer===void 0)me.setupRenderTarget(P);else if($e.__hasExternalTextures)me.rebindTextures(P,re.get(P.texture).__webglTexture,re.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let je=P.depthTexture;if($e.__boundDepthTexture!==je){if(je!==null&&re.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(P)}}let it=P.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(He=!0);let ot=re.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ot[Q])?ee=ot[Q][he]:ee=ot[Q],Re=!0):P.samples>0&&me.useMultisampledRTT(P)===!1?ee=re.get(P).__webglMultisampledFramebuffer:Array.isArray(ot)?ee=ot[he]:ee=ot,C.copy(P.viewport),I.copy(P.scissor),B=P.scissorTest}else C.copy(ve).multiplyScalar(z).floor(),I.copy(Ce).multiplyScalar(z).floor(),B=Ge;if(he!==0&&(ee=U0),ce.bindFramebuffer(R.FRAMEBUFFER,ee)&&fe&&ce.drawBuffers(P,ee),ce.viewport(C),ce.scissor(I),ce.setScissorTest(B),Re){let $e=re.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Q,$e.__webglTexture,he)}else if(He){let $e=Q;for(let it=0;it<P.textures.length;it++){let ot=re.get(P.textures[it]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+it,ot.__webglTexture,he,$e)}}else if(P!==null&&he!==0){let $e=re.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,$e.__webglTexture,he)}w=-1},this.readRenderTargetPixels=function(P,Q,he,fe,ee,Re,He,Ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&($e=$e[He]),$e){ce.bindFramebuffer(R.FRAMEBUFFER,$e);try{let it=P.textures[Ze],ot=it.format,je=it.type;if(!te.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-fe&&he>=0&&he<=P.height-ee&&(P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ze),R.readPixels(Q,he,fe,ee,qe.convert(ot),qe.convert(je),Re))}finally{let it=L!==null?re.get(L).__webglFramebuffer:null;ce.bindFramebuffer(R.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(P,Q,he,fe,ee,Re,He,Ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=re.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&($e=$e[He]),$e)if(Q>=0&&Q<=P.width-fe&&he>=0&&he<=P.height-ee){ce.bindFramebuffer(R.FRAMEBUFFER,$e);let it=P.textures[Ze],ot=it.format,je=it.type;if(!te.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.bufferData(R.PIXEL_PACK_BUFFER,Re.byteLength,R.STREAM_READ),P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ze),R.readPixels(Q,he,fe,ee,qe.convert(ot),qe.convert(je),0);let Et=L!==null?re.get(L).__webglFramebuffer:null;ce.bindFramebuffer(R.FRAMEBUFFER,Et);let qt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await bf(R,qt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,mt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Re),R.deleteBuffer(mt),R.deleteSync(qt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,he=0){let fe=Math.pow(2,-he),ee=Math.floor(P.image.width*fe),Re=Math.floor(P.image.height*fe),He=Q!==null?Q.x:0,Ze=Q!==null?Q.y:0;me.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,he,0,0,He,Ze,ee,Re),ce.unbindTexture()};let N0=R.createFramebuffer(),F0=R.createFramebuffer();this.copyTextureToTexture=function(P,Q,he=null,fe=null,ee=0,Re=null){Re===null&&(ee!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Re=ee,ee=0):Re=0);let He,Ze,$e,it,ot,je,mt,Et,qt,Ut=P.isCompressedTexture?P.mipmaps[Re]:P.image;if(he!==null)He=he.max.x-he.min.x,Ze=he.max.y-he.min.y,$e=he.isBox3?he.max.z-he.min.z:1,it=he.min.x,ot=he.min.y,je=he.isBox3?he.min.z:0;else{let Jn=Math.pow(2,-ee);He=Math.floor(Ut.width*Jn),Ze=Math.floor(Ut.height*Jn),P.isDataArrayTexture?$e=Ut.depth:P.isData3DTexture?$e=Math.floor(Ut.depth*Jn):$e=1,it=0,ot=0,je=0}fe!==null?(mt=fe.x,Et=fe.y,qt=fe.z):(mt=0,Et=0,qt=0);let Rt=qe.convert(Q.format),et=qe.convert(Q.type),kt;Q.isData3DTexture?(me.setTexture3D(Q,0),kt=R.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(me.setTexture2DArray(Q,0),kt=R.TEXTURE_2D_ARRAY):(me.setTexture2D(Q,0),kt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Q.unpackAlignment);let yt=R.getParameter(R.UNPACK_ROW_LENGTH),Nn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ls=R.getParameter(R.UNPACK_SKIP_PIXELS),Fn=R.getParameter(R.UNPACK_SKIP_ROWS),To=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ut.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,it),R.pixelStorei(R.UNPACK_SKIP_ROWS,ot),R.pixelStorei(R.UNPACK_SKIP_IMAGES,je);let zt=P.isDataArrayTexture||P.isData3DTexture,Zn=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Jn=re.get(P),Tn=re.get(Q),In=re.get(Jn.__renderTarget),sh=re.get(Tn.__renderTarget);ce.bindFramebuffer(R.READ_FRAMEBUFFER,In.__webglFramebuffer),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,sh.__webglFramebuffer);for(let Xr=0;Xr<$e;Xr++)zt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,re.get(P).__webglTexture,ee,je+Xr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,re.get(Q).__webglTexture,Re,qt+Xr)),R.blitFramebuffer(it,ot,He,Ze,mt,Et,He,Ze,R.DEPTH_BUFFER_BIT,R.NEAREST);ce.bindFramebuffer(R.READ_FRAMEBUFFER,null),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ee!==0||P.isRenderTargetTexture||re.has(P)){let Jn=re.get(P),Tn=re.get(Q);ce.bindFramebuffer(R.READ_FRAMEBUFFER,N0),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,F0);for(let In=0;In<$e;In++)zt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Jn.__webglTexture,ee,je+In):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Jn.__webglTexture,ee),Zn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Tn.__webglTexture,Re,qt+In):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Tn.__webglTexture,Re),ee!==0?R.blitFramebuffer(it,ot,He,Ze,mt,Et,He,Ze,R.COLOR_BUFFER_BIT,R.NEAREST):Zn?R.copyTexSubImage3D(kt,Re,mt,Et,qt+In,it,ot,He,Ze):R.copyTexSubImage2D(kt,Re,mt,Et,it,ot,He,Ze);ce.bindFramebuffer(R.READ_FRAMEBUFFER,null),ce.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Zn?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(kt,Re,mt,Et,qt,He,Ze,$e,Rt,et,Ut.data):Q.isCompressedArrayTexture?R.compressedTexSubImage3D(kt,Re,mt,Et,qt,He,Ze,$e,Rt,Ut.data):R.texSubImage3D(kt,Re,mt,Et,qt,He,Ze,$e,Rt,et,Ut):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Re,mt,Et,He,Ze,Rt,et,Ut.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Re,mt,Et,Ut.width,Ut.height,Rt,Ut.data):R.texSubImage2D(R.TEXTURE_2D,Re,mt,Et,He,Ze,Rt,et,Ut);R.pixelStorei(R.UNPACK_ROW_LENGTH,yt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Nn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ls),R.pixelStorei(R.UNPACK_SKIP_ROWS,Fn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,To),Re===0&&Q.generateMipmaps&&R.generateMipmap(kt),ce.unbindTexture()},this.initRenderTarget=function(P){re.get(P).__webglFramebuffer===void 0&&me.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?me.setTextureCube(P,0):P.isData3DTexture?me.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?me.setTexture2DArray(P,0):me.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){S=0,b=0,L=null,ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Tu=26502;function bn(){return Tu=Math.imul(1664525,Tu)+1013904223>>>0,Tu/4294967296}var ie=(n,e,t)=>n+(e-n)*t,Je=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ft=n=>Je(n)**2*(3-2*Je(n)),pn=n=>[Math.floor(n/60),Math.floor(n%60)].map(e=>String(e).padStart(2,"0")).join(":"),gy=[["t","TRAE","\u7EDF\u7B79\u51B3\u7B56",null,[0,0,0],[0,0,0],[-1.4,0,0],.271,0,4],["h","Hermes","\u672C\u5730\u4E3B\u7BA1","t",[-.85,-.012,.265],[-.08,.76,.18],[-.856,0,0],.143,4,58],["c","Codex","\u590D\u7B97\u4EF7\u683C","h",[-1.42,-.015,.215],[-.695,.43,.12],[-.28,.02,0],.077,23,40],["a","Claude Code","\u6838\u9A8C\u7248\u672C","h",[-1.165,.623,-.12],[-.53,1.25,-.09],[-.28,.675,0],.077,24.5,52],["o","OpenCode","\u6838\u5BF9\u529F\u80FD","h",[-1.103,-.62,-.095],[.542,1.115,-.075],[-.28,-.625,0],.077,26,46],["u","\u4F60\u7684\u51B3\u5B9A","\u7B49\u5F85\u786E\u8BA4","t",[.866,.46,.154],[-.5,-.78,.13],[.3,0,0],.049,64,68],["j","TRAE","\u6574\u5408\u7ED3\u8BBA","u",[0,0,0],[0,0,0],[.856,0,0],.083,70,85],["f","\u8C03\u7814\u62A5\u544A","\u5F85\u6574\u5408","t",[1.106,-.386,-.11],[.422,-.985,-.11],[1.415,0,0],.061,87,90],["g","Grok Bot","\u4E91\u7AEF\u4E3B\u7BA1","t",[.93,0,.215],[.06,-.78,.18],[0,0,0],.151,0,0],["b","Grok Build","\u6574\u7406\u9009\u578B\u8868","g",[1.444,.511,-.1],[.53,-1.28,0],[0,0,0],.086,0,0],["v","\u4E91\u7535\u8111","\u9009\u578B\u8868 \xB7 B","g",[1.5,-.454,.025],[-.52,-1.29,.025],[0,0,0],.089,0,0]],Rc=["g","b","v"],Dn=n=>Rc.includes(n),rp={g:.509,b:.73,v:.78},ni={t:["\u8D44\u6599\u90FD\u5728\u8FD9\u53F0\u7535\u8111\u4E0A\uFF0C\u4EA4\u7ED9 Hermes \u6838\u5BF9\u3002\u4EF7\u683C\u3001\u7248\u672C\u3001\u529F\u80FD\u53EF\u4EE5\u5206\u5F00\u67E5\u3002","\u6838\u5BF9\u529F\u80FD\u3001\u4EF7\u683C\u548C\u7248\u672C","\u5BF9\u7167\u6765\u6E90\u4E0E\u53D1\u5E03\u65E5\u671F","\u786E\u8BA4\u6D4B\u8BD5\u7248\u662F\u5426\u5217\u5165\u4E3B\u8868"],h:["\u5148\u7EDF\u4E00\u5404\u4EA7\u54C1\u7684\u7248\u672C\u3001\u8BA1\u8D39\u5468\u671F\u548C\u529F\u80FD\u8303\u56F4\uFF0C\u518D\u6C47\u603B\u4E09\u5F20\u6838\u5BF9\u5355\u3002","\u590D\u6838\u4EF7\u683C\u4E0E\u529F\u80FD\u53E3\u5F84","\u4EF7\u683C\u6362\u7B97\u8868","\u7248\u672C\u6E05\u5355","\u529F\u80FD\u5DEE\u5F02\u8868"],c:["\u5C06\u5E74\u4ED8\u91D1\u989D\u9664\u4EE5 12\uFF0C\u4E0E\u6309\u6708\u62A5\u4EF7\u5206\u5217\uFF0C\u4FDD\u7559\u539F\u59CB\u8BA1\u8D39\u5468\u671F\u3002","\u7EDF\u4E00\u56DB\u6B3E\u5DE5\u5177\u7684\u4EF7\u683C\u53E3\u5F84","\u6708\u4ED8\u8BB0\u5F55","\u5E74\u4ED8\u6362\u7B97","\u4EF7\u683C\u6838\u5BF9\u5355"],a:["\u6838\u5BF9\u53D1\u5E03\u6E20\u9053\u3002\u6837\u4F8B\u4E2D\u7684 A\u3001B\u3001C \u4E3A\u6B63\u5F0F\u7248\uFF0CD \u4EC5\u63D0\u4F9B\u6D4B\u8BD5\u7248\u3002","\u6807\u51FA\u6D4B\u8BD5\u7248\u4E0E\u6B63\u5F0F\u7248","\u7248\u672C\u6807\u7B7E","\u53D1\u5E03\u65F6\u95F4","\u53D1\u5E03\u6E20\u9053"],o:["\u5206\u522B\u767B\u8BB0\u4EE3\u7801\u8865\u5168\u3001\u4ED3\u5E93\u95EE\u7B54\u548C\u672C\u5730\u8FD0\u884C\u652F\u6301\u3002\u672A\u6807\u660E\u7684\u80FD\u529B\u4FDD\u7559\u4E3A\u5F85\u6838\u5B9E\u3002","\u6838\u5BF9\u4E09\u7C7B\u529F\u80FD\u5DEE\u5F02","\u4EE3\u7801\u8865\u5168","\u4ED3\u5E93\u95EE\u7B54","\u672C\u5730\u8FD0\u884C"],u:["\u5019\u9009\u5DE5\u5177 D \u4ECD\u5728\u6D4B\u8BD5\u3002\u9009\u5B9A\u8303\u56F4\u540E\uFF0CTRAE \u5C06\u636E\u6B64\u6574\u7406\u62A5\u544A\u3002","\u51B3\u5B9A\u6D4B\u8BD5\u7248\u662F\u5426\u8FDB\u5165\u4E3B\u8868"],j:["\u6309\u4F60\u9009\u5B9A\u7684\u8303\u56F4\u6574\u5408\u4EF7\u683C\u3001\u529F\u80FD\u53CA\u6765\u6E90\uFF0C\u4FDD\u7559\u672A\u6838\u5B9E\u9879\u3002","\u5408\u5E76\u56DE\u62A5\u5E76\u4FDD\u7559\u53E3\u5F84\u8BF4\u660E"],f:["\u6C47\u603B\u6838\u5BF9\u8BB0\u5F55\u4E0E\u8C03\u7814\u8303\u56F4\uFF0C\u751F\u6210\u53EF\u56DE\u770B\u7684\u4EA4\u4ED8\u6458\u8981\u3002","\u4EA4\u4ED8\u8C03\u7814\u62A5\u544A"]},gt=["h","c","a","o"],Eu=[[0,"\u4EFB\u52A1\u62C6\u89E3"],[14,"\u534F\u4F5C\u5206\u5DE5"],[40,"\u5DE5\u4F5C\u5355\u56DE\u62A5"],[64,"\u4EBA\u5DE5\u51B3\u5B9A"],[76,"\u6574\u5408"],[90,"\u4EA4\u4ED8"]],sp=[0,4,8,14,23,24.5,26,27,28.5,30,36,40,42,46,48,52,54,58,60,64,68,70,85,87,90],Dr=["\u4EC5\u5217\u5165\u9644\u5F55","\u7EB3\u5165\u4E3B\u8868","\u4ECE\u62A5\u544A\u6392\u9664"],en=gy.map(([n,e,t,i,r,s,o,a,l,c])=>({id:n,name:e,sub:t,parent:i,start:l,end:c,orb:!["u","f"].includes(n),base:new G(...r),portrait:new G(...s),flat:new G(...o),size:a,pos:new G(...r),target:new G(...r),shift:new G,vel:new G,world:new G,a:1,off:bn()*6.28})),ye=Object.fromEntries(en.map(n=>[n.id,n])),Pc=(n,e)=>n===e||ye[n]?.parent===e||ye[e]?.parent===n,lo=[...gt.map(n=>[ye[n].parent,n,"both"]),["t","u","space"],["t","f","space"],["c","u","replay"],["a","u","replay"],["o","u","replay"],...Rc.map(n=>[ye[n].parent,n,"space"]),["u","j","replay"],["j","f","replay"]].map(([n,e,t])=>({from:n,to:e,mode:t})),Ic=[],Au=[];for(let n of[...gt,"g","b"]){let e=ye[n],t=[],i=[],r=e.parent==="t"?83:52,s=e.parent==="t"?.348:.246,o=(l,c)=>i.push([l,c]);for(let l=0;l<r;l++){let c=bn()*Math.PI*2,u=s*(.22+bn()*1.11),d=new G(Math.cos(c)*u,Math.sin(c)*u,(bn()-.5)*s*1.75);t.push({p:d,v:new G,base:d.clone(),world:new G,weight:l<3?1:.08+bn()**3*.76,record:l<3&&!Dn(n)?ni[n][2+l]:null,source:e,id:l})}for(let l=0;l<r;l++){let c=t.filter(u=>u!==t[l]).sort((u,d)=>u.p.distanceToSquared(t[l].p)-d.p.distanceToSquared(t[l].p));(l<3||l%9===0)&&o(null,t[l]);for(let u of c.slice(0,l%5?2:4))i.some(([d,f])=>d===u&&f===t[l])||o(t[l],u)}let a=new G;for(let l=0;l<65;l++){for(let c of t){c.v.addScaledVector(a.subVectors(c.base,c.p),.043);for(let u of t){if(c===u)continue;a.subVectors(c.p,u.p);let d=a.lengthSq()+.001;c.v.addScaledVector(a,12e-6/(d*Math.sqrt(d)))}}for(let[c,u]of i)if(c){a.subVectors(c.p,u.p);let d=(a.length()-.097)*.17;c.v.addScaledVector(a,-d),u.v.addScaledVector(a,d)}for(let c of t)c.p.add(c.v.multiplyScalar(.66)),c.p.clampLength(e.size*(c.record?1.81:1.27),s*1.59)}Ic.push({root:e,verts:t,edges:i})}for(let{root:n,verts:e}of Ic){let t=ye[n.parent];for(let i=0;i<8;i++){let r=e[Math.floor(bn()*e.length)];Au.push({root:n,parent:t,vert:r,arc:(bn()-.5)*.4,bias:bn(),phase:bn()})}}var op=Array.from({length:2400},()=>{let n=bn()*Math.PI*2,e=.37+bn()**.7*2.34;return{p:new G(Math.cos(n)*e,Math.sin(n)*e*.75,(bn()-.56)*2.23),world:new G,scale:bn(),alpha:bn()**2}});var ut={h:["A-01","\u6838\u5BF9\u56DB\u6B3E\u5DE5\u5177","\u4E09\u9879\u6838\u9A8C\u53EF\u4EE5\u5E76\u884C\u3002\u7531\u672C\u673A\u7684 Hermes \u7EDF\u4E00\u7248\u672C\u548C\u8BA1\u8D39\u53E3\u5F84\u3002","\u6536\u9F50\u4E09\u4EFD\u5B50\u5355\uFF0C\u6807\u660E\u7248\u672C\u5DEE\u5F02\u548C\u5F85\u6838\u5B9E\u9879\u3002","\u4E09\u4EFD\u6838\u9A8C\u5355\u5DF2\u6536\u9F50\u3002D \u53EA\u6709\u6D4B\u8BD5\u7248\uFF0C\u9700\u4F60\u51B3\u5B9A\u662F\u5426\u5217\u5165\u3002"],c:["A-02","\u590D\u7B97\u4EF7\u683C","\u6708\u4ED8\u548C\u5E74\u4ED8\u53E3\u5F84\u4E0D\u540C\uFF0C\u9700\u5355\u72EC\u6362\u7B97\u3002","\u5206\u522B\u5217\u51FA\u6708\u4ED8\u548C\u5E74\u4ED8\u6708\u5747\u4EF7\uFF0C\u65E0\u6B63\u5F0F\u62A5\u4EF7\u65F6\u7559\u7A7A\u3002","A \u5E74\u4ED8 192\uFF0C\u6708\u5747 16\u3002\u6708\u4ED8 20\uFF0CD \u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7\u3002"],a:["A-03","\u6838\u9A8C\u7248\u672C","D \u53EA\u6709\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u4E0D\u80FD\u6309\u6B63\u5F0F\u53D1\u884C\u63A8\u65AD\u3002","\u9010\u4E00\u6838\u5BF9\u53D1\u5E03\u6E20\u9053\uFF0C\u4FDD\u7559\u6D4B\u8BD5\u6807\u8BB0\u548C\u539F\u59CB\u8BB0\u5F55\u3002","A\u3001B\u3001C \u5DF2\u6B63\u5F0F\u53D1\u5E03\u3002D \u53EA\u5F00\u653E\u6D4B\u8BD5\u3002"],o:["A-04","\u6838\u5BF9\u529F\u80FD","\u5404\u5DE5\u5177\u652F\u6301\u7684\u529F\u80FD\u4E0D\u540C\uFF0C\u9700\u9010\u9879\u6BD4\u5BF9\u3002","\u5206\u522B\u6838\u5BF9\u4E09\u7C7B\u80FD\u529B\uFF0C\u672A\u8BF4\u660E\u7684\u9879\u76EE\u4E0D\u63A8\u65AD\u3002","A\u3001C \u652F\u6301\u4ED3\u5E93\u95EE\u7B54\uFF0CB \u652F\u6301\u672C\u5730\u8FD0\u884C\u3002"]},da=n=>n.start+4;function Lc(n,e){return e<n.start?"\u5F85\u6D3E\u53D1":e<da(n)?"\u5DF2\u63D0\u4EA4":e<n.end-4?"\u5DF2\u7B7E\u6536":e<n.end?"\u56DE\u62A5\u4E2D":"\u5DF2\u56DE\u62A5"}var ap=[[0,"TRAE \u62C6\u89E3\u4EFB\u52A1","\u8D44\u6599\u5728\u672C\u673A\uFF0C\u4EF7\u683C\u3001\u7248\u672C\u548C\u529F\u80FD\u53EF\u5206\u5F00\u6838\u5BF9\u3002","t"],[4,"TRAE \u6D3E\u7ED9 Hermes","\u4EA4\u7531\u672C\u5730\u4E3B\u7BA1\u7EDF\u4E00\u6838\u9A8C\u53E3\u5F84\u3002","h"],[8,"Hermes \u5DF2\u7B7E\u6536","\u62C6\u6210\u4E09\u4EFD\u5DE5\u4F5C\u5355\uFF0C\u5206\u522B\u6838\u5BF9\u3002","h"],[14,"Hermes \u62C6\u5206\u5DE5\u4F5C\u5355","\u4E09\u4EFD\u5B50\u5355\u5206\u522B\u6838\u5BF9\u4EF7\u683C\u3001\u7248\u672C\u548C\u529F\u80FD\u3002","h"],[23,"Codex \u590D\u7B97\u4EF7\u683C","\u6708\u4ED8\u548C\u5E74\u4ED8\u6708\u5747\u4EF7\u9700\u8981\u5206\u5217\u3002","c"],[24.5,"Claude Code \u6838\u9A8C\u7248\u672C","\u9010\u9879\u68C0\u67E5\u6B63\u5F0F\u53D1\u5E03\u4E0E\u6D4B\u8BD5\u9080\u8BF7\u3002","a"],[26,"OpenCode \u6838\u5BF9\u529F\u80FD","\u53EA\u8BB0\u5F55\u6709\u8BF4\u660E\u7684\u80FD\u529B\u3002","o"],[30,"\u4E09\u4EFD\u6838\u9A8C\u540C\u65F6\u8FDB\u884C","Hermes \u7B49\u5F85\u4E09\u540D\u6210\u5458\u56DE\u62A5\u3002","h"],[36,"Codex \u56DE\u62A5\u4EF7\u683C","\u5DE5\u5177 A \u6708\u4ED8 20\uFF0C\u5E74\u4ED8\u6298\u5408\u6BCF\u6708 16\u3002","c"],[42,"OpenCode \u56DE\u62A5\u529F\u80FD","A\u3001C \u652F\u6301\u4ED3\u5E93\u95EE\u7B54\uFF0CB \u652F\u6301\u672C\u5730\u8FD0\u884C\u3002","o"],[48,"Claude Code \u56DE\u62A5\u7248\u672C","\u5DE5\u5177 D \u53EA\u6709\u6D4B\u8BD5\u7248\u3002","a"],[54,"Hermes \u6C47\u603B\u4E09\u4EFD\u56DE\u62A5","\u8FD8\u5DEE\u4E00\u4E2A\u51B3\u5B9A\uFF0C\u6D4B\u8BD5\u7248\u7B97\u4E0D\u7B97\uFF1F","h"],[60,"TRAE \u8BF7\u4F60\u786E\u8BA4","\u662F\u5426\u5C06 D \u7EB3\u5165\u4E3B\u8868\uFF1F","u"]];function Dc(n){return ap.findLast(e=>n>=e[0])||ap[0]}var Uc=gt.flatMap(n=>{let e=ye[n];return[[e.parent,n,e.start,da(e),!1],[e.parent,n,e.end-4,e.end,!0]]});Uc.push(["t","u",60,64,!1],["t","u",68,74,!0],["t","f",78,90,!1]);function lp(n,e,t){return(t?cp:Uc).find(([r,s,o,a])=>n.from===r&&n.to===s&&e>=o&&e<a)}var cp=[...Uc.slice(0,8),["u","j",68,74,!1],["j","f",85,90,!1]];function hp(n,e,t){let i=(t?cp:Uc).find(([r,s,o,a,l])=>(l?r:s)===n&&e>=a-.65&&e<a+2);return i?Math.sin(Math.PI*Ft((e-i[3]+.65)/2.65)):0}function up(n,e,t,i,r,s,o="",a=1){let l=s?1-t:t,c=e(l),u=e(Je(l+.01)),d=Math.atan2(u.y-c.y,u.x-c.x),f=Math.min(1,Math.sin(t*Math.PI)*3.4);n.save(),n.globalAlpha=f*a,n.lineCap="round";let h=i?"0,0,0":"255,255,255";for(let m=0;m<17;m++){let v=e(Je(l+(s?1:-1)*m*.021)),g=e(Je(l+(s?1:-1)*(m+1)*.021));n.strokeStyle="rgba("+h+","+.85*(1-m/17)**2+")",n.lineWidth=r*(1+2*(1-m/17)),n.beginPath(),n.moveTo(v.x,v.y),n.lineTo(g.x,g.y),n.stroke()}if(n.translate(c.x,c.y),o&&s){n.globalAlpha*=Ft(t/.18)*Ft((1-t)/.17),n.scale(r,r),n.fillStyle=i?"#141414":"#ededed",n.beginPath(),n.roundRect(-66/2,-13,66,26,6),n.fill(),n.fillStyle=n.strokeStyle=i?"#fff":"#0c0c0c",n.font="600 13px Arial",n.textAlign="left",n.textBaseline="middle",n.fillText(o,-24,1),n.lineWidth=1.7,n.lineJoin="round",n.beginPath(),n.moveTo(12,0),n.lineTo(16,4),n.lineTo(24,-4),n.stroke(),n.restore();return}n.rotate(Math.atan2(Math.sin(d)*Math.sign(Math.cos(d)),Math.abs(Math.cos(d)))*.42),n.scale(r,r),n.shadowColor="rgba("+h+",.62)",n.shadowBlur=14,n.fillStyle=i?"#111":"#fff",n.beginPath(),n.roundRect(-13,-8.5,26,17,3),n.fill(),n.shadowBlur=0,n.strokeStyle=i?"#eee":"#151515",n.lineWidth=1.7,n.beginPath(),s?(n.moveTo(-4,-.2),n.lineTo(-1.1,3),n.lineTo(4.4,-3)):(n.moveTo(-7,-2.5),n.lineTo(7,-2.5),n.moveTo(-7,2),n.lineTo(2,2)),n.stroke(),n.restore()}function dp(n,e,t,i){return'<div class="receipts">'+[[n.start,ye[n.parent].name+" \u63D0\u4EA4"],[da(n),n.name+" \u7B7E\u6536"],[n.end,"\u56DE\u62A5\u7ED9 "+ye[n.parent].name]].map(([s,o])=>{let a=e>=s;return t("time-"+s,i(a?"check":"clock-3")+"<span>"+o+"</span><time>"+(a?pn(s):"\u7B49\u5F85\u4E2D")+"</time>","receipt",a?'title="\u56DE\u770B\u6B64\u523B"':"disabled")}).join("")+"</div>"}function fp({act:n,svg:e,status:t,now:i,isReady:r,hasDecision:s,state:o}){let a=document.querySelector("#desk"),l=document.querySelector("#proof"),c=new Map,u=!0,d=null,f=null,h=1,m=(_,C="")=>'<span class="anchor '+C+'" data-anchor="'+_+'"></span>',v=(_,C,I,B,U="")=>n(_,C+'<span class="worktext"><strong>'+I+"</strong><small>"+B+"</small></span>"+(U?"<em>"+U+"</em>":"")+e("chevron-right"),"workrow"),g=()=>'<i class="fileMark">'+e("file-text")+"</i>";function p(_){let C=ye[_],I=ye[C.parent],B=i()>=C.end,U,F,O;if(_==="h"){U="\u4E09\u4EFD\u6838\u9A8C\u5355";let V=gt.slice(1).filter(z=>i()>=ye[z].end).length;F=V===3?"\u5DF2\u6536\u9F50\u56DE\u62A5\u3002D \u53EA\u6709\u6D4B\u8BD5\u7248\uFF0C"+(s()?"\u4F60\u5DF2\u786E\u8BA4\u8C03\u7814\u8303\u56F4\u3002":"\u7B49\u5F85\u4F60\u786E\u8BA4\u8C03\u7814\u8303\u56F4\u3002"):"\u5DF2\u6536\u9F50 "+V+" \u4EFD\u56DE\u62A5\uFF0C\u4E09\u9879\u6838\u9A8C\u53EF\u5E76\u884C\u3002",O=gt.slice(1).map(z=>{let Y=ye[z];return v("focus-"+z,m(z,"worker"),Y.sub,Y.name+" \xB7 "+ut[z][0],t(Y))}).join("")}else if(_==="t")U="\u5206\u5DE5\u4E0E\u9A8C\u6536",F="\u539F\u59CB\u8D44\u6599\u5728\u672C\u673A\u3002\u7531 Hermes \u5E76\u884C\u6838\u9A8C\u4E09\u9879\u5185\u5BB9\uFF0C\u7EDF\u4E00\u8BA1\u8D39\u548C\u7248\u672C\u53E3\u5F84\u3002",O=v("focus-h",m("h","worker"),"\u4EA4\u7ED9 Hermes","\u672C\u673A\u6838\u9A8C \xB7 A-01",t(ye.h))+v("node-u",m("u","worker"),s()?Dr[o.answer]:"\u6D4B\u8BD5\u7248\u662F\u5426\u5217\u5165\uFF1F","\u7531\u4F60\u51B3\u5B9A\u4E3B\u8868\u8303\u56F4",t(ye.u))+v("report",m("f","worker"),"\u8C03\u7814\u62A5\u544A",r()?o.answer===1?"\u56DB\u6B3E\u5DE5\u5177\uFF0CD \u6807\u6CE8\u6D4B\u8BD5\u7248":"\u4E09\u6B3E\u6B63\u5F0F\u7248\uFF0C\u4FDD\u7559 D \u7684\u8BB0\u5F55":"\u786E\u8BA4\u8303\u56F4\u540E\u6574\u5408",r()?"\u5DF2\u4EA4\u4ED8":"\u5F85\u6574\u5408");else{U=ut[_][1],F=B?ut[_][4]:ut[_][3];let V={c:["A 20\u3000B 24\u3000C 18","\u5DE5\u5177 A \u5E74\u4ED8 192\uFF0C\u6708\u5747 16","\u5DE5\u5177 D \u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7"],a:["A\u3001B\u3001C \u6B63\u5F0F\u7248\uFF0CD \u6D4B\u8BD5\u7248","D \u7684\u6B63\u5F0F\u53D1\u5E03\u65E5\u671F\u5F85\u6838\u5B9E","D \u6765\u81EA\u6D4B\u8BD5\u9080\u8BF7\u9875"],o:["\u56DB\u6B3E\u5DE5\u5177\u5747\u652F\u6301","\u4EC5 A\u3001C \u5DF2\u786E\u8BA4","\u4EC5 B \u5DF2\u786E\u8BA4"]};O=ni[_].slice(2).map((z,Y)=>v(B?"record-"+_+"-"+Y:"link-h-"+_,g(),z,B?V[_][Y]:"\u7B49\u5F85\u6838\u9A8C\u56DE\u62A5")).join("")}return(I?n("focus-"+I.id,m(I.id,"boss")+"<span>"+(I.id==="t"?"\u4E0A\u7EA7":I.name)+"</span>","upstream"):"")+n("node-"+_,m(_,"target")+(_==="t"?"":"<strong>"+C.name+"</strong>")+"<small>"+(_==="t"?"\u7EDF\u7B79\u51B3\u7B56":(_==="h"?"\u672C\u5730\u4E3B\u7BA1":"\u6267\u884C\u6210\u5458")+" \xB7 "+ut[_][0])+"</small>","subject")+'<div class="docket"><h1>'+U+"</h1><p>"+F+'</p><div class="workrows">'+O+"</div>"+n(_==="t"?"node-t":"link-"+C.parent+"-"+_,e("route")+(_==="t"?"\u67E5\u770B\u5206\u5DE5\u7406\u7531":"\u67E5\u770B\u5DE5\u4F5C\u5355\u4EA4\u63A5")+e("arrow-up-right"),"handoff")+"</div>"}function A(){let _=o.trace,C=o.answer===1,I=_==="a",B={a:[C?"\u4E3A\u4EC0\u4E48\u4E3B\u8868\u6709 4 \u6B3E\u5DE5\u5177\uFF1F":"\u4E3A\u4EC0\u4E48\u53EA\u7EB3\u5165 3 \u6B3E\u6B63\u5F0F\u7248\uFF1F","D \u53EA\u6709\u6D4B\u8BD5\u7248","D \u6765\u81EA\u6D4B\u8BD5\u9080\u8BF7\u9875\uFF0C\u5C1A\u65E0\u6B63\u5F0F\u53D1\u5E03\u8BB0\u5F55\u3002",C?"\u7EB3\u5165 D\uFF0C\u4FDD\u7559\u6D4B\u8BD5\u6807\u8BB0":o.answer===2?"D \u4ECE\u62A5\u544A\u6392\u9664\uFF0C\u5DE5\u4F5C\u53F0\u4FDD\u7559\u8BB0\u5F55":"D \u79FB\u81F3\u9644\u5F55\uFF0C\u4FDD\u7559\u8BB0\u5F55",C?"4 \u6B3E\u5DE5\u5177":"3 \u6B3E\u6B63\u5F0F\u7248",0],c:["\u4E3A\u4EC0\u4E48 D \u6CA1\u6709\u6B63\u5F0F\u62A5\u4EF7\uFF1F","\u6CA1\u6709\u6B63\u5F0F\u62A5\u4EF7","\u4EC5\u6709\u6D4B\u8BD5\u540D\u989D\uFF0C\u4E0D\u80FD\u636E\u6B64\u63A8\u65AD\u6B63\u5F0F\u4EF7\u683C\u3002","\u6B63\u5F0F\u7248\u62A5\u4EF7\u53EA\u6BD4\u8F83 A\u3001B\u3001C\u3002","3 \u4EFD\u62A5\u4EF7",2],o:["\u54EA\u4E9B\u5DE5\u5177\u652F\u6301\u4ED3\u5E93\u95EE\u7B54\uFF1F","A\u3001C \u660E\u786E\u652F\u6301","B\u3001D \u7684\u8BF4\u660E\u6CA1\u6709\u786E\u8BA4\u8BE5\u529F\u80FD\uFF0C\u4FDD\u7559\u4E3A\u5F85\u6838\u5B9E\u3002","\u53EA\u6807\u660E\u6709\u6838\u9A8C\u8BB0\u5F55\u7684\u529F\u80FD\u3002","A \u548C C",1]}[_],[U,F,O,V,z,Y]=B,ge=[[_,ye[_].end,ye[_].name,F,O,"record-"+_+"-"+Y,"\u6253\u5F00\u539F\u59CB\u8BB0\u5F55"],["h",58,"Hermes","\u6536\u9F50\u4E09\u4EFD\u56DE\u62A5","\u4FDD\u7559\u6838\u9A8C\u5355 "+ut[_][0]+"\uFF0C\u6C47\u5165\u4E3B\u5355 A-01\u3002","link-h-"+_,"\u67E5\u770B\u5DE5\u4F5C\u5355"],...I?[["u",68,"\u4F60\u7684\u51B3\u5B9A",Dr[o.answer],C?"D \u53EF\u8FDB\u5165\u4E3B\u8868\uFF0C\u987B\u6CE8\u660E\u6D4B\u8BD5\u72B6\u6001\u3002":"\u53EA\u6BD4\u8F83\u6709\u6B63\u5F0F\u53D1\u5E03\u8BB0\u5F55\u7684\u5DE5\u5177\u3002","node-u","\u67E5\u770B\u786E\u8BA4\u8BB0\u5F55"]]:[],["t",85,"TRAE",I?"\u91C7\u7528\u4F60\u7684\u9009\u62E9":"\u6C47\u603B\u6838\u9A8C\u7ED3\u679C",V,"node-t","\u67E5\u770B\u9A8C\u6536\u8BB0\u5F55"],["f",90,"\u8C03\u7814\u62A5\u544A",z,I?C?"D \u5217\u5165\u4E3B\u8868\uFF0C\u6D4B\u8BD5\u671F\u4EF7\u683C\u5355\u5217\u3002":"\u4E3B\u8868\u4FDD\u7559 A\u3001B\u3001C\u3002D \u7684\u6750\u6599\u53EF\u4EE5\u968F\u65F6\u67E5\u9605\u3002":V,"backreport","\u56DE\u5230\u62A5\u544A"]];return{heading:U,stages:ge}}function M(){let{heading:_,stages:C}=A(),I=o.mark,[B,U,F,O,V,z,Y]=C[I];return'<div class="proofHead">'+n("backreport",e("arrow-left")+"\u8FD4\u56DE\u62A5\u544A","flat")+"<h1>"+_+'</h1></div><div class="chain">'+C.map(([ge,ve,Ce,Ge],ke)=>n("mark-"+ke,"<time>"+pn(ve)+"</time>"+m(ge,"stop")+"<span><strong>"+Ce+"</strong><small>"+Ge+"</small></span>","milestone",'aria-pressed="'+(I===ke)+'"')).join("")+'</div><div class="reading"><div class="quote"><strong>'+O+"</strong><p>"+V+"</p></div>"+n(z,Y+e("arrow-up-right"),"primary")+'</div><div class="traverse">'+n("move-prev",e("arrow-left"),"icon",'aria-label="\u4E0A\u4E00\u6761\u4F9D\u636E" '+(I?"":"disabled"))+"<span>"+(I+1)+" / "+C.length+"</span>"+n("move-next",e("arrow-right"),"icon",'aria-label="\u4E0B\u4E00\u6761\u4F9D\u636E" '+(I===C.length-1?"disabled":""))+"</div>"}function y(){let _=o.trace?"proof:"+o.trace+":"+o.mark:o.scope&&["t",...gt].includes(o.scope)?"desk:"+o.scope:"";if(d===_)return;let C=d?.startsWith("proof")&&_.startsWith("proof");if(!C&&(_||d)){f=d,h=0;for(let B of Object.values(ye))B.depart={x:B.x,y:B.y,r:B.r,a:B.a}}d=_,a.hidden=!_.startsWith("desk"),l.hidden=!_.startsWith("proof");let I=document.querySelector("#studio");if(I.classList.toggle("atdesk",!a.hidden),I.classList.toggle("tracing",!l.hidden),a.innerHTML=a.hidden?"":p(o.scope),l.innerHTML=l.hidden?"":M(),_&&!C){let B=a.hidden?l:a;B.classList.remove("ready"),B.offsetWidth,B.classList.add("ready")}_||(a.classList.remove("ready"),l.classList.remove("ready")),u=!0}function T(){if(u){u=!1,c.clear();for(let _ of document.querySelectorAll("[data-anchor]")){let C=_.getBoundingClientRect(),I=_.dataset.anchor,B=_.classList.contains("stop"),U=C.width/2*(B?I==="t"?.72:I==="h"?.65:I==="u"?.35:I==="f"?.42:.55:I==="u"?.53:I==="f"?.62:I==="t"?.76:1);C.width&&c.set(I,{x:C.x+C.width/2,y:C.y+C.height/2,r:U,dim:_.classList.contains("boss")?.62:1})}}}function S(_,C,I,B){let{cx:U,cy:F,D:O}=C;T(),_.id==="t"&&(h=B?1:Math.min(1,h+I/(d?.48:.43))),_.routeFade=1,_.edgeProgress=1;let V=c.get(_.id);if(h>=1){V&&(_.world.set(V.x-U,F-V.y,0),_.rr=V.r);return}let z=_.depart;if(!z||!Number.isFinite(z.x))return;let Y=1-(1-h)**2.25,ge=O/Math.max(.1*O,O-_.world.z),ve=V?.x??U+_.world.x*ge,Ce=V?.y??F-_.world.y*ge,Ge=V?.r??_.rr*ge,ke=(d||f)?.split(":")[1],se=_.id===ke,q=_.id==="t"&&!se,j=Math.sin(Math.PI*Y),Me=Math.min(1,Math.hypot(ve-z.x,Ce-z.y)/160),Se=Math.min(innerHeight*.24,182)*Me,W=q?Se*j:0,we=se?1:q?1-.42*j:1-.59*j,ue=ie(z.r,Ge,Y)*we,R=V?0:_.world.z*Y,J=1-R/O;_.world.set((ie(z.x,ve,Y)-U)*J,(F-ie(z.y,Ce,Y)+W)*J,R),_.rr=ue*J,!se&&!q&&(_.routeFade=1-Math.min(1,j*j*1.85)*Me,_.edgeProgress=Math.max(0,(Y-.55)/.45))}function b(_,C){if(!d)return C;let I=c.get(_.id);return I?I.dim:0}function L(){u=!0}l.addEventListener("scroll",L,{passive:!0});let w=new ResizeObserver(L);return w.observe(a),w.observe(l),{sync:y,invalidate:L,position:S,alpha:b,pathInfo:A,get travel(){return h},get on(){return!!d},get slots(){return c}}}var Nc='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok Bot</title><path d="M 21.675 8.364 C 22.181 9.711 22.401 11.160 22.318 12.596 C 22.240 13.947 21.893 15.281 21.305 16.500 C 19.286 20.674 14.707 23.000 10.145 22.167 C 9.064 21.970 8.015 21.599 7.049 21.073 C 6.010 20.506 5.070 19.758 4.283 18.874 C 3.438 17.927 2.772 16.824 2.325 15.636 C 1.819 14.289 1.599 12.840 1.682 11.404 C 1.760 10.053 2.107 8.719 2.695 7.500 C 4.714 3.326 9.293 1.000 13.855 1.833 C 14.936 2.030 15.985 2.401 16.951 2.927 C 17.990 3.494 18.930 4.242 19.717 5.126 C 20.562 6.073 21.228 7.177 21.675 8.364 Z M 12.012 6.137 L 12.309 6.139 L 12.599 6.198 L 12.871 6.314 L 13.114 6.485 L 13.310 6.706 L 13.490 6.943 L 13.665 7.183 L 13.838 7.423 L 14.010 7.666 L 14.178 7.911 L 14.344 8.157 L 14.509 8.405 L 14.670 8.653 L 14.830 8.903 L 14.986 9.155 L 15.124 9.418 L 15.206 9.703 L 15.222 9.998 L 15.171 10.290 L 15.052 10.562 L 14.872 10.797 L 14.641 10.982 L 14.374 11.108 L 14.083 11.168 L 13.787 11.160 L 13.500 11.086 L 13.235 10.954 L 13.003 10.767 L 12.817 10.537 L 12.659 10.287 L 12.497 10.037 L 12.334 9.790 L 12.170 9.542 L 12.003 9.296 L 11.837 9.051 L 11.667 8.807 L 11.495 8.565 L 11.322 8.323 L 11.148 8.084 L 10.978 7.839 L 10.869 7.565 L 10.839 7.271 L 10.890 6.979 L 11.016 6.712 L 11.209 6.486 L 11.449 6.312 L 11.721 6.195 Z M 16.385 4.055 L 16.653 4.082 L 16.911 4.159 L 17.157 4.272 L 17.386 4.412 L 17.600 4.576 L 17.793 4.764 L 17.972 4.967 L 18.144 5.175 L 18.313 5.386 L 18.475 5.601 L 18.633 5.818 L 18.787 6.041 L 18.934 6.267 L 19.077 6.495 L 19.214 6.728 L 19.347 6.963 L 19.474 7.200 L 19.594 7.441 L 19.685 7.696 L 19.736 7.960 L 19.734 8.229 L 19.659 8.486 L 19.488 8.692 L 19.239 8.788 L 18.971 8.769 L 18.720 8.673 L 18.494 8.528 L 18.293 8.347 L 18.119 8.141 L 17.972 7.915 L 17.846 7.677 L 17.716 7.442 L 17.582 7.206 L 17.442 6.976 L 17.298 6.748 L 17.150 6.523 L 16.997 6.300 L 16.838 6.083 L 16.676 5.868 L 16.508 5.655 L 16.336 5.449 L 16.158 5.245 L 16.001 5.026 L 15.884 4.783 L 15.837 4.519 L 15.911 4.264 L 16.121 4.101 Z"></path></svg>';var Fc='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Grok</title><path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"></path></svg>';var pp=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");var mp=n=>'<i class="rMark">'+(n==="b"?Fc:Nc)+"</i>",Cn=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>',Fi=(n,e,t="",i="")=>'<button type="button" class="'+t+'" data-r="'+n+'" '+i+">"+e+"</button>",gs=(n,e)=>Fi(n,e+Cn("arrow-right"),"rNext"),vs=(n,e)=>Fi(n,Cn("arrow-left")+e,"rLink"),gp=(n,e,t="text/plain")=>{let i=document.createElement("a"),r=URL.createObjectURL(new Blob(["\uFEFF",e],{type:t+";charset=utf-8"}));i.href=r,i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(r),3e3)},yy=[["A","\u6B63\u5F0F\u7248","20","\u4ED3\u5E93\u95EE\u7B54"],["B","\u6B63\u5F0F\u7248","24","\u672C\u5730\u8FD0\u884C"],["C","\u6B63\u5F0F\u7248","18","\u4ED3\u5E93\u95EE\u7B54"],["D","\u6D4B\u8BD5\u7248","\u65E0\u6B63\u5F0F\u62A5\u4EF7","\u4EE3\u7801\u8865\u5168"]];function vp({solo:n=!1,answer:e=()=>0,onExit:t,onLab:i,canRegister:r,onView:s=()=>{}}){let o=document.querySelector("#relay"),a=0,l="",c=null,u=0,d=null,f=[],h="",m="",v=0,g=new Set;function p(se,q){let j=setTimeout(()=>{g.delete(j),q()},se);g.add(j)}let A=()=>a>=1,M=()=>c===1?4:3,y=()=>yy.slice(0,M()),T=()=>a===3,S=se=>{let q=70920+se;return[Math.floor(q/3600)%24,Math.floor(q/60)%60,q%60].map(j=>String(j).padStart(2,"0")).join(":")},b=(se,q,j=!0)=>'<li class="'+(j?"":"rWaiting")+'">'+Cn(j?"check":"clock-3")+"<time>"+se+"</time><span>"+q+"</span></li>",L=()=>b("19:42:06","Grok Bot \u5DF2\u63A5\u6536 B")+(a>0?b("19:42:17","\u672C\u673A\u5DF2\u5173\u673A \xB7 \u6A21\u62DF"):"")+(a>1?b("19:42:25","Grok Build \u5728\u4E91\u7535\u8111\u6392\u7248"):"")+(a>2?b("19:42:39","\u9009\u578B\u8868\u5DF2\u4EA4\u4ED8"):""),w=se=>b(S(se.time),"\u4ECE\u624B\u673A\u63D0\u4EA4 "+se.id)+(se.step>0?b(S(se.time+1),"Grok Bot \u5DF2\u63A5\u6536"):"")+(se.step>1?b(S(se.time+3),"\u4E91\u7535\u8111\u751F\u6210\u6587\u6848"):"")+(se.step>2?b(S(se.time+5),"\u6587\u6848\u5DF2\u4EA4\u4ED8"):""),_=se=>["\u5DF2\u63D0\u4EA4","\u5DF2\u63A5\u6536","\u751F\u6210\u4E2D","\u5DF2\u4EA4\u4ED8"][se.step],C=()=>["\u5DF2\u63A5\u6536","\u7B49\u5F85\u4E91\u7AEF\u56DE\u62A5","\u6392\u7248\u4E2D","\u5DF2\u4EA4\u4ED8"][a],I=(se,q,j,Me,Se="")=>Fi(se,q+"<span><strong>"+j+"</strong><small>"+Me+"</small></span>"+(Se?"<em>"+Se+"</em>":"")+Cn("chevron-right"),"rCell");function B(){return'<div class="rTable"><table><caption>AI \u7F16\u7A0B\u5DE5\u5177\u9009\u578B\u8868</caption><thead><tr><th>\u5DE5\u5177</th><th>\u7248\u672C</th><th>\u6708\u4ED8</th><th>\u5DF2\u6838\u5B9E</th></tr></thead><tbody>'+y().map(se=>"<tr>"+se.map(q=>"<td>"+q+"</td>").join("")+"</tr>").join("")+"</tbody></table><small>\u793A\u4F8B\u62A5\u4EF7\uFF0C\u5E74\u4ED8\u6298\u7B97\u4EF7\u53E6\u8BA1\u3002"+(c===1?"D \u6CA1\u6709\u6B63\u5F0F\u62A5\u4EF7\u3002":c===2?"\u62A5\u544A\u53EA\u5305\u542B\u6B63\u5F0F\u7248\u3002":"D \u4E3A\u6D4B\u8BD5\u7248\uFF0C\u4FDD\u7559\u5728\u9644\u5F55\u3002")+"</small></div>"}let U=(se="g")=>se==="v"?Cn("monitor"):mp(se);function F(){let se=Fi("write",Cn("plus")+"\u65B0\u4EFB\u52A1","rAdd"),q=(W,we=se)=>'<div class="rHeader">'+W+we+"</div>",j='<p class="rMuted">\u4EA4\u4E92\u9884\u6F14 \xB7 \u65F6\u95F4\u3001\u56DE\u6267\u548C\u7ED3\u679C\u5747\u4E3A\u6837\u4F8B</p>',Me='<div class="rLead">'+mp("g")+"Grok Bot</div>",Se=f.find(W=>W.id===m);if(l==="write")return q(vs("home","\u5DE5\u4F5C\u533A"),'<span class="rMode">\u624B\u673A\u53D1\u8D77 \xB7 \u9884\u6F14</span>')+'<h1>\u65B0\u4EFB\u52A1</h1><p>\u4E3A\u7F16\u7A0B\u4F53\u9A8C\u8BFE\u5199\u4E00\u6761 30 \u5B57\u4EE5\u5185\u7684\u62DB\u52DF\u6587\u6848\u3002\u8F93\u5165\u4E00\u4E2A\u5E0C\u671B\u51FA\u73B0\u5728\u6587\u6848\u91CC\u7684\u8BCD\u3002</p><form id="brief"><div class="rComposer"><input required autocomplete="off" maxlength="10" aria-label="\u73B0\u573A\u5173\u952E\u8BCD" placeholder="\u8F93\u5165\u5173\u952E\u8BCD\uFF0C\u5982\u5357\u660C"><button type="submit" aria-label="\u63D0\u4EA4\u9884\u6F14\u4EFB\u52A1" '+(h.trim()?"":"disabled")+">"+Cn("arrow-up")+'</button></div></form><div class="rWords">'+["\u5357\u660C","\u5F00\u6E90","\u5468\u672B"].map(W=>Fi("word:"+W,W)).join("")+'</div><div class="rBottom"><p class="rMuted">\u72EC\u7ACB\u4EFB\u52A1\uFF0C\u65E0\u9700\u8BFB\u53D6\u672C\u673A\u6587\u4EF6\u3002\u7ED3\u679C\u7531\u672C\u9875\u6A21\u677F\u751F\u6210\uFF0C\u4E0D\u53D1\u9001\u5230\u5916\u90E8\u670D\u52A1\u3002</p></div>';if(l==="c"&&Se)return q(vs("home","\u5DE5\u4F5C\u533A"),d?'<span class="rMode">\u9884\u6F14</span>':se)+'<h1>\u4F53\u9A8C\u8BFE\u62DB\u52DF\u6587\u6848</h1><div class="rInfo">'+Se.id+" \xB7 \u624B\u673A\u53D1\u8D77 \xB7 "+_(Se)+"</div><p>\u5173\u952E\u8BCD\u300C"+pp(Se.word)+"\u300D \xB7 30 \u5B57\u4EE5\u5185</p>"+(Se.step===3?"<blockquote>"+pp(Se.text)+"</blockquote>"+Fi("saveC",Cn("file-text")+"\u4FDD\u5B58\u6587\u6848","rLink")+(r?.()?Fi("register","\u5C06\u8981\u6C42\u5E26\u5165\u672C\u673A\u8054\u8C03","rPlain"):""):'<p class="rRun">'+Cn("clock-3")+_(Se)+"</p>")+'<ol class="rLog">'+w(Se)+"</ol>"+j;if(l==="material")return q(vs("B","\u4EFB\u52A1 B"),'<span class="rMode">\u79FB\u4EA4\u526F\u672C \xB7 \u9884\u6F14</span>')+"<h1>\u4EA4\u7ED9\u4E91\u7AEF\u7684\u8D44\u6599</h1><p>\u4EC5\u5305\u542B\u4E0B\u5217\u6837\u4F8B\u5B57\u6BB5\uFF0C\u672A\u9644\u5E26\u672C\u673A\u6587\u4EF6\u3001\u8DEF\u5F84\u6216\u5BF9\u8BDD\u3002</p>"+B()+gs("B","\u8FD4\u56DE\u4EFB\u52A1 B");if(l==="file")return q(vs("B","\u4EFB\u52A1 B"))+'<h1>\u793E\u56E2\u9009\u578B\u8868</h1><div class="rInfo">B-1201 \xB7 19:42:39 \xB7 \u6837\u4F8B\u6587\u4EF6</div>'+B()+gs("saveB","\u4E0B\u8F7D CSV")+Fi("write","\u4ECE\u624B\u673A\u53E6\u8D77\u4E00\u9879\u4EFB\u52A1","rPlain");if(l==="B"){let W=T()?gs("file","\u6253\u5F00\u9009\u578B\u8868"):a===0?gs("off","\u6A21\u62DF\u672C\u673A\u5173\u673A"):'<p class="rRun">'+Cn("clock-3")+C()+"</p>";return q(vs("home","\u5DE5\u4F5C\u533A"))+'<h1>\u793E\u56E2\u9009\u578B\u8868</h1><div class="rInfo">B-1201 \xB7 \u7535\u8111\u53D1\u8D77 \xB7 '+C()+"</div><p>\u628A "+M()+" \u6B3E\u5DE5\u5177\u7684\u7248\u672C\u3001\u6708\u4ED8\u62A5\u4EF7\u4E0E\u529F\u80FD\u6574\u7406\u6210\u4E00\u9875\u9009\u578B\u8868\u3002</p>"+I("material",Cn("file-text"),"\u79FB\u4EA4\u8D44\u6599",M()+" \u6B3E\u5DE5\u5177 \xB7 \u67E5\u770B\u8303\u56F4")+'<ol class="rLog">'+L()+'</ol><div class="rBottom">'+W+j+"</div>"}if(l==="computer"||l==="worker"){let W=l==="computer";return q(vs("home","\u5DE5\u4F5C\u533A"))+"<h1>"+(W?"\u4E91\u7535\u8111":"Grok Build")+"</h1><p>"+(W?"\u627F\u8F7D\u9009\u578B\u8868\u4EFB\u52A1\u4E0E\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1\u3002":"\u8D1F\u8D23\u6574\u7406\u5DE5\u5177\u7248\u672C\u3001\u62A5\u4EF7\u548C\u529F\u80FD\u3002")+'</p><div class="rInfo">\u8D1F\u8D23\u4EBA\u3000Grok Bot</div>'+I("B",U("b"),"B-1201 \xB7 \u793E\u56E2\u9009\u578B\u8868","\u6765\u81EA\u7535\u8111",C())+(W?f.map(O).join(""):"")+'<ol class="rLog">'+L()+"</ol>"+j}return q(Me,se)+"<h1>\u4E91\u7AEF\u5DE5\u4F5C\u533A</h1><p>"+(A()?"\u672C\u673A\u5DF2\u5173\u673A\u3002\u624B\u673A\u53EF\u67E5\u770B\u4EA4\u4ED8\uFF0C\u4E5F\u80FD\u72EC\u7ACB\u53D1\u8D77\u4EFB\u52A1\u3002":"\u672C\u673A\u5728\u7EBF\u3002Grok Bot \u5DF2\u63A5\u6536\u793E\u56E2\u9009\u578B\u8868\u4EFB\u52A1\u3002")+"</p><h2>\u4EFB\u52A1</h2>"+f.map(O).join("")+I("B",Cn("file-text"),"\u793E\u56E2\u9009\u578B\u8868","B-1201 \xB7 \u6765\u81EA\u7535\u8111",C())+"<h2>\u6210\u5458\u4E0E\u73AF\u5883</h2>"+I("worker",U("b"),"Grok Build","\u6574\u7406\u9009\u578B\u8868")+I("computer",U("v"),"\u4E91\u7535\u8111","\u67E5\u770B\u6267\u884C\u8BB0\u5F55")+'<div class="rBottom">'+(a===0?gs("B","\u67E5\u770B\u4EFB\u52A1 B"):T()?gs("file","\u6253\u5F00\u9009\u578B\u8868"):gs("B","\u67E5\u770B\u8FDB\u5EA6"))+j+"</div>"}function O(se){return I("task:"+se.id,Cn("file-check-2"),"\u4F53\u9A8C\u8BFE\u62DB\u52DF\u6587\u6848",se.id+" \xB7 \u6765\u81EA\u624B\u673A",_(se))}let V=()=>a===0?"\u4EFB\u52A1 B \u5DF2\u7531\u4E91\u7AEF\u63A5\u6536":a===3?"\u672C\u673A\u5173\u673A\u540E\uFF0C\u4EA4\u4ED8\u5B8C\u6210":"\u672C\u673A\u5DF2\u5173\u673A\uFF0C\u4E91\u7AEF\u7EE7\u7EED",z=()=>l==="write"?"\u4ECE\u624B\u673A\u53D1\u8D77\u65B0\u4EFB\u52A1":l==="c"?"\u4ECE\u624B\u673A\u53D1\u8D77\u7684\u65B0\u4EFB\u52A1":V();function Y(se=!0){if(o.hidden)return;let q=o.querySelector(".rInner"),j=f.find(W=>W.id===m),Me=se?0:q.scrollTop;if(se||l!=="write"){q.innerHTML=F(),q.scrollTop=Me;let W=q.querySelector("input");W&&(W.value=h)}o.querySelector(".rHeading").textContent=z(),o.querySelector(".rSub").textContent=l==="write"?"\u65E0\u9700\u7535\u8111\u4E0A\u7684\u8D44\u6599\u6216\u4F1A\u8BDD\u3002":l==="c"&&j?j.id+" \xB7 "+_(j)+" \xB7 \u624B\u673A\u53D1\u8D77":a===0?"\u9009\u578B\u8D44\u6599\u5DF2\u968F\u4EFB\u52A1 B \u4EA4\u7ED9 Grok Bot\u3002":a===3?"\u540C\u4E00\u4EFD B-1201\uFF0C\u5728\u624B\u673A\u4E0A\u6253\u5F00\u9009\u578B\u8868\u3002":"\u672C\u5730\u5206\u652F\u5DF2\u505C\u6B62\uFF0C\u4EFB\u52A1 B \u4FDD\u7559\u539F\u7F16\u53F7\u3002",o.querySelector(".rStep").innerHTML=l==="c"&&j?b(S(j.time),"\u624B\u673A\u63D0\u4EA4")+b(S(j.time+1),"\u4E91\u7AEF\u63A5\u6536",j.step>=1)+b(S(j.time+5),"\u4EA4\u4ED8\u6587\u6848",j.step===3):b("19:42:06","\u63A5\u6536 B")+b("19:42:17","\u672C\u673A\u5173\u673A",a>=1)+b("19:42:39","\u4EA4\u4ED8 B",a===3),o.querySelector(".rDevice strong").textContent=A()?"\u672C\u673A\u5DF2\u5173\u673A":"\u672C\u673A\u5728\u7EBF";let Se=o.querySelector('[data-r="reset"]');Se.hidden=!a&&!f.length,s()}function ge(se="g"){l||(c=e()),l=se==="g"?"home":se==="b"?"worker":se==="v"?"computer":"B";let q=document.querySelector("#scene");q&&(q.inert=!0),o.hidden=!1,document.querySelector("#studio")?.classList.add("remote"),o.innerHTML='<div class="relayTop">'+(n?"<b>OPC / Studio</b>":vs("exit","\u534F\u4F5C\u7A7A\u95F4"))+"<div>"+Fi("reset",Cn("rotate-ccw")+"\u91CD\u6F14","rLink")+(i?Fi("lab","\u672C\u673A\u540E\u7AEF","rLink"):"")+'<span class="rMode">\u4EA4\u4E92\u9884\u6F14</span></div></div><div class="rIntro"><h1 class="rHeading"></h1><p class="rSub" aria-live="polite"></p></div><div class="rFoot"><div class="rDevice">'+Cn("monitor")+'<strong></strong><span>\u6A21\u62DF\u72B6\u6001</span></div><ol class="rStep"></ol></div><section class="handset" aria-label="\u624B\u673A\u7AEF\u9884\u6F14"><div class="rInner"></div></section>',Y()}function ve(se=!1){let q=document.querySelector("#scene");q&&(q.inert=!1),o.hidden=!0,o.replaceChildren(),document.querySelector("#studio")?.classList.remove("remote"),se&&(g.forEach(clearTimeout),g.clear(),h=m=l="",a=u=v=0,f=[],d=null),s()}function Ce(se){if(se){if(se==="exit"){ve(),t?.();return}if(se==="lab"){i?.();return}if(se==="register"&&r?.()){let q=f.find(j=>j.id===m);q&&i("\u4E3A\u7F16\u7A0B\u4F53\u9A8C\u8BFE\u5199\u4E00\u6761 30 \u5B57\u4EE5\u5185\u7684\u62DB\u52DF\u6587\u6848\uFF0C\u5305\u542B\u300C"+q.word+"\u300D\u3002");return}if(se==="reset"){ve(!0),ge();return}if(se==="off"){if(a!==0)return;a=1,Y(),p(1050,()=>{a=2,Y(!1)}),p(2900,()=>{a=3,Y(!1)});return}if(se==="saveB"){T()&&gp("B-1201-sample.csv",[["\u5DE5\u5177","\u7248\u672C","\u6708\u4ED8","\u5DF2\u6838\u5B9E"],...y()].map(q=>q.join(",")).join(`\r
`),"text/csv");return}if(se==="saveC"){let q=f.find(j=>j.id===m);q?.step===3&&gp(q.id+"-sample.txt",q.text);return}if(se.startsWith("word:")){let q=o.querySelector("input");q.value=h=se.slice(5),q.nextElementSibling.disabled=!1,q.focus();return}se.startsWith("task:")?(m=se.slice(5),l="c"):se==="write"&&d?(m=d.id,l="c"):l=se,Y(),l==="write"&&o.querySelector("input")?.focus({preventScroll:!0})}}o.addEventListener("click",se=>Ce(se.target.closest("[data-r]")?.dataset.r)),o.addEventListener("input",se=>{se.target.matches("#brief input")&&(h=se.target.value,se.target.nextElementSibling.disabled=!h.trim())}),o.addEventListener("submit",se=>{se.preventDefault();let q=h.trim();if(l!=="write"||d||!q)return;v=Math.max(v+7,a===0?9:a===3?43:20);let j={id:"C-"+String(++u).padStart(4,"0"),word:q,step:0,time:v,text:q+"\uFF0C\u6765\u4F53\u9A8C\u8BFE\u5199\u4E0B\u7B2C\u4E00\u884C\u4EE3\u7801\uFF01"};h="",f.unshift(j),d=j,m=j.id,l="c",Y(),[440,1250,2400].forEach((Me,Se)=>p(Me,()=>{j.step=Se+1,j.step===3&&(d=null),Y(!1)}))});function Ge(){l==="home"||l==="computer"||l==="worker"?Ce("B"):l==="B"?a===0?Ce("off"):T()&&Ce("file"):l==="material"?Ce("B"):l==="file"&&Ce("write")}function ke(){l==="home"?n||Ce("exit"):Ce(["file","material"].includes(l)?"B":"home")}return{open:ge,close:ve,advance:Ge,escape:ke,localOff:A,bState:C,get active(){return!o.hidden},get jobs(){return f.length}}}var Un=8.48,Wn=28.66,xs=8.49,Bi=20.82,mn={c:9,o:12.95,a:16.9},or=5.98,Bc=2.72,xp=4.36,Ru=6.36,Oc=n=>Ru+(ye[n].start-ye.c.start)*.2,$=(n,e,t)=>Ft((n-e)/(t-e)),Cu=[[0,0],[1.38,0],[Bc,4],[xp,8],[Ru,23],[7.76,30],[Un,32],[11.26,36],[12.94,40],[15.21,42],[16.89,46],[19.16,48],[20.84,52],[26.27,54],[28.42,58],[Wn,64]];function Pu(n){for(let e=1;e<Cu.length;e++){let[t,i]=Cu[e],[r,s]=Cu[e-1];if(n<=t)return ie(s,i,Je((n-r)/(t-r)))}return 64}var kc=[[0,"TRAE \u62C6\u89E3\u4EFB\u52A1","\u8D44\u6599\u5728\u672C\u673A\uFF0C\u7531 Hermes \u7EDF\u4E00\u6838\u9A8C\u53E3\u5F84\u3002"],[Bc,"TRAE \u6D3E\u7ED9 Hermes","A-01\u3000\xB7\u3000\u7B49\u5F85\u7B7E\u6536"],[xp,"Hermes \u5DF2\u7B7E\u6536","A-01\u3000\xB7\u3000\u6838\u5BF9\u56DB\u6B3E\u5DE5\u5177"],[5.06,"Hermes \u62C6\u5206\u5DE5\u4F5C\u5355","\u4EF7\u683C\u3001\u7248\u672C\u3001\u529F\u80FD\u53EF\u5E76\u884C\u6838\u9A8C"],[Ru,"Hermes \u5206\u53D1\u5DE5\u4F5C\u5355","\u4E09\u540D\u6210\u5458\u5206\u522B\u7B7E\u6536"],[7.76,"\u4E09\u4EFD\u5DE5\u4F5C\u5355\u5DF2\u7B7E\u6536","\u4EF7\u683C\u3001\u7248\u672C\u3001\u529F\u80FD\u540C\u65F6\u6838\u9A8C"],[9,"Codex \u590D\u7B97\u4EF7\u683C","\u5C06\u5DE5\u5177 A \u7684\u5E74\u4ED8\u91D1\u989D\u6362\u7B97\u4E3A\u6708\u5747\u4EF7"],[11.26,"Codex \u56DE\u62A5\u4EF7\u683C","A-02\u3000\xB7\u3000\u6708\u4ED8\u548C\u5E74\u4ED8\u6708\u5747\u4EF7\u5206\u522B\u5217\u793A"],[12.95,"OpenCode \u6838\u5BF9\u529F\u80FD","\u9010\u9879\u68C0\u67E5\u56DB\u6B3E\u5DE5\u5177\u516C\u5F00\u5217\u51FA\u7684\u529F\u80FD"],[15.21,"OpenCode \u56DE\u62A5\u529F\u80FD","A-04\u3000\xB7\u3000A\u3001C \u652F\u6301\u4ED3\u5E93\u95EE\u7B54\uFF0CB \u652F\u6301\u672C\u5730\u8FD0\u884C"],[16.9,"Claude Code \u6838\u9A8C\u7248\u672C","\u9010\u4E00\u6BD4\u5BF9\u53D1\u5E03\u6E20\u9053\u548C\u6D4B\u8BD5\u9080\u8BF7"],[19.16,"Claude Code \u56DE\u62A5\u7248\u672C","A-03\u3000\xB7\u3000D \u4EC5\u5F00\u653E\u6D4B\u8BD5\uFF0C\u5C1A\u672A\u6B63\u5F0F\u53D1\u5E03"],[20.85,"Hermes \u6536\u9F50\u4E09\u4EFD\u56DE\u62A5","\u4EF7\u683C\u3001\u7248\u672C\u548C\u529F\u80FD\u6309\u540C\u4E00\u6B3E\u5DE5\u5177\u5BF9\u9F50"],[22.82,"\u4E09\u4EFD\u56DE\u62A5\uFF0C\u4E00\u5F20\u5BF9\u7167\u8868","\u4E3B\u8868\u91C7\u7528\u6708\u4ED8\u62A5\u4EF7\uFF0C\u5E74\u4ED8\u6362\u7B97\u4FDD\u7559\u5728\u4EF7\u683C\u5355\u4E2D"],[24.32,"\u5DE5\u5177 D \u9700\u8981\u5355\u72EC\u786E\u8BA4","\u4EC5\u6709\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u7F3A\u5C11\u6B63\u5F0F\u62A5\u4EF7"],[26.27,"Hermes \u5C06\u5E95\u7A3F\u4EA4\u56DE TRAE","\u4E09\u4EFD\u6838\u9A8C\u8BB0\u5F55\u548C\u4E00\u4E2A\u5F85\u786E\u8BA4\u95EE\u9898"]],yp=n=>kc.findLastIndex(([e])=>n>=e),_y=n=>1-(1-Je(n))**3,Ur=n=>Math.sin(n*Math.PI),fa={c:0,a:-1,o:1},My=["h","a","o","c"];function _p(n,e,t,i,r,s,o){let a=n.time,l=n.frame={cx:e,cy:t,dist:i,unit:r,portrait:s,height:o,push:$(a,4.05,5.19),pan:$(a,2.08,3.32),back:$(a,7.1,Un),fan:$(a,5.02,5.69)},c=e*2;l.span=Math.min(c,o*1.94),l.card=s?Math.min(c*.395,o*.226):Math.min(l.span*.165,o*.268),l.mid=t+Math.min(o*.036,32),n.world=$(a,.8,2.02)*(.36+.64*l.back),n.focus=l.push*(1-l.back)}function Mp(n,e){let t=e.time,{cx:i,cy:r,dist:s,portrait:o,span:a,mid:l,pan:c,push:u,back:d,unit:f,height:h}=e.frame,m=i*2,v=o?m:a,g=(p,A,M,y,T)=>{let S=1-M/s;n.world.x=ie(n.world.x,(p-i)*S,T),n.world.y=ie(n.world.y,(r-A)*S,T),n.world.z=ie(n.world.z,M,T),n.rr=ie(n.rr,y*S,T)};if(n.id==="t"){let p=$(t,1.13,2.49),A=$(t,.4,1.18),M=ie(13,n.rr*(1+.32*(1-p)),A);n.world.set(e.x,e.y,0),n.rr=M;let y=o?.3-.028*u:.238+.073*u;g(i+v*y,l+(o?h*.165*u:-v*.041*u),-f*(.12+.78*u),M*(o?.81-.18*u:1-.34*u),c*(1-d)),n.appear=1}else if(n.id==="h"){let p=$(t,2.48,3.36);n.appear=$(t,2.48,3.09);let A=i+v*(o?-.285+.478*u:-.26+.313*u),M=l-(o?h*.068*u:0),y=o?m*(.085+.036*u):v*(.05+.031*u);g(A-v*.036*(1-p),M+f*.09*(1-p),f*(-1.1+1.3*p+u*.78),y*(.36+.64*p),1-d)}else if(n.id in fa){let p=fa[n.id],A=Oc(n.id),M=_y((t-A+.08)/.84);n.appear=$(t,A-.07,A+.5);let y=i+v*(o?-.35+.082*Math.abs(p):-.394+.057*Math.abs(p)),T=l+p*(o?h*.219:Math.min(v*.166,h*.249)),S=o?v*.057:v*.033;g(y-v*.036*(1-M),T+p*S*(1-M),f*(-1.34+M*(1.52+.4*p)),S*(.32+.68*M),1-d)}if(o&&d>0){let p=Ur(d)*(1-n.world.z/s);n.id==="t"&&(n.world.x-=m*.185*p),n.id==="o"&&(n.world.x+=m*.16*p,n.world.y-=h*.175*p)}}function bp(n){let e=n.time,{cx:t,cy:i,dist:r,portrait:s,span:o,mid:a,card:l,unit:c,height:u,fan:d}=n.frame,f=t*2,h=s?f:o,m=ye.h,v=ye.t,g=n.orders;g.length=0;function p(S,b,L,w,_,C,I,B,U,F=0){if(U<.002||_<1)return;let O=1-w/r,V=!n.selected||S===n.selected;g.push({id:S,x:b,y:L,z:w,width:_,wx:(b-t)*O,wy:(i-L)*O,ww:_*O,rx:C,ry:I,rz:B,alpha:V?U:U*.29,fold:F})}if(e<Bc||e>7.77)return;if(e<4.08){let S=$(e,Bc,4.08),b=Ur(S),L=$(e,2.74,3.2),w=$(e,3.73,4.08),_=ie(.04,.5,L)*(1-w)+w,C=ie(v.x,m.x,_)-.046*h*Math.sin((S-.5)*Math.PI)*b,I=ie(v.y,m.y,_)-Math.min(u*.064,l*.35)*b,B=l*(s?.96:1.1)*(.09+.91*L)*(1-.94*w);p("h",C,I,c*(.18+b*.86),B,-.48*(1-L)+.31*w-.065,1.02*(1-L)-.9*w+.08,.27*(1-L)+.035-.23*w,$(e,2.74,2.98)*(1-$(e,3.95,4.08)),.11*(1-L+w));return}let A=$(e,4.42,5.13),M=$(e,5.015,5.12),y=m.x-(m.r+l*.59)*A,T=m.y-l*.11*Ur(A);for(let S of My){let b=fa[S]||0,L=S==="h";if(L&&M>=1||!L&&!b&&M===0)continue;let w=$(e,5.02+(b===1?.072:0),5.62+(b===1?.072:0)),_=t+h*(s?-.144+.044*Math.abs(b):-.202+.051*Math.abs(b)),C=a+b*(s?Math.min(u*.159,l*.763):Math.min(u*.183,l*.748)),I=L?9:Oc(S),B=$(e,I,I+.8),U=Ur(B),F=ye[S],O=c*(1.05+.19*A+(b?-.29+.16*b*w:.075)),V=L?+(M<.5):b?$(e,5,5.16):+(M>=.5),z=l*(.12+.88*A)*(1-.065*Math.abs(b)*w)*(1-.93*B**1.56),Y=b?w:d,ge=ie(y,_,Y),ve=ie(T,C,Y);p(S,ie(ge,F.x,B)+l*.04*U,ie(ve,F.y,B)+l*(b*.21-.12)*U,ie(O,F.world.z+c*.08,B)+c*(.4+.19*b)*U,z,-.44*(1-A)-.08+b*.14*Y-.35*U,.98*(1-A)-.19+b*.04*Y-.54*U,-.14*(1-A)+b*.127*Y+b*.19*U,$(e,4.42,4.65)*V*(1-$(e,I+.65,I+.8)),.042*Ur(A)+.046*U)}}function Sp(n,e,t,i){let r=e.time,{card:s,portrait:o,back:a}=e.frame;if(r<2.44||a>.99)return;let l=ye.h,c=ye.t,u=(m,v,g,p)=>({x:ie(m.x,v.x,g),y:ie(m.y,v.y,g)+4*p*g*(1-g)});function d(m,v,g,p,A){if(g<.01)return;let M=n.createLinearGradient(m.x,m.y,v.x,v.y);M.addColorStop(0,t(.2*g)),M.addColorStop(.46,t(.88*g)),M.addColorStop(1,t(.3*g)),n.strokeStyle=M,n.lineWidth=1.1,n.beginPath();for(let y=0;y<A;y++)n.moveTo(m.x,m.y),n.quadraticCurveTo((m.x+v.x)/2,(m.y+v.y)/2+p*2+s*.053*(y-(A-1)/2),v.x,v.y);n.stroke()}n.save();let f=-Math.min(s*.34,e.frame.height*.064),h=$(r,2.68,3.28)*(1-a);if(d(c,l,h*(1-.65*$(r,4.33,4.96)),f,1),r>=3.97&&r<4.44){let m=$(r,3.97,4.44),v=u(l,c,m,f);i(n,v.x,v.y,22,.95),n.lineWidth=2;for(let g=0;g<15;g++){let p=Math.max(0,m-.013*g),A=u(l,c,p,f),M=u(l,c,Math.max(0,p-.014),f);n.strokeStyle=t(1-g/15),n.beginPath(),n.moveTo(A.x,A.y),n.lineTo(M.x,M.y),n.stroke()}}for(let m of e.orders){let v=r<4.08?c:l,g=m.id==="h"?0:fa[m.id],p=m.id==="h"?$(r,4.42,4.95):$(r,5.02,5.63);d(v,m,.49*m.alpha*p,s*g*.17,3);let A=r<4.08?r-2.7:r-4.42,M=r<4.08?1-$(r,3.46,3.95):.72;for(let y=0;y<(o?68:154);y++){let T=(y*.618033989+A*(.64+.18*Math.cos(y*.41)))%1,S=Ur(T)*s*(.027+.1*(y*37%71/71)),b=u(v,m,T,s*g*.17),L=(.16+.68*(y*29%37)/37)*Ur(T)*M*m.alpha;n.fillStyle=t(L);let w=.58+y%13/11;n.fillRect(b.x+S*.4*Math.cos(y*3.1+A*3),b.y+S*Math.sin(y*6.72+A*4),w,w)}}for(let m of gt.slice(1)){let v=ye[m],g=Oc(m);d(l,v,(1-a)*$(r,g,g+.67),s*.17*fa[m],1)}n.restore()}function wp(n,e,t){for(let i of gt){let r=ye[i],s=i==="h"?4.015:Oc(i)+.73,o=$(e.time,s,s+.6);if(o<=0||o>=1)continue;let a=r.r*(1+o*.48);n.beginPath(),n.arc(r.x,r.y,a,0,Math.PI*2),n.strokeStyle=t(Ur(o)*.55*r.a),n.lineWidth=1.2,n.stroke()}}var Tp='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 52 24" xmlns="http://www.w3.org/2000/svg"><title>Hermes Agent</title><path d="M50.162 4.173c-.43-1.122-.852-2.286-1.54-3.216-.394-.535-1.08-.769-1.607-.313-.726.627-.218 1.8.262 2.449 1.394 1.88 3.44 3.138 3.323 5.599-.062 1.284-1.18 2.022-2.353 2.141-1.12.113-2.154-.162-3.1-.826a.28.28 0 01-.119-.23c.001-1.876.004-2.981.008-3.314 0-.039.006-.07.02-.093a.116.116 0 01.21.02c.238.707.456 1.325.654 1.856.331.89.945 2.393 2.164 2.184.704-.12.928-.736.865-1.386-.166-1.724-1.776-2.9-2.804-4.066-.472-.534-.957-1.242-1.09-1.949-.09-.478-.089-.885.004-1.22C45.389.616 46.598.007 47.809 0a3.947 3.947 0 012.478.836c.04.03.07.075.08.125.03.125.038.293.025.505-.04.62-.053 1.462-.04 2.525a.56.56 0 01-.028.177.086.086 0 01-.13.046.086.086 0 01-.032-.041zM5.581 4.703c.392 0 .851 0 1.38-.002A.04.04 0 007 4.663c.02-1.05.005-2.016-.047-2.9C6.904.928 6.72.611 5.937.388c-.07-.02-.105-.072-.11-.146A.095.095 0 015.923.14l4.127.001c.02 0 .038.006.054.017.016.01.028.025.035.043a.134.134 0 01-.006.122c-.016.027-.05.048-.103.065a4.257 4.257 0 00-.428.15c-.612.3-.613 1.272-.616 1.853-.01 1.65-.013 3.487-.009 5.512.002.667.035 1.211.101 1.632.075.48.336.753.786.88a.944.944 0 01.261.104.09.09 0 01.002.144.09.09 0 01-.052.018c-2.354.001-3.734.002-4.14 0a.14.14 0 01-.056-.01.103.103 0 01.018-.191c.365-.108.666-.194.849-.513.118-.208.185-.466.2-.776a50.35 50.35 0 00.047-4.045.03.03 0 00-.009-.02.028.028 0 00-.019-.007 88.384 88.384 0 00-1.384-.007c-.71 0-1.171.002-1.383.007a.028.028 0 00-.02.007.03.03 0 00-.009.02 50.35 50.35 0 00.047 4.045c.016.31.083.568.201.776.183.32.484.405.85.513a.103.103 0 01.017.19.14.14 0 01-.057.012l-4.14-.001a.09.09 0 01-.05-.162.944.944 0 01.262-.105c.45-.126.71-.4.786-.879.065-.421.1-.965.1-1.632.005-2.025.002-3.862-.008-5.512C2.174 1.81 2.173.838 1.56.538a4.256 4.256 0 00-.429-.15C1.08.371 1.045.35 1.03.323A.134.134 0 011.024.2a.094.094 0 01.035-.043.097.097 0 01.054-.017H5.24a.096.096 0 01.096.101c-.006.074-.04.126-.11.146-.783.223-.967.54-1.016 1.375-.053.884-.068 1.85-.047 2.9a.04.04 0 00.039.038c.528.002.988.002 1.38.002zM33.133 1.32a.04.04 0 00-.07.01 4064.354 4064.354 0 00-2.405 9.177.363.363 0 01-.056.142.108.108 0 01-.183-.045l-2.546-9.19a.037.037 0 00-.04-.024.037.037 0 00-.031.034c.007 2.036.01 3.607.007 4.713-.001.855.049 1.622.15 2.304.114.785.324 1.546.974 2.064a.093.093 0 01.017.127.094.094 0 01-.036.03.237.237 0 01-.098.017c-1.207.005-2.038.005-2.491-.002a.105.105 0 01-.053-.01.112.112 0 01-.045-.147.114.114 0 01.037-.043c.594-.414.813-.984.934-1.663a14.95 14.95 0 00.194-1.916c.002-.042.01-1.32.026-3.832a11.793 11.793 0 00-.114-1.69c-.043-.309-.159-.552-.347-.73-.16-.15-.677-.229-.731-.35a.108.108 0 01.007-.104.108.108 0 01.091-.05L29.546.14a.152.152 0 01.147.113c.95 3.497 1.478 5.445 1.585 5.842.01.037.024.062.042.076a.036.036 0 00.05-.004.036.036 0 00.008-.016L32.932.233a.123.123 0 01.119-.092C34.76.14 35.8.14 36.174.144a.13.13 0 01.093.04c.013.015.023.031.028.05a.107.107 0 01-.024.103.103.103 0 01-.046.028c-.543.16-.926.293-1.019.94-.066.47-.1.984-.102 1.544-.006 1.909-.004 3.811.005 5.707.004.5.038 1.188.356 1.562.177.207.44.274.751.373a.092.092 0 01.059.114.09.09 0 01-.025.039c-.041.037-.106.05-.194.04l-.134-.001c-1.308 0-2.601-.002-3.881-.003a.081.081 0 01-.08-.066.081.081 0 010-.037l.012-.04a.104.104 0 01.086-.076c.622-.09.957-.5 1.005-1.226.05-.743.075-1.26.077-1.549.01-2.01.01-4.12-.001-6.332 0-.016-.002-.028-.007-.034zM39.916 10.188a.078.078 0 00.049.072c.009.004.02.006.03.005 1.933-.01 2.83-2.372 3.322-3.882a.106.106 0 01.067-.068.103.103 0 01.093.015c.038.029.057.083.057.162-.005.452-.007 1.815-.005 4.09a.098.098 0 01-.099.099h-6.542a.147.147 0 01-.078-.019.098.098 0 01-.045-.096.095.095 0 01.07-.079c.711-.197.966-.416 1.05-1.2.053-.5.079-.962.077-1.383a566.528 566.528 0 01-.001-4.892c.002-.643-.041-1.23-.13-1.762-.102-.614-.505-.725-1.007-.892-.028-.01-.045-.034-.05-.075a.115.115 0 01.115-.133h6.531a.104.104 0 01.104.104c.005 1.458.06 3.461-.03 3.579a.107.107 0 01-.187-.029C42.741 2.282 41.875.544 39.982.57a.067.067 0 00-.066.067v4.216c0 .019.007.037.02.05.012.014.03.023.047.024 1.193.096 1.57-1.27 1.908-2.131a.094.094 0 01.078-.058.093.093 0 01.087.042c.02.033.03.067.03.102 0 2.833.001 4.28.002 4.343 0 .136-.01.227-.027.272a.09.09 0 01-.167.001c-.36-.883-.734-2.22-1.906-2.136a.076.076 0 00-.072.076v4.751zM13.79 10.19a.078.078 0 00.022.056.078.078 0 00.056.022c1.933-.011 2.832-2.373 3.324-3.883a.106.106 0 01.066-.068.103.103 0 01.093.015c.039.029.058.083.057.162-.005.452-.007 1.815-.006 4.09a.099.099 0 01-.098.099l-6.543-.001a.147.147 0 01-.077-.019.098.098 0 01-.046-.096.096.096 0 01.07-.079c.712-.197.967-.416 1.05-1.2.055-.5.08-.962.078-1.383a551 551 0 010-4.892c.002-.643-.04-1.23-.13-1.762-.1-.614-.504-.725-1.006-.892-.027-.009-.044-.034-.05-.075a.113.113 0 01.027-.093.117.117 0 01.088-.04c3.91 0 6.087 0 6.531.002a.104.104 0 01.103.105c.006 1.457.061 3.46-.03 3.577a.107.107 0 01-.186-.028C16.617 2.284 15.75.546 13.859.57a.067.067 0 00-.068.067v4.217c0 .018.007.036.02.05.012.014.03.022.048.023 1.192.096 1.57-1.27 1.908-2.131a.093.093 0 01.078-.058.093.093 0 01.087.043c.02.032.03.066.03.1v4.344a.869.869 0 01-.027.272.09.09 0 01-.166.001c-.361-.882-.735-2.22-1.907-2.136a.076.076 0 00-.072.076v4.752zM22.686 5.263a.04.04 0 00-.032.039c0 .01.003.018.009.025a.04.04 0 00.023.013l2.34.266a.107.107 0 01.095.105 2951.53 2951.53 0 000 5.155c0 .09-.016.159-.049.205a.079.079 0 01-.072.032.079.079 0 01-.064-.047c-.413-1.011-.847-2.064-1.303-3.159a11.316 11.316 0 00-.962-1.835 1.689 1.689 0 00-.917-.707.077.077 0 00-.07.01.08.08 0 00-.033.062 47.52 47.52 0 00.05 3.748c.017.313.084.571.2.775.193.34.466.401.875.54a.09.09 0 01.06.073.089.089 0 01-.041.086.171.171 0 01-.088.03c-.55.006-1.928.006-4.132 0a.094.094 0 01-.028-.182c.544-.175.956-.336 1.036-.991.069-.567.103-1.074.103-1.521V2.767c0-.5-.043-1.009-.13-1.526-.101-.6-.476-.695-.977-.871-.045-.016-.072-.043-.08-.082a.105.105 0 01.022-.093.115.115 0 01.09-.042c1.717-.006 2.818-.006 3.3 0 1.533.02 3.578.727 3.542 2.628-.029 1.521-1.412 2.347-2.767 2.482zM21.642.4v4.726c0 .004.001.008.004.01a.014.014 0 00.01.004h.005c.229 0 .455-.056.666-.164.21-.109.403-.268.564-.469.162-.2.29-.439.377-.701.087-.263.133-.544.133-.828v-.43c0-.573-.184-1.123-.51-1.529-.326-.405-.768-.633-1.23-.633h-.005a.014.014 0 00-.01.004.014.014 0 00-.004.01zM11.59 18.503a.096.096 0 01-.007-.049.1.1 0 01.018-.046.108.108 0 01.09-.045 199.34 199.34 0 013.006-.005.104.104 0 01.103.104v4.65a.165.165 0 01-.078.14c-.91.546-1.9.793-2.97.741-1.002-.05-1.794-.464-2.376-1.245-.989-1.326-1.184-3.086-1.11-4.842.083-1.945.936-4.509 3.225-4.743 1.119-.113 2.185.11 3.08.883a.14.14 0 01.049.117l-.012 3.223a.163.163 0 01-.044.102.086.086 0 01-.121.01.083.083 0 01-.024-.038 43.48 43.48 0 00-.723-1.908c-.253-.63-.635-1.442-1.198-1.835-.966-.674-1.638.617-1.828 1.341a9.616 9.616 0 00-.295 1.626c-.1 1.19-.098 2.336.005 3.44.117 1.245.692 4.405 2.657 3.183.086-.053.13-.178.13-.377.008-1.423.003-2.345-.016-2.765-.044-1.026-.443-1.416-1.438-1.575a.186.186 0 01-.068-.032.126.126 0 01-.056-.055zM1.697 23.745c.002-.803 0-1.655-.006-2.554-.003-.488.033-.896.109-1.224l1.199-5.19c.097-.42.18-1.061-.369-1.194a8.523 8.523 0 01-.338-.1.099.099 0 01-.035-.171.1.1 0 01.066-.024H5.13a.128.128 0 01.124.097L7.722 23.73a.08.08 0 01-.077.098h-3.98a.073.073 0 01-.072-.057l-.008-.034a.076.076 0 01.01-.061.078.078 0 01.054-.034c.265-.042.604-.068.83-.158 1.036-.418.719-1.686.519-2.553a.09.09 0 00-.113-.069.091.091 0 00-.042.025L1.9 23.83a.118.118 0 01-.202-.084zm.426-3.308a.056.056 0 00.03.062.054.054 0 00.024.005l2.658-.009a.055.055 0 00.053-.068L3.54 14.766a.056.056 0 00-.09-.032.056.056 0 00-.019.032l-1.308 5.67zM18.714 23.331a.077.077 0 00.049.072c.01.004.02.005.03.005 1.933-.01 2.831-2.372 3.323-3.88a.105.105 0 01.16-.054c.038.03.057.083.056.162-.005.453-.007 1.816-.006 4.09a.099.099 0 01-.06.091.099.099 0 01-.038.008c-3.922 0-6.103 0-6.542-.002a.147.147 0 01-.077-.018.098.098 0 01-.046-.096.095.095 0 01.07-.079c.712-.198.966-.416 1.05-1.2.054-.5.08-.962.078-1.384a543.203 543.203 0 010-4.89c.002-.643-.04-1.23-.13-1.762-.102-.614-.504-.725-1.006-.893-.027-.008-.044-.033-.05-.075a.115.115 0 01.067-.122.118.118 0 01.048-.01h6.531a.104.104 0 01.103.105c.005 1.458.06 3.461-.031 3.579a.107.107 0 01-.186-.029c-.566-1.523-1.432-3.26-3.324-3.236a.068.068 0 00-.066.068l-.002 4.215c0 .019.007.037.02.05.012.014.03.023.048.024 1.192.096 1.57-1.268 1.907-2.13a.092.092 0 01.128-.05c.015.008.028.02.038.034.02.033.03.067.03.101v4.343c0 .136-.009.227-.027.272a.09.09 0 01-.166 0c-.36-.882-.734-2.219-1.906-2.135a.077.077 0 00-.072.076v4.75zM25.05 16.292a.03.03 0 00-.039.013.031.031 0 00-.004.014c-.001 1.276.001 2.466.008 3.572.004.576.07 1.102.124 1.612.082.772.293 1.695 1.008 2.132a.091.091 0 01.045.076.092.092 0 01-.04.08.29.29 0 01-.162.037c-1.39.002-2.205 0-2.444-.005a.169.169 0 01-.107-.045.076.076 0 01.01-.124c1.102-.665 1.115-2.39 1.136-3.52a98.678 98.678 0 00-.006-4.89 4.838 4.838 0 00-.124-.99c-.101-.43-.472-.622-.917-.725-.025-.006-.055-.033-.09-.083a.101.101 0 01.082-.158h1.967a.203.203 0 01.173.095 4892.19 4892.19 0 003.92 6.355c.021.034.05.061.088.082a.05.05 0 00.047 0 .045.045 0 00.023-.04c.001-1.5-.009-2.65-.029-3.451-.026-1.034.006-2.295-1.084-2.811a.12.12 0 01-.065-.135.12.12 0 01.117-.094h2.504a.122.122 0 01.058.228c-.673.362-.87.915-.993 1.67-.068.419-.106 1.139-.115 2.16a399.89 399.89 0 00-.008 6.37.1.1 0 01-.067.095.366.366 0 01-.364-.056.087.087 0 01-.022-.023l-4.572-7.393a.133.133 0 00-.059-.048zM35.676 13.294c2.148 0 3.327.001 3.535.004a.081.081 0 01.056.025.08.08 0 01.023.057c-.003 1.06-.003 2.496-.001 4.306 0 .105-.012.178-.037.217a.09.09 0 01-.086.04.086.086 0 01-.072-.06c-.213-.676-.421-1.325-.623-1.948-.268-.833-.768-2.017-1.67-2.295a.113.113 0 00-.1.017.113.113 0 00-.047.091l-.001 7.172c0 .544.034 1.086.105 1.627.046.355.208.635.486.84.158.116.406.167.566.264a.094.094 0 01-.045.173c-.049.001-.745.002-2.09.002-1.343 0-2.04 0-2.088-.002a.094.094 0 01-.044-.173c.16-.097.408-.148.565-.264.279-.205.44-.485.486-.84.071-.54.106-1.083.106-1.627l-.003-7.172a.115.115 0 00-.146-.108c-.903.278-1.403 1.462-1.671 2.295-.201.623-.409 1.272-.623 1.948a.086.086 0 01-.072.06.09.09 0 01-.085-.04c-.025-.04-.037-.111-.037-.216.002-1.81.001-3.246-.002-4.307a.081.081 0 01.05-.075.08.08 0 01.03-.007 650.75 650.75 0 013.535-.004z"></path></svg>';var Ep='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Codex</title><path clip-rule="evenodd" d="M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"></path></svg>';var Ap='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>Claude Code</title><path clip-rule="evenodd" d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"></path></svg>';var Cp='<svg fill="currentColor" fill-rule="evenodd" height="1em" style="flex:none;line-height:1" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg"><title>opencode</title><path d="M16 6H8v12h8V6zm4 16H4V2h16v20z"></path></svg>';var Rp={h:[Tp,.78],c:[Ep,.52],a:[Ap,.58],o:[Cp,.59],g:[Nc,.55],b:[Fc,.53]},Iu=new Map;function ii(n){if(!Object.hasOwn(Rp,n))return null;if(Iu.has(n))return Iu.get(n);let[e,t]=Rp[n],i=new DOMParser().parseFromString(e,"image/svg+xml"),[r,s,o,a]=i.documentElement.getAttribute("viewBox").split(/\s+/).map(Number);if(!(o>0&&a>0))throw Error("Invalid logo bounds");let l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d"),u=l.width*t/o;c.translate(l.width/2,l.height/2),c.scale(u,u),c.translate(-r-o/2,-s-a/2),c.fillStyle="#fff";for(let d of i.querySelectorAll("path"))c.fill(new Path2D(d.getAttribute("d")),"evenodd");return Iu.set(n,l),l}var co={c:{sheet:"\u4EF7\u683C\u6838\u9A8C\u8868",fact:"\u5E74\u4ED8\u6708\u5747 16",detail:"\u6708\u4ED8 20\u3000\xB7\u3000\u5E74\u4ED8 192",key:"\u6708\u4ED8\u62A5\u4EF7",cells:["20","24","18","\u6682\u65E0\u62A5\u4EF7"]},o:{sheet:"\u529F\u80FD\u5BF9\u7167\u8868",fact:"\u6838\u5BF9 12 \u9879",detail:"4 \u6B3E\u5DE5\u5177\u3000\xB7\u30003 \u9879\u529F\u80FD",key:"\u529F\u80FD\u6458\u5F55",cells:["\u4ED3\u5E93\u95EE\u7B54","\u672C\u5730\u8FD0\u884C","\u4ED3\u5E93\u95EE\u7B54","\u4EE3\u7801\u8865\u5168"]},a:{sheet:"\u7248\u672C\u6838\u9A8C\u8868",fact:"D \u4EC5\u9650\u6D4B\u8BD5",detail:"3 \u6B3E\u6B63\u5F0F\u7248\u3000\xB7\u30001 \u4EFD\u9080\u8BF7",key:"\u53D1\u5E03\u72B6\u6001",cells:["\u6B63\u5F0F\u7248","\u6B63\u5F0F\u7248","\u6B63\u5F0F\u7248","\u6D4B\u8BD5\u7248"]},h:{sheet:"\u8C03\u7814\u5E95\u7A3F",fact:"3 \u4EFD\u56DE\u62A5",detail:"1 \u9879\u5F85\u786E\u8BA4\u3000\xB7\u3000\u6D4B\u8BD5\u7248 D"}},ma=["c","a","o"],Ey=' "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif';function ga(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d");return i.textBaseline="middle",i}function zc(n,e=0){let{width:t,height:i}=n.canvas,r=n.createLinearGradient(0,0,t,i);["#fafafa","#e9e9e9","#fff","#e2e2e2"].forEach((s,o)=>r.addColorStop(o/3,s)),n.fillStyle=r,n.beginPath(),n.roundRect(0,0,t,i,e),n.clip(),n.fill()}function Xn(n,e,t,i,r,s=500,o="#181818",a="left"){n.fillStyle=o,n.textAlign=a,n.font=s+" "+r+"px"+Ey,n.fillText(e,t,i)}function pa(n,e,t,i,r="#bdbdbd"){n.fillStyle=r,n.fillRect(e,t,i,2)}function Pp(n,e,t,i,r){n.fillStyle="#151515",n.beginPath(),n.arc(t,i,r/2,0,Math.PI*2),n.fill(),n.drawImage(ii(e),t-r/2,i-r/2,r,r)}function Ip(n,e,t){n.lineCap=n.lineJoin="round",n.strokeStyle="#202020",n.lineWidth=9,n.beginPath(),n.moveTo(e-25,t-1),n.lineTo(e-6,t+18),n.lineTo(e+27,t-18),n.stroke()}function Ay(n){let e=ga(1e3,470),t=co[n];return zc(e,56),Xn(e,ut[n][0]+"   /   "+t.sheet,58,78,51,600,"#3b3b3b"),Ip(e,905,80),pa(e,58,134,880),Xn(e,t.fact,55,246,99,650),Xn(e,t.detail,58,375,55,500,"#393939"),Pp(e,n,850,291,174),e.canvas}function Cy(){let n=ga(1800,960);return zc(n),ma.forEach((e,t)=>{let i=t*600,r=t===0?116:0;Pp(n,e,i+96+r,97,106),Xn(n,ut[e][0],i+173+r,97,54,600,"#3a3a3a"),Xn(n,co[e].key,i+55+r,226,62,650),pa(n,i,304,600,"#979797");for(let s=0;s<3;s++){let o=416+s*218;t===0&&Xn(n,"ABC"[s],58,o,66,650,"#555"),Xn(n,co[e].cells[s],i+55+r,o,67,550),s!==2&&pa(n,i,o+107,600)}t>0&&(n.fillStyle="rgba(35,35,35,.13)",n.fillRect(i,0,3,960))}),n.canvas}function Ry(){let n=ga(1800,222);return zc(n),Xn(n,"D",58,111,66,650,"#181818"),ma.forEach((e,t)=>Xn(n,co[e].cells[3],t*600+55+(t===0?116:0),111,65,600)),n.canvas}var Lu=new Map,ho=["fileA","fileB","fileC","fileD"];function Py(n){let e=ga(560,744),t=n==="fileD";return zc(e,32),Xn(e,n.slice(-1),48,139,160,650),Xn(e,t?"\u6D4B\u8BD5\u9080\u8BF7":"\u6B63\u5F0F\u53D1\u5E03",48,287,60,600),pa(e,48,354,464,"#b0b0b0"),[436,330,402,234].forEach((i,r)=>{e.fillStyle="#bdbdbd",e.beginPath(),e.roundRect(48,395+r*40,i,13,7),e.fill()}),t?(e.beginPath(),e.roundRect(46,592,460,105,24),e.fillStyle="#181818",e.fill(),Xn(e,"\u4EC5\u9650\u6D4B\u8BD5",273,642,52,600,"white","center")):(Ip(e,86,643),Xn(e,"\u5DF2\u6838\u5B9E",147,643,49,550)),e.canvas}function yi(n){if(Lu.has(n))return Lu.get(n);let e;if(ho.includes(n))e=Py(n);else if(n==="report")e=Cy();else if(n==="exception")e=Ry();else if(n.startsWith("column-")){let t=ma.indexOf(n.slice(-1)),i=ga(600,1182);i.drawImage(yi("report"),-t*600,0),i.drawImage(yi("exception"),-t*600,960),pa(i,0,960,600,"#808080"),e=i.canvas}else e=Ay(n);return Lu.set(n,e),e}var jt=n=>Math.sin(Math.PI*n),Nr=Object.keys(mn),Gc={a:-1,c:0,o:1},Wc=n=>mn[n]+3.94;function Xc(n){let e=n.time,{cx:t,cy:i,portrait:r,span:s,height:o}=n.frame,a=t*2,l=r||a/o<1.12,c=l?a:Math.min(s,o*1.78),u=$(e,Un,9.29),d=$(e,20.81,21.92),f=$(e,22.29,23.92),h=$(e,24.22,24.94),m=$(e,26.18,27.1),v=$(e,27.04,28.08),g=0,p=Nr.filter(w=>e>=Wc(w)).length,A=Nr.find(w=>e>=mn[w]-.1&&e<Wc(w))||"",M=o*(l?.484:.528),y=t+(l?0:c*.007),T=l?Math.min(.87*a,o*.56):c*.377,S=l?Math.min(a*.91,o*.46):Math.min(c*.498,o*.765),b=l?t:t-c*.105,L=o*(l?.459:.535);Object.assign(n.frame,{t:e,compact:l,s:c,H:o,W:a,enter:u,fan:d,align:f,peel:h,close:m,pass:v,leave:g,count:p,active:A,workX:y,workY:M,width:T,boardX:b,boardY:L,boardW:S}),n.world=1-u*.84+g*.84,n.focus=0}function qc(n,e){let t=e.frame,{cx:i,dist:r,t:s,compact:o,s:a,H:l,W:c,unit:u,enter:d,fan:f,pass:h,leave:m,workY:v,cy:g}=t,p=d*(1-m),A=(M,y,T,S,b)=>{let L=1-S/r;n.world.x=ie(n.world.x,(M-i)*L,p),n.world.y=ie(n.world.y,(g-y)*L,p),n.world.z=ie(n.world.z,S,p),n.rr=ie(n.rr,T*L,p),n.appear=ie(1,b,p)};if(n.id==="t")A(i+a*(o?.265:.243),l*(o?.67:.53),a*(o?.116:.078),-u*.4,$(s,27.48,28.34));else if(n.id==="h"){let M=i+(o?ie(.235,0,f):ie(.308,.275,f))*a,y=o?ie(.742,.703,f)*l:ie(.475,.53,f)*l;A(ie(M,i-a*(o?.27:.246),h),ie(y,l*(o?.67:.53),h)+jt(h)*l*(o?.078:.226),a*(o?.078+f*.01:.057+.02*f-.022*h),u*(.4+.58*f-.6*h-.52*jt(h)),1)}else if(n.id in Gc){let M=s-mn[n.id],y=$(M,-.26,.41)*(1-$(M,3.42,4.07)),T=Gc[n.id],S=o?i+T*a*.277:i-a*(.389-.125*y),b=o?l*.292:v+T*l*.209*(1-y),L=o?Math.min(l*.051,a*(.051+y*.033)):a*(.03+y*.035);A(S-a*.19*f*(o?0:1),b-l*.065*f,L,u*(-.45+1.32*y),(.38+y*.62)*(1-$(s,20.86,21.54)))}}function Lp(n,e){if(e.time<Un)return $(n.appear,.25,.97);let{t,compact:i}=e.frame;if(n.id==="h"){let r=1-$(t,26.98,27.21)+$(t,27.92,28.09);if(!i){for(let s of Nr){let o=t-mn[s];r*=1-$(o,3.29,3.52)+$(o,3.78,3.94)}r*=1-$(t,20.87,21.03)+$(t,21.52,21.77)}return r}return n.id in Gc&&t<27.9?$(n.appear,.49,.83):$(n.appear,.25,.97)}function Dp(n,e){let{t,count:i}=e.frame;return n==="h"?t>=28.64?"\u5DF2\u56DE\u62A5":t>=26.27?"\u9012\u4EA4\u5E95\u7A3F":t>=20.84?"\u5DF2\u6536\u9F50 3 / 3":"\u5DF2\u6536 "+i+" / 3":n in Gc?t>=Wc(n)?"\u5DF2\u56DE\u62A5":t>=mn[n]+2.26?"\u56DE\u62A5\u4E2D":ye[n].sub:""}var Iy=(n,e)=>{let{compact:t,cx:i,s:r,H:s}=n;return{x:i+r*(t?-.148:.31)+(e-1)*r*.012,y:s*(t?.738:.719)-(e-1)*r*.008,width:t?r*.282:r*.137}};function Vc(n,e,t,i,r,s,o,a,l,c,u={}){if(c<.003||s<.5)return;let{cx:d,cy:f,dist:h}=n.frame,m=1-r/h;n.orders.push({id:e,x:t,y:i,z:r,width:s,wx:(t-d)*m,wy:(f-i)*m,ww:s*m,rx:o,ry:a,rz:l,alpha:c,fold:0,...u})}var ar=Math.PI;function $c(n){n.orders.length=0;let e=n.frame,{t,workX:i,workY:r,width:s,unit:o,H:a,s:l,compact:c,boardX:u,boardY:d,boardW:f,peel:h,close:m,pass:v,cy:g,cx:p}=e,A=f*1182/1800,M=f/3,y=d-A*.04*h;if(t>16.86&&t<18.99){let T=t-mn.a;ho.forEach((S,b)=>{let L=$(T,b*.095,.49+b*.095),w=$(T,1.7,2.04),_=$(T,1.04,1.56),C=b===3,I=i+s*(-.022+(b-1.5)*.211+(C?.051:-.032)*_)*L*(1-w),B=r+s*((b-1.5)*-.023+(C?-.025:.02)*_-.11*jt(L))*(1-w),U=s*(.24+(C?.07:-.023)*_)*(.5+.5*L)*(1-.66*w),F=o*(.3+b*.134+(C?.45:0)*_),O=$(T,.29+b*.177,.91+b*.177);Vc(n,S,I,B,F,U,-.055,.32-.37*L+(1.5-b)*.078,-.063*(b-1.5)+.24*(1-L),L*(1-w),{shade:1-(C?0:.37*_),page:S,height:U*744/560,glint:T*1.31-.37*b,scan:O===1?-1:1.05-1.1*O})})}if(t<24.02)Nr.forEach((T,S)=>{let b=t-mn[T];if(b<1.71)return;let L=ma.indexOf(T),w=L-1,_=$(b,1.72,2.12),C=$(b,2.22,2.87),I=jt(C),B=$(b,3.17,3.94),U=jt(B),F=Iy(e,S),O=$(t,20.82+.115*L,21.88+.115*L),V=$(t,22.27+.105*L,23.66+.105*L),z=$(t,22.43+.105*L,23.22+.105*L),Y=c?Math.min(l*.435,a*.252):l*.188,ge=c?p+w*l*.138:u+w*l*.195,ve=c?a*.448+w*Y*.54:a*(.524+Math.abs(w)*.046),Ce=ie(i,F.x,B)+U*l*(c?-.067:-.08),Ge=ie(r,F.y,B)+U*a*(c?.027:.096),ke=ie(s*(.485+.14*_+.047*I),F.width,B),se=(S-1)*.095,q=(1-_)*.48-.09+ar*C+.26*U,j=ie(ie(Ce,ge,O)-(c?0:l*.058)*jt(O),u+w*M,V),Me=ie(ie(Ge,ve,O)-jt(O)*a*(c?.075:-.048),y,V)-jt(V)*a*.025,Se=o*(.6+S*.154+.29*_+.37*I+.43*U+.5*jt(O)+.46*jt(V)),W=ie(ie(ke,Y,O),M+.7,V),we=ie(W*.47,A,$(z,.32,.76)),ue=ie((-.32*(1-_)+.135*I+.34*U+.057*B)*(1-O),0,V),R=ie(ie(q,ar-.17+w*.19,O),ar*2,z),J=ie(ie(-.168*U+se*B-.08*I,-w*.126,O),0,V);Vc(n,T,j,Me,ie(Se,o*.78,V),W,ue,R,J,_,{height:we,fold:.039*(I+U),page:t>22?"column-"+T:null,glint:b<4?(b-2.43)*1.49:(t-21.17)*.76-w*.22})});else if(t<28.67){let T=$(t,27.81,28.64),S=$(t,26.21,26.93),b=$(t,25.98,26.46),L=(c?.072:.066)*A*h*(1-b),w=ie(y,a*.506,m),_=A*222/1182,C=A-_,I=ie(f,l*(c?.56:.216),S),B=c?p:p+l*.036,U=ie(ie(u,B,m),ye.t.x,T),F=ie(w,ye.t.y,T)-jt(T)*a*.083,O=1-.9*T,V=1-$(t,28.46,28.64),z=o*(.78+.4*jt(S)-.48*T);Vc(n,"h",U,F-(1-S)*_/2,z,I*O,-.074*jt(S),ar*S+.36*T,-.09*jt(S)-.146*jt(T),V,{height:ie(C,I*.47,S)*O,page:"report",glint:(t-26.27)*1.1,fold:jt(S)*.041});let Y=1+.056*h*(1-b);Vc(n,"d",u,y+C*.5+L,o*(.785+.56*h),f*Y,0,0,0,1-$(t,26.13,26.42),{height:_*Y,page:"exception",glint:(t-24.59)*1.22})}}function Hc(n,e,t,i,r,s){s<.005||(n.lineWidth=1,n.strokeStyle=r(s),n.beginPath(),n.moveTo(e.x,e.y),n.bezierCurveTo(ie(e.x,t.x,.4),e.y+i,ie(e.x,t.x,.6),t.y+i,t.x,t.y),n.stroke())}function Yc(n,e,t,i){let r=e.frame,{t:s,enter:o,leave:a,count:l,fan:c,compact:u,s:d,H:f}=r,h=ye.h;if(n.save(),n.globalAlpha=o*(1-a),Nr.forEach((m,v)=>{let g=ye[m],p=s-mn[m],A=$(p,-.12,.47)*(1-$(p,3.41,4.1)),M=1-c;if(Hc(n,g,h,f*.04,t,(.1+.16*A)*M),s<Wc(m)&&!u)for(let S=0;S<46;S++){let b=S*2.399+p*.72,L=g.r*(1.1+S%9*.049);n.fillStyle=t((.1+A*.43)*(1-S%4*.22)),n.fillRect(g.x+L*Math.cos(b),g.y+L*Math.sin(b),1.7,1.7)}let y=e.orders.find(S=>S.id===m);if(y&&s<22.86){let S=$(p,3.17,3.94);if(Hc(n,h,y,-d*.03,t,(.36+.3*jt(S))*y.alpha*(1-$(s,22,22.84))),S>0&&S<1){i(n,y.x,y.y,y.width*.91,.14*jt(S));let b=jt(S);for(let L=0;L<68;L++){let w=L/68,_=ie(y.x,r.workX,w*.54),C=ie(y.y,r.workY,w*.54);n.fillStyle=t(.53*(1-w)*b),n.fillRect(_+Math.sin(L*1.618)*d*.022,C+Math.cos(L*3.9)*d*.017,1.68,1.68)}}}let T=$(p,3.84,4.48);T>0&&T<1&&(i(n,h.x,h.y,h.r*2.2,.38*jt(T)),n.strokeStyle=t(.68*jt(T)),n.lineWidth=1.5,n.beginPath(),n.arc(h.x,h.y,h.r*(1+T*.47),0,2*ar),n.stroke())}),s>26.32){let m=$(s,27.3,27.94);Hc(n,h,ye.t,-f*.089,t,.56*m),e.orders[0]&&Hc(n,h,e.orders[0],-d*.03,t,.49)}if(s>8.93&&s<26.6)for(let m=0;m<3;m++)n.lineWidth=2,n.lineCap="round",n.strokeStyle=t(m<l?.91:.19),n.beginPath(),n.arc(h.x,h.y,h.r*1.13,-ar*.5+m*2*ar/3+.046,-ar*.5+(m+1)*2*ar/3-.046),n.stroke();n.restore()}var Uu="\u5E2E\u6211\u5BF9\u6BD4\u56DB\u6B3E AI \u7F16\u7A0B\u5DE5\u5177\u7684\u4EF7\u683C\u3001\u7248\u672C\u548C\u529F\u80FD\u3002",va=[Uu,"\u4E3A\u793E\u56E2\u7F16\u7A0B\u4F53\u9A8C\u8BFE\u9009\u4E00\u6B3E\u9002\u5408\u65B0\u624B\u7684 AI \u7F16\u7A0B\u5DE5\u5177\u3002","\u6838\u5BF9\u56DB\u6B3E\u7F16\u7A0B\u5DE5\u5177\u7684\u6708\u4ED8\u62A5\u4EF7\u548C\u6B63\u5F0F\u53D1\u5E03\u60C5\u51B5\u3002"],Ly=["AI \u7F16\u7A0B\u5DE5\u5177\u8C03\u7814","\u793E\u56E2\u7F16\u7A0B\u4F53\u9A8C\u8BFE\u9009\u578B","\u7F16\u7A0B\u5DE5\u5177\u62A5\u4EF7\u4E0E\u7248\u672C\u6838\u9A8C"],Du=[["low","\u5FEB\u901F\u68B3\u7406"],["medium","\u5E38\u89C4\u6838\u5BF9"],["high","\u6DF1\u5165\u6838\u67E5"],["max","\u591A\u65B9\u590D\u6838"],["ultra","\u5168\u9762\u5BA1\u9605"]],ct=n=>document.querySelector(n),Dy="<strong>TRAE</strong><span>\u4EFB\u52A1\u62C6\u89E3\u4E0E\u9A8C\u6536</span>",$t=(n,e,t)=>Ft((n-e)/(t-e)),Fr=(n,e)=>"translate3d("+n.toFixed(2)+"px,"+e.toFixed(2)+"px,0)",Uy=n=>({x:n.left+n.width/2,y:n.top+n.height/2});function Up({studio:n,stage:e,state:t,begin:i,complete:r,run:s,wake:o,svg:a,clean:l,reduce:c}){let u=ct("#workbench"),d=ct("#compose"),f=ct("#intent"),h=ct("#send"),m=ct("#deskMenu"),v=ct("#deskDialog"),g=ct("#deskContent"),p=ct("#skipOpening"),A=ct("#flyingTitle"),M=ct("#capsule"),y=ct(".composeArea h1"),T=ct(".rail"),S=ct(".deskTop"),b=ct("#thought"),L=ct(".promptAdd"),w=ct("#currentTitle"),_=matchMedia("(max-width:760px)"),C=[],I=_.matches,B="bench",U=1,F=null,O,V=0,z=!0,Y=!1,ge="",ve="",Ce=ct("#opening"),Ge=ct("#filmTime"),ke=ct("#hold"),se=ct("#split"),q=ct("#sceneTitle"),j=ct("#pickPlate"),Me=new Map,Se=1,W=new Map,we=ct("#pace"),ue=ct("#workJump"),R=ct("#mergeJump");ct("#previewWork").hidden=c;function J(k,le=""){c||B!=="opening"||(ge="",V=k,t.following=le,te(!1),document.activeElement.closest("#pickWorker")&&ke.focus({preventScroll:!0}))}for(let k of Nr){let le=document.createElement("button");le.hidden=!0,le.title="\u91CD\u770B "+ye[k].name+" \u7684\u5DE5\u4F5C\u548C\u56DE\u62A5",le.setAttribute("aria-label",le.title),le.addEventListener("click",()=>J(mn[k],k)),W.set(k,le),ct("#pickWorker").append(le)}we.addEventListener("click",()=>{Se=Se===1?.5:Se===.5?1.5:1,we.textContent=Se+"\xD7"}),ue.addEventListener("click",()=>J(xs)),R.addEventListener("click",()=>J(Bi));for(let k of["a","c","o"]){let le=document.createElement("button");le.hidden=!0,le.setAttribute("aria-label","\u67E5\u770B "+ut[k][0]+" "+ut[k][1]+" \u7684\u9A8C\u6536\u6761\u4EF6"),le.addEventListener("click",()=>Z(or,ge===k?"":k)),j.append(le),Me.set(k,le)}function Z(k,le=""){B!=="opening"||c||(V=Je(k,0,Wn-.01),te(!0,le))}function te(k,le=""){!k&&ge&&(t.following=ge),k&&(t.following=le),Y=k,ge=le,ke.innerHTML=a(k?"play":"pause"),ke.setAttribute("aria-label",k?"\u7EE7\u7EED\u5F00\u573A":"\u6682\u505C\u5F00\u573A"),ke.title=ke.getAttribute("aria-label")+"\u3000\u7A7A\u683C",se.textContent=k&&Math.abs(V-or)<.01?"\u7EE7\u7EED":"\u62C6\u5355",o()}ke.addEventListener("click",()=>te(!Y)),se.addEventListener("click",()=>{Y&&Math.abs(V-or)<.01?te(!1):Z(or)}),Ge.addEventListener("input",()=>Z(Number(Ge.value)/100));function ce(k){let le=yp(k),[pe,de,ze]=kc[le],Fe=kc[le+1]?.[0]??Wn-.31,Oe=!!ge,X=Oe?ut[ge][3]:Y&&le===3?"\u70B9\u9009\u5DE5\u4F5C\u5355\u67E5\u770B\u9A8C\u6536\u6761\u4EF6":ze,be=Oe?ut[ge][0]+"\u3000"+ut[ge][1]:de;ve!==be+X&&(q.firstElementChild.textContent=be,q.lastElementChild.textContent=X,ct("#announcement").textContent=be+"\u3002"+X,ve=be+X),q.style.opacity=String(Y&&k>1.24&&k<Wn-.31?1:$t(k,le===0?1.16:pe,le===0?1.54:pe+.15)*(1-$t(k,Fe-.14,Fe))),Ge.value=String(Math.round(k*100)),Ge.setAttribute("aria-valuetext",be+"\uFF0C"+k.toFixed(1)+" \u79D2"),Ge.style.setProperty("--at",100*k/Wn+"%");let Ke=Y?1:$t(k,.35,.89)*(1-$t(k,Wn-.61,Wn-.32));ue.classList.toggle("now",k>Un&&k<Bi),R.classList.toggle("now",k>=Bi),Ce.classList.toggle("working",k>Un&&k<28.5),Ce.style.setProperty("--controls",Ke),p.style.opacity=String(Ke),se.setAttribute("aria-pressed",String(Y&&Math.abs(k-or)<.01)),re.selected=ge||(k>=or&&k<7.76?t.following:"")}function Te(){for(let[k,le]of W){let pe=ye[k];if(le.hidden=V<9||V>=20.84,le.hidden)continue;let de=Math.max(pe.r*2.2,44);le.style.width=le.style.height=de+"px",le.style.transform=Fr(pe.x-de/2,pe.y-de/2)}for(let[k,le]of Me){let pe=re.orders.find(de=>de.id===k);le.hidden=!(pe&&V>=5.38&&V<6.43),!le.hidden&&(le.style.transform=Fr(pe.x,pe.y)+" translate(-50%,-50%) rotate("+-pe.rz+"rad)",le.style.width=pe.width+"px",le.style.height=pe.width*.47+"px",le.setAttribute("aria-pressed",String(k===ge)))}}let re={orders:[],time:Wn,x:0,y:0,body:1,word:1,world:1,seed:1,aperture:[0,0,0,0]};function me(){m.hidden=!0;for(let k of[b,L])k.setAttribute("aria-expanded","false")}function Xe(k){I=k,u.classList.toggle("folded",I),ct("#scrim").hidden=!_.matches||I,ct(".bench").inert=_.matches&&!I,_.matches&&!I&&ct(".railHead button").focus({preventScroll:!0}),Ne()}function Ne(){B==="bench"&&(f.style.height="auto",f.style.height=Math.max(f.scrollHeight,26)+"px",h.disabled=!f.value.trim(),ct("#scopeNote").hidden=!f.value.trim()||va.includes(f.value.trim()))}function D(k){if(!m.hidden&&m.dataset.kind===k)return me();m.dataset.kind=k;let le=k==="thought";m.className=le?"levels":"";let pe=le?b:L;m.innerHTML=(le?Du:va).map((de,ze)=>'<button type="button" data-desk="'+(le?"level":"preset")+'" data-idx="'+ze+'">'+(le?de[0]+"<small>"+de[1]+"</small>"+(U===ze?a("check"):""):de)+"</button>").join(""),m.hidden=!1,pe.setAttribute("aria-expanded","true"),m.classList.toggle("above",m.getBoundingClientRect().bottom>innerHeight-8&&d.getBoundingClientRect().top>m.offsetHeight+8),m.querySelector("button")?.focus({preventScroll:!0})}let E=k=>Ly[va.indexOf(k)]||k.replace(/\s+/g," "),K=()=>[...C,...va.slice(0,1).filter(k=>!C.includes(k))];function ne(k=""){let le=k.toLowerCase();return K().map((pe,de)=>(pe+E(pe)).toLowerCase().includes(le)?'<button class="recentRow" data-desk="recent" data-idx="'+de+'"><span>'+l(E(pe))+"</span><small>"+(C.includes(pe)?"\u672C\u6B21\u9884\u6F14":"\u793A\u4F8B\u4EFB\u52A1")+"</small></button>":"").join("")||"<p>\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1\u3002</p>"}function xe(k){me();let le={history:"\u4EFB\u52A1\u8BB0\u5F55",search:"\u641C\u7D22\u4EFB\u52A1",team:"\u534F\u4F5C\u5206\u5DE5",agents:"Agent \u8FDE\u63A5",artifacts:"\u4EA4\u4ED8\u4EA7\u7269"};ct("#deskName").textContent=le[k];let pe="";k==="history"||k==="search"?pe=(k==="search"?'<input type="search" aria-label="\u641C\u7D22\u4EFB\u52A1" placeholder="\u6309\u4EFB\u52A1\u5185\u5BB9\u641C\u7D22">':"")+'<div id="matches">'+ne()+"</div><p>\u9009\u62E9\u4E00\u6761\u8BB0\u5F55\uFF0C\u653E\u56DE\u8F93\u5165\u6846\u91CD\u65B0\u9884\u6F14\u3002</p>":k==="artifacts"?pe='<div class="railInfo">'+a("file-text")+"<strong>\u7F16\u7A0B\u5DE5\u5177\u8C03\u7814\u62A5\u544A</strong><span>\u6837\u4F8B</span></div><p>\u5728\u534F\u4F5C\u7A7A\u95F4\u786E\u8BA4\u8C03\u7814\u8303\u56F4\u540E\uFF0C\u70B9\u51FB\u300C\u8C03\u7814\u62A5\u544A\u300D\u67E5\u770B\u7ED3\u8BBA\u548C\u4F9D\u636E\u3002</p>":pe=[Dy,"<strong>Hermes</strong><span>\u672C\u5730\u5206\u5DE5\u4E0E\u6C47\u603B</span>","<strong>Codex</strong><span>\u590D\u7B97\u4EF7\u683C</span>","<strong>Claude Code</strong><span>\u6838\u9A8C\u7248\u672C</span>","<strong>OpenCode</strong><span>\u6838\u5BF9\u529F\u80FD</span>"].map(de=>'<div class="railInfo">'+de+"</div>").join("")+"<p>"+(k==="agents"?"\u4EE5\u4E0A\u4E3A\u9884\u6F14\u6210\u5458\u3002\u6B64\u9875\u9762\u79BB\u7EBF\u8FD0\u884C\uFF0C\u4E0D\u8FDE\u63A5\u771F\u5B9E Agent\u3002":"TRAE \u5206\u6790\u4EFB\u52A1\uFF0CHermes \u5C06\u6838\u9A8C\u62C6\u6210\u4E09\u4EFD\u5DE5\u4F5C\u5355\u3002")+"</p>",g.innerHTML=pe,v.showModal(),g.querySelector("input")?.focus()}function N(k){me(),v.close(),_.matches&&Xe(!0),f.value=k,Ne(),f.focus(),f.setSelectionRange(k.length,k.length)}let oe=()=>F,ae=()=>{ct("[data-desk=theme]").innerHTML=a(t.day?"moon":"sun"),ct("[data-desk=fullscreen]").innerHTML=a(document.fullscreenElement?"shrink":"expand")};function Ee(){B="bench",Le(),n.inert=!0,n.classList.add("prelaunch"),u.hidden=!1,u.inert=!1,ct("#recentList").innerHTML=ne(),Xe(_.matches||I),ae(),Ne(),F&&!_.matches&&f.focus({preventScroll:!0})}function Le(){Ce.hidden=!0,Y=!1,ve="",re.orders.length=0,p.hidden=A.hidden=!0,n.style.removeProperty("opacity"),u.style.removeProperty("opacity"),n.classList.remove("unfolding"),u.classList.remove("leaving");for(let k of[T,S,y,M,h,h.firstElementChild,b,L,f,ct("#scopeNote")])k.style.removeProperty("transform"),k.style.removeProperty("opacity"),k.style.removeProperty("clip-path")}function _e(){B="stage",Ue(),n.inert=!1,Le(),t.t=Pu(Wn),e.focus({preventScroll:!0}),ct("#announcement").textContent="Hermes \u5DF2\u6C47\u603B\u4E09\u4EFD\u56DE\u62A5\u3002TRAE \u8BF7\u4F60\u786E\u8BA4\u662F\u5426\u7EB3\u5165\u6D4B\u8BD5\u7248\u3002",r(),o()}function Ue(){u.hidden=!0,u.inert=!0}function Ye(k=!1){let le=f.value.trim();if(B!=="bench"||!le||v.open)return;me(),f.blur(),F={brief:le,name:E(le),level:Du[U][0]},C.includes(le)&&C.splice(C.indexOf(le),1),C.unshift(le),C.splice(6),w.textContent=F.name,w.parentElement.title=le;let pe=d.getBoundingClientRect(),de=f.getBoundingClientRect(),ze=Uy(h.getBoundingClientRect()),Fe=w.getBoundingClientRect();if(O={c:pe,dot:ze,origin:de,label:Fe},A.textContent=le.replace(/\s+/g," "),A.style.opacity=p.style.opacity="0",A.hidden=c||!Fe.width,B="opening",t.following="",V=c?0:k===!0?or:Number(k)||0,Ce.hidden=c,Ce.style.setProperty("--controls",0),q.style.opacity="0",te(k===!0&&!c),z=!0,i(),n.classList.remove("prelaunch"),c){_e(),n.animate([{opacity:0},{opacity:1}],{duration:120,easing:"ease-out"});return}n.classList.add("unfolding"),u.classList.add("leaving"),u.inert=!0,p.hidden=c,c||p.focus({preventScroll:!0}),n.style.setProperty("--chrome","0"),n.style.setProperty("--wordmark","0"),n.style.opacity="0",ct("#announcement").textContent="\u4EFB\u52A1\u5DF2\u63D0\u4EA4\u5230\u672C\u5730\u9884\u6F14\u3002",o()}function qe(k){if(B==="opening"){if(!z&&!Y&&(V+=Math.min(k,.14)*Se),z=!1,V>=Wn){_e();return}t.t=Pu(V)}}function De(k,le,pe,de,ze,Fe){let Oe=V;re.time=Oe;let{c:X,dot:be,origin:Ke,label:Xt}=O;ce(Oe),_p(re,k,le,pe,de,ze,Fe),Oe>=Un&&Xc(re),n.style.opacity="1";let Pn=$t(Oe,.035,.48),pr=$t(Oe,.01,.22);T.style.opacity=String(1-Pn),T.style.transform=Fr(-Pn*42,0),S.style.opacity=String(1-Pn),y.style.opacity=String(1-$t(Oe,.015,.275)),y.style.transform=Fr(0,-Pn*25);for(let Yn of[b,L,ct("#scopeNote")])Yn.style.opacity=String(1-pr);if(f.style.opacity=String(A.hidden?1-pr:0),!A.hidden){let Yn=$t(Oe,.09,.94),Xi=$t(Oe,.27,.76),Is=ie(1,.875,Xi);A.style.transform=Fr(ie(Ke.left,Xt.left,Yn),ie(Ke.top,Xt.top+Xt.height/2-13,Yn)-Math.sin(Yn*Math.PI)*18)+" scale("+Is+")",A.style.width=ie(Ke.width,Math.max(70,Xt.width/.875),Xi)+"px",A.style.opacity=String((1-$t(Oe,.62,.89))*(1-.44*Yn))}let mr=$t(Oe,.075,.88),gr=ie(be.x,k,mr),Ei=ie(be.y,le,mr)-Math.sin(Math.PI*mr)*Math.min(56,X.height*.66);re.x=gr-k,re.y=le-Ei,re.body=$t(Oe,.43,.78),re.word=$t(Oe,.88,1.29),re.seed=$t(Oe,.047,1.54),re.aperture=[X.left+X.width/2-k,le-(X.top+X.height/2),X.width/2,X.height/2];let Ai=$t(Oe,.085,.6);M.style.clipPath="inset("+(be.y-20-X.top)*Ai+"px "+(X.right-be.x-20)*Ai+"px "+(X.bottom-be.y-20)*Ai+"px "+(be.x-20-X.left)*Ai+"px round "+ie(31,20,Ai)+"px)",M.style.opacity=String(1-$t(Oe,.09,.33)),M.style.transform=Fr(gr-be.x,Ei-be.y),h.style.transform=Fr(gr-be.x,Ei-be.y)+" scale("+(1-.19*Math.sin($t(Oe,0,.34)*Math.PI)-.67*$t(Oe,.35,.7))+")",h.style.opacity=String(1-$t(Oe,.38,.67)),h.firstElementChild.style.opacity=String(1-$t(Oe,0,.16)),h.firstElementChild.style.transform=Fr(0,-$t(Oe,0,.18)*14),n.style.setProperty("--wordmark",$t(Oe,.52,.91));let Ci=0;n.style.setProperty("--chrome",Ci),n.style.setProperty("--raise",(1-Ci)*9+"px"),n.style.setProperty("--tools","1"),p.style.pointerEvents=!Y&&Oe>Wn-.35?"none":"auto"}function nt(k){!c&&B==="opening"&&(re.time>=Un?qc(k,re):Mp(k,re))}function H(){B==="opening"&&(Y=!1,V=Wn)}function Ae(k){if(B==="stage")return!1;if(k.isComposing||k.repeat||k.altKey||k.metaKey||k.ctrlKey)return!0;if(B==="opening"){if(["Escape","Home"].includes(k.key))k.preventDefault(),Ee();else if(k.shiftKey&&k.key.toLowerCase()==="r")k.preventDefault(),J(0);else if(["w","m","1","2","3"].includes(k.key.toLowerCase())){k.preventDefault();let le=Nr[Number(k.key)-1];J(le?mn[le]:k.key.toLowerCase()==="m"?Bi:xs,le||"")}else if(k.key===" "||k.key.toLowerCase()==="r")k.preventDefault(),c||te(!Y);else if(k.key.toLowerCase()==="s")k.preventDefault(),Z(or);else if(["ArrowLeft","ArrowRight"].includes(k.key)&&!c)k.preventDefault(),Z(V+(k.key==="ArrowLeft"?-.12:.12));else{if(k.key==="Enter"&&k.target.closest("button")&&k.target!==p)return!0;["Enter","n","N","PageDown"].includes(k.key)&&(k.preventDefault(),H())}return!0}return v.open?!0:k.key==="Escape"?(m.hidden?_.matches&&!I&&Xe(!0):(me(),f.focus()),!0):(k.key==="Enter"&&!k.shiftKey&&!k.target.closest("button")&&!ct(".bench").inert&&(k.preventDefault(),Ye()),!0)}return u.addEventListener("click",k=>{let le=k.target.closest("[data-desk]"),pe=le?.dataset.desk;if(k.target===v&&v.close(),["examples","thought"].includes(pe)||me(),!pe)return;let de=Number(le.dataset.idx);switch(pe){case"finalfilm":return f.value.trim()||N(Uu),Ye(26.23);case"workfilm":return f.value.trim()||N(Uu),Ye(xs);case"new":return N("");case"recent":return N(K()[de]);case"preset":return N(va[de]);case"level":U=de,b.querySelector("span").textContent=Du[de][0],Ne(),f.focus();return;case"fold":return Xe(!I);case"close":return v.close();case"fullscreen":case"theme":s(pe),ae();return;case"examples":case"thought":return D(pe);default:xe(pe)}}),f.addEventListener("input",Ne),g.addEventListener("input",k=>{ct("#matches").innerHTML=ne(k.target.value)}),d.addEventListener("submit",k=>{k.preventDefault(),Ye()}),p.addEventListener("click",H),document.addEventListener("fullscreenchange",ae),window.addEventListener("resize",()=>{if(B==="bench"&&Ne(),B==="opening"&&V<1.45){let k=d.getBoundingClientRect(),le=f.getBoundingClientRect(),pe={x:k.left+O.dot.x-O.c.left+k.width-O.c.width,y:k.bottom-(O.c.bottom-O.dot.y)};O={c:k,origin:le,dot:pe,label:w.getBoundingClientRect()}}}),_.addEventListener("change",()=>Xe(_.matches)),{mount(){B="stage",Ue(),n.inert=!1,n.classList.remove("prelaunch"),Le()},show:Ee,task:oe,key:Ae,tick:qe,paint:De,shape:nt,picks:Te,get paused(){return B==="opening"&&Y},submit:Ye,progress:re,get idle(){return B==="bench"},get active(){return B==="opening"}}}var Ny=' "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif',ys=Math.PI;function Br(n,e,t,i,r,s,o=1,a=500,l="center"){n.font=a+" "+s+"px"+Ny,n.textAlign=l,n.textBaseline="middle",n.fillStyle=e(o),n.fillText(t,i,r)}function Or(n,e,t,i,r,s,o=1){n.lineWidth=o,n.strokeStyle=e,n.beginPath(),n.moveTo(t,i),n.lineTo(r,s),n.stroke()}function Fy(n,e,t){let i=$(t,0,.78),r=$(t,.67,1.22),s=Je((t-.12)/1.02)*12,o=159;n.lineCap="round";for(let c=0;c<120;c++){let u=c*ys/60-ys/2+.21*(1-i),d=Math.cos(u),f=Math.sin(u),h=c%10===0,m=o+9+(h?10:0)*(1-i),v=m+(h?12:4);Or(n,e(h?.78:.27),d*m,f*m,d*v,f*v,h?1.8:1.1)}for(let c=0;c<12;c++){let u=Je(s-c),d=-ys/2+c*ys/6+.035,f=o-10;n.strokeStyle=e(.15),n.lineWidth=5,n.beginPath(),n.arc(0,0,f,d,d+ys/6-.07),n.stroke(),u>0&&(n.strokeStyle=e(.96),n.lineWidth=5,n.beginPath(),n.arc(0,0,f,d,d+(ys/6-.07)*u),n.stroke())}Br(n,e,"\u5E74\u4ED8 192  \xF7  12",-1,-66,23,.84,450);let a=ie(192,16,r);n.save(),n.beginPath(),n.rect(-119,-47,238,103),n.clip(),Br(n,e,String(Math.round(a)),0,0,95,.99,600),n.restore(),Br(n,e,r===1?"\u5E74\u4ED8\u6708\u5747\u4EF7":"\u6309\u6708\u6298\u7B97",0,72,22,.82,450);let l=$(t,1.04,1.35);Br(n,e,"\u6708\u4ED8\u62A5\u4EF7 20     /     \u5E74\u4ED8\u6708\u5747 16",0,216,23,l*.89)}function By(n,e,t){let i=["A","B","C","D"],r=["\u4EE3\u7801\u8865\u5168","\u4ED3\u5E93\u95EE\u7B54","\u672C\u5730\u8FD0\u884C"],s=[[1,1,1,1],[1,0,1,0],[0,1,0,0]],o=274,a=-68;n.lineCap="round",n.lineJoin="round",i.forEach((c,u)=>Br(n,e,c,a+u*97,-128,27,.96,600));for(let c=0;c<=3;c++)Or(n,e(.22),-o,-88+c*72,o,-88+c*72);r.forEach((c,u)=>{let d=-52+u*72,f=$(t,.07+u*.34,.35+u*.34);Br(n,e,c,-o+5,d,25,.38+.61*f,500,"left");for(let h=0;h<4;h++){let m=a+97*h,v=$(t,.09+u*.34+h*.142,.31+u*.34+h*.142);v<1&&(n.beginPath(),n.arc(m,d,3,0,ys*2),n.fillStyle=e(.3*(1-v)),n.fill()),v&&(s[u][h]?(n.strokeStyle=e(.98*v),n.lineWidth=3.7,n.beginPath(),n.moveTo(m-12,d),n.lineTo(m-12+8*Je(v*3),d+8*Je(v*3)),v>.33&&n.lineTo(m-4+16*(v-.33)/.67,d+8-17*(v-.33)/.67),n.stroke()):Or(n,e(.52*v),m-v*8,d,m+v*8,d,2))}});let l=$(t,.09,1.41);if(l>0&&l<1){let c=-o+2*o*l,u=n.createLinearGradient(c-46,0,c,0);u.addColorStop(0,e(0)),u.addColorStop(1,e(.105)),n.fillStyle=u,n.fillRect(c-46,-88,46,216),Or(n,e(.54),c,-88,c,128)}Br(n,e,"\u77ED\u6A2A\u7EBF\u8868\u793A\u8D44\u6599\u4E2D\u672A\u5217\u660E",0,174,20,.76)}var Oy={c:Fy,o:By};function Zc(n,e,t,i){let r=e.frame,{t:s,active:o,workX:a,workY:l,width:c,H:u,compact:d}=r,f=Oy[o];if(f){let h=s-mn[o],m=$(h,-.08,.34),v=$(h,1.72,2.09);if(m>0&&v<1){let g=Math.min(c/560,u*(d?.3:.512)/440),p=(.84+.16*m)*(1-v*.48);n.save(),n.translate(a,l-(o==="c"?15*g:0)),n.scale(g*p,g*p);let A=n.createRadialGradient(0,0,60,0,0,330),M=i?"250,250,250":"0,0,0";A.addColorStop(0,"rgba("+M+",.99)"),A.addColorStop(.75,"rgba("+M+",.89)"),A.addColorStop(1,"rgba("+M+",0)"),n.globalAlpha=m*(1-v),n.fillStyle=A,n.fillRect(-330,-330,660,660),f(n,t,h),n.restore()}}if(s>24.22&&s<26.18){let h=e.orders.find(M=>M.id==="d");if(!h)return;let m=$(s,24.25,24.96)*(1-$(s,25.98,26.18)),v=h.width,g=h.y+h.height*.5;n.save(),n.globalAlpha=m,n.translate(h.x,g);let p=v*.186,A=v*.19;Or(n,t(.55),-p,v*.06,-A*1.79,v*.06,1.3),Or(n,t(.55),p,v*.06,A*1.79,v*.06,1.3),Or(n,t(.55),-A*1.79,v*.06,-A*1.79,v*.015,1.3),Or(n,t(.55),A*1.79,v*.06,A*1.79,v*.015,1.3),Br(n,t,"\u7B49\u5F85\u786E\u8BA4",0,v*.06,Math.max(14,v*.031),1,500),n.restore()}}var Np=new TextEncoder,Fp="AI \u7F16\u7A0B\u5DE5\u5177\u9009\u578B\u62A5\u544A";function ky(n){let e=n.toDataURL("image/jpeg",.97);if(!e.startsWith("data:image/jpeg;base64,"))throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u62A5\u544A\u9875\u9762");let t=atob(e.slice(e.indexOf(",")+1)),i=new Uint8Array(t.length);for(let r=0;r<t.length;r++)i[r]=t.charCodeAt(r);return i}function zy(n){let e="FEFF";for(let t=0;t<n.length;t++)e+=n.charCodeAt(t).toString(16).padStart(4,"0");return"<"+e+">"}function Bp(n,e=Fp){if(!n?.length)throw new Error("\u8BF7\u5148\u751F\u6210\u62A5\u544A");let t=[],i=[0],r=0;function s(m){let v=typeof m=="string"?Np.encode(m):m;t.push(v),r+=v.byteLength}function o(m,v){let g=i.length;return i.push(r),s(g+` 0 obj
<< `+m),v?(s(" /Length "+v.byteLength+` >>
stream
`),s(v),s(`
endstream`)):s(" >>"),s(`
endobj
`),g}s(`%PDF-1.4
%`),s(new Uint8Array([226,227,207,211,10])),o("/Type /Catalog /Pages 2 0 R /Lang (zh-CN)");let a=n.map((m,v)=>3+v*2+" 0 R");o("/Type /Pages /Count "+n.length+" /Kids ["+a.join(" ")+"]");let l=3+n.length*2,c=n[0].width>n[0].height,u=c?"960":"595.2756",d=c?(960*n[0].height/n[0].width).toFixed(4):"841.8898";for(let m of n){let v=i.length+1;o("/Type /Page /Parent 2 0 R /MediaBox [0 0 "+u+" "+d+"] /Resources << /XObject << /Leaf "+v+" 0 R >> >> /Contents "+l+" 0 R"),o("/Type /XObject /Subtype /Image /Width "+m.width+" /Height "+m.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode",ky(m))}o("",Np.encode(`q
`+u+" 0 0 "+d+` 0 0 cm
/Leaf Do
Q`));let f=o("/Title "+zy(e)+" /Author (OPC / Studio)"),h=r;s(`xref
0 `+i.length+`
0000000000 65535 f 
`);for(let m of i.slice(1))s(String(m).padStart(10,"0")+` 00000 n 
`);return s(`trailer
<< /Root 1 0 R /Info `+f+" 0 R /Size "+i.length+` >>
startxref
`+h+`
%%EOF
`),new Blob(t,{type:"application/pdf"})}function _s(n,e=Fp){let t=Bp(n,e),i=document.createElement("a");i.download=e+".pdf",i.href=URL.createObjectURL(t),i.hidden=!0,document.body.append(i);try{i.click()}finally{i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}return t}var Nu=1280,Op=Math.round(Nu*297/210),rt=126,Ms=1180,qn=Ms-rt,hn="#111111",Rn="#525252",kp="#bcbcbc",zp='"Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',Vy="AI \u7F16\u7A0B\u5DE5\u5177\u9009\u578B\u62A5\u544A";function Vp(){let n=document.createElement("canvas");n.width=Nu,n.height=Op;let e=n.getContext("2d",{alpha:!1});return e.fillStyle="#fff",e.fillRect(0,0,Nu,Op),e.textBaseline="alphabetic",e}function at(n,e,t,i,r,s=400,o=hn,a="left",l){n.font=s+" "+r+"px "+zp,n.fillStyle=o,n.textAlign=a,l?n.fillText(e,t,i,l):n.fillText(e,t,i)}function ri(n,e,t=kp,i=2,r=rt,s=qn){n.fillStyle=t,n.fillRect(r,e,s,i)}function Oi(n,e,t,i,r,s=34,o=55,a=Rn){let l="";n.font="400 "+s+"px "+zp;let c=e.match(/[A-Za-z0-9]+(?:[.][0-9]+)?|./gu)||[];for(let u of c){let d=n.measureText(u).width>r?Array.from(u):[u];for(let f of d)l&&n.measureText(l+f).width>r&&!/^[，。、）！？%]/u.test(f)&&(at(n,l.trimEnd(),t,i,s,400,a,"left",r),i+=o,l=""),(l||f!==" ")&&(l+=f)}l&&at(n,l,t,i,s,400,a,"left",r)}function Fu(n,e,t,i,r){let s=[],o=1/0,a=1/0,l=-1/0,c=-1/0,u=Math.sin,d=Math.cos,f=.71,h=-.24;function m(g,p,A){let M=p*d(f)-A*u(f);return[g*d(h)-M*u(h),g*u(h)+M*d(h)]}let v=236;for(let g=0;g<v;g++){let p=2*Math.PI*(g+.5)/v,A=355+24*d(3*p+.8),M=83*u(2*p+.42)-22*d(3*p),y=1.5*p+.51,T=203+29*d(p-1.8),S=112+19*u(2*p),[b,L]=m(A*d(p),A*u(p),M),[w,_]=m(T*d(y)*d(p),T*d(y)*u(p),T*u(y)),[C,I]=m(-S*u(y)*d(p),-S*u(y)*u(p),S*d(y)),B=Math.hypot(w,C),U=Math.hypot(_,I);o=Math.min(o,b-B),l=Math.max(l,b+B),a=Math.min(a,L-U),c=Math.max(c,L+U),s.push({cx:b,cy:L,ax:w,ay:_,bx:C,by:I,depth:u(p),nib:3.7-.9*d(2*p+.32)})}s.sort((g,p)=>g.depth-p.depth),n.save(),n.translate(e,t),n.scale(i/(l-o),r/(c-a)),n.translate(-o,-a),n.fillStyle="#fff",n.strokeStyle="#080808";for(let g of s)n.beginPath(),n.save(),n.transform(g.ax,g.ay,g.bx,g.by,g.cx,g.cy),n.arc(0,0,1,0,Math.PI*2),n.restore(),n.fill(),n.lineWidth=g.nib,n.stroke();n.restore()}function Hy(n){let e=Vp();return at(e,"OPC / Studio",rt,135,49,700),at(e,"\u7814\u7A76\u5DE5\u4F5C\u5BA4     /     A-01",Ms,132,28,500,hn,"right"),at(e,"AI \u7F16\u7A0B\u5DE5\u5177",rt-6,390,161,700,hn,"left",qn),at(e,"\u9009\u578B\u62A5\u544A",rt-6,578,161,700),Fu(e,rt+8,710,qn-16,780),ri(e,1600,hn,3),at(e,"\u4EF7\u683C\u3001\u7248\u672C\u4E0E\u529F\u80FD\u5BF9\u6BD4",rt,1678,35,600),at(e,["\u4E3B\u8868 3 \u6B3E   /   \u9644\u5F55 1 \u6B3E","\u4E3B\u8868 4 \u6B3E   /   \u542B\u6D4B\u8BD5\u7248","\u4E3B\u8868 3 \u6B3E   /   \u6B63\u5F0F\u7248"][n],Ms,1675,28,500,Rn,"right"),at(e,"\u79BB\u7EBF\u8C03\u7814\u6837\u4F8B",rt,1731,26,400,Rn),e.canvas}function Jc(n,e){let t=Vp();return at(t,"OPC / Studio",rt,111,34,700),at(t,Vy,Ms,109,26,500,Rn,"right"),ri(t,148,hn,3),at(t,n,rt-4,310,91,700),ri(t,1656),at(t,"\u8C03\u7814\u6837\u4F8B    /    \u5DE5\u5177\u548C\u6570\u636E\u5747\u4E3A\u865A\u6784",rt,1722,26,400,Rn),at(t,e+"    /    5",Ms,1722,28,600,hn,"right"),t}function Gy(n,e){let t=Jc("\u9009\u578B\u7ED3\u8BBA",2);Oi(t,"\u5148\u6309\u8FD0\u884C\u73AF\u5883\u7B5B\u9009\uFF0C\u518D\u770B\u8BA2\u9605\u5468\u671F\u3002\u82E5\u9700\u8981\u4ED3\u5E93\u95EE\u7B54\uFF0CA \u548C C \u90FD\u6709\u660E\u786E\u7684\u652F\u6301\u8BF4\u660E\u3002\u82E5\u5FC5\u987B\u5728\u672C\u5730\u8FD0\u884C\uFF0C\u4F18\u5148\u8BD5\u7528 B\u3002",rt,412,qn,38,63,hn);let i=[["C","\u5148\u6309\u6708\u8BD5\u7528","\u6708\u4ED8 18\uFF0C\u5728\u4E09\u6B3E\u6B63\u5F0F\u7248\u4E2D\u6700\u4F4E\u3002\u9700\u8981\u4ED3\u5E93\u95EE\u7B54\u65F6\uFF0C\u6BD4\u6309\u6708\u8BA2\u9605 A \u6BCF\u6708\u5C11\u4ED8 2\u3002"],["A","\u8BA1\u5212\u8FDE\u7EED\u4F7F\u7528\u4E00\u5E74","\u5E74\u4ED8 192\uFF0C\u6298\u5408\u6BCF\u6708 16\u3002\u4E0E\u8FDE\u7EED 12 \u4E2A\u6708\u6309\u6708\u8BA2\u9605 C \u76F8\u6BD4\uFF0C\u5168\u5E74\u5C11\u4ED8 24\u3002"],["B","\u9700\u8981\u672C\u5730\u8FD0\u884C","\u6708\u4ED8 24\u3002\u53EA\u6709 B \u7684\u8D44\u6599\u660E\u786E\u5217\u51FA\u672C\u5730\u8FD0\u884C\u80FD\u529B\u3002\u8BD5\u7528\u65F6\u5E94\u6838\u5BF9\u5B9E\u9645\u8FD0\u884C\u73AF\u5883\u3002"]];for(let[s,[o,a,l]]of i.entries()){let c=579+s*202;ri(t,c,s?kp:hn),at(t,o,rt,c+144,129,600),at(t,a,rt+187,c+65,40,700),Oi(t,l,rt+187,c+122,qn-187,31,46)}return ri(t,1185,hn),at(t,"\u786E\u8BA4\u7684\u8C03\u7814\u8303\u56F4",rt,1263,36,700),Oi(t,["\u4E3B\u8868\u4EC5\u6BD4\u8F83\u4E09\u6B3E\u6B63\u5F0F\u7248\u3002\u6D4B\u8BD5\u9080\u8BF7\u53CA\u76F8\u5173\u6838\u9A8C\u8BB0\u5F55\u4FDD\u7559\u5728\u9644\u5F55\u3002","\u6D4B\u8BD5\u7248 D \u5217\u5165\u4E3B\u8868\uFF0C\u6CE8\u660E\u53D1\u5E03\u72B6\u6001\uFF0C\u4EF7\u683C\u6BD4\u8F83\u4EC5\u8986\u76D6\u4E09\u6B3E\u6B63\u5F0F\u7248\u3002","\u62A5\u544A\u4EC5\u6536\u5F55\u4E09\u6B3E\u5DF2\u53D1\u5E03\u6B63\u5F0F\u7248\u7684\u5DE5\u5177 A\u3001B \u548C C\u3002"][n],rt,1326,qn,31,46),e&&n!==2&&(at(t,"\u4F60\u7684\u8865\u5145\u8BF4\u660E",rt,1417,31,700),Oi(t,e,rt,1471,qn,28,38)),t.canvas}function Wy(n){let e=Jc("\u4EF7\u683C\u5BF9\u6BD4",3);at(e,"\u6309\u6708\u4ED8\u8D39\uFF0CC \u7684\u62A5\u4EF7\u6700\u4F4E\u3002",rt,415,43,600),at(e,"\u62A5\u4EF7\u4F7F\u7528\u540C\u4E00\u6837\u4F8B\u5355\u4F4D\uFF0C\u6708\u4ED8\u548C\u5E74\u4ED8\u5206\u5F00\u8BA1\u7B97\u3002",rt,480,32,400,Rn);let t=rt+124,i=31;for(let r of[0,6,12,18,24]){let s=t+r*i;e.fillStyle="#dedede",e.fillRect(s,565,2,359),at(e,String(r),s,971,27,500,Rn,"center")}for(let[r,s]of[20,24,18].entries()){let o=600+r*116;at(e,"ABC"[r],rt,o+47,54,600),e.fillStyle=r===2?hn:"#999999",e.fillRect(t,o,s*i,58),at(e,String(s),t+s*i+25,o+46,52,600)}return n===1&&at(e,"\u6D4B\u8BD5\u7248 D \u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7\uFF0C\u672A\u53C2\u4E0E\u4EF7\u683C\u6BD4\u8F83\u3002",rt,1046,30,400,Rn),ri(e,1101,hn),at(e,"A \u7684\u5E74\u4ED8\u65B9\u6848",rt,1190,43,700),at(e,"192 \xF7 12 = 16",rt-4,1363,126,600),at(e,"\u5E74\u4ED8\u6708\u5747",Ms,1362,35,500,Rn,"right"),Oi(e,"A \u7684\u6708\u4ED8\u62A5\u4EF7\u4E3A 20\uFF0C\u8FDE\u7EED\u8BA2\u9605 12 \u4E2A\u6708\u5408\u8BA1 240\u3002\u9009\u62E9\u5E74\u4ED8\u53EA\u9700 192\uFF0C\u5168\u5E74\u8282\u7701 48\uFF0C\u964D\u5E45\u4E3A 20%\u3002",rt,1462,qn),at(e,"\u4EF7\u683C\u6838\u9A8C\u8868    /    Codex    /    A-02",rt,1602,27,500,Rn),e.canvas}function Xy(n,e,t,i){n.save(),n.lineCap=n.lineJoin="round",n.lineWidth=i?7:4,n.strokeStyle=i?hn:"#888",n.beginPath(),i?(n.moveTo(e-17,t),n.lineTo(e-5,t+12),n.lineTo(e+18,t-13)):(n.moveTo(e-17,t),n.lineTo(e+17,t)),n.stroke(),n.restore()}function qy(n){let e=Jc("\u529F\u80FD\u77E9\u9635",4);at(e,"\u4ED3\u5E93\u95EE\u7B54\u770B A \u548C C\uFF0C\u672C\u5730\u8FD0\u884C\u770B B\u3002",rt,414,42,600),at(e,"\u5BF9\u52FE\u8868\u793A\u8D44\u6599\u660E\u786E\u5217\u51FA\uFF0C\u6A2A\u7EBF\u8868\u793A\u5C1A\u672A\u5217\u660E\u3002",rt,478,32,400,Rn);let t=n===1?4:3,i=[541,794,1050];ri(e,569,hn,3),at(e,"\u5DE5\u5177",rt,646,33,600),["\u4EE3\u7801\u8865\u5168","\u4ED3\u5E93\u95EE\u7B54","\u672C\u5730\u8FD0\u884C"].forEach((s,o)=>{at(e,s,i[o],646,33,600,hn,"center")});let r=454/t;for(let s=0;s<t;s++){let o=686+s*r,a=o+r/2;ri(e,o),at(e,"ABCD"[s],rt,a+19,53,650),at(e,s===3?"\u6D4B\u8BD5\u7248":"\u6B63\u5F0F\u7248",rt+92,a+12,30,400,Rn),[!0,s===0||s===2,s===1].forEach((l,c)=>Xy(e,i[c],a,l))}return ri(e,1140,hn,3),at(e,"\u8BD5\u7528\u65F6\u503C\u5F97\u9A8C\u8BC1\u7684\u4E24\u4EF6\u4E8B",rt,1250,40,700),at(e,"\u4ED3\u5E93\u95EE\u7B54",rt,1349,32,700),Oi(e,"\u8BA9 A \u548C C \u56DE\u7B54\u540C\u4E00\u4E2A\u8DE8\u6587\u4EF6\u95EE\u9898\uFF0C\u6838\u5BF9\u4E24\u8005\u80FD\u5426\u6307\u51FA\u76F8\u5173\u6587\u4EF6\u548C\u8C03\u7528\u5173\u7CFB\u3002",rt+212,1349,qn-212,32,48),at(e,"\u672C\u5730\u8FD0\u884C",rt,1483,32,700),Oi(e,"\u5728\u76EE\u6807\u8BBE\u5907\u4E0A\u8BD5\u7528 B\uFF0C\u8BB0\u5F55\u5B89\u88C5\u6761\u4EF6\u4E0E\u5B9E\u9645\u8D44\u6E90\u5360\u7528\uFF0C\u518D\u5224\u65AD\u662F\u5426\u6EE1\u8DB3\u9700\u6C42\u3002",rt+212,1483,qn-212,32,48),at(e,"\u529F\u80FD\u5BF9\u7167\u8868    /    OpenCode    /    A-04",rt,1602,27,500,Rn),e.canvas}function $y(n){let e=Jc("\u53D1\u5E03\u72B6\u6001\u4E0E\u8303\u56F4",5);Oi(e,["A\u3001B\u3001C \u5747\u5DF2\u6B63\u5F0F\u53D1\u5E03\uFF0C\u5217\u5165\u4E3B\u8868\u3002\u6D4B\u8BD5\u9080\u8BF7\u5355\u5217\u5728\u672C\u9875\u9644\u5F55\uFF0C\u4FDD\u7559\u6838\u9A8C\u7ED3\u679C\u3002","A\u3001B\u3001C \u5747\u5DF2\u6B63\u5F0F\u53D1\u5E03\u3002D \u6309\u4F60\u7684\u51B3\u5B9A\u7EB3\u5165\u4E3B\u8868\uFF0C\u6807\u8BB0\u4E3A\u6D4B\u8BD5\u7248\u5E76\u5355\u5217\u62A5\u4EF7\u72B6\u6001\u3002","\u4E3B\u8868\u6536\u5F55 A\u3001B\u3001C \u4E09\u6B3E\u5DF2\u6B63\u5F0F\u53D1\u5E03\u7684\u5DE5\u5177\u3002\u7ED3\u8BBA\u3001\u529F\u80FD\u77E9\u9635\u548C\u4EF7\u683C\u5206\u6790\u5747\u6309\u8FD9\u4E00\u8303\u56F4\u6574\u7406\u3002"][n],rt,418,qn,37,59,hn),ri(e,576,hn),n===2?(at(e,"\u4F7F\u7528\u8FD9\u4E9B\u7ED3\u8BBA\u7684\u524D\u63D0",rt,670,44,700),Oi(e,"\u4E09\u6B3E\u5DE5\u5177\u90FD\u63D0\u4F9B\u6708\u4ED8\u62A5\u4EF7\u3002A \u53E6\u6709\u660E\u786E\u7684\u5E74\u4ED8\u603B\u4EF7\uFF0C\u53EF\u5355\u72EC\u6838\u7B97\u5168\u5E74\u6210\u672C\u3002\u5BF9\u4E8E\u8D44\u6599\u672A\u5217\u660E\u7684\u529F\u80FD\uFF0C\u8BD5\u7528\u540E\u518D\u51B3\u5B9A\u662F\u5426\u91C7\u7528\u3002",rt,758,qn,34,54)):(at(e,n===0?"\u9644\u5F55    /    \u5DE5\u5177 D":"\u4E3B\u8868\u8BF4\u660E    /    \u5DE5\u5177 D",rt,670,44,700),Oi(e,"Claude Code \u67E5\u5230\u7684\u662F\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u6B63\u5F0F\u53D1\u5E03\u65F6\u95F4\u5C1A\u672A\u786E\u8BA4\u3002Codex \u672A\u67E5\u5230\u6B63\u5F0F\u62A5\u4EF7\u3002\u73B0\u6709\u8D44\u6599\u4EC5\u5217\u660E\u4EE3\u7801\u8865\u5168\u80FD\u529B\u3002",rt,758,qn,34,54)),ri(e,941,hn),at(e,"\u8C03\u7814\u6765\u6E90",rt,1045,49,700);let i=[["A-02","Codex","\u4EF7\u683C\u6838\u9A8C\u8868","\u6708\u4ED8\u62A5\u4EF7\u53CA\u5E74\u4ED8\u6298\u7B97"],["A-03","Claude Code","\u7248\u672C\u6838\u9A8C\u8868","\u53D1\u5E03\u8BB0\u5F55\u53CA\u7248\u672C\u72B6\u6001"],["A-04","OpenCode","\u529F\u80FD\u5BF9\u7167\u8868","\u4E09\u7C7B\u529F\u80FD\u7684\u652F\u6301\u8BF4\u660E"],["A-01","Hermes","\u8C03\u7814\u5E95\u7A3F","\u5BF9\u9F50\u5404\u5DE5\u5177\u7684\u6838\u9A8C\u7ED3\u679C"]];for(let[r,[s,o,a,l]]of i.entries()){let c=1157+r*103;r&&ri(e,c-63),at(e,s,rt,c,31,600),at(e,o,rt+140,c,32,600),at(e,a,rt+412,c,30,500),at(e,l,Ms,c,29,400,Rn,"right")}return at(e,"TRAE \u6309\u4F60\u786E\u8BA4\u7684\u8303\u56F4\u6574\u7406\u62A5\u544A\u3002\u53EF\u5728\u5DE5\u4F5C\u53F0\u6309\u5DE5\u4F5C\u5355\u7F16\u53F7\u56DE\u770B\u3002",rt,1593,30,400,Rn),e.canvas}function Hp({choice:n,note:e=""}){if(![0,1,2].includes(n))throw new RangeError("\u8BF7\u5148\u786E\u8BA4\u8C03\u7814\u8303\u56F4");let t=Array.from(String(e??"").replace(/\s+/gu," ").trim()).slice(0,128).join("");return[Hy(n),Gy(n,t),Wy(n),qy(n),$y(n)]}function _i(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function Qe(n,e,t,i,r,s=450,o="#fff",a="left",l=n.canvas.width){n.font=s+" "+r+'px "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif',n.fillStyle=o,n.textAlign=a,n.textBaseline="middle",n.fillText(e,t,i,l)}function dt(n,e,t,i,r,s,o){i<=0||r<=0||(n.fillStyle=o,n.beginPath(),n.roundRect(e,t,i,r,s),n.fill())}function lr(n,e,t,i,r,s,o=2){n.strokeStyle=s,n.lineWidth=o,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()}function Gp(n=0){return[0,1,2].map(t=>{let i=_i(1536,864),r="#121212";if(dt(i,0,0,1536,864,0,"#f5f5f4"),Qe(i,"OPC / Studio",84,74,33,680,r),Qe(i,"\u7814\u7A76\u5DE5\u4F5C\u5BA4    /    B-01",1452,74,26,500,"#444","right"),lr(i,84,128,1452,128,"#161616"),t===0)Qe(i,"AI \u7F16\u7A0B\u5DE5\u5177",79,330,105,670,r),Qe(i,"\u9009\u578B\u5EFA\u8BAE",79,459,105,670,r),Qe(i,["\u4E09\u6B3E\u6B63\u5F0F\u7248\uFF0C\u9644\u5F55\u4FDD\u7559\u6D4B\u8BD5\u7248 D","\u56DB\u6B3E\u5019\u9009\uFF0CD \u4E0D\u53C2\u4E0E\u4EF7\u683C\u6BD4\u8F83","\u4E09\u6B3E\u6B63\u5F0F\u7248"][n],84,617,36,510,"#3b3b3b"),Fu(i,802,179,605,535);else if(t===1){Qe(i,"\u6309\u6708\u4ED8\uFF0CC \u7684\u4EF7\u683C\u6700\u4F4E\u3002",80,245,72,670,r),Qe(i,"\u5DE5\u5177 A \u82E5\u9009\u62E9\u5E74\u4ED8\uFF0C192 \xF7 12 = 16\u3002",84,342,37,450,"#414141");for(let s=0;s<3;s++){let o=465+94*s,a=[20,24,18][s];Qe(i,"ABC"[s],88,o,42,600,r),dt(i,202,o-21,a*43,42,1,s===2?"#141414":"#aaa"),Qe(i,String(a),238+a*43,o,38,660,r)}}else Qe(i,"\u6839\u636E\u4F7F\u7528\u573A\u666F\u9009\u62E9",79,234,76,680,r),[["C","\u77ED\u671F\u8BD5\u7528","\u6309\u6708\u652F\u4ED8 18"],["A","\u5168\u5E74\u4F7F\u7528","\u5E74\u4ED8\u6298\u5408\u6BCF\u6708 16"],["B","\u672C\u5730\u8FD0\u884C","\u652F\u6301\u5728\u672C\u673A\u6267\u884C"]].forEach(([o,a,l],c)=>{let u=87+470*c;Qe(i,o,u,433,155,660,r),lr(i,u,552,u+395,552,"#888"),Qe(i,a,u,615,45,640,r),Qe(i,l,u,685,32,410,"#555")});return lr(i,84,757,1452,757,"#aaa"),Qe(i,["\u636E A-01 \u8C03\u7814\u62A5\u544A\u6574\u7406","\u4EF7\u683C\u6838\u9A8C\u8868   /   Codex","\u529F\u80FD\u5BF9\u7167\u4E0E\u53D1\u5E03\u8BB0\u5F55   /   OpenCode\u3001Claude Code"][t]+"     \xB7     \u6837\u4F8B\u6570\u636E",84,805,23,460,"#424242"),Qe(i,t+1+"   /   3",1452,805,26,660,r,"right"),i.canvas})}function Bu(n,e,t,i){let r=i?0:$(t,18.45,21.32),s=i?0:$(t,21.43,22.64),o=i?$(t,.24,2.36):1,a=s>=1,l=a?"\u5DF2\u4EA4\u4ED8":i&&t<2.25?"\u6B63\u5728\u63D0\u4EA4":"\u5DF2\u7B7E\u6536",c=s>.01?2:o>.68?1:0;n.fillStyle="#101011",n.fillRect(0,0,1600,1e3),Qe(n,"OPC / Studio",57,65,38,670),Qe(n,i?"Hermes":"Grok Bot   /   \u4E91\u7535\u8111",1545,66,31,520,"#eee","right"),lr(n,0,122,1600,122,"#333"),Qe(n,"B-01    /    \u8DEF\u6F14\u6F14\u793A\u6587\u7A3F",60,188,38,620),Qe(n,l+"    \xB7    "+(a?3:r>=1?2:1)+" / 3",1544,186,29,520,"#c8c8c8","right");for(let v=0;v<3;v++){let g=257+v*223;if(dt(n,55,g,330,190,11,v===c?"#fafafa":"#252525"),dt(n,60,g+5,320,180,7,"#171717"),v===0||v===1&&r===1||v===2&&a)n.drawImage(e[v],64,g+7,312,175.5);else if(v===c){dt(n,87,g+38,159,14,5,"#dedede");for(let p=0;p<3;p++)dt(n,87,g+81+p*25,(133+p*23)*(.52+r*.48),9,3,"#969696")}else Qe(n,"03",221,g+95,30,570,"#777","center")}let u=427,d=256,f=1115,h=f*9/16;if(n.save(),n.translate(u,d),n.scale(f/1536,h/864),c===0&&n.drawImage(e[0],0,0),c===1){n.drawImage(e[1],0,0);let v=.27+.73*$(r,.04,.885);for(let g=0;g<3;g++){let p=(230+[20,24,18][g]*43)*Math.min(1,v*(1+g*.12));v<1&&dt(n,p,426+94*g,1510-p,78,0,"#f5f5f4")}}else if(c===2){n.drawImage(e[2],0,0);for(let v=0;v<3;v++)n.globalAlpha=1-$(s,v*.2,v*.2+.59),dt(n,65+470*v,313,467,423,2,"#f5f5f4")}n.restore();let m=i?.31+.13*o:.44+.25*r+.31*s;dt(n,u,939,f,4,3,"#383838"),dt(n,u,939,f*m,4,3,"#eee"),Qe(n,i?"\u5DE5\u4F5C\u533A  /  A-01":"\u672C\u673A\u5DF2\u5173\u673A",58,944,24,470,"#aaa")}var Ou={title:"\u9ED1\u5BA2\u677E\u51B3\u8D5B\u8DEF\u6F14",date:"2026-12-19",time:"14:00",lead:20,items:"\u6F14\u793A\u7535\u8111\u3001\u6295\u5F71\u8F6C\u63A5\u5934\u3001\u79BB\u7EBF\u89C6\u9891"};function ku(n,e=1){let{title:t,date:i,time:r}=n,s=Date.parse(i+"T"+r+":00Z"),o=Math.max(0,Math.min(240,Math.round(Number(n.lead)||0))),l=new Date(s-o*6e4).toISOString().slice(0,16);return{id:"C-"+String(e).padStart(2,"0"),title:t,date:i,time:r,lead:o,items:n.items,stamp:l,start:s,steps:[...new Set(n.items.split(/[，,\n、；;]+/).map(c=>c.trim()).filter(Boolean))].map(c=>"\u5E26\u4E0A"+c).concat([l.slice(-5)+"  \u63D0\u524D\u7B7E\u5230",r+"  "+t]),done:new Set}}function Wp(n,e,t,i){let r="#0d0d0f";dt(n,0,0,750,1540,0,r),Qe(n,"9:41",68,62,31,650);for(let l=0;l<4;l++)dt(n,555+l*13,76-7*(l+1),9,7*(l+1),2,"#fff");dt(n,628,47,61,29,7,"#999"),dt(n,631,50,55,23,5,r),dt(n,634,53,49,17,4,"#fff"),Qe(n,"OPC / Studio",49,184,45,660),Qe(n,"\u4EA4\u4E92\u9884\u6F14",699,185,23,440,"#aaa","right"),lr(n,45,249,704,249,"#373737");let s=t>28.6&&t<31.15,o=t>=31.15,a=t>34.24;if(!s&&!o)Qe(n,"\u6F14\u793A\u6587\u7A3F\u5DF2\u5B8C\u6210",46,399,71,660),Qe(n,"B-01    /    Grok Bot    \xB7    3 \u9875",49,487,34,440,"#bbb"),n.drawImage(e[0],49,595,652,367),n.drawImage(e[1],49,984,315,177),n.drawImage(e[2],386,984,315,177),dt(n,49,1295,652,113,65,"#fff"),Qe(n,"\u67E5\u770B\u6F14\u793A\u6587\u7A3F",375,1350,40,600,"#111","center");else if(s){Qe(n,"\u65B0\u4EFB\u52A1",47,413,78,660),Qe(n,"\u7528\u624B\u673A\u76F4\u63A5\u4EA4\u7ED9 Grok Bot",49,511,36,450,"#aaa");let l=[i.title,i.date.replaceAll("-"," / ")+"     "+i.time,"\u63D0\u524D "+i.lead+" \u5206\u949F\u7B7E\u5230","\u751F\u6210\u65F6\u95F4\u5B89\u6392\u548C\u51C6\u5907\u6E05\u5355"],c=$(t,28.9,30.54)*4;l.forEach((u,d)=>Qe(n,u.slice(0,Math.max(0,Math.ceil((c-d)*u.length))),51,704+105*d,44,d===0?610:450,"#efefef","left",634)),dt(n,49,1270,652,113,65,"#fff"),Qe(n,"\u53D1\u9001\u4EFB\u52A1",375,1326,42,600,"#111","center")}else Qe(n,a?"\u51C6\u5907\u6E05\u5355":"\u6B63\u5728\u6574\u7406\u2026",45,400,76,650),Qe(n,i.id+"    /    \u624B\u673A\u65B0\u5EFA    \xB7    "+(a?"\u5DF2\u5B8C\u6210":"\u5DF2\u7B7E\u6536"),49,486,33,490,"#ccc"),Qe(n,i.title,49,625,40,620,"#fff","left",651),Qe(n,i.date+"     "+i.stamp.slice(-5)+" \u7B7E\u5230",49,685,32,470,"#aaa"),i.steps.slice(0,5).forEach((l,c)=>{n.globalAlpha=$(t,32.16+c*.27,32.57+c*.29);let u=818+89*c;n.beginPath(),n.arc(77,u,16,0,Math.PI*2),n.strokeStyle="#ccc",n.lineWidth=2,n.stroke(),i.done.has(c)&&(n.fillStyle="#fff",n.fill()),Qe(n,l,120,u,36,480,"#fafafa","left",571)}),n.globalAlpha=1,a&&(dt(n,49,1300,652,113,65,"#fff"),Qe(n,"\u67E5\u770B\u6E05\u5355",375,1358,40,590,"#111","center"));dt(n,246,1492,258,10,8,"#ddd")}function Yy(n,e){let t=document.createElement("a"),i=URL.createObjectURL(n);t.href=i,t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(i),6e4)}function Xp(n){let e=o=>new Date(o).toISOString().slice(0,19).replace(/[-:]/g,""),t=o=>o.replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/([,;])/g,"\\$1"),i=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//OPC//Studio//ZH","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+n.id+"-"+n.start+"@opc.example","DTSTAMP:"+e(Date.now())+"Z","DTSTART:"+e(n.start-n.lead*6e4),"DTEND:"+e(n.start+18e5),"SUMMARY:"+t(n.title+" \xB7 \u7B7E\u5230\u4E0E\u8DEF\u6F14"),"DESCRIPTION:"+t(n.steps.join(`
`)),"END:VEVENT","END:VCALENDAR"],r=new TextEncoder,s=i.map(o=>{let a="",l=0;for(let c of o){let u=r.encode(c).length;l+u>72&&(a+=`\r
 `,l=1),a+=c,l+=u}return a}).join(`\r
`);Yy(new Blob([s+`\r
`],{type:"text/calendar;charset=utf-8"}),n.id+"-\u65E5\u7A0B.ics")}function qp(n){let e=_i(1280,1810);dt(e,0,0,1280,1810,0,"#fff"),Qe(e,"OPC / Studio",92,112,48,660,"#111"),Qe(e,n.id+"    /    \u624B\u673A\u4EFB\u52A1",1180,112,30,500,"#333","right"),lr(e,92,182,1180,182,"#111"),Qe(e,"\u51C6\u5907\u6E05\u5355",88,341,102,680,"#111"),Qe(e,n.title,94,475,58,570,"#161616","left",1060),Qe(e,n.date+"    /    "+n.time+" \u5F00\u59CB    /    \u63D0\u524D "+n.lead+" \u5206\u949F\u7B7E\u5230",94,567,39,470,"#555");let t=Math.min(123,1e3/n.steps.length);n.steps.forEach((i,r)=>{let s=700+r*t;e.strokeStyle="#444",e.lineWidth=2,e.strokeRect(97,s-17,33,33),n.done.has(r)&&dt(e,103,s-11,21,21,0,"#171717"),Qe(e,i,180,s,Math.min(42,t*.59),530,"#181818","left",976),lr(e,94,s+t*.46,1173,s+t*.46,"#bbb")}),Qe(e,"\u79FB\u52A8\u7AEF\u9884\u6F14     /     \u672C\u5730\u751F\u6210",93,1730,28,420,"#666"),_s([e.canvas],n.id+"-\u51C6\u5907\u6E05\u5355")}var xa=new G;function si(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;xa.copy(e),xa[i]=0,xa.normalize();let c=.5*o/(o+a),u=1-xa.angleTo(n)/l;return Math.sign(xa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var uo=class n extends Qn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,u=new G(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=d.length/6,v=new G,g=.5/o;for(let p=0,A=0;p<d.length;p+=3,A+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*s,d[p+1]=u.y*Math.sign(l.y)+c.y*s,d[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),h[A+0]=si(v,c,"z","y",s,i),h[A+1]=1-si(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),h[A+0]=1-si(v,c,"z","y",s,i),h[A+1]=1-si(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),h[A+0]=1-si(v,c,"x","z",s,e),h[A+1]=si(v,c,"z","x",s,i);break;case 3:v.set(0,-1,0),h[A+0]=1-si(v,c,"x","z",s,e),h[A+1]=1-si(v,c,"z","x",s,i);break;case 4:v.set(0,0,1),h[A+0]=1-si(v,c,"x","y",s,e),h[A+1]=1-si(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),h[A+0]=si(v,c,"x","y",s,e),h[A+1]=1-si(v,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Zy=`varying vec3 norm; varying vec3 eye; varying vec3 pp;
void main(){ vec4 v=modelViewMatrix*vec4(position,1.);
eye=-v.xyz; norm=normalMatrix*normal; pp=position;gl_Position=projectionMatrix*v;}`,Jy=`varying vec3 norm; varying vec3 eye;varying vec3 pp;
uniform float tone,alpha,t;
float soft(float d,float w){return exp(-d*d/(w*w));}
void main(){
 vec3 n=normalize(norm), v=normalize(eye),r=reflect(-v,n);
 float edge=pow(1.-abs(dot(v,n)),2.);
 float key=.49*soft(r.x-.27*r.y+.63-.045*sin(t),.146)+.19*soft(r.y-.28,.43);
 float rim=.77*soft(r.x+r.y*.4-.89,.06)+.45*soft(r.z+.04,.082);
 float rough=fract(sin(dot(gl_FragCoord.xy,vec2(32.47,51.01)))*373.7)-.5;
 float shade=.58+.37*n.y+.14*n.z;
 float x=tone*shade+.19*tone*sin(pp.x*1.1+t*.33)+(.22+tone*.77)*(key+rim)+edge*.34+rough*.024;
 gl_FragColor=vec4(vec3(x),alpha);
}`;function ya(n){return new It({uniforms:{tone:{value:n},alpha:{value:1},t:{value:0}},vertexShader:Zy,fragmentShader:Jy})}function Mi(n,e,t,i,r,s,o,a,l){let c=r>0?new uo(e,t,i,3,r):new Qn(e,t,i),u=new Pt(c,l);return u.position.set(s,o,a),n.add(u),u}function Ky(n){let e=new Vn(n.canvas);return e.anisotropy=4,e}function fo(n,e,t,i,r,s,o,a){let l=Ky(e),c=new It({uniforms:{face:{value:l},ratio:{value:t/i},rad:{value:r/i},light:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float light,ratio,rad;uniform sampler2D face;
 void main(){ vec2 s=vec2(ratio,1.);vec2 d=abs(u-.5)*s-s*.5+rad;
 if(length(max(d,vec2(0.)))>rad)discard;
 vec4 sampleColor=texture2D(face,u);
 if(sampleColor.a<.48)discard;
 vec3 a=sampleColor.rgb;
 gl_FragColor=vec4(a*light,1.);
 }`}),u=new Pt(new nr(t,i),c);return n.add(u),u.position.set(s,o,a),{m:u,tx:l,c:e,lamp:c.uniforms.light}}function jy(){let n=_i(1950,1260),e=n.createLinearGradient(0,0,1880,1200);["#333436","#626365","#2d2d30","#444549"].forEach((i,r)=>e.addColorStop(r/3,i)),dt(n,0,0,1950,1260,56,e),dt(n,171,70,1608,668,44,"#252526"),[["esc","\u263C","\u2212","+","\u25A4","\u25C9","\u25CC","\u25C1","\u2161","\u25B7","\u2212","+","\u25CF"],["~","1","2","3","4","5","6","7","8","9","0","-","=","delete"],["tab","Q","W","E","R","T","Y","U","I","O","P","[","]","\uFF3C"],["caps","A","S","D","F","G","H","J","K","L",";","'","return"],["shift","Z","X","C","V","B","N","M",",",".","/","shift"],["fn","ctrl","option","cmd"," ","cmd","option","\u25C0","\u25BC","\u25B6"]].forEach((i,r)=>{let s=i.map(l=>l===" "?5.9:l==="shift"?2.1:l.length>1?1.47:1),o=1578/s.reduce((l,c)=>l+c,0),a=186;i.forEach((l,c)=>{let u=86+r*107,d=o*s[c]-9;dt(n,a,u,d,100,14,"#050505"),dt(n,a+1,u,d-2,96,13,"#646467"),dt(n,a+2,u+2,d-4,93,12,"#171719"),Qe(n,l,a+d/2,u+50,l.length===1?23:18,470,"#cbcbd0","center"),a+=o*s[c]})});for(let i of[41,1821])for(let r=0;r<11;r++)for(let s=0;s<82;s++)dt(n,i+r*8,85+s*8,4,4,1.5,"#141415");return dt(n,607,775,735,443,33,"#19191a"),dt(n,610,778,729,437,30,e),lr(n,641,1218,1298,1218,"#88898b",3),n}function $p(n){let e=ya(.38),t=ya(.63),i=ya(.06),r=ya(.015),s=ya(.23),o=new ns({color:328966}),a=new Yt,l=new Yt,c=new Yt;n.add(a,l,c);let u=new Yt;a.add(u),u.position.set(0,-1.53,-.15);let d=new Yt;u.add(d),Mi(u,5.14,.158,3.354,.076,0,-.145,1.651,e),Mi(u,4.92,.048,3.176,.022,0,-.225,1.657,i),Mi(u,1,.052,.03,.012,0,-.093,3.329,i);let f=fo(u,jy(),5.048,3.261,.11,0,-.064,1.65);f.m.rotation.x=-Math.PI/2;let h=new Pt(new Yo(.083,.083,4.58,32),i);h.rotation.z=Math.PI/2,h.position.set(0,-.052,.012),u.add(h),Mi(d,5.14,3.319,.104,.051,0,1.64,0,e),Mi(d,5.102,3.28,.019,.008,0,1.64,.052,o);let m=fo(d,_i(1600,1e3),4.986,3.116,.087,0,1.681,.063);Mi(d,.63,.065,.009,.004,0,3.213,.069,o);let v=_i(440,144);Qe(v,"OPC / Studio",220,69,52,640,"#222222","center");let g=fo(d,v,1.094,.359,.12,0,1.6,-.056);g.m.rotation.y=Math.PI,g.m.rotateZ(Math.PI);for(let _ of[-1,1])for(let C=0;C<2;C++)Mi(u,.015,.046,.217,.007,_*2.57,-.137,.379+C*.398,o);Mi(c,5.19,3.267,.135,.0675,0,0,0,t),Mi(c,5.16,3.239,.075,.036,0,0,.041,i);let p=fo(c,_i(1600,1e3),5.11,3.194,.071,0,0,.082);function A(_,C,I,B,U,F){let O=new Cr,V=_/2,z=C/2;O.moveTo(-V+I,-z),O.lineTo(V-I,-z),O.quadraticCurveTo(V,-z,V,-z+I),O.lineTo(V,z-I),O.quadraticCurveTo(V,z,V-I,z),O.lineTo(-V+I,z),O.quadraticCurveTo(-V,z,-V,z-I),O.lineTo(-V,-z+I),O.quadraticCurveTo(-V,-z,-V+I,-z);let Y=new Pt(new ss(O,{depth:B,bevelSegments:5,bevelSize:.022,bevelThickness:.021,curveSegments:15}),F);Y.position.z=U,l.add(Y)}A(1.748,3.576,.326,.151,-.097,t),A(1.713,3.544,.315,.021,.066,o);let M=fo(l,_i(750,1540),1.642,3.372,.273,0,0,.114),y=_i(350,93);dt(y,0,0,350,93,46,"#000"),dt(y,272,23,48,47,24,"#171818"),dt(y,282,29,20,17,9,"#292b30"),fo(l,y,.51,.136,.067,0,1.563,.116),Mi(l,.035,.431,.055,.014,.902,.456,-.01,s);for(let _=0;_<2;_++)Mi(l,.032,.235,.052,.014,-.9,.83-.35*_,e);let T,S,b,L;return{laptop:a,desktop:c,phone:l,update:(_,C,I,B)=>{for(let V of[e,t,i,r,s])V.uniforms.t.value=_;d.rotation.x=-.184+1.748*B,m.lamp.value=1-$(B,.19,.87),L!==C&&(T=S=b=null,L=C);let U=Math.min(75,Math.round(_*30));a.visible&&U!==T&&(Bu(m.c,C,_,!0),m.tx.needsUpdate=!0,T=U);let F=Math.min(700,Math.round(_*30));c.visible&&F!==S&&(Bu(p.c,C,_,!1),p.tx.needsUpdate=!0,S=F);let O=[Math.floor(Math.min(35,_)*30),I.title,I.id,I.done.size].join();l.visible&&b!==O&&(Wp(M.c,C,_,I),M.tx.needsUpdate=!0,b=O)},poster:{local:m.c.canvas,cloud:p.c.canvas,mobile:M.c.canvas}}}var Qy=`varying vec3 norm;varying vec3 toEye;varying vec3 aim;
void main(){vec4 eye=modelViewMatrix*vec4(position,1.); toEye=-eye.xyz;
 aim=normalize(-(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz);
norm=normalize(normalMatrix*normal);gl_Position=projectionMatrix*eye;}`,e_=`varying vec3 norm;varying vec3 toEye;varying vec3 aim;
uniform float flare,t,light,alpha,logo,hero;
uniform sampler2D image;
float glow(vec3 v,vec3 pos,float power){return pow(max(0.,dot(v,normalize(pos))),power);}
void main(){
 vec3 n=normalize(norm), eye=normalize(toEye);
 float edge=1.-max(0.,dot(n,eye));
 float fac=glow(n,vec3(-.48,.77,.32),9.);
 float band=glow(n,vec3(-.45+.24*sin(t*.39),.8,.12),23.);
 float trail=glow(n,vec3(.61,-.64,.29),18.);
 float grain=fract(sin(dot(gl_FragCoord.xy,vec2(31.47,71.01)))*423.733)-.5;
 float x=.029+.02*n.y+.115*fac+.67*band+.24*trail+.19*pow(edge,1.18)+.77*pow(edge,5.2);
 x+=.28*glow(n,vec3(.89,.41,.15),19.)+.027*grain;
 vec3 axisX=normalize(cross(vec3(0.,1.,0.),aim));
 vec3 axisY=cross(aim,axisX);
 vec2 uv=vec2(dot(n,axisX),dot(n,axisY))*.5+.5;
 float stamp=texture2D(image,uv).a;
 float line=.38*sin(t*.67+n.x*3.)+.6;
 x=mix(x*light,1.,stamp*logo);
 x+=flare*(.17+.94*pow(edge,2.));
 gl_FragColor=vec4(vec3(x),alpha);
}`;function t_(n){let e=n==="t"?_i(512,512):null;e&&Qe(e,"TRAE",256,256,87,700,"#fff","center");let t=new Vn(e?e.canvas:ii(n));return new Pt(new os(1,84,52),new It({uniforms:{image:{value:t},flare:{value:0},t:{value:0},light:{value:1},alpha:{value:1},logo:{value:1},hero:{value:+(n==="g")}},vertexShader:Qy,fragmentShader:e_,transparent:!0}))}var n_=`attribute vec4 flow; varying float strength;
uniform float time,open,pulse,wide,px,ratio,seed;
void main(){
 float tau=6.2831853;
 float a=position.x*6.2831853+time*(.082+.094*flow.z);
 float b=position.y;
 float r=position.z;
 float power=1.;
 float dis=1.-smoothstep(0.,1.,(open-flow.w*.48)*1.93);
 vec3 p;
 if(seed>.5){
   r=1.07+.079*sin(5.*a+time)+.04*sin(6.*b-a*2.+time)+.12*flow.x;
   p=vec3(r*cos(b)*sin(a),r*sin(b),r*cos(b)*cos(a));
   power=.74*smoothstep(.54,1.04,length(p.xy))+.09;
 }else if(flow.x<.62){
   float plane=flow.y;
   float orbit=plane<.33?1.32:plane<.67?1.65:1.94;
   a+=time*.31*(.5-plane)+5.9*dis;
   r=orbit+.03*b+flow.z*.007;
   float k=plane<.33?-.35:plane<.67?.46:-.82;
   k+=.18*sin(time*.26)+dis*.6;
   float pitch=plane<.33?.22:plane<.67?.14:.39;
   pitch+=.077*cos(time*.51+plane*.6);
   p=r*vec3(cos(a),sin(a)*sin(pitch),sin(a)*cos(pitch));
   p.xy=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xy;
   power=.16+.37*pow(.5+.5*sin(a*3.+time*2.),3.);
   if(flow.z>.992)power=1.;
 }else{
   r=1.06+.034*cos(5.*a+time)+.45*pow(flow.w,6.)+flow.z*.051;
   p=vec3(r*cos(b)*sin(a),r*sin(b),r*cos(b)*cos(a));
   power=.08+.55*smoothstep(.7,1.12,length(p.xy));
 }
 float spin=dis*(2.9+1.49*flow.z);
 p.xy=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*p.xy;
 p*=1.+dis*(2.8+3.72*flow.z)+pulse*.071;
 p.z+=dis*(flow.w-.5)*6.;
 vec4 cam=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*cam;
 gl_PointSize=px*max(1.,(.63+1.35*flow.w+3.8*step(.992,flow.z))*ratio);
 strength=power*(.3+.86*flow.w)*wide*(1.-smoothstep(.46,1.,dis));
 strength+=.33*pulse*wide;
}`,i_=`varying float strength;void main(){
 float d=length(gl_PointCoord-.5);if(d>.5)discard;
 gl_FragColor=vec4(vec3(1.),(1.-smoothstep(.06,.5,d))*strength);}`;function r_(n){let e=1063,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296),i=[],r=[];for(let a=0;a<(n?12600:21900);a++)i.push(t(),Math.asin(2*t()-1),t()),r.push(t(),t(),t(),t());let s=new cn;s.setAttribute("position",new Jt(i,3)),s.setAttribute("flow",new Jt(r,4));let o=new tr(s,new It({uniforms:{time:{value:0},pulse:{value:0},open:{value:0},ratio:{value:1},px:{value:1},wide:{value:0},seed:{value:Number(n)}},vertexShader:n_,fragmentShader:i_,transparent:!0,depthWrite:!1,blending:ra}));return o.renderOrder=6,o.frustumCulled=!1,o}function Yp(n){let e={};for(let i of["g","h","t","a","o","c"]){let r=new Yt,s=t_(i);r.add(s);let o=["g","t"].includes(i)?r_(i==="t"):null;o&&r.add(o),n.add(r),e[i]={node:r,body:s,stars:o}}function t(i,r,s,o,a,l){let{node:c,stars:u,body:d}=e[i],f=d.material.uniforms;if(c.visible=o>.002&&a>.001,!c.visible)return c;let h=i==="g";if(f.t.value=r,f.flare.value=h?Math.sin($(r,13.34,14.97)*Math.PI):0,f.logo.value=(h?$(r,13.72,14.98):1)*s,f.alpha.value=o,f.light.value=s,u){let m=u.material.uniforms;m.time.value=r,m.open.value=h?$(r,11.53,14.68):1,m.pulse.value=f.flare.value,m.wide.value=h?$(r,11.8,12.46):o,m.px.value=l,m.ratio.value=Math.min(1.6,Math.max(.51,a*1.3))}return c}return{show:t,objects:e}}var Ma=Math.PI,po=n=>Math.sin(Ma*n);function cr(n,e,t,i,r){if(i<.5||r<=.001)return;let s=n.createRadialGradient(e,t,0,e,t,i);[0,.21,.53,1].forEach((o,a)=>s.addColorStop(o,"rgba(240,242,245,"+r*[1,.59,.18,0][a]+")")),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function _a(n,e,t,i,r){n.fillStyle="rgba(255,255,255,"+Je(r)+")",n.beginPath(),n.arc(e,t,i,0,2*Ma),n.fill()}function bs(n,e,t,i,r,s){if(r<.01)return;let o=.5*(e.x+t.x),a=.5*(e.y+t.y)+i;if(n.beginPath(),n.moveTo(e.x,e.y),n.quadraticCurveTo(o,a,t.x,t.y),n.lineWidth=1.1,n.strokeStyle="rgba(255,255,255,"+r+")",n.stroke(),s>0&&s<1)for(let l=0;l<58;l++){let c=Je(s-l*.0027),u=1-c,d=u*u*e.x+2*u*c*o+c*c*t.x,f=u*u*e.y+2*u*c*a+c*c*t.y;_a(n,d,f,2.58-l*.03,1-l/58),l===0&&cr(n,d,f,27,.82)}}var Zp='"Segoe UI","Microsoft YaHei",sans-serif';function s_(n,e,t,i){let r=t/2,s=i*.495,o=Math.min(t*.101,i*.131),a="One more thing",l=$(e,7.52,8.38),c=$(e,9.71,10.55);n.save(),n.textAlign="center",n.textBaseline="middle",n.font="620 "+o+"px "+Zp,n.letterSpacing=-.036*o+"px";let u=n.measureText(a+".").width,d=n.measureText(".").width;n.fillStyle="rgba(255,255,255,"+l*(1-c)+")",n.fillText(a,r-d*.5,s);let f=$(e,9.95,13.55),h=r+(u-d)*.5,m=s+o*.283,v=Math.min(t*.354,i*.515),g=T=>{let S=Ma*(T*2.52-.13),b=T*T*(3-2*T),L=v*Math.sin(Ma*T)**.88;return[ie(h,r,b)+L*(Math.cos(S)*.885-.14),ie(m,s,b)+L*Math.sin(S)*.61]};if(f>0&&f<1){n.globalCompositeOperation="lighter";let T=po(f)**.52;for(let S=0;S<620;S++){let b=S/620,L=Je(f-b*.26*T),[w,_]=g(L),C=b*61+Math.sin(S*.3),I=b*v*(.083+.093*Math.sin(S*3.44));_a(n,w+Math.cos(C)*I,_+Math.sin(C)*I,.4+S%9*.124,(1-b)*.84*T)}for(let S=1;S<98;S++){let b=1-S/98,[L,w]=g(Je(f-.109*(1-b)*T));_a(n,L,w,.75+b*2.9,T*b)}}let[p,A]=g(f),M=l*(1-$(e,13.22,14.48)),y=ie(o*.068,Math.max(3,i*.006),$(e,9.97,10.82));f>0&&cr(n,p,A,i*(.05+.12*po(f)),M*.54),_a(n,p,A,y,M),n.restore()}function o_(n,e,t,i,r){if(!(r<.001))for(let s=0;s<745;s++){let o=s*2.39996+i*.007,a=Math.abs(Math.sin(s*74.254)*2778.354)%1,l=Math.sqrt(Math.abs(Math.sin(s*13.047)*12574.267)%1);l*=1.33+(1-$(i,12,15))*1.2;let c=(.5+.57*Math.sin(o)*l)*e,u=(.48+.56*Math.cos(o)*l)*t;if(c<0||c>e||u<0||u>t)continue;let d=r*(.085+.48*a**4);_a(n,c,u,.37+a*.74,d)}}function Jp(n){let e=n.querySelector(".showGPU"),t=n.querySelector(".showTitles").getContext("2d"),i=n.querySelector(".showSky").getContext("2d"),r=new is,s=new ln(32,1,.2,80),o;try{o=new oo({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0})}catch{}let a=!!o,l=$p(r),c=Yp(r),{laptop:u,phone:d,desktop:f}=l,h=14;s.position.z=h;let m=0,v=0,g=1,p=0,A={},M=[];function y(){let b=n.clientWidth,L=n.clientHeight,w=Math.min(2,devicePixelRatio);if(!(m===b&&v===L&&w===g)){m=b,v=L,g=w,p=v/8,a&&(o.setPixelRatio(g),o.setSize(m,v,!1));for(let _ of[t,i])_.canvas.width=m*g,_.canvas.height=v*g,_.setTransform(g,0,0,g,0,0);s.fov=2*Math.atan(4/h)*180/Ma,s.aspect=m/v,s.updateProjectionMatrix()}}function T(b,L,w,_){y(),M=[],A={};let C=m/v<1.07,I=$(b,36.55,39.49),B=$(b,41.12,43.18),U=1-B,F=_*I*U;function O(Fe,Oe,X,be,Ke,Xt,Pn,pr,mr,gr,Ei,Ai){X=ie(X,.5,B),be=ie(be,.5,B);let Ci=Ke*U-Math.sin(F)*(X-.5)*m/p,Yn=(X-.5)*m*Math.cos(F)+Math.sin(F)*Ke*p,Xi=(h-Ci)/h;Fe.position.set(Yn*Xi/p,(.5-be)*v*Xi/p,Ci),Fe.scale.setScalar(Math.max(0,Xt*U*Xi/p)),Fe.rotation.set(Pn,pr+F*.7,mr,"YXZ");let Is=A[Oe]={x:m/2+Yn,y:be*v,r:Math.max(.01,gr*Xt*U/2),h:Ei*Xt*U};return Ai&&Fe.visible&&Xt>1&&U>.7&&M.push({...Is,id:Oe}),Is}function V(Fe,Oe,X,be=16,Ke=1){Ke<.001||Qe(t,Fe,Oe.x,Oe.y+X,be,570,"rgba(255,255,255,"+Je(Ke)+")","center")}function z(Fe,Oe,X,be,Ke=610){X<.001||Qe(t,Fe,m/2,v*Oe,be,Ke,"rgba(255,255,255,"+Je(X)+")","center",m*.9)}t.clearRect(0,0,m,v),i.clearRect(0,0,m,v),dt(i,0,0,m,v,0,"#000");let Y=$(b,.34,4.05),ge=$(b,3.81,6.055),ve=$(b,6.02,6.64),Ce=$(b,16.89,19.01),Ge=$(b,22.83,25.69),ke=$(b,25.52,27.3),se=$(b,30.69,32.09),q=$(b,33.63,35),j=1-$(b,41.78,43.17),Me=b<6.7,Se=$(b,37,39.6),W=po($(b,2.1,6.15));u.visible=(Me||Se>.002)&&U>.001;let we=Me?Math.min(m*(C?ie(.95,.78,Y):ie(.712,.473,Y)),v*ie(.775,.735,Y)):Math.min(m*.265,v*.401)*Se,ue=Me?C?.45-.05*ge:.398-.026*Y-.158*ge:C?.651:.565,R=O(u,"laptop",Me?.5:C?.235:.227,ue,Me?.1:-.9,we/5.14,Me?.034+.082*Y+.13*W:.25,Me?-.16-.38*Y+.235*ge:.366,Me?.013*W:0,5.14,3.4,!Me);if(Me){let Fe=1-ve;cr(i,m*.499,v*.531,we*.823,.153*Fe),i.save(),i.translate(m*.51,v*(C?.68:.789-.092*ge)),i.scale(1,.113),cr(i,0,0,we*.676,Fe*.27),i.restore(),b>2.2&&z("B-01 \u5DF2\u7B7E\u6536",C?.79:.865,$(b,2.18,2.65)*(1-$(b,3.65,4.22)),Math.min(28,m*.055))}let J=1-ve+$(b,12.38,13.79);e.style.opacity=Je(J)*j,o_(i,m,v,b,$(b,10.77,14.62)*(1-$(b,16.1,18.98)*.57)*j),b>=7&&b<14.54&&s_(t,b,m,v);let Z=Je($(b,11.99,14.28)),te=po($(b,13.33,14.74)),ce=Math.min(m*.195,v*.177)*(Z+te*.19),Te=ie(C?.5:.211,C?.163:.226,Ge),re=ie(ie(.5,Te,Ce),C?.734:.727,I),me=ie(ie(.467,C?ie(.264,.209,Ge):.474,Ce),C?.371:.36,I),Xe=ie(ie(ce,Math.min(v*(C?.071:.104),m*.11)*(1-.24*ke+.14*se),Ce),Math.min(v*.072,m*.075),I),Ne=c.show("g",b,1,Z,Xe/130,g),D=O(Ne,"g",re,me,.6,Xe,0,0,0,2,2,b>16.83);b>11.75&&(cr(i,D.x,D.y,Math.max(1,Xe*3.5),(.168+.36*te)*Z*j),cr(i,D.x-Xe*.65,D.y-Xe*.64,Xe*1.19,.155*Z*j));let E=$(b,14.55,15.49)*(1-$(b,16.81,17.58));z("Grok Bot",.825,E,Math.min(m*.103,v*.064),650);let K=$(b,18.02,18.91)*(1-$(b,41,41.54));V("Grok Bot",D,Xe*(C?1.58:1.66)+9,Math.min(v*.026,m*.039,27),K);let ne=$(b,17.05,19.16),xe=Math.min(m*(C?.849:.53),v*.856),N=po($(b,17.1,19.755)),oe=ie(xe*ne*(1-.964*Ge),Math.min(m*.235,v*.343),Se);f.visible=oe>1&&b<43&&!(Ge===1&&Se<.01);let ae=O(f,"cloud",ie(ie(C?.5:.663,.83,Ge),C?.664:.68,I)+N*.086,ie(ie(C?.624:.503,.358,Ge),C?.668:.736,I),-1.4,oe/5.19,.029+.284*N,ie(.196,.14,Se)+N*.725,-.018+.12*N,5.19,3.267,b>18.6);f.visible&&(bs(i,D,ae,-v*.068,Je(.38*ne*(1-Ge)+I*.3)*j,$(b,17.26,19.06)),cr(i,ae.x,ae.y,ae.r*1.58,.206*ne*j));let Ee=$(b,23.24,25.55),Le=ie(Math.min(m*.585,v*(C?.257:.348))*Ee*(.84+.16*ke-.12*se+.12*q),Math.min(m*.113,v*.122),I);d.visible=Le>1&&b<43.16;let _e=ie(ie(C?.65:.793,C?.59:.644,Ee)-.035*ke+.061*se-.064*q,C?.867:.854,I),Ue=ie(C?.573:.483,C?.582:.669,I),Ye=O(d,"phone",_e,Ue,1.13,Le/1.8,.075-.063*ke,.3*(1-ke)+1.16*(1-Ee)+.224*po(se)-.2*I,-.074+.068*ke+I*.108,1.8,3.64,b>=24.78);d.visible&&(cr(i,Ye.x,Ye.y,Le*1.5,.159*j),bs(i,Ye,D,-v*.084,.35*Ee*j,$(b,30.77,32.28)),bs(i,D,Ye,v*.041,.155*Ee*j,$(b,33.17,34.32)));let qe=C?.128:.142,De=(Fe,Oe,X)=>z(Fe,qe,$(b,Oe,Oe+.59)*(1-$(b,X-.47,X)),Math.min(35,v*.038,m*.049));De("\u672C\u673A\u5DF2\u5173\u673A\uFF0CB-01 \u7EE7\u7EED\u5236\u4F5C",18.93,22),De("\u4E09\u9875\u6F14\u793A\u6587\u7A3F\u5DF2\u4EA4\u4ED8",22,23.64);function nt(Fe,Oe,X){let be=$(b,Oe,Oe+.55)*(1-$(b,X-.41,X));be<.001||Qe(t,Fe,m*(C?.5:.224),v*(C?.113:.193),Math.min(32,v*.036,m*.046),600,"rgba(255,255,255,"+be+")","center",m*(C?.91:.382))}nt(C?"\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1":"\u5728\u624B\u673A\u4E0A\u53D1\u8D77\u4E00\u9879\u65B0\u4EFB\u52A1",28.32,31.28),nt(w.id+"  \xB7  \u624B\u673A\u72EC\u7ACB\u53D1\u8D77",31.44,34.36);let H=$(b,37.08,39.26)*j,Ae=I*Math.min(m*.09,v*.087),k=O(c.show("t",b,1,H,Ae/131,g),"t",.5,.219,.92,Ae,0,0,0,2,2,!0),le=O(c.show("h",b,.82,H,Ae/151,g),"h",C?.241:.255,C?.372:.36,-.37,Ae*.789,0,0,0,2,2,!0);R.y+=we*.305;let pe=$(b,38.61,39.57)*(1-$(b,40.99,41.51)),de=Math.min(v*.024,m*.036,23);if(V("Hermes",le,Ae*.82+22,de,pe),V("\u672C\u5730\u5DF2\u5173\u673A",R,C?v*.078:v*.167,Math.min(16,m*.032),pe*.73),H>0&&(cr(i,k.x,k.y,Ae*3.7,.153*H),bs(i,k,D,-v*.083,.43*H,0),bs(i,k,le,-v*.083,.36*H,0),bs(i,le,R,v*.026,.19*H,0)),["c","a","o"].forEach((Fe,Oe)=>{let X=c.show(Fe,b,.75,H,Ae/230,g),be=Ae*.456,Ke=O(X,Fe,C?[.094,.267,.422][Oe]:[.099,.223,.371][Oe],C?[.505,.556,.498][Oe]:[.508,.569,.514][Oe],[-.4,-.91,.49][Oe],be,0,0,0,2,2,!0);H>0&&bs(i,le,Ke,v*.021,.24*H,0),V(["Codex","Claude Code","OpenCode"][Oe],Ke,be+14,Math.min(m*.021,14),pe*.84)}),l.update(b,L,w,Me?ge:1),a&&J>.002&&b<43.2&&o.render(r,s),!a){t.save(),t.globalAlpha=Je(J)*j,u.visible&&zu(t,l.poster.local,R,we,.62,ge),f.visible&&zu(t,l.poster.cloud,ae,oe,.62,0),d.visible&&zu(t,l.poster.mobile,Ye,Le,2.04,0);for(let[Fe,{node:Oe}]of Object.entries(c.objects)){if(!Oe.visible)continue;let{x:X,y:be,r:Ke}=A[Fe];if(Ke<.2)continue;let Xt=t.createRadialGradient(X,be,0,X,be,Ke);Xt.addColorStop(0,"#000"),Xt.addColorStop(.85,"#252525"),Xt.addColorStop(1,"#aaa"),dt(t,X-Ke,be-Ke,Ke*2,Ke*2,Ke,Xt),Fe==="t"?V("TRAE",A[Fe],0,Ke*.32,H):t.drawImage(ii(Fe),X-Ke,be-Ke,Ke*2,Ke*2)}t.restore()}let ze=$(b,42.75,44.46);if(ze>0){t.save();let Fe=Math.min(m*.142,v*.173)*ie(.77,1,ze);t.font="650 "+Fe+"px "+Zp,t.textBaseline="middle",t.textAlign="center",t.letterSpacing=-.038*Fe+"px",t.fillStyle="rgba(255,255,255,"+ze+")",t.fillText("OPC / Studio",m/2,v*.49),t.restore()}}function S(b,L){return M.slice().reverse().find(w=>Math.abs(b-w.x)<w.r*1.16+6&&Math.abs(L-w.y)<w.h*.54+6)?.id}return{render:T,pick:S,gpu:a}}function zu(n,e,t,i,r,s){let o=i*r*(1-s*.95);n.save(),n.translate(t.x,t.y);let a=i*.053;dt(n,-i*.51,-o*.51,i*1.02,o*1.02,a,"#bcbcbc"),dt(n,-i*.5,-o*.5,i,o,a,"#171717"),s<.92&&n.drawImage(e,-i*.49,-o*.49,i*.98,o*.98),n.restore()}var gn=46.5,kr=[[0,"\u672C\u5730\u4EFB\u52A1",2.89],[3.52,"\u7535\u8111\u5408\u76D6",6.03],[6.69,"\u9ED1\u573A",7.22],[7.52,"One more thing.",9.27],[9.87,"\u53E5\u70B9\u8D77\u98DE",11.7],[13.32,"\u7C92\u5B50\u5524\u9192",15.86],[16.84,"\u4E91\u7AEF\u63A5\u624B",20.21],[23.2,"\u624B\u673A\u6536\u4EF6",27.47],[28.52,"\u624B\u673A\u53D1\u8D77",30.49],[31.11,"\u4E91\u7AEF\u5904\u7406",35.62],[36.55,"\u53CC\u7A7A\u95F4",40.38],[41.11,"\u7247\u5C3E",45.86]],Kp=[3.45,7.22,9.47,16.35,27.69,30.63,35.82,40.68,gn];var mo=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),jp=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n)%60).padStart(2,"0"),go=n=>Math.max(0,kr.findLastIndex(([e])=>e<=n));function Qp({svg:n,state:e,reduce:t,onExit:i,onOld:r}){let s=document.createElement("section");s.id="opcShow",s.setAttribute("aria-label","OPC / Studio \u653E\u6620\u5BA4"),s.hidden=!0,s.tabIndex=-1;let o=(N,oe,ae="",Ee="")=>`<button type="button" data-shot="${N}" class="${Ee}">${ae?n(ae):""}${oe}</button>`,a=(N,oe,ae,Ee="")=>`<button type="button" data-shot="${N}" title="${oe}" aria-label="${oe}" class="onlyIcon ${Ee}">${n(ae)}</button>`;s.innerHTML=`
 <div id="cinema">
   <canvas class="showSky" aria-hidden="true"></canvas>
   <canvas class="showGPU" aria-hidden="true"></canvas>
   <canvas class="showTitles" aria-hidden="true"></canvas>
 </div>
 <div id="showHUD">
   <div id="showNav">
    <button type="button" data-shot="exit" class="showMark" title="\u8FD4\u56DE\u5DE5\u4F5C\u53F0">OPC <span>/</span> Studio</button>
    <span class="testMark">\u4EA4\u4E92\u9884\u6F14</span>
    <div class="showUtilities">
     ${o("director","\u5BFC\u6F14\u6A21\u5F0F","film")}
     ${a("clean","\u9690\u85CF\u63A7\u4EF6\u3000H","eye-off")}
     ${a("full","\u5168\u5C4F\u3000F","expand")}
     ${a("exit","\u8FD4\u56DE\u5DE5\u4F5C\u53F0\u3000Esc","x")}
    </div>
   </div>
   <div id="sceneTools"></div>
   <div class="showTimeline">
    ${a("play","\u64AD\u653E\u6216\u6682\u505C\u3000\u7A7A\u683C","play")}
    <span class="clockNow">00:00</span>
    <div class="timelineTrack">
     <div class="cueDots">${kr.slice(1).map(([N])=>`<i style="left:${N/gn*100}%"></i>`).join("")}</div>
     <input id="movieTrack" type="range" min="0" max="4650" step="1" value="0" aria-label="\u653E\u6620\u8FDB\u5EA6">
    </div>
    <span class="clockEnd">00:46</span>
    ${a("prev","\u4E0A\u4E00\u6BB5\u3000B","skip-back")}
    ${a("next","\u4E0B\u4E00\u6BB5\u3000N","skip-forward")}
   </div>
 </div>
 <aside id="directorDock" hidden>
   <div class="dockLine"><strong>\u5BFC\u6F14\u6A21\u5F0F</strong>${a("director","\u5173\u95ED\u63A7\u5236\u53F0\u3000D","x")}</div>
   <div class="playSwitch">${o("auto","\u8FDE\u7EED\u653E\u6620")}${o("live","\u73B0\u573A\u5206\u6BB5")}</div>
   <div class="cueList">${kr.map(([N,oe],ae)=>`<button type="button" data-shot="cue-${ae}"><span>${jp(N)}</span><strong>${oe}</strong>${n("play")}</button>`).join("")}</div>
   <div class="dockLine">${o("rate","1\xD7")}${o("clean","\u7EAF\u51C0\u753B\u9762","eye-off")}</div>
   <p class="showHelp">\u7A7A\u683C\u6682\u505C\u6216\u7EE7\u7EED \xB7 R \u91CD\u64AD\u5F53\u524D\u6BB5<br>\u5DE6\u53F3\u952E\u9010\u5E27 \xB7 H \u9690\u85CF\u6216\u663E\u793A\u63A7\u4EF6</p>
 </aside>
 <div class="takeNote" role="status"></div>
 <dialog id="shotDialog" aria-labelledby="shotTitle"></dialog>`,document.body.append(s);let l=N=>s.querySelector(N),c=l("#cinema"),u=l("#showHUD"),d=l("#directorDock"),f=l("#shotDialog"),h=l("#movieTrack"),m=l("#sceneTools"),v=N=>s.querySelector('[data-shot="'+N+'"]'),g,p,A=-1,M=0,y=!1,T=1,S=!1,b=!1,L=0,w,_=0,C=0,I=!0,B="",U=0,F=[],O=!1,V=ku(Ou),z=0,Y,ge,ve=!1,Ce={...Ou},Ge,ke=[];function se(N){clearTimeout(ge),l(".takeNote").textContent=N,ge=setTimeout(()=>l(".takeNote").textContent="",2600)}function q(){(e.answer??0)!==A&&(A=e.answer??0,p=Gp(A)),!g&&!O&&(g=Jp(c))}function j(N="show",oe=!0){if(!s.hidden)return;if(Ge=document.activeElement,ke=Array.from(document.body.children).filter(Ee=>Ee!==s&&!Ee.inert&&Ee instanceof HTMLElement&&!["SCRIPT","STYLE"].includes(Ee.tagName)),ke.forEach(Ee=>Ee.inert=!0),s.hidden=!1,O=N==="phone",s.classList.toggle("mobileStudio",O),s.focus({preventScroll:!0}),q(),O){Xe();return}d.hidden=!0,b=!1,S=!1,L=0,T=1,v("rate").textContent="1\xD7",ve=N==="film";let ae={show:0,film:0,reveal:3.52,orbit:9.87,cloud:16.84,dual:40.38,credits:41.2}[N]??0;ue(ae,oe&&N!=="dual")}function Me(N=!1){y=!1,clearTimeout(Y),f.open&&f.close(),s.hidden=!0,s.classList.remove("pure"),ke.forEach(oe=>oe.inert=!1),ke=[],Ge?.focus?.({preventScroll:!0}),I=!0,N?r():i()}function Se(){let N=go(M);s.dataset.idx!==String(N)&&(s.dataset.idx=N,d.querySelectorAll(".cueList button").forEach((oe,ae)=>oe.setAttribute("aria-current",String(N===ae)))),v("auto").setAttribute("aria-pressed",String(!S)),v("live").setAttribute("aria-pressed",String(S))}function W(){let N=M>=6.41&&M<14.13,oe=M>41.24,Ee=(N||oe)&&d.hidden&&!(N&&t&&!ve)&&(y||!U||performance.now()>U);s.classList.toggle("pure",b),u.classList.toggle("invisible",Ee),u.inert=Ee||b,s.classList.toggle("silent",Ee);let Le=[Math.floor(M*100)<2,y,go(M),M>23.21,M>=28.5,M>26,M>34.38,M>39.03,M>=gn,S,t&&!ve].join();if(Le!==B){B=Le,l(".testMark").textContent=t&&!ve?"\u9759\u6001\u5206\u955C \xB7 N \u4E0B\u4E00\u5E55":S?"\u73B0\u573A\u5206\u6BB5":"\u4EA4\u4E92\u9884\u6F14";let _e="";!y&&M<.03?_e=o("play","\u5F00\u59CB\u653E\u6620","play","mainBtn"):M>=gn?_e=o("start","\u91CD\u64AD","rotate-ccw","mainBtn")+o("dual","\u67E5\u770B\u53CC\u7A7A\u95F4","orbit"):M>39.03&&M<41.24?_e=o("explore","\u505C\u7559\u63A2\u7D22","orbit")+o("end","\u7247\u5C3E","skip-forward"):M>=34.38&&M<36.55?_e=o("list","\u67E5\u770B\u6E05\u5355","check-check","mainBtn")+o("dual","\u53CC\u7A7A\u95F4","orbit"):M>=28.5&&M<31.11?_e=o("new","\u7F16\u8F91\u624B\u673A\u4EFB\u52A1","square-pen","mainBtn"):M>23.21&&M<28.5&&(_e=o("slides","\u67E5\u770B\u6587\u7A3F","presentation")+o("new","\u624B\u673A\u65B0\u5EFA","smartphone","mainBtn")),m.innerHTML=_e;let Ue=l('.showTimeline [data-shot="play"]');Ue.innerHTML=n(y?"pause":"play"),Ue.setAttribute("aria-label",t&&!ve?"\u4E0B\u4E00\u5E55":y?"\u6682\u505C":"\u64AD\u653E")}Se(),l(".clockNow").textContent=jp(M),h.value=Math.round(M*100),h.setAttribute("aria-valuetext",kr[go(M)][1]+"\uFF0C"+M.toFixed(2)+" \u79D2"),h.style.setProperty("--trackfill",M/gn*100+"%")}function we(){s.hidden||O||!g||(g.render(M,p,V,L),I=!1,W())}function ue(N,oe=!1,ae=!1){M=Je(N,0,gn),!ae&&t&&!ve&&M<gn&&(M=kr[go(M)][2]),y=!!(oe&&M<gn&&(!t||ve)),(M<36.55||M>=41.12)&&(L=0),C=performance.now(),U=0,we()}function R(N,oe=!0){let ae=Je(N,0,kr.length-1);d.hidden=!0,ue(kr[ae][0],oe)}function J(){if(M>=gn)return ue(0,!0);if(t&&!ve)return Z(1);y=!y,U=y?0:performance.now()+2300,C=performance.now(),W()}function Z(N){if(S&&N===1&&!(t&&!ve)){let oe=Kp.find(ae=>ae>M+.02);return ue(oe??gn,!1)}if(N===1&&M>41.1)return ue(gn);R(go(M)+N,y)}function te(N){if(s.hidden||O||document.hidden||f.open){C=N;return}if(y){let oe=Je((N-C)/1e3,0,.14)*T,ae=Math.min(gn,M+oe),Ee=S?Kp.find(Le=>Le>M+1e-5&&Le<=ae):null;Ee&&(ae=Ee,y=!1),M=ae,M>=gn&&(y=!1),I=!0}C=N,I?we():U&&N>U&&(U=0,W())}function ce(N){let oe=go(M);switch(N){case"exit":return Me();case"play":return J();case"start":return ue(0,!0);case"next":return Z(1);case"prev":return Z(-1);case"rate":T=T===1?.5:T===.5?1.5:1,v("rate").textContent=T+"\xD7";return;case"director":d.hidden=!d.hidden,b=!1,U=0,W();return;case"auto":return S=!1,W();case"live":return S=!0,W();case"clean":b=!b,d.hidden=!0,W();return;case"full":return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>se("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F\u3002"));case"replay":return R(oe,!0);case"list":return E();case"slides":return me(0);case"new":return Ne();case"dual":case"explore":return ue(40.38,!1);case"end":return ue(41.13,!0);case"legacy":return Me(!0);case"studio":return Me();case"homePhone":return Xe();case"close":return re();case"pdf":return _s(p,"B-01-\u9009\u578B\u6F14\u793A\u6587\u7A3F");case"checkPDF":return qp(V);case"ics":return Xp(V);case"backSlide":return me((z+2)%3);case"nextSlide":return me((z+1)%3);case"wake":return re(!0),ue(9.85,!0);case"l2":return re(!0),ue(17,!0);case"l3":return re(!0),ue(28.47,!0);case"endCard":return re(!0),ue(41.13,!0)}if(N.startsWith("cue-"))return R(+N.slice(4),!0);if(N.startsWith("pg-"))return me(+N.slice(3));if(N.startsWith("job-"))return V=F[+N.slice(4)]||V,E()}function Te(N,oe,ae="portable"){y=!1,clearTimeout(Y),W(),d.hidden=!0,f.className=ae,f.innerHTML=`<div class="shotHead"><strong id="shotTitle">${N}</strong>${a(O&&ae!=="homeView"?"homePhone":"close",O&&ae!=="homeView"?"\u8FD4\u56DE":"\u5173\u95ED",O&&ae!=="homeView"?"chevron-left":"x")}</div>${oe}`,f.open||f.showModal(),f.scrollTop=0}function re(N=!1){if(!N&&O)return f.classList.contains("homeView")?Me():Xe();clearTimeout(Y),f.close(),I=!0,C=performance.now(),s.focus({preventScroll:!0})}function me(N=0){z=N,Te("B-01\u3000\u8DEF\u6F14\u6F14\u793A\u6587\u7A3F",`<div class="showPaper"></div><div class="deckFoot">
    <div>${a("backSlide","\u4E0A\u4E00\u9875","chevron-left")}<span>${N+1} / 3</span>${a("nextSlide","\u4E0B\u4E00\u9875","chevron-right")}</div>
    ${o("pdf","\u5BFC\u51FA PDF","download","mainBtn")}</div>
    <p class="miniNote">\u672C\u5730\u9884\u6F14 \xB7 \u6CBF\u7528 A-01 \u7684\u8C03\u7814\u8303\u56F4</p>`,"slideView"),f.querySelector(".showPaper").append(p[N])}function Xe(){Te("OPC / Studio",`<div class="phoneHome"><span>\u624B\u673A\u5DE5\u4F5C\u53F0\u3000/\u3000\u79BB\u7EBF\u9884\u6F14</span><h2>\u4ECA\u5929\u60F3\u5B8C\u6210\u4EC0\u4E48\uFF1F</h2>
    <p>\u4F7F\u7528\u672C\u9875\u7684\u4FE1\u606F\u751F\u6210\u8DEF\u6F14\u6E05\u5355\u548C\u65E5\u5386\uFF0C\u4E0D\u4F9D\u8D56\u7535\u8111\u4E0A\u7684\u6587\u4EF6\u3002</p>
    ${o("new","\u65B0\u5EFA\u624B\u673A\u4EFB\u52A1","square-pen","mainBtn")}
    <h3>\u4EFB\u52A1\u8BB0\u5F55</h3>
    ${F.map((N,oe)=>`<button type="button" class="job" data-shot="job-${oe}"><span>${mo(N.title)}<small>${N.id} \xB7 ${N.date}\u3000${N.done.size}/${N.steps.length} \u5DF2\u52FE\u9009</small></span>${n("chevron-right")}</button>`).reverse().join("")}
    ${o("slides","B-01\u3000\u67E5\u770B\u793A\u4F8B\u6F14\u793A\u6587\u7A3F","presentation","job")}
    <p class="miniNote">\u4EFB\u52A1\u4EC5\u4FDD\u7559\u5728\u5F53\u524D\u9875\u9762\u3002\u672A\u8FDE\u63A5\u771F\u5B9E\u4E91\u670D\u52A1\u3002</p>
    </div>`,"homeView")}function Ne(){let N=Ce;Te("\u624B\u673A\u65B0\u4EFB\u52A1",`<form id="newRemote">
     <p class="miniNote">Grok Bot\u3000/\u3000\u51C6\u5907\u6E05\u5355\u9884\u6F14 \xB7 \u672C\u673A\u5DF2\u5173\u673A</p>
     <label>\u6D3B\u52A8\u540D\u79F0<input required name="title" maxlength="48" value="${mo(N.title)}"></label>
     <div class="dateGrid"><label>\u6D3B\u52A8\u65E5\u671F<input type="date" name="date" required value="${N.date}"></label>
     <label>\u5F00\u59CB\u65F6\u95F4<input type="time" name="time" required value="${N.time}"></label></div>
     <label>\u63D0\u524D\u7B7E\u5230\uFF08\u5206\u949F\uFF09<input type="number" name="lead" min="0" max="240" step="1" required value="${N.lead}"></label>
     <label>\u968F\u8EAB\u7269\u54C1<textarea rows="3" required name="items" maxlength="170" placeholder="\u4EE5\u987F\u53F7\u6216\u6362\u884C\u5206\u9694">${mo(N.items)}</textarea></label>
     <p class="validation" role="alert"></p>
     <button class="mainBtn" type="submit">\u751F\u6210\u51C6\u5907\u6E05\u5355 ${n("arrow-up")}</button>
     <p class="miniNote">\u65B0\u5EFA\u72EC\u7ACB\u4EFB\u52A1\u3002\u4EC5\u4F7F\u7528\u4EE5\u4E0A\u5185\u5BB9\uFF0C\u5728\u672C\u9875\u6A21\u62DF\u6267\u884C\u3002</p>
   </form>`)}function D(N){N.preventDefault();let oe=Object.fromEntries(new FormData(N.target)),ae=oe.items.split(/[，,\n、;；]+/).map(Ee=>Ee.trim()).filter(Boolean);if(!oe.title.trim()||ae.length<1||ae.length>10||oe.date.length!==10){f.querySelector(".validation").textContent="\u8BF7\u586B\u5199\u6D3B\u52A8\u540D\u79F0\u3001\u6709\u6548\u65E5\u671F\u548C 1 \u81F3 10 \u4EF6\u7269\u54C1\u3002";return}if(Ce=oe,V=ku(oe,F.length+1),F.push(V),O){let Ee=["\u5DF2\u7B7E\u6536","\u6838\u5BF9\u7B7E\u5230\u65F6\u95F4","\u6574\u7406\u968F\u8EAB\u7269\u54C1"],Le=_e=>{if(_e===Ee.length)return E();Te(V.id+"\u3000\u624B\u673A\u4EFB\u52A1",`<div class="phoneHome"><span>\u79BB\u7EBF\u9884\u6F14 \xB7 Grok Bot</span><h2>${Ee[_e]}</h2><p>${mo(V.title)}</p><progress value="${_e+1}" max="3"></progress></div>`,"homeView"),Y=setTimeout(()=>Le(_e+1),640)};Le(0)}else re(!0),S=!0,ue(31.14,!0),t&&!ve&&E()}function E(){let N=V.stamp.slice(0,10);Te(V.id+"\u3000\u51C6\u5907\u6E05\u5355",`<div class="taskSheet">
     <p class="miniNote">\u624B\u673A\u72EC\u7ACB\u53D1\u8D77\u3000\xB7\u3000Grok Bot \u4EA4\u4E92\u9884\u6F14</p>
     <h2>${mo(V.title)}</h2>
     <p>${N}\u3000${V.stamp.slice(-5)} \u7B7E\u5230<br>${V.date}\u3000${V.time} \u5F00\u59CB</p>
     <div class="checks">${V.steps.map((oe,ae)=>`<label><input type="checkbox" value="${ae}" ${V.done.has(ae)?"checked":""}><span>${mo(oe)}</span></label>`).join("")}</div>
     <div class="fileActions">${o("checkPDF","\u5BFC\u51FA PDF","download","mainBtn")}${o("ics","\u5BFC\u51FA\u65E5\u5386","calendar-days","liteBtn")}</div>
     <p class="miniNote">\u6309\u5F53\u5730\u65F6\u95F4\u5BFC\u5165\uFF0C\u4ECE\u7B7E\u5230\u5F00\u59CB\u5230\u6D3B\u52A8\u5F00\u59CB\u540E 30 \u5206\u949F\u3002</p>
     ${o("new","\u518D\u5EFA\u4EFB\u52A1","square-pen","liteBtn")}
    </div>`)}function K(N){if(N==="phone")return M<28.52?me():M<31.13?Ne():M>=34.35?E():se("\u6B63\u5728\u6574\u7406\u624B\u673A\u63D0\u4EA4\u7684\u4EFB\u52A1");if(N==="cloud"&&M>22.67)return me();if(N==="laptop"&&M<4.2)return ue(3.68,!0);let oe={g:"Grok Bot",h:"Hermes",t:"TRAE",a:"Claude Code",c:"Codex",o:"OpenCode",cloud:"\u4E91\u7535\u8111",laptop:"\u672C\u5730\u5DE5\u4F5C\u533A"},ae=["g","cloud"].includes(N),Ee=N==="t",_e=Ee?"\u7EDF\u7B79\u672C\u5730\u4E0E\u4E91\u7AEF\u4E24\u6761\u4EFB\u52A1\uFF0C\u4FDD\u7559\u4EBA\u5DE5\u51B3\u5B9A\u548C\u4EA4\u4ED8\u4F9D\u636E\u3002":ae?"B-01 \u5DF2\u5728\u5173\u673A\u524D\u4EA4\u63A5\u3002\u624B\u673A\u53EF\u53E6\u5F00\u4EFB\u52A1\uFF0C\u4E0D\u4F9D\u8D56\u539F\u7535\u8111\u3002":{h:"\u7B7E\u6536\u8C03\u7814\u5DE5\u4F5C\u5355\u5E76\u6D3E\u53D1\u7ED9\u4E09\u540D\u6210\u5458\u3002",a:"\u6838\u5BF9\u53D1\u5E03\u72B6\u6001\uFF0C\u8BC6\u522B\u6D4B\u8BD5\u9080\u8BF7\u3002",o:"\u9010\u9879\u6574\u7406\u516C\u5F00\u7684\u529F\u80FD\u8D44\u6599\u3002",c:"\u590D\u7B97\u6708\u4ED8\u4E0E\u5E74\u4ED8\u7684\u4EF7\u683C\u5DEE\u5F02\u3002",laptop:"\u672C\u5730\u9636\u6BB5\u5DF2\u7ECF\u7ED3\u675F\uFF0CB-01 \u5728\u5173\u673A\u524D\u5DF2\u5B8C\u6210\u8D44\u6599\u4EA4\u63A5\u3002"}[N];Te(oe[N],`<div class="phoneHome">
     <span>${ae?"\u4E91\u7AEF\u5DE5\u4F5C\u533A":Ee?"\u534F\u4F5C\u5168\u666F":"\u672C\u5730\u5DE5\u4F5C\u533A"}\u3000\xB7\u3000\u4EA4\u4E92\u9884\u6F14</span>
     <h2>${ae?"\u4E91\u7AEF\u63A5\u624B":Ee?"\u4EFB\u52A1\u4E0E\u4EA4\u4ED8":"\u672C\u5730\u5DF2\u5173\u673A"}</h2>
     <p>${_e}</p>
     ${ae&&M<22.64?o("l2","\u91CD\u770B\u4EFB\u52A1\u4EA4\u63A5","monitor","liteBtn"):o("slides","B-01\u3000\u67E5\u770B\u6F14\u793A\u6587\u7A3F","presentation","mainBtn")}
     ${ae||Ee?o("new","\u624B\u673A\u65B0\u5EFA\u4EFB\u52A1","smartphone","liteBtn"):o("studio","\u8FD4\u56DE\u5DE5\u4F5C\u53F0","orbit","liteBtn")}
     ${ae&&M>34?o("list",V.id+"\u3000\u51C6\u5907\u6E05\u5355","check","liteBtn"):""}
     ${Ee?o("legacy","\u8FDB\u5165\u53EF\u65CB\u8F6C\u7684\u534F\u4F5C\u753B\u5E03","orbit","liteBtn"):""}
   </div>`)}function ne(N){if(s.hidden)return!1;if(N.isComposing||N.ctrlKey||N.metaKey||N.altKey)return!0;if(f.open)return N.key==="Escape"?(N.preventDefault(),re()):f.classList.contains("slideView")&&N.key==="ArrowLeft"?ce("backSlide"):f.classList.contains("slideView")&&N.key==="ArrowRight"&&ce("nextSlide"),!0;let oe=N.key.toLowerCase();return oe==="tab"||oe==="enter"&&N.target.closest("button")||N.repeat&&!oe.includes("arrow")||(N.preventDefault(),oe==="escape"?b||!d.hidden?(b=!1,d.hidden=!0,U=performance.now()+2200,W()):Me():oe==="arrowleft"||oe==="arrowright"?ue(M+(oe==="arrowleft"?-1:1)/60,!1,!0):oe==="home"?ue(0):oe==="end"?ue(gn):oe===" "||oe==="enter"?J():oe==="n"||oe==="pagedown"?Z(1):oe==="b"||oe==="pageup"?Z(-1):oe==="g"?ue(3.52,!0):oe==="m"&&M>=23?Ne():oe==="l"?ce(S?"auto":"live"):{d:1,r:1,h:1,f:1}[oe]?ce({d:"director",r:"replay",h:"clean",f:"full"}[oe]):/^[1-7]$/.test(oe)&&R([0,1,3,4,6,8,10][Number(oe)-1],!0)),!0}s.addEventListener("click",N=>{let oe=N.target.closest("[data-shot]");oe&&ce(oe.dataset.shot)}),f.addEventListener("submit",D),f.addEventListener("change",N=>{if(N.target.type==="checkbox"){let oe=+N.target.value;N.target.checked?V.done.add(oe):V.done.delete(oe),I=!0}}),f.addEventListener("cancel",N=>{N.preventDefault(),re()}),h.addEventListener("input",()=>ue(+h.value/100,!1,!0)),c.addEventListener("pointerdown",N=>{if(!d.hidden){d.hidden=!0,W();return}w={x:N.clientX,y:N.clientY,angle:L},c.setPointerCapture(N.pointerId)}),c.addEventListener("pointermove",N=>{if(!g)return;let oe=g.pick(N.clientX,N.clientY);c.style.cursor=oe?"pointer":M>=39&&M<41.2?"grab":"default",w&&M>=38.6&&M<41.2&&Math.abs(N.clientX-w.x)>3&&(y=!1,L=Je(w.angle+(N.clientX-w.x)*.0023,-.494,.494),I=!0)}),c.addEventListener("pointercancel",()=>w=null),c.addEventListener("pointerup",N=>{if(!w||!g)return;let oe=Math.hypot(N.clientX-w.x,N.clientY-w.y);if(w=null,oe>9)return;let ae=g.pick(N.clientX,N.clientY);if(b&&N.pointerType==="touch"&&!y){b=!1,U=performance.now()+4200,W();return}if(M>=gn){U=performance.now()+4200,W();return}if(b||M>=6.37&&M<14.3){J();return}ae&&(M>=18.58||ae==="laptop")?K(ae):J()}),s.addEventListener("pointermove",()=>{!O&&!b&&!y&&M>=gn&&(U=performance.now()+2800,W())}),window.addEventListener("resize",()=>I=!0),document.addEventListener("visibilitychange",()=>{C=performance.now(),I=!0});let xe={cues:kr.map(([N,oe,ae])=>({time:N,title:oe,still:ae})),enter(){j("film",!1),ve=!0,b=!0,d.hidden=!0,W()},seek(N){if(s.hidden&&xe.enter(),!Number.isFinite(N))throw new TypeError("seconds");return ve=!0,L=0,ue(N,!1,!0),M},play(){s.hidden&&xe.enter(),C=performance.now(),y=!0,W()},pause(){y=!1,W()},controls(N){b=!N,d.hidden=!0,W()},get time(){return M},get duration(){return gn},get webgl(){return g?.gpu??!1}};return window.opcDirector=xe,{boot:j,key:ne,frame:te,get active(){return!s.hidden}}}var Sa=7.64,a_=Math.PI,ba=n=>Math.sin(a_*n),hr=Math.SQRT2,l_=`
varying vec2 atlas;
varying vec3 normalView;
varying vec3 local;
varying vec3 view;
uniform float curl;
void main(){
  vec3 p=position;
  vec3 n=normal;
  float u=position.x+.5;
  float sway=sin(3.14159*u);
  p.z+=curl*sway*(1.+.34*p.y);
  n.x-=normal.z*curl*3.14159*cos(3.14159*u)*(1.+.34*p.y);
  n.y-=normal.z*curl*.34*sway;
  local=position;
  normalView=normalize(normalMatrix*n);
  vec4 eye=modelViewMatrix*vec4(p,1.);
  view=-eye.xyz;
  atlas=uv;
  gl_Position=projectionMatrix*eye;
}`,c_=`
uniform sampler2D printFace;
uniform float kind,laminate,raking,opacity;
varying vec2 atlas;
varying vec3 normalView;
varying vec3 local;
varying vec3 view;
float gauss(float d,float sigma){return exp(-d*d/(sigma*sigma));}
void main(){
  vec3 n=normalize(normalView)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(view);
  vec3 key=normalize(vec3(-.52,.63,1.));
  float x=local.x+.5, y=local.y*(kind>4.5?1.41421:1.);
  float diffuse=clamp(dot(key,n),0.,1.);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
  float front=texture2D(printFace,atlas).r;
  float outColor=.86;
  // Print on the front face itself. A separate decal at this scale
  // competes for depth precision during the final camera dolly.
  if(kind<1.5 || (kind>4.5 && local.z>.499)){
    if(gl_FrontFacing){
      float cloth=(sin(local.x*1807.)+sin(local.y*1379.))*.0045;
      float base=front*(.69+.31*diffuse+.062*y-.055*x);
      float seam=-.146*gauss(x-.044,.004)+.092*gauss(x-.053,.004);
      float curve=.11*gauss(x-.013,.014)-.155*gauss(x,.004)-.06*gauss(x-.039,.017);
      float shine=pow(max(0.,dot(normalize(v+key),n)),42.);
      float spec=gauss(x-y*.38-raking,.115);
      float silk=gauss(x-y*.38-raking,.44);
      outColor=base+.14*shine+.105*spec+.041*silk+grain*.018;
      if(kind>.5)outColor+=cloth+seam+curve+.19*(1.-front)*spec;
      else outColor-=laminate*.16*gauss(x,.072);
    }else outColor=.62+.27*diffuse+.045*y+grain*.026;
  }else if(kind<2.5){
    float z=(local.z+.5)*63.;
    float line=.5+.45*cos(z*6.283+.08*sin(local.x*12.));
    outColor=.70+.2*diffuse-.093*line+.034*grain-.11*abs(2.*local.z)+.055*y;
    if(abs(local.z)>.498)outColor=.88;
  }else{
    outColor=.59+.34*diffuse+.04*y+.04*grain+.064*cos(local.z*3.14159);
    if(kind>3.5)outColor+=.12*gauss(local.z,.36);
    if(kind>4.5 && local.z<-.498){
      // A pale moir\xE9 on the pastedown, pressed into the linen.
      vec2 a=vec2((x-.63)*1.18,y+.08);
      float radius=length(a)+.079*sin(a.y*4.4+1.8*a.x)+.058*sin(a.x*6.7+a.y*3.);
      float bands=.5+.5*cos(radius*291.);
      float stamp=smoothstep(.10,.18,radius)*(1.-smoothstep(.71,.84,radius));
      outColor=.75+.15*diffuse+.055*y+grain*.022-.044*stamp*bands-.081*gauss(x,.052);
    }
  }
  gl_FragColor=vec4(vec3(clamp(outColor,0.,1.)),opacity);
}`;function wa(n){let{w:e,h:t,t:i,open:r,turnX:s,turnY:o}=n,a=e<t*1.05,l=$(i,4.77,6.38),c=$(i,6.21,7.64),u=Math.min(e*(a?.655:.454),t*.409),d=ie(u*.9,u,l)+u*.058*ba(c),f=ie(d,Math.min(e*.95,t*.622),r),h=ie(e*(.54-.04*c),e*.506,r),m=ie(t*(.523-.083*c),t*.505,r);return{short:a,lay:l,settle:c,width:f,x:h,y:m,pitch:ie(.48-.36*c+o,.01,r),yaw:ie(-.64+.229*c+s,-.02,r),roll:ie(-.155+.213*c,0,r)}}function e0(n,e){let{t,w:i,h:r,starts:s}=n,{short:o,width:a,x:l,y:c}=wa(n),u=e-1,d=u-1.5,f=$(t,1.05+.29*(3-u),2.68+.24*(3-u)),h=$(t,3.69+.234*(3-u),4.78+.234*(3-u)),m=s[u],v=o?Math.min(i*.46,r*.262):Math.min(i*.222,r*.326),g=i*.5+d*(o?i*.138:v*1.044),p=r*(o?.488+.098*d:.5+.028*d*d),A=ba(f),M=ie(m.x,g,f)+A*v*(u%2?-.18:.22),y=ie(m.y,p,f)-A*r*.12;return{pop:f,land:h,x:ie(M,l,h),y:ie(y,c,h)-ba(h)*r*.044,width:ie(v*(.18+.82*f),a*.964,h),k:d,entry:A}}function t0(n){let e=new Yt;n.add(e),e.visible=!1;let t=new nr(1,hr,66,10),i=new Qn(1,1,1),r,s=[],o=[],a=new Yt;e.add(a);let l=new Yt;a.add(l),l.position.set(-.5,0,.052);function c(M,y,T){let S=new It({uniforms:{printFace:{value:null},kind:{value:T},opacity:{value:1},curl:{value:0},laminate:{value:0},raking:{value:-1}},vertexShader:l_,fragmentShader:c_,side:ei,transparent:!0,depthWrite:!0}),b=new Pt(y,S);return b.frustumCulled=!1,b.renderOrder=50,M.add(b),b}function u(M,y,T,S,b,L,w,_){let C=c(M,i,y);return C.scale.set(L,w,_),C.position.set(T,S,b),C}let d=u(l,5,.5,0,0,1,hr,.015),f=u(a,2,.001,0,-.006,.966,hr*.966,.082),h=u(a,3,0,0,-.055,1,hr,.016),m=u(a,4,-.491,0,-.003,.02,hr,.11),v=new Kt,g=new fn,p=new G;function A(M){if(r!==M){for(let y of s)y.dispose();for(let y of o)e.remove(y),y.material.dispose();r=M,s=M.map(y=>{let T=new Vn(y);return T.anisotropy=6,T}),d.material.uniforms.printFace.value=s[0],o=s.slice(1).map((y,T)=>{let S=c(e,t,0);return S.material.uniforms.printFace.value=y,S.renderOrder=51+s.length-T,S}),d.renderOrder=61,m.renderOrder=59}}return M=>{if(e.visible=!!M&&M.t>1,!e.visible)return;A(M.pages);let{w:y,h:T,t:S,open:b}=M,L=wa(M),w=$(S,4.29,4.91);a.position.set(L.x-y/2,T/2-L.y,0),a.scale.setScalar(L.width),a.rotation.set(L.pitch,L.yaw,L.roll,"YXZ");for(let I of[f,h,m])I.visible=w>.003,I.material.uniforms.opacity.value=w;l.visible=S>4.86;let _=$(S,4.88,6.32);l.rotation.y=-2.24*(1-_)-2.63*b+.026*ba($(S,6.32,6.59)),l.position.y=0,l.position.z=.052,d.material.uniforms.opacity.value=$(S,4.88,5.32);let C=ie(-.6,1.72,$(S,5.75,7.64));d.material.uniforms.raking.value=C+2.5*M.turnX,o.forEach((I,B)=>{let U=B+1,F=e0(M,U);if(I.visible=F.pop>.001,!I.visible)return;let O=F.land<1;I.material.depthTest=!O,I.material.depthWrite=!O;let V=1-(.144+(4-U)*.027+F.entry*.041)*(1-F.land);I.position.set((F.x-y/2)*V,(T/2-F.y)*V,M.dist*(1-V)),p.set(.001,0,.044-B*.0024).multiplyScalar(L.width).applyQuaternion(a.quaternion),I.position.addScaledVector(p,F.land),I.scale.setScalar(F.width*V),v.setFromEuler(g.set(.045+.27*F.entry,-F.k*.09-.69*(1-F.pop),-.063*F.k+.22*F.entry,"YXZ")),I.quaternion.copy(v).slerp(a.quaternion,F.land);let z=I.material.uniforms;z.opacity.value=$(F.pop,0,.18),z.curl.value=.021*(1-F.land)+.168*F.entry+.121*ba(F.land),z.laminate.value=F.land,z.raking.value=(S-1.9)*.72-U*.2})}}function n0(n,e){let t=wa(e);for(let i=e.pages.length-1;i>=1;i--){let r=e0(e,i);r.pop<.01||(n.save(),n.globalAlpha=Je(r.pop*4),n.translate(r.x,r.y+r.land*i*2),n.rotate(.055*r.k*(1-r.land)),n.drawImage(e.pages[i],-r.width/2,-r.width*hr/2,r.width,r.width*hr),n.restore())}e.t>5&&(n.save(),n.translate(t.x-t.width/2,t.y),n.scale(Math.max(.002,t.lay)*(1-e.open),1),n.drawImage(e.pages[0],0,-t.width*hr/2,t.width,t.width*hr),n.restore())}var i0=Math.PI*2,ur=n=>Math.sin(Math.PI*n),h_=new Kt,u_='"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif';function r0({orbs:n,bg:e,fg:t,tone:i,shine:r,state:s}){function o({w:a,h:l,t:c,life:u,mode:d,id:f,progress:h,pages:m,open:v,turnX:g,turnY:p,target:A,orb:M,scroll:y}){let T=a<l*1.05,S=a/2,b=l/2,L=l*1.93,w=s.day?"22,22,22":"255,255,255",_=ue=>"rgba("+w+","+Je(ue)+")",C={w:a,h:l,cx:S,cy:b,dist:L,time:u,day:s.day,energy:0,mix:0,rotation:h_,progress:0},I=Math.min(a,l*1.75),B=(ue,R,J,Z,te,ce)=>{ce<.003||(t.font=te+" "+Z+"px "+u_,t.fillStyle=_(ce),t.textAlign="center",t.textBaseline="middle",t.fillText(ue,R,J))},U=(ue,R,J,Z,te,ce,Te=0)=>{let re=ye[ue],me=1-te/L;return re.world.set((R-S)*me,(b-J)*me,te),re.rr=Z*me,Object.assign(re,{x:R,y:J,r:Z,a:ce,beat:Te,s:1/me}),re};e.clearRect(0,0,a,l),t.clearRect(0,0,a,l);for(let ue of en)ue.a=0,ue.beat=0;if(d==="trace"){let R={time:mn[f]+h,orders:[],frame:{cx:S,cy:b,dist:L,unit:I*.236,portrait:T,span:I,height:l},seed:1,body:1,aperture:[0,0,0,0]};Xc(R);for(let J of["h","c","a","o"]){let Z=ye[J];qc(Z,R);let te=1-Z.world.z/L;Z.a=Z.appear,Z.x=S+Z.world.x/te,Z.y=b-Z.world.y/te,Z.r=Z.rr/te}$c(R),Yc(e,R,i,r),Zc(e,R,i,s.day),n.draw(t,{...C,arrivalFrame:R});for(let J of[ye.h,ye[f]])B(J.name,J.x,J.y+J.r+17,T?12:16,550,1);return}let F=d==="bind"||d==="book"||d==="open",O=F?1:$(c,.05,1.3),V=F?$(c,0,1.07):0,z=F?$(c,1.43,2.97):0,Y=F?0:ur($(c,0,1.21)),ge=F?ur($(c,0,.94)):0,ve=1-z,Ce=ie(I*(T?.116:.078),M.r,O)+Y*I*.041,Ge=ie(S+I*(T?.265:.243),S,O),ke=ie(l*(T?.67:.53),M.y-y,O),se=U("t",Ge,ie(ke,l*.283,V),ie(Ce,Math.min(a*.115,l*.062),V)*(1-.5*z),0,ve),q=ie(l*(T?.67:.53),l*.523,O),j=ie(S-I*(T?.27:.246),S-I*.386,O),Me=ie(I*(T?.088:.055),I*.044,O),Se=U("h",ie(j,S,V),ie(q,l*.496,V),ie(Me,Math.min(l*.087,a*.126),V),-24,(1-O+O*(T?0:.144)+.84*V)*ve,F?ur($(c,.62,1.61)):0),W=[Se];for(let[ue,R]of["c","o","a"].entries()){let J=S+I*[-.429,.408,.443][ue],Z=S+I*[-.302,.302,.214][ue],te=l*[.6,.6,.77][ue],ce=O*((T?0:.132)*(1-V)+V*.92)*ve;W.push(U(R,ie(J,Z,V),ie(l*[.246,.285,.674][ue],te,V),I*(.021+.022*V),-62,ce,F?ur($(c,.8+.1*ue,1.69+.1*ue)):0))}let we=(ue,R,J,Z)=>{if(J<.001)return;let te=ue.x+(R.x-ue.x)*.42,ce=ue.y+(R.y-ue.y)*.5+I*.064;if(e.beginPath(),e.moveTo(ue.x,ue.y),e.quadraticCurveTo(te,ce,R.x,R.y),e.strokeStyle=_(.24*J),e.lineWidth=1,e.stroke(),Z>0&&Z<1)for(let Te=0;Te<44;Te++){let re=Je(Z-.0031*Te),me=1-re,Xe=me*me*ue.x+2*me*re*te+re*re*R.x,Ne=me*me*ue.y+2*re*me*ce+re*re*R.y;e.fillStyle=_(J*(1-Te/44)),e.beginPath(),e.arc(Xe,Ne,2.85-Te*.048,0,i0),e.fill(),Te||r(e,Xe,Ne,18,.65*J)}};if(we(se,Se,Se.a,F?$(c,.23,.96):0),W.slice(1).forEach((ue,R)=>we(Se,ue,ue.a,F?$(c,.87+.087*R,1.51+.12*R):0)),ve>.002){r(e,se.x,se.y,se.r*(3.05+Y*.48),(.073+.136*Y+.178*ge)*ve);for(let te of W)r(e,te.x,te.y,te.r*2.04,.136*te.a);let ue=$(c,.03,.82),R=$(c,1.09,2.12),J=F?$(c,.02,.78):0;for(let te=0;te<1550;te++){let ce=te*2.399963+u*.033,Te=te*.618034%1,re=te*.7172191%1,me=ce+.116*Math.sin(ce*3+u*.58),Xe=se.r*(1.11+re*re*.96+.121*Math.sin(ce*5+u)),Ne=se.x+Xe*Math.sin(me),D=se.y+.84*Xe*Math.cos(me),E=.26*(1-re);if(te<720&&(F?J<1:R<1)){let ne,xe,N;F||c>1.09?(ne=$(F?1-J:R,.26*re,.74+.26*re),xe=A.x,N=A.y-y,E=.69*ur(ne)):(ne=1-$(ue,re*.26,.74+.26*re),xe=Ge-se.r*1.25,N=ke-se.r*.36,E=.51*ur(ne)),Ne=ie(Ne,xe+(Te-.5)*54,ne)+ur(ne)*Math.cos(3*ne+ce)*se.r*.64,D=ie(D,N+(re-.5)*24,ne)+ur(ne)*se.r*Math.sin(ce)*.22}let K=Te*1.54+.44;e.fillStyle=_(E*ve),e.fillRect(Ne,D,K,K)}let Z=F?$(c,.11,.74):$(c,.16,1.27);Z>0&&Z<1&&(e.strokeStyle=_(.235*ur(Z)*(1-Z)),e.lineWidth=1.15,e.beginPath(),e.arc(se.x,se.y,se.r*(1.16+1.92*Z),0,i0),e.stroke())}if(F){let ue={pages:m,w:a,h:l,dist:L,t:c,open:v,turnX:g,turnY:p,starts:W},R=wa(ue);C.binding=ue;let J=$(c,4.31,6.73)*(1-v),Z=$(c,.85,3.39);Z&&(e.save(),e.translate(S,b*.96),e.scale(1.21,.92),r(e,0,0,Math.min(l*.79,a*.82),.137*Z),e.restore()),J&&(e.save(),e.translate(S+R.width*.02,R.y+R.width*.868),e.scale(1,.093),r(e,0,0,R.width*.712,.128*J),e.restore())}C.energy=Y*.87+ge*.76,n.draw(t,C),B("TRAE",se.x,se.y,Math.max(13,se.r*.339),700,ve),Se.a>.3&&!F&&B("Hermes",Se.x,Se.y+Se.r+21,T?14:19,600,1-O)}return o}var s0="AI \u7F16\u7A0B\u5DE5\u5177\u9009\u578B\u62A5\u544A",Vu={summary:"\u9009\u578B\u7ED3\u8BBA",price:"\u4EF7\u683C\u5BF9\u6BD4",features:"\u529F\u80FD\u77E9\u9635",scope:"\u53D1\u5E03\u72B6\u6001\u53CA\u8C03\u7814\u8303\u56F4",appendix:"\u9644\u5F55",sources:"\u8C03\u7814\u6765\u6E90"},o0=n=>`<span class="rr-mark" aria-hidden="true" data-rr-logo="${n}"></span>`;function a0(n){for(let e of n.querySelectorAll("[data-rr-logo]")){let t=document.createElement("canvas");t.width=t.height=96,t.getContext("2d").drawImage(ii(e.dataset.rrLogo),0,0,96,96),e.replaceChildren(t)}}function d_(n){let e=n===1,t=n===2;return{monthly:{num:1,who:"c",title:"\u6708\u4ED8\u62A5\u4EF7",source:"\u4E09\u6B3E\u6B63\u5F0F\u7248\u7684\u6708\u4ED8\u4EF7\u683C\u8868",records:[["\u5DE5\u5177 A","20"],["\u5DE5\u5177 B","24"],["\u5DE5\u5177 C","18"],...e?[["\u5DE5\u5177 D","\u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7"]]:[]],method:"\u6309\u6708\u4ED8\u6BD4\u8F83",math:"18 &lt; 20 &lt; 24",result:"\u5DE5\u5177 C \u7684\u6708\u4ED8\u62A5\u4EF7\u6700\u4F4E\uFF0C\u6BD4 A \u5C11 2\uFF0C\u6BD4 B \u5C11 6\u3002"},annual:{num:2,who:"c",title:"\u5E74\u4ED8\u6362\u7B97",source:"\u5DE5\u5177 A \u8BA1\u8D39\u8BB0\u5F55\u4E0E\u4E09\u6B3E\u6708\u4ED8\u62A5\u4EF7",records:[["\u5DE5\u5177 A \u5E74\u4ED8","192"],["\u5DE5\u5177 A \u6708\u4ED8","20"],["\u5DE5\u5177 B \u6708\u4ED8","24"],["\u5DE5\u5177 C \u6708\u4ED8","18"]],method:"\u8FDE\u7EED\u4F7F\u7528 12 \u4E2A\u6708",math:"192 \xF7 12 = 16",result:"A \u5E74\u4ED8\u6708\u5747 16\u3002\u82E5\u6309\u6708\u7EED\u8BA2\uFF0CA \u5168\u5E74\u4E3A 240\uFF0CB \u4E3A 288\uFF0CC \u4E3A 216\u3002\u6309\u5DF2\u77E5\u62A5\u4EF7\uFF0CA \u5E74\u4ED8\u6BD4\u6708\u4ED8 A \u5C11 48\uFF0C\u6BD4\u6708\u4ED8 C \u5C11 24\u3002"},features:{num:3,who:"o",title:"\u529F\u80FD\u6E05\u5355",source:"\u4EE3\u7801\u8865\u5168\u3001\u4ED3\u5E93\u95EE\u7B54\u4E0E\u672C\u5730\u8FD0\u884C\u8BF4\u660E",records:[["\u4EE3\u7801\u8865\u5168",e?"A\u3001B\u3001C\u3001D":"A\u3001B\u3001C"],["\u4ED3\u5E93\u95EE\u7B54","A\u3001C"],["\u672C\u5730\u8FD0\u884C","B"]],method:"\u9010\u9879\u6838\u5BF9",result:"\u53EA\u8BB0\u5F55\u6837\u4F8B\u8D44\u6599\u660E\u786E\u5217\u51FA\u7684\u529F\u80FD\u3002\u672A\u5217\u660E\u7684\u9879\u76EE\u4ECD\u9700\u6838\u5B9E\u3002"},release:{num:4,who:"a",title:"\u53D1\u5E03\u8BB0\u5F55",source:t?"\u6B63\u5F0F\u53D1\u884C\u9875":"\u6B63\u5F0F\u53D1\u884C\u9875\u4E0E\u6D4B\u8BD5\u9080\u8BF7",records:[["\u6B63\u5F0F\u53D1\u884C","A\u3001B\u3001C"],...t?[]:[["\u4EC5\u9650\u6D4B\u8BD5","D"]]],method:"\u6309\u53D1\u5E03\u6E20\u9053\u6838\u9A8C",result:["A\u3001B\u3001C \u5747\u5DF2\u6B63\u5F0F\u53D1\u5E03\u3002\u5DE5\u5177 D \u53EA\u6709\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u6309\u4F60\u7684\u51B3\u5B9A\u5355\u5217\u5728\u9644\u5F55\u3002","A\u3001B\u3001C \u5747\u5DF2\u6B63\u5F0F\u53D1\u5E03\u3002\u5DE5\u5177 D \u53EA\u6709\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u6309\u4F60\u7684\u51B3\u5B9A\u4FDD\u7559\u5728\u4E3B\u8868\u5E76\u6807\u6CE8\u6D4B\u8BD5\u72B6\u6001\u3002","A\u3001B\u3001C \u5747\u6709\u6B63\u5F0F\u53D1\u884C\u8BB0\u5F55\u3002\u6309\u4F60\u7684\u51B3\u5B9A\uFF0C\u62A5\u544A\u53EA\u6BD4\u8F83\u8FD9\u4E09\u6B3E\u6B63\u5F0F\u7248\u3002"][n]}}}function l0({svg:n,onTrace:e,onClose:t,onSpace:i,onRevise:r,onPDF:s}){let o=document.createElement("div");o.id="reportReader",o.hidden=!0,o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","readingTitle"),document.body.append(o);let a=W=>o.querySelector(W),l=W=>[...o.querySelectorAll(W)],c=matchMedia("(prefers-reduced-motion: reduce)"),u=matchMedia("(max-width: 1030px)"),d,f,h,m,v,g=0,p=!1,A="",M=1,y=[],T=0,S=W=>W?.focus({preventScroll:!0}),b=W=>`<button data-read="dismiss" aria-label="\u5173\u95ED${W}" class="rr-icon">${n("x")}</button>`;o.innerHTML=`
    <div class="rr-chrome">
      <div class="rr-top" role="group" aria-label="\u62A5\u544A\u5DE5\u5177">
        <div class="rr-actions">
          <button data-read="cover" aria-label="\u8FD4\u56DE\u5C01\u9762" title="\u8FD4\u56DE\u5C01\u9762" class="rr-icon">${n("arrow-left")}<span>\u5C01\u9762</span></button>
          <span class="rr-line"></span>
          <button data-read="toc" class="rr-icon" aria-label="\u76EE\u5F55\u548C\u9605\u8BFB\u8BBE\u7F6E" aria-expanded="false" aria-controls="readingIndex" title="\u76EE\u5F55\u548C\u9605\u8BFB\u8BBE\u7F6E">${n("panel-left")}<span>\u76EE\u5F55</span></button>
        </div>
        <div class="rr-brand" aria-hidden="true"><strong>OPC <span>/ Studio</span></strong><span>${s0}</span></div>
        <div class="rr-actions">
          <button data-read="space" aria-label="\u56DE\u5230\u534F\u4F5C\u7A7A\u95F4" class="rr-icon" title="\u56DE\u5230\u534F\u4F5C\u7A7A\u95F4">${n("orbit")}<span>\u534F\u4F5C\u7A7A\u95F4</span></button>
          <button data-read="pdf" aria-label="\u5BFC\u51FA PDF" class="rr-solid"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg><span>\u5BFC\u51FA PDF</span></button>
        </div>
        <div id="readingProgress"></div>
      </div>
      <div id="readingScroll" tabindex="0" role="region" aria-label="\u62A5\u544A\u6B63\u6587"><article></article></div>
    </div>
    <div class="rr-shade" data-read="dismiss" hidden></div>
    <div id="readingIndex" class="rr-drawer" role="region" aria-label="\u76EE\u5F55\u548C\u9605\u8BFB\u8BBE\u7F6E" hidden>
      <div class="rr-drawer-head"><b>\u76EE\u5F55</b>${b("\u76EE\u5F55")}</div>
      <div class="rr-toc"></div>
      <div class="rr-settings">
        <div role="group" aria-label="\u6B63\u6587\u5B57\u53F7">
          <span>\u6B63\u6587\u5B57\u53F7</span>
          <button class="rr-icon" data-read="smaller" aria-label="\u7F29\u5C0F\u5B57\u53F7">${n("minus")}</button>
          <output aria-label="\u6B63\u6587\u5B57\u53F7"></output>
          <button class="rr-icon" data-read="larger" aria-label="\u653E\u5927\u5B57\u53F7">${n("plus")}</button>
        </div>
        <button data-read="revise">${n("rotate-ccw")}\u91CD\u65B0\u51B3\u5B9A\u8C03\u7814\u8303\u56F4</button>
      </div>
    </div>
    <div id="readingEvidence" class="rr-drawer" role="region" aria-label="\u7ED3\u8BBA\u4F9D\u636E" hidden></div>
    <div class="rr-status" role="status"></div>`;let L=a("#readingScroll"),w=a("article"),_=a("#readingEvidence"),C=a("#readingIndex"),I=W=>a(`[data-read="${W}"]`),B=W=>`<sup class="rr-ref" aria-hidden="true">${d[W].num}</sup>`,U=(W,we)=>`<button class="rr-claim" data-proof="${W}" aria-controls="readingEvidence" title="\u67E5\u770B${d[W].title}">${we}${B(W)}</button>`,F=(W,we,ue="")=>`<section id="rr-${W}" tabindex="-1">
    <div class="rr-heading"><h2>${Vu[W]}</h2>${ue}</div>${we}</section>`,O=W=>`<button data-jump="${W}">${Vu[W]}</button>`,V=W=>W?`<span aria-label="\u5DF2\u5217\u660E" role="img">${n("check")}</span>`:'<span class="rr-dash" aria-label="\u672A\u5217\u660E" role="img">\u2014</span>';function z(W){_.replaceChildren(),h=v=null,m="",d=d_(f);let we=Object.keys(Vu).filter(J=>J!=="appendix"||f===0);a(".rr-toc").innerHTML=we.map(O).join("");let ue=f===1?["A","B","C","D"]:["A","B","C"],R=["\u4E3B\u8868\u6BD4\u8F83 A\u3001B\u3001C \u4E09\u6B3E\u6B63\u5F0F\u7248\u3002\u6D4B\u8BD5\u7248\u5355\u72EC\u5217\u5165\u9644\u5F55\uFF0C\u4FDD\u7559\u5DF2\u6838\u9A8C\u7684\u8D44\u6599\u3002","A\u3001B\u3001C \u5DF2\u6B63\u5F0F\u53D1\u5E03\u3002D \u53EA\u5F00\u653E\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u4E3B\u8868\u4FDD\u7559\u6D4B\u8BD5\u6807\u8BB0\uFF0C\u4EF7\u683C\u6BD4\u8F83\u53EA\u6DB5\u76D6\u6709\u6B63\u5F0F\u62A5\u4EF7\u7684\u5DE5\u5177\u3002","\u672C\u6B21\u53EA\u6BD4\u8F83\u5DF2\u6B63\u5F0F\u53D1\u884C\u7684 A\u3001B\u3001C \u4E09\u6B3E\u5DE5\u5177\u3002"][f];w.innerHTML=`
      <h1 id="readingTitle">${s0}</h1>
      <div class="rr-meta">
        <button data-jump="sources" aria-label="\u67E5\u770B\u4E09\u4F4D\u6210\u5458\u7684\u6838\u9A8C\u8D44\u6599">
          <span class="rr-marks">${["c","o","a"].map(o0).join("")}</span>3 \u4EFD\u6838\u9A8C\u5355
        </button>
        <span>\u6837\u4F8B\u7814\u7A76</span>
        <button data-read="revise" title="\u91CD\u65B0\u51B3\u5B9A\u8C03\u7814\u8303\u56F4" aria-label="\u91CD\u65B0\u51B3\u5B9A\u8C03\u7814\u8303\u56F4">${["\u542B\u9644\u5F55","\u542B\u6D4B\u8BD5\u7248","\u4EC5\u6B63\u5F0F\u7248"][f]}${n("chevron-down")}</button>
      </div>
      ${F("summary",`
        ${U("monthly","<strong>\u6309\u6708\u4ED8\uFF0C\u9996\u9009 C\u3002</strong>\u6708\u4ED8 18\uFF0C\u5728\u4E09\u6B3E\u6B63\u5F0F\u7248\u4E2D\u4EF7\u683C\u6700\u4F4E\u3002")}
        ${U("annual","<strong>\u7528\u6EE1\u4E00\u5E74\uFF0C\u4F18\u5148\u8003\u8651 A\u3002</strong>\u5E74\u4ED8 192\uFF0C\u6708\u5747 16\uFF0C\u6BD4\u6309\u6708\u7EED\u8BA2 A \u5C11\u82B1 48\uFF0C\u6BD4\u6309\u6708\u7EED\u8BA2 C \u5C11\u82B1 24\u3002")}
        ${U("features","<strong>\u9700\u8981\u672C\u5730\u8FD0\u884C\uFF0C\u9009 B\u3002</strong>\u53EA\u6709 B \u660E\u786E\u5217\u51FA\u8FD9\u9879\u80FD\u529B\u3002\u5982\u679C\u66F4\u770B\u91CD\u4ED3\u5E93\u95EE\u7B54\uFF0C\u53EF\u5728 A \u548C C \u4E4B\u95F4\u9009\u62E9\u3002")}
        ${W&&f!==2?'<div class="rr-note"><strong>\u4F60\u7684\u8865\u5145\u8BF4\u660E</strong><p></p></div>':""}
      `,`<button data-jump="sources" class="rr-from">\u67E5\u770B\u4F9D\u636E${n("arrow-right")}</button>`)}
      ${F("price",`
        <figure>
          <div class="rr-bars">${ue.map(J=>`<button data-price="${J}">
            <span>\u5DE5\u5177 ${J}</span><span class="rr-track"><span></span></span><b></b></button>`).join("")}</div>
          <figcaption aria-live="polite"></figcaption>
        </figure>
      `,`<div class="rr-period" role="group" aria-label="\u6BD4\u8F83\u4F7F\u7528\u5468\u671F">
          <button data-read="month">\u7528\u4E00\u4E2A\u6708</button><button data-read="year">\u7528\u4E00\u5E74</button>
        </div>`)}
      ${F("features",`
        <table aria-label="\u5DF2\u660E\u786E\u652F\u6301\u7684\u529F\u80FD">
          <thead><tr><th scope="col">\u529F\u80FD</th>${ue.map(J=>`<th scope="col">${J}${J==="D"?" \xB7 \u6D4B\u8BD5":""}</th>`).join("")}</tr></thead>
          <tbody>${[["\u4EE3\u7801\u8865\u5168","ABCD"],["\u4ED3\u5E93\u95EE\u7B54","AC"],["\u672C\u5730\u8FD0\u884C","B"]].map(([J,Z])=>`<tr><th scope="row">${J}</th>${ue.map(te=>`<td>${V(Z.includes(te))}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
        <p class="rr-caption">\u77ED\u6A2A\u7EBF\u8868\u793A\u8D44\u6599\u672A\u5217\u660E\uFF0C\u5B9E\u9645\u652F\u6301\u60C5\u51B5\u4ECD\u9700\u6838\u5B9E\u3002</p>
      `,`<button data-proof="features" class="rr-from">\u67E5\u770B\u8BB0\u5F55${B("features")}</button>`)}
      ${F("scope",U("release",R)+`<button class="rr-from rr-change" data-read="revise">${n("rotate-ccw")}\u91CD\u65B0\u51B3\u5B9A\u8C03\u7814\u8303\u56F4</button>`)}
      ${f===0?F("appendix",U("release","<strong>\u5DE5\u5177 D \u4ECD\u5904\u4E8E\u6D4B\u8BD5\u9636\u6BB5\u3002</strong>\u6D4B\u8BD5\u8D44\u6599\u5217\u51FA\u4EE3\u7801\u8865\u5168\uFF0C\u5C1A\u65E0\u6B63\u5F0F\u62A5\u4EF7\uFF0C\u672A\u53C2\u4E0E\u4EF7\u683C\u6BD4\u8F83\u3002")):""}
      ${F("sources",`<div class="rr-list">${Object.entries(d).map(([J,Z])=>`<button data-proof="${J}">${B(J)}<strong>${Z.title}</strong><span>${ye[Z.who].name}</span>${n("chevron-right")}</button>`).join("")}</div>
        <p class="rr-caption">Hermes \u6C47\u603B\u4E09\u4EFD\u6838\u9A8C\u5355\uFF0CTRAE \u6839\u636E\u4F60\u7684\u51B3\u5B9A\u4EA4\u4ED8\u3002\u8D44\u6599\u3001\u5DE5\u5177\u53CA\u62A5\u4EF7\u5747\u4E3A\u6F14\u793A\u6837\u4F8B\u3002</p>`)}
      <div class="rr-end"><span>OPC / Studio</span><button data-read="top">\u56DE\u5230\u9876\u90E8${n("arrow-up")}</button></div>`,a(".rr-note p")&&(a(".rr-note p").textContent=W),a0(w),y=[...w.querySelectorAll("section")],Y(!1)}function Y(W){p=W,I("month").setAttribute("aria-pressed",!p),I("year").setAttribute("aria-pressed",p);let we=co.c.cells.slice(0,3).map(Number),ue=p?[192,we[1]*12,we[2]*12]:we;l("[data-price]").forEach((R,J)=>{let Z=ue[J],te=Z?p?"annual":"monthly":"release";R.dataset.proof=te,R.classList.toggle("rr-best",Z===Math.min(...ue)),R.title="\u67E5\u770B"+d[te].title,R.querySelector(".rr-track span").style.width=(Z||0)/Math.max(...ue)*100+"%",R.querySelector("b").textContent=Z||"\u65E0\u62A5\u4EF7"}),a("figcaption").textContent=(p?"A \u91C7\u7528\u5E74\u4ED8\u4EF7\u3002B \u548C C \u4EC5\u6709\u6708\u4ED8\u62A5\u4EF7\uFF0C\u6309\u8FDE\u7EED\u652F\u4ED8 12 \u4E2A\u6708\u4F30\u7B97\u3002":"\u6309\u6708\u4ED8\u62A5\u4EF7\u6BD4\u8F83\uFF0C\u6240\u6709\u91D1\u989D\u4F7F\u7528\u76F8\u540C\u7684\u6837\u4F8B\u8BA1\u4EF7\u5355\u4F4D\u3002")+(f===1?"\u5DE5\u5177 D \u5904\u4E8E\u6D4B\u8BD5\u9636\u6BB5\uFF0C\u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7\u3002":"")}function ge(W,we){let ue=d[W],R=ue.who;m=W,_.innerHTML=`
      <div class="rr-drawer-head"><b>\u7ED3\u8BBA\u4F9D\u636E</b>${b("\u4F9D\u636E")}</div>
      <div class="rr-proof-body">
        <h2>${ue.title}${B(W)}</h2>
        <div class="rr-author">${o0(R)}<b>${ye[R].name}</b><span>${ut[R][0]}</span></div>
        <h3>\u539F\u59CB\u8D44\u6599</h3>
        <p>${ue.source}</p>
        <dl>${ue.records.map(([J,Z])=>`<div><dt>${J}</dt><dd>${Z}</dd></div>`).join("")}</dl>
        <h3>${ue.method}</h3>
        ${ue.math?`<strong class="rr-math">${ue.math}</strong>`:""}
        <p>${ue.result}</p>
        <div class="rr-approval">${n("file-check-2")}Hermes \u6C47\u603B\u81F3 ${ut.h[0]}</div>
      </div>
      <div class="rr-trace"><button data-read="trace" class="rr-solid">${n("play")}\u56DE\u770B ${ye[R].name} \u6838\u9A8C</button></div>`,a0(_),h?.removeAttribute("aria-expanded"),h=we,h.setAttribute("aria-expanded","true"),Ge("proof",we)}function ve(){let W=!!A&&u.matches;a(".rr-shade").hidden=!W,a(".rr-chrome").inert=W;for(let we of[_,C])we.setAttribute("role",W?"dialog":"region"),W?we.setAttribute("aria-modal","true"):we.removeAttribute("aria-modal")}function Ce(W,we){let ue=!o.hidden&&!u.matches,R=ue&&w.contains(we)?we:null,J=R?.getBoundingClientRect().top,Z=ue&&w.getBoundingClientRect().left;if(A=W,o.dataset.drawer=A,!ue)return;let te=Z-w.getBoundingClientRect().left;R&&(L.scrollTop+=R.getBoundingClientRect().top-J),!c.matches&&Math.abs(te)>.5&&w.animate([{transform:"translateX("+te+"px)"},{transform:"translateX(0)"}],{duration:290,easing:"cubic-bezier(.16,1,.3,1)"})}function Ge(W,we){Ce(W,we),v=we,I("toc").setAttribute("aria-expanded",A==="toc"),_.hidden=A!=="proof",C.hidden=A!=="toc",_.hidden&&h?.removeAttribute("aria-expanded");let ue=_.hidden?C:_;ve(),ue.scrollTop=0,S(ue.querySelector("button"))}function ke(W=!0){A&&(Ce("",v),I("toc").setAttribute("aria-expanded","false"),_.hidden=C.hidden=!0,h?.removeAttribute("aria-expanded"),ve(),W&&S(v))}function se(){if(o.hidden)return;let W=L.scrollTop,we=L.scrollHeight-L.clientHeight;a("#readingProgress").style.transform="scaleX("+(we?Math.max(0,Math.min(1,W/we)):0)+")",o.classList.toggle("rr-scrolled",W>145);let ue=W>=we-3?y.at(-1):y.findLast(R=>R.offsetTop<=W+112)||y[0];for(let R of l(".rr-toc button"))ue?.id==="rr-"+R.dataset.jump?R.setAttribute("aria-current","location"):R.removeAttribute("aria-current")}function q(W){M=Math.max(0,Math.min(3,M+W));let we=[.92,1,1.13,1.26][M];o.style.setProperty("--rr-zoom",we),a("output").textContent=Math.round(we*100)+"%",I("smaller").disabled=M===0,I("larger").disabled=M===3,se()}function j(W){ke(!1);let we=W?a("#rr-"+W):L;S(we),L.scrollTo({top:W?we.offsetTop-30:0,behavior:c.matches?"instant":"smooth"})}async function Me(){if(I("pdf").disabled)return;I("pdf").disabled=!0;let W=a(".rr-status");clearTimeout(T),W.textContent="\u6B63\u5728\u5BFC\u51FA PDF";try{await s(),W.textContent="\u8BF7\u5728\u6D4F\u89C8\u5668\u4E0B\u8F7D\u4E2D\u67E5\u770B PDF"}catch{W.textContent="\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u5BFC\u51FA"}finally{I("pdf").disabled=!1,T=setTimeout(()=>W.textContent="",2500)}}let Se={cover:t,space:i,revise:r,pdf:Me,top:()=>j(),trace:()=>e(d[m].who),toc:()=>A==="toc"?ke():Ge("toc",I("toc")),smaller:()=>q(-1),larger:()=>q(1),dismiss:()=>ke(),month:()=>Y(!1),year:()=>Y(!0)};return o.addEventListener("click",W=>{let we=W.target.closest("[data-read],[data-jump],[data-proof]");if(!we)return;let{read:ue,jump:R,proof:J}=we.dataset;ue?Se[ue]():R?j(R):J&&ge(J,we)}),o.addEventListener("keydown",W=>{if(!W.isComposing){if(W.key==="Escape")W.stopPropagation(),W.preventDefault(),A?ke():t();else if((W.ctrlKey||W.metaKey)&&W.key.toLowerCase()==="p")W.preventDefault(),Me();else if(W.key==="Tab"){let we=l('button:enabled,[tabindex="0"]').filter(J=>!J.closest("[inert]")&&J.getClientRects().length),ue=we[0],R=we.at(-1);(W.shiftKey&&document.activeElement===ue||!W.shiftKey&&document.activeElement===R)&&(W.preventDefault(),S(W.shiftKey?R:ue))}}}),L.addEventListener("scroll",se,{passive:!0}),u.addEventListener("change",()=>{o.hidden||(ve(),A&&u.matches&&S((_.hidden?C:_).querySelector("button")))}),new ResizeObserver(se).observe(w),{open({choice:W,note:we,day:ue},R=!1){o.classList.toggle("rr-light",!!ue);let J=R&&f===W&&!!y.length;J||(ke(!1),f=W,z(we),g=0),o.hidden=!1,q(0),L.scrollTop=g,se(),S(J&&A==="proof"?I("trace"):L)},close(){o.hidden||(g=L.scrollTop,o.hidden=!0,clearTimeout(T),a(".rr-status").textContent="")},get active(){return!o.hidden}}}var Kc=["\u4EC5\u5217\u9644\u5F55","\u7EB3\u5165\u4E3B\u8868","\u6392\u9664 D"],f_=["\u4E3B\u8868\u53EA\u6BD4\u8F83\u6B63\u5F0F\u7248\uFF0C\u9644\u5F55\u4FDD\u7559 D \u7684\u6838\u9A8C\u8BB0\u5F55\u3002","\u56DB\u6B3E\u4E00\u8D77\u6BD4\u8F83\uFF0CD \u6807\u4E3A\u6D4B\u8BD5\u7248\uFF0C\u4E0D\u53C2\u4E0E\u4EF7\u683C\u6392\u540D\u3002","\u62A5\u544A\u53EA\u4FDD\u7559 A\u3001B\u3001C\uFF0C\u539F\u59CB\u8BB0\u5F55\u4ECD\u53EF\u5728\u5DE5\u4F5C\u533A\u67E5\u770B\u3002"],c0=n=>{let e=n.trim();return/(不要|别|不|无需).{0,3}(排除|剔除|删除)/.test(e)?-1:/(排除|剔除|删除|去掉|移除|去除|忽略|只(保留|要|比较).{0,3}正式|不(要|纳入|保留).{0,2}[dD]$)/.test(e)?2:/附录|附表|单独列|另列|不.{0,3}主表/.test(e)?0:/主表|纳入|放进去|一起比|四款|全都|都要/.test(e)?1:-1};function h0(n){let{state:e,studio:t,svg:i,reduce:r,onLeave:s,onRestart:o,onCloud:a,onHome:l,onChange:c}=n,u=r0(n),d=document.createElement("section");d.id="finale",d.hidden=!0,d.setAttribute("aria-label","TRAE \u786E\u8BA4\u4E0E\u62A5\u544A\u4EA4\u4ED8");let f=(X,be,Ke="",Xt="")=>`<button type="button" data-take="${X}" class="${Xt}">${Ke?i(Ke):""}${be}</button>`,h=(X,be,Ke)=>`<button class="fin-icon" type="button" data-take="${X}" title="${be}" aria-label="${be}">${i(Ke)}</button>`;d.innerHTML=`
    <div class="finalNav">
      <button data-take="home" class="fin-brand" aria-label="\u8FD4\u56DE\u9996\u9875">OPC <span>/</span> Studio</button>
      <span class="finalSample">\u4EA4\u4E92\u9884\u6F14</span>
      <div class="fin-nav-right">
        ${f("space","\u534F\u4F5C\u7A7A\u95F4","orbit")}
        ${h("merge","\u91CD\u770B Hermes \u6C47\u603B\u3000M","skip-back")}
        ${h("replay","\u91CD\u64AD\u5F53\u524D\u955C\u5934","rotate-ccw")}
        ${h("full","\u5207\u6362\u5168\u5C4F","expand")}
      </div>
    </div>
    <div id="decisionScroll">
     <div id="request">
      <div id="effigy" aria-hidden="true"></div>
      <div class="request-content">
        <h1 tabindex="-1">\u6D4B\u8BD5\u7248 D\uFF0C\u8981\u653E\u8FDB\u4E3B\u8868\u5417\uFF1F</h1>
        <p class="observed">\u76EE\u524D\u53EA\u6536\u5230\u6D4B\u8BD5\u9080\u8BF7\uFF0C\u5C1A\u65E0\u6B63\u5F0F\u62A5\u4EF7\u3002<button type="button" data-take="proof" aria-expanded="false">\u67E5\u770B\u4F9D\u636E ${i("chevron-down")}</button></p>
        <div id="proofs" hidden>
          ${["a","c"].map(X=>`<button type="button" data-trace="${X}" aria-label="\u56DE\u770B ${ye[X].name} \u7684\u6838\u9A8C\u8FC7\u7A0B"><span>${ye[X].name} ${i("play")}</span><div></div><small>${X==="a"?"D \u7684\u8D44\u6599\u662F\u6D4B\u8BD5\u9080\u8BF7":"\u516C\u5F00\u4EF7\u76EE\u8868\u4E2D\u6CA1\u6709 D"}</small></button>`).join("")}
        </div>
        <section id="projection" aria-label="\u62A5\u544A\u8303\u56F4\u9884\u89C8">
          <div class="mini-table"><span>\u4E3B\u8868</span><b>A</b><b>B</b><b>C</b><i data-port="1"></i></div>
          <div class="mini-appendix"><span>\u9644\u5F55</span><i data-port="0"></i></div>
          <b id="theD">D</b>
        </section>
        <div id="decisionOptions" role="group" aria-label="\u9009\u62E9\u5DE5\u5177 D \u7684\u5904\u7406\u65B9\u5F0F">
         ${[1,0,2].map(X=>`<button type="button" data-choice="${X}" aria-pressed="false">${Kc[X]}${X===0?"<small>\u5EFA\u8BAE</small>":""}</button>`).join("")}
        </div>
        <div id="prediction" role="status"></div>
        <div class="final-compose"><div class="fin-instruction">${i("square-pen")}<input id="editorNote" type="text" maxlength="128" aria-label="\u8865\u5145\u8981\u6C42" placeholder="\u8865\u5145\u8981\u6C42\uFF0C\u6216\u76F4\u63A5\u8BF4\u300C\u628A D \u653E\u5165\u4E3B\u8868\u300D" autocomplete="off"></div>
        ${f("decide","\u786E\u8BA4\u5E76\u751F\u6210"+i("arrow-right"),"","fin-primary")}</div>
        <small id="noteTip" hidden></small>
       </div>
     </div>
    </div>
    <div class="fin-film-title" aria-live="polite"></div>
    <div id="traceHeading"><span></span><strong></strong></div>
    <button id="volume" aria-label="\u7FFB\u5F00\u62A5\u544A\uFF0C\u62D6\u52A8\u53EF\u65CB\u8F6C" data-take="read"></button>
    <div id="bookActions"><h1>\u4F60\u7684\u62A5\u544A\u5DF2\u51C6\u5907\u597D\u3002</h1>
      <div>${f("read","\u6253\u5F00\u62A5\u544A","book-open","fin-primary")}
        ${f("pdf","\u5BFC\u51FA PDF","download","fin-secondary")}
      </div>
      ${f("revise","\u91CD\u65B0\u51B3\u5B9A","undo-2","fin-minor")}
    </div>
    <div class="directorBar">
      ${h("pause","\u6682\u505C\u6216\u7EE7\u7EED","pause")}
      <input id="finalScrub" aria-label="\u5F53\u524D\u955C\u5934\u8FDB\u5EA6" type="range" min="0" max="764" step="1">
      ${f("rate","1\xD7")}
      ${f("skip","\u8DF3\u8FC7","skip-forward")}
      ${f("backTrace","\u8FD4\u56DE\u62A5\u544A","arrow-up-left")}
    </div>
    <div class="fin-transcript" aria-live="polite"></div>
    <div class="fin-notice" role="status"></div>
  `,document.body.append(d);let m=X=>d.querySelector(X),v=X=>Array.from(d.querySelectorAll(X)),g=X=>m('[data-take="'+X+'"]'),p=m("#editorNote"),A=m("#finalScrub"),M=m(".directorBar"),y=m(".fin-film-title"),T=m("#request"),S=m("#decisionScroll"),b=v("[data-choice]"),L=m("#theD"),w=m("#volume"),_=m("#bookActions"),C=m("#proofs"),I=g("proof"),B=l0({svg:i,onPDF:_e,onClose:()=>{B.close(),qe(!0)},onSpace:()=>ne("space"),onRevise:()=>{B.close(),ae(!1,!0)},onTrace:X=>{B.close(),H(X,"read")}});for(let X of v("[data-trace]")){let be=document.createElement("img");be.src=yi(X.dataset.trace).toDataURL("image/png"),be.alt=X.dataset.trace==="a"?"A-03 \u7248\u672C\u6838\u9A8C\uFF0CD \u4EC5\u9650\u6D4B\u8BD5":"A-02 \u4EF7\u683C\u6838\u9A8C\uFF0C\u4E09\u6B3E\u6709\u6B63\u5F0F\u62A5\u4EF7",X.querySelector("div").append(be)}let U="",F=0,O=0,V=!1,z=1,Y="",ge="",ve=-1,Ce=0,Ge="",ke,se={x:0,y:0},q={y:0,r:0},j=0,Me=0,Se=0,W=0,we=0,ue,R=!1,J=0,Z=!0,te=0,ce=0,Te="",re,me=()=>r||!e.moving,Xe=()=>({choice:e.answer,note:e.note,day:e.day}),Ne=()=>U==="trace"?3.11:U==="ask"?2.36:Sa,D=()=>U==="ask";function E(X){let be=m(".fin-notice");be.textContent=X,clearTimeout(J),J=setTimeout(()=>be.textContent="",2600)}function K(X){U=X,d.dataset.scene=X,t.style.removeProperty("--reading-cut"),g("merge").hidden=me()||e.answer!==null,d.hidden=!1,t.inert=!0,t.classList.add("delivering"),d.inert=!1,V=!1,Z=!0,Te="",w.hidden=X!=="book",_.hidden=w.hidden,S.hidden=X!=="ask",M.hidden=!["trace","bind","ask"].includes(X)||me()&&X!=="trace",g("backTrace").hidden=X!=="trace",g("backTrace").lastChild.textContent=ge==="read"?"\u8FD4\u56DE\u62A5\u544A":"\u8FD4\u56DE\u786E\u8BA4",g("skip").hidden=X==="trace",g("rate").hidden=X==="trace"&&me(),g("skip").lastChild.textContent=X==="ask"?"\u53BB\u786E\u8BA4":"\u67E5\u770B\u6210\u54C1",g("pause").innerHTML=i("pause"),g("replay").title=X==="book"?"\u91CD\u770B\u88C5\u8BA2":"\u91CD\u64AD\u5F53\u524D\u955C\u5934",g("replay").hidden=me()&&X!=="trace",y.textContent="",y.style.opacity=0,m("#traceHeading").hidden=X!=="trace",A.max=Math.round(Ne()*100),d.tabIndex=-1,d.focus({preventScroll:!0})}function ne(X){if(B.active&&B.close(),clearTimeout(re),t.style.removeProperty("--reading-cut"),U="",d.hidden=!0,d.inert=!0,t.inert=!1,t.classList.remove("delivering"),X==="home")return l();if(X==="restart")return o();if(X==="merge")return n.onMerge();if(X==="cloud")return a();s()}function xe(){if(!D())return;let X=m("#effigy").getBoundingClientRect();q={y:X.top+X.height*.529+S.scrollTop,r:Math.min(innerWidth*.148,X.height*.346)};let be=m('[data-port="'+(ve===1?1:0)+'"]').getBoundingClientRect(),Ke=m("#projection").getBoundingClientRect();L.style.left=be.x-Ke.x+"px",L.style.top=be.y-Ke.y+"px",se={x:be.x+be.width/2,y:be.y+be.height/2+S.scrollTop-(1-$(F,1.04,1.7))*13},Z=!0}function N(X,be=!1){be&&(Ce=X,b.forEach(Xt=>Xt.setAttribute("aria-pressed",String(Number(Xt.dataset.choice)===Ce)))),ve=X,d.dataset.preview=String(X),m("#prediction").textContent=f_[X],m("#noteTip").hidden=!p.value.trim();let Ke=c0(p.value);m("#noteTip").textContent=(Ke===Ce?"\u5DF2\u8BC6\u522B\u300C"+Kc[Ce]+"\u300D \xB7 ":Ke>=0?"\u4EE5\u6240\u9009\u300C"+Kc[Ce]+"\u300D\u4E3A\u51C6 \xB7 ":"")+(Ce===2?"\u8865\u5145\u8BF4\u660E\u4EC5\u4FDD\u5B58\u5728\u5DE5\u4F5C\u533A\u3002":"\u8865\u5145\u8BF4\u660E\u5C06\u539F\u6837\u5199\u5165\u62A5\u544A\u3002"),xe()}function oe(X){C.hidden=!X,I.setAttribute("aria-expanded",String(X)),xe()}function ae(X=!0,be=!1){K("ask"),F=X&&!me()?0:Ne(),p.value=be?e.note:e.buffer,S.scrollTop=0,oe(!1),N(be?e.answer:e.chosen>=0?e.chosen:0,!0),Ee(),F>=Ne()&&m("#request h1").focus({preventScroll:!0})}function Ee(){let X=$(F,1.04,1.7);T.style.setProperty("--ask",X),T.style.setProperty("--d",$(F,1.51,2.1)),T.style.setProperty("--rise",(1-X)*13+"px"),T.inert=F<1.71,M.hidden=me()||F>=Ne()}function Le(){let X=JSON.stringify([e.answer,e.note]);return(X!==Ge||!ke)&&(ke=Hp(Xe()),Ge=X),ke}function _e(){try{_s(Le()),U==="book"&&E("\u5DF2\u751F\u6210\u4E94\u9875 PDF\uFF0C\u8BF7\u67E5\u770B\u4E0B\u8F7D\u3002")}catch(X){if(U==="read")throw X;E("PDF \u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"),console.error(X)}}function Ue(){!D()||F<1.71||(clearTimeout(re),N(Ce),e.chosen=e.answer=Ce,e.note=e.buffer=p.value.trim(),e.t=90,e.shownReport=!1,c(),Le(),se.y-=S.scrollTop,q.y-=S.scrollTop,Ye())}function Ye(){K("bind"),j=Me=Se=W=we=0,F=0,z=1,g("rate").textContent="1\xD7",me()&&qe()}function qe(X=!1){K("book"),F=Sa,j=0,Me=Se=W=we=0,Le(),(X||me())&&_.animate([{opacity:0},{opacity:1}],{duration:155}),m(".fin-transcript").textContent="\u5DF2\u751F\u6210\u62A5\u544A\uFF0C"+Dr[e.answer],w.focus({preventScroll:!0})}function De(X=!1){t.style.setProperty("--reading-cut","0"),Le(),U="read",d.hidden=!0,d.inert=!0,B.open(Xe(),X),e.shownReport=!0}function nt(){if(U==="book"){if(me())return De();K("open"),j=0,F=0}}function H(X,be){Y=["c","a","o"].includes(X)?X:"a",ge=be,K("trace"),F=me()?1.55:0,m("#traceHeading span").textContent=ye[Y].name+"\u3000"+{a:"A-03",c:"A-02",o:"A-04"}[Y],m("#traceHeading strong").textContent={c:"\u5E74\u4ED8 192\uFF0C\u6298\u5408\u6BCF\u6708 16",a:"\u6838\u5BF9\u6B63\u5F0F\u53D1\u5E03\u4E0E\u6D4B\u8BD5\u9080\u8BF7",o:"\u9010\u9879\u6838\u5BF9\u529F\u80FD\u8BB0\u5F55"}[Y],me()&&k(!0),g("backTrace").focus({preventScroll:!0})}function Ae(){if(ge==="read")return De(!0);K("ask"),F=Ne(),Ee(),xe(),I.focus({preventScroll:!0})}function k(X){V=X,g("pause").innerHTML=i(X?"play":"pause"),g("pause").setAttribute("aria-label",X?"\u7EE7\u7EED":"\u6682\u505C"),Z=!0}function le(){if(U==="book"||U==="bind")return Ye();if(U==="trace")return H(Y,ge);U==="ask"&&(S.scrollTop=0,oe(!1),F=me()?Ne():0,k(!1),Ee())}function pe(){U==="ask"?(F=Ne(),Ee(),k(!1)):U==="trace"?Ae():U==="bind"?qe():U==="book"?nt():U==="open"&&De()}function de(){if(U==="trace"&&F>=Ne()&&(F=me()?1.55:0),U==="trace"&&me())return F=F<2?3.05:1.55,k(!0);k(!V)}d.addEventListener("click",X=>{let be=X.target.closest("button");if(be){if(be.dataset.trace)return H(be.dataset.trace,"ask");if(be.dataset.choice!=null)return clearTimeout(re),N(+be.dataset.choice,!0);switch(be.dataset.take){case"home":return ne("home");case"merge":return ne("merge");case"space":return ne("space");case"proof":return oe(C.hidden);case"replay":return le();case"decide":return Ue();case"skip":return pe();case"read":if(be===w&&R){R=!1;return}return nt();case"pdf":return _e();case"revise":return ae(!1,!0);case"backTrace":return Ae();case"pause":return de();case"rate":z=z===1?.5:z===.5?1.5:1,be.textContent=z+"\xD7";return;case"full":return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>E("\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F\u3002"))}}}),p.addEventListener("input",X=>{if(X.isComposing)return;let be=c0(p.value);clearTimeout(re),N(be>=0?be:Ce,!0)}),p.addEventListener("compositionend",()=>p.dispatchEvent(new Event("input"))),b.forEach(X=>{X.addEventListener("pointerenter",be=>{be.pointerType!=="touch"&&(clearTimeout(re),re=setTimeout(()=>{D()&&N(+X.dataset.choice)},85))}),X.addEventListener("pointerleave",()=>{clearTimeout(re),D()&&N(Ce)}),X.addEventListener("focus",()=>N(+X.dataset.choice)),X.addEventListener("blur",()=>N(Ce))}),A.addEventListener("input",()=>{k(!0),F=Math.min(Ne()-.001,+A.value/100)}),S.addEventListener("scroll",()=>{Z=!0},{passive:!0}),w.addEventListener("pointerdown",X=>{R=!1,Z=!0,ue={x:X.clientX,y:X.clientY,bx:W,by:we},w.setPointerCapture(X.pointerId)}),w.addEventListener("pointermove",X=>{if(!ue||me())return;let be=X.clientX-ue.x,Ke=X.clientY-ue.y;Math.hypot(be,Ke)>4&&(R=!0),W=Je(ue.bx+be*.005,-.83,1.35),we=Je(ue.by+Ke*.004,-.51,.48)}),w.addEventListener("lostpointercapture",()=>{ue=null,W=we=0});function ze(X){if(!U)return!1;if(U==="read"||X.isComposing||X.ctrlKey||X.altKey||X.metaKey)return!0;if(X.key==="Escape")return X.preventDefault(),U==="trace"?Ae():U==="ask"&&!C.hidden?oe(!1):U==="bind"||U==="open"?qe():ne("space"),!0;if(X.target===p&&X.key!=="Enter"||X.key==="Tab"||X.key==="Enter"&&X.target.closest("button")||X.target===A&&["ArrowLeft","ArrowRight","End","Home"].includes(X.key))return!0;let be=X.key.toLowerCase();if(be===" "&&M.hidden&&X.target.closest("button")||X.repeat&&be!=="arrowleft"&&be!=="arrowright")return!0;if(be==="home")ne("home");else if(be==="r"&&X.shiftKey)ne("restart");else if(be==="m"&&D()&&!g("merge").hidden)ne("merge");else if(be==="g"&&U==="book")ne("cloud");else if(be==="r")le();else if(be===" "&&!M.hidden)de();else if(be==="enter"&&D()&&F>=Ne())Ue();else if(be==="n"||be==="enter"||be==="pagedown")pe();else if(["1","2","3"].includes(be)&&D()&&F>=1.7)N([1,0,2][+be-1],!0);else if((be==="arrowleft"||be==="arrowright")&&!M.hidden)k(!0),F=Je(F+(be==="arrowleft"?-.12:.12),0,Ne()-.001);else return!0;return X.preventDefault(),!0}function Fe(){let X=U==="ask"?"\u6709\u4E00\u4E2A\u51B3\u5B9A\uFF0C\u60F3\u8BF7\u4F60\u786E\u8BA4\u3002":F<1.58?"\u5DF2\u786E\u8BA4 \xB7 "+Kc[Ce]:F<4.16?"\u6574\u7406\u8C03\u7814\u8BB0\u5F55":F<6.32?"\u88C5\u8BA2\u7814\u7A76\u62A5\u544A":"";Te!==X&&(Te=X,y.textContent=X),y.style.opacity=U==="ask"?$(F,.085,.32)*(1-$(F,.91,1.23)):U==="bind"?$(F,.74,.94)*(1-$(F,1.38,1.57))+$(F,1.58,1.86)*(1-$(F,3.88,4.16))+$(F,4.16,4.44)*(1-$(F,5.26,5.65)):0}function Oe(X,be,Ke){if(!(!U||U==="read")&&((te!==be||ce!==Ke)&&(te=be,ce=Ke,xe(),Z=!0),!(!Z&&(V||U==="book"&&!ue&&Math.abs(W-Me)+Math.abs(we-Se)<2e-4||me()&&U!=="open"&&F>=Ne())))){if(Z=!1,!V)if(me()||(O+=Math.min(.062,X)),U==="open"){if(F+=X,t.style.setProperty("--reading-cut",String(1-$(F,.89,1.12))),F>=1.12)return De();j=$(F,0,1.07)}else U!=="book"&&(F=Math.min(Ne(),F+X*z));D()&&Ee(),U==="bind"&&F>=Sa&&qe(),U==="trace"&&F>=Ne()&&k(!0),U==="book"&&(Me=ie(Me,W,1-Math.exp(-X*10)),Se=ie(Se,we,1-Math.exp(-X*10))),M.hidden||(A.value=Math.round(F*100),A.style.setProperty("--done",100*F/Ne()+"%"),A.setAttribute("aria-valuetext",F.toFixed(1)+" \u79D2")),Fe(),u({w:be,h:Ke,mode:U,t:U==="open"?Sa:F,open:j,life:O,pages:ke,orb:q,target:se,scroll:U==="ask"?S.scrollTop:0,id:Y,progress:F,turnX:Me,turnY:Se})}}return{exitToSpace:()=>ne("space"),ask:ae,frame:Oe,key:ze,report(){Ce=e.answer,De()},get active(){return!!U}}}var p_=`
varying vec3 normalV,p,eye;
void main(){
  vec4 v=modelViewMatrix*vec4(position,1.);
  eye=normalize(-v.xyz);
  p=position;
  normalV=normalize(normalMatrix*normal);
  gl_Position=projectionMatrix*v;
}`,m_=`
uniform float time, alpha, tint, day;
varying vec3 normalV,p,eye;
float boxlight(float v, float c, float w) {return exp(-pow(abs((v-c)/w),2.));}
void main(){
  vec3 n=normalize(normalV);
  vec3 r=reflect(-normalize(eye),n);
  float shift=.055*sin(.61*time);
  float u=r.y+.28*r.x+p.x*.19+p.y*.28+shift;
  float v=r.x-.18*r.z+p.x*.35-p.y*.19;
  float strip=.73*boxlight(u,.62,.26)+.34*boxlight(u,.75,.058);
  strip+=.39*boxlight(u,-.72,.16)+.54*boxlight(v,.795,.068);
  strip+=.70*boxlight(v,-.89,.125)+.19*boxlight(v,-.5,.22);
  float f=pow(1.-abs(dot(n,normalize(eye))),3.);
  float soft=clamp(.38+.53*n.y-.22*n.x+.23*p.y-.095*p.x,0.,1.);
  float gray=.023+.68*strip+.04*soft+.55*f;
  gray+=tint*(.18+.56*soft);
  gray=mix(gray*.82,gray,smoothstep(.16,.61,tint));
  if(gray>.79)gray=.79+.21*(1.-exp(-4.*(gray-.79)));
  gray+=.03*(fract(sin(dot(gl_FragCoord.xy,vec2(38.21,72.6)))*52964.)-.5);
  gray=mix(gray,gray*.84,day);
  if(tint>1.1) gray=mix(.98,.14,day);
  gl_FragColor=vec4(vec3(clamp(gray,.026,1.)),alpha);
}`;function u0(n){let e=new Yt,t=[];function i(o,a,l=0,c=0,u=0,d=0){let f=new It({vertexShader:p_,fragmentShader:m_,uniforms:{...n,alpha:{value:1},tint:{value:a}},transparent:!0}),h=new Pt(o,f);return h.position.set(l,c,u),h.rotation.z=d,e.add(h),t.push(h),h}function r(o,a,l,c,u,d,f,h=0,m=.036){return i(new uo(o,a,l,3,m),c,u,d,f,h)}r(1.81,1.22,.156,.65,0,.12,0,0,.077),r(1.67,1.065,.045,.07,0,.136,.088,0,.02),r(.185,.34,.115,.65,0,-.614,0),r(.95,.075,.485,.66,0,-.81,0);for(let o=0;o<3;o++)r(.933-o*.18,.045,.028,1.3,o*-.09-.116,.318-o*.19,.131,0,.009);e.rotation.set(.1,-.32,0);let s=e.quaternion.clone();return{g:e,pieces:t,base:s}}function g_(n,e){let t=document.createElement("canvas");t.width=t.height=320;let i=t.getContext("2d");e.updateMatrixWorld(!0);let r=[];for(let s of e.children){let{position:o,normal:a}=s.geometry.attributes,l=s.geometry.index;for(let c=0;c<(l?l.count:o.count);c+=3){let u=[0,1,2].map(v=>new G().fromBufferAttribute(o,l?l.getX(c+v):c+v).applyMatrix4(s.matrixWorld)),d=new G().fromBufferAttribute(a,l?l.getX(c):c).transformDirection(s.matrixWorld);if(d.z<-.01)continue;let f=s.material.uniforms.tint.value,h=(u[0].z+u[1].z+u[2].z)/3,m=f>1.1?244:Math.max(21,Math.min(245,42+120*f+146*d.y-58*d.x+h*44));r.push({pts:u,z:h,l:m})}}i.translate(160,160),i.scale(120,-120),i.lineWidth=.0065;for(let{pts:s,l:o}of r.sort((a,l)=>a.z-l.z)){i.fillStyle=i.strokeStyle="rgb("+o+" "+o+" "+o+")",i.beginPath();for(let a of s)i.lineTo(a.x,a.y);i.closePath(),i.fill(),i.stroke()}return t}function v_(n,e,t){let i=new Float32Array(16800);for(let l=0;l<i.length;l+=3)i[l]=t(),i[l+1]=t()*2-1,i[l+2]=t()*2-1;let r=new cn;r.setAttribute("position",new _n(i,3));let s={...e,origin:{value:new G},destination:{value:new G},size:{value:1},progress:{value:0}},o=new It({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
    uniform vec3 origin,destination;
    uniform float size,progress,ratio;
    varying float strength;
    void main(){
      float lag=position.x*.55;
      float t=smoothstep(lag,lag+.45,progress);
      vec3 x=normalize(destination-origin);
      vec3 y=normalize(cross(vec3(0.,0.,1.),x));
      vec3 z=cross(x,y);
      float a=position.y,b=position.z,omega=6.283*(t+.19*b);
      vec3 base=origin+size*(x*(.905-.12*a*a)+y*a*.56+z*b*.18);
      float level=(floor(position.x*5.)-2.)*.106;
      vec3 to=destination+size*(level*y+a*.26*x+b*.235*z);
      vec3 p=mix(base,to,t)+sin(t*3.14159)*size*(
        y*(.23*sin(omega)+.26*a*cos(omega))+.24*z*(sin(omega)*a+b*.28));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      gl_PointSize=ratio*(1.15+.68*a);
      strength=pow(max(0.,sin(3.14159*t)),.73)*(.48+.4*b);
    }`,fragmentShader:`uniform float day;varying float strength;
      void main(){float d=length(gl_PointCoord-.5);
      gl_FragColor=vec4(vec3(1.-day),strength*(1.-smoothstep(.04,.5,d)));}`}),a=new tr(r,o);return a.renderOrder=10,a.frustumCulled=!1,n.add(a),(l,c,u)=>{a.visible=u>0&&u<1,a.visible&&(s.origin.value.copy(l.world),s.destination.value.copy(c.world),s.size.value=l.rr,s.progress.value=u)}}function d0(n,e,t,i){let r=u0(e),s=i.find(d=>d.id==="v"),o=v_(n,e,t),[a,l]=["t","g"].map(d=>i.find(f=>f.id===d)),c=new Kt,u=new fn;return n.add(r.g),(d,f,h)=>{o(a,l,h);let m=s,{g:v,pieces:g,base:p}=r;if(v.visible=m.a>.012,!v.visible)return;v.position.copy(m.world),v.scale.setScalar(m.rr);let A=f*.47+m.off;c.setFromEuler(u.set(.063*Math.cos(A),.12*Math.sin(A),.035*Math.sin(A*.7))),v.quaternion.identity().slerp(d,.44).multiply(c).multiply(p);for(let M of g)M.material.uniforms.alpha.value=m.a}}function f0(n,e){if(e.a<.012)return;e.poster??(e.poster=g_(e,u0({}).g));let t=e.r*1.333;n.save(),n.globalAlpha=e.a,n.drawImage(e.poster,e.x-t,e.y-t,2*t,2*t),n.restore()}var Hu=new Map,Gu=.47;function Wu(n){if(Hu.has(n))return Hu.get(n);let e=document.createElement("canvas");e.width=1e3,e.height=470;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,890,510);["#fdfdfd","#ececec","#d4d4d4","#eeeeee","#cecece"].forEach((l,c)=>i.addColorStop(c/4,l)),t.fillStyle=i,t.beginPath(),t.roundRect(0,0,1e3,470,58),t.fill(),t.clip(),t.save(),t.translate(838,240),t.rotate(-.44);for(let l=0;l<46;l++){let c=124+l*6.8;t.strokeStyle="rgba(0,0,0,"+.19*(1-l/46)+")",t.lineWidth=2.5,t.beginPath(),t.ellipse(1.5*l,.6*l,c,c*(.97+.007*l),l*.017,0,Math.PI*2),t.stroke()}t.restore();let r=document.createElement("canvas");r.width=r.height=512;let s=r.getContext("2d");s.drawImage(ii(n),0,0),s.globalCompositeOperation="source-in",s.fillStyle="#191919",s.fillRect(0,0,512,512);let o=n==="h"?259:286;t.drawImage(r,838-o/2,240-o/2,o,o),t.textBaseline="middle";let a=' "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif';return t.fillStyle="#444",t.font="600 54px"+a,t.fillText(ut[n][0],63,87),t.fillStyle="#101010",t.font="bold "+(n==="h"?86:100)+"px"+a,t.fillText(ut[n][1],58,222),t.fillStyle="#343434",t.font="500 67px"+a,t.fillText(ye[n].name,61,363),t.strokeStyle="rgba(255,255,255,.86)",t.lineWidth=6,t.beginPath(),t.roundRect(4,4,992,462,55),t.stroke(),Hu.set(n,e),e}var x_=`
varying vec2 pos;
varying vec3 n;
varying float reverse;
uniform float fold;
void main(){
  vec3 p=position;
  reverse=normal.z;
  pos=vec2(p.x+.5,p.y/.47+.5);
  float dz=fold*(1.-p.x*p.x*4.);
  p.z+=dz;
  n=normalMatrix*vec3(normal.x+normal.z*p.x*8.*fold,normal.y,normal.z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,y_=`
uniform float alpha,light,day,scan,shade;
uniform sampler2D face;
uniform sampler2D result;
varying float reverse;
varying vec2 pos;
varying vec3 n;
void main(){
  vec3 N=normalize(n);
  vec2 uv=clamp(pos,.002,.998);
  float surface=reverse<0. ? texture2D(result,vec2(1.-uv.x,uv.y)).r : texture2D(face,uv).r;
  float gleam=pow(clamp(1.-abs(pos.x+.27*pos.y-light),0.,1.),6.);
  float metal=.28+.7*abs(dot(N,normalize(vec3(-.32,.81,.42))));
  float val=surface*(.83+.12*N.z+.05*N.y+.15*gleam)+.025*gleam;
  val=mix(val,.998-val*.92,day);
  val=mix(metal,val,smoothstep(.76,.99,abs(reverse)));
  if(scan>-.25){
    float dl=abs(uv.y-scan);
    val=mix(val,.06,1.-smoothstep(.002,.009,dl));
    val*=1.-.31*smoothstep(scan,scan+.45,uv.y);
  }
  gl_FragColor=vec4(vec3(val*shade),alpha);
}`;function p0(n){let e=new Cr,t=.495,i=Gu/2-.005,r=.053;e.moveTo(-t+r,-i),e.lineTo(t-r,-i),e.quadraticCurveTo(t,-i,t,-i+r),e.lineTo(t,i-r),e.quadraticCurveTo(t,i,t-r,i),e.lineTo(-t+r,i),e.quadraticCurveTo(-t,i,-t,i-r),e.lineTo(-t,-i+r),e.quadraticCurveTo(-t,-i,-t+r,-i);let s=new ss(e,{depth:.008,bevelSegments:4,steps:1,bevelSize:.005,bevelThickness:.005,curveSegments:10}),o=new Map,a=new Map,l=c=>{if(!a.has(c)){let u=new Vn(c);u.anisotropy=4,a.set(c,u)}return a.get(c)};for(let c of[...gt,"d",...ho]){let u=l(ho.includes(c)?yi(c):c==="d"?yi("exception"):Wu(c)),d=new It({uniforms:{face:{value:u},result:{value:l(yi(c==="d"?"exception":c))},alpha:{value:1},light:{value:0},day:{value:0}},vertexShader:x_,fragmentShader:y_,transparent:!0});d.uniforms.fold={value:0},d.uniforms.scan={value:-1},d.uniforms.shade={value:1};let f=new Pt(s,d);f.visible=!1,n.add(f),o.set(c,f)}return(c,u)=>{for(let d of o.values())d.visible=!1;if(c)for(let d of c.orders){let f=o.get(d.id);f.visible=!0,f.position.set(d.wx,d.wy,d.z),f.rotation.set(d.rx,d.ry,d.rz,"YXZ"),f.scale.set(d.ww,d.ww*(d.height?d.height/(d.width*Gu):1),d.ww);let h=f.material.uniforms;h.face.value=l(d.page?yi(d.page):Wu(d.id)),h.alpha.value=d.alpha,h.day.value=Number(u),h.fold.value=d.fold,h.scan.value=d.scan??-1,h.shade.value=d.shade??1,h.light.value=d.glint??(c.time-(c.time<4?2.89:4.95))*.95-d.rz*.76}}}function m0(n,e,t){if(e)for(let i of e.orders.slice().sort((r,s)=>r.z-s.z)){let{id:r,x:s,y:o,rx:a,ry:l,rz:c,width:u,alpha:d}=i;n.save(),n.globalAlpha=d,n.translate(s,o),n.rotate(-c),n.scale(Math.abs(Math.cos(l)),Math.cos(a)),(t||i.shade)&&(n.filter=(t?"invert(1) ":"")+"brightness("+(i.shade??1)+")");let f=Math.cos(l)<0?yi(r):i.page?yi(i.page):Wu(r),h=i.height||u*Gu;n.drawImage(f,-u/2,-h/2,u,h),n.restore()}}var __=`
varying vec3 nrm;
varying vec3 eye;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  nrm=normalize(normalMatrix*normal);
  eye=-p.xyz;
  gl_Position=projectionMatrix*p;
}`,M_=`
uniform float time,alpha,major,day,phase;
varying vec3 nrm,eye;
float spec(vec3 n,vec3 key,float p){return pow(max(0.,dot(n,normalize(key))),p);}
void main(){
  vec3 n=normalize(nrm);
  float f=1.-clamp(dot(n,normalize(eye)),0.,1.);
  vec3 key=normalize(vec3(-.49+.12*sin(time*.35),.78,.32));
  float edge=pow(f,2.);
  float glint=spec(n,key,7.);
  float secondary=spec(n,vec3(.57,-.77,.19),12.);
  float rim=spec(n,vec3(-.86,.46,.04),6.);
  float l=.020+.012*n.y+f*.058;
  l+=.44*glint+.12*secondary+.08*rim+edge*(.23+glint*.42);
  l+=.33*spec(n,vec3(-.19,.96,.23),35.)+.1*spec(n,vec3(.99,.15,.01),24.);
  float silver=.055+.42*spec(n,vec3(-.47,.74,.4),2.)+.55*spec(n,vec3(-.48,.68,.52),10.)
           +.18*spec(n,vec3(.0,.28,.96),2.)+.39*secondary+.30*f+.56*pow(f,5.);
  float strip=spec(n,vec3(-.59+.12*cos(phase),.64,.385),13.);
  float ref=.016+.14*spec(n,vec3(-.7,.73,.26),3.)+.06*n.y+.23*f;
  ref+=.77*strip+.63*spec(n,vec3(.52,-.76,.23),16.)+.8*pow(f,4.);
  ref+=.14*spec(n,vec3(.83,.37,.15),12.);
  silver=mix(ref,silver,.25+.087*sin(phase)*cos(phase));
  l=l*.83+.032*spec(n,vec3(-.4,.8,.1),10.);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  float tone=mix(silver,l,major)+.025*(grain-.5);
  tone*=1.-day*.18;
  gl_FragColor=vec4(vec3(tone),alpha);
}`,b_=`
varying vec3 normalV, eye, toward;
void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  normalV=normalize(normalMatrix*normal);
  eye=-p.xyz;
  toward=normalize(-modelViewMatrix[3].xyz);
  gl_Position=projectionMatrix*p;
}`,S_=`
varying vec3 normalV, eye, toward;
uniform sampler2D ink;
uniform float time,alpha,day,phase,pulse;
float gleam(vec3 n,vec3 src,float power){
  return pow(max(0.,dot(n,normalize(src))),power);
}
void main(){
  vec3 n=normalize(normalV);
  vec3 front=normalize(toward);
  vec3 right=normalize(cross(vec3(0.,1.,0.),front));
  vec3 up=cross(front,right);
  vec3 local=vec3(dot(n,right),dot(n,up),dot(n,front));
  vec2 uv=local.xy*.5+.5;
  float coverage=texture2D(ink,uv,-.48).a;
  float label=clamp(coverage*1.17-.072,0.,1.);
  float fresnel=1.-clamp(dot(n,normalize(eye)),0.,1.);
  float tilt=.075*sin(.37*time+phase);
  float key=gleam(local,vec3(-.50+tilt,.79,.32),8.);
  float top=gleam(local,vec3(-.33+tilt,.94,.125),27.);
  float base=gleam(local,vec3(.55,-.8,.225),12.);
  float light=.032+.026*local.y+.034*fresnel;
  light+=.47*key+.39*top+.19*base;
  light+=.16*pow(fresnel,1.8)+.46*pow(fresnel,5.0);
  light+=.09*gleam(local,vec3(.92,.41,.15),16.);
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  light=(light+.024*(grain-.5))*(1.-.29*day);
  float enamel=.964+.045*local.y-.07*dot(local.xy,local.xy);
  float value=mix(light+pulse*(.09+.31*fresnel),enamel,label);
  gl_FragColor=vec4(vec3(value),alpha);
}`,w_=`
attribute vec3 seed;
varying float lum;
uniform float time,alpha,day,energy,ratio,zoom;
uniform float birth;
uniform vec4 capsule;
void main(){
  float t=time*.24;
  float a=position.x+t*(.47+.066*position.z);
  float b=position.y;
  float layer=position.z;
  float w=sin(3.*a+1.7*b+t*1.7)*.35+cos(5.*b-2.*a+t)*.34+sin(4.*a+3.*b-1.8*t)*.31;
  b+=.09*sin(a*3.0+t*1.7+layer)+.055*cos(a*4.-t)*cos(b);
  float ripple=.065*sin(4.*a+3.*b+t*2.)+.063*sin(3.*a-5.*b-t*1.9);
  float twist=.077*sin(2.*a+1.5*b+t)*cos(4.*a-2.*b-1.7*t);
  float r=1.086+.101*layer+ripple+twist+seed.x*.035+energy*.105;
  r+=.042*sin((b+1.2*a)*8.+t)*layer;
  if(layer>1.4&&layer<2.6){
    b=.31*sin(2.*a+t)+seed.x*.15+.18*sin(4.*a+2.*t)+b*.15;
    r=1.19+.083*sin(3.*a+b+t*2.)+.18*b+.02*seed.x;
  }
  if(layer>2.5) r+=.76*seed.z*seed.z;
  vec3 p=vec3(cos(b)*sin(a),sin(b),cos(b)*cos(a))*r;
  // Bias the particle rings around an oblique axis, never screen-space ellipses.
  float k=-.38+.2*cos(t);
  p.xy=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xy;
  k=.36*sin(t*.83)+.22;
  p.yz=mat2(cos(k),sin(k),-sin(k),cos(k))*p.yz;
  float bright=clamp(.56+.29*sin(a*2.+b*4.+t)+.2*w+.12*seed.y,.1,1.);
  float edge=smoothstep(.62,1.08,length(p.xy));
  float around=clamp(1.-abs(p.z)*.7,.0,1.);
  lum=alpha*bright*(.23+.77*seed.z)*(.11+edge*.90)*(.85+.32*around);
  if(layer>2.5) lum*=.54;
  lum+=energy*.1;
  vec4 world=modelMatrix*vec4(p,1.);
  if(birth<1.){
    // Start on the actual input boundary. Each latitude peels free at a
    // slightly different time, and curls into its own orbit in world space.
    float rail=max(capsule.z-capsule.w,0.);
    float h=capsule.w;
    float theta=position.x;
    float arc=(theta/3.14159265)*(2.*rail+3.14159265*h);
    float side=arc>2.*rail+3.14159265*h ? -1. : 1.;
    arc=mod(arc,2.*rail+3.14159265*h);
    float at=max(0.,arc-2.*rail)/h;
    vec2 start=vec2(min(rail,arc-rail)+h*sin(at),h*cos(at))*side;
    float strand=sin(position.y*2.7+layer*.42);
    float lag=.115*(1.-start.x/capsule.z)+.065*strand+.042*seed.y;
    float travel=smoothstep(max(.0,lag),.73+.22*seed.y+.04*strand,birth);
    float rise=sin(3.14159265*travel);
    float helix=theta*1.32+4.4*travel+.22*layer;
    float radius=min(capsule.z*.4,132.)*rise;
    vec3 curl=vec3(.34*strand,cos(helix),sin(helix))*radius*(.71+.26*strand);
    curl.y+=radius*(.42+.045*seed.x);
    curl.x+=radius*.24*cos(helix+2.*travel);
    vec3 origin=vec3(capsule.xy+start,0.);
    world.xyz=mix(origin,world.xyz,travel)+curl;
    float glint=(.12+.65*pow(seed.z,3.))*(.52+.48*pow(abs(cos(helix)),2.));
    lum=mix(glint,lum,smoothstep(.45,.97,travel))*smoothstep(.0,.061,birth);
  }
  gl_Position=projectionMatrix*viewMatrix*world;
  gl_PointSize=ratio*clamp(zoom*(.82+seed.z*seed.z*.92+seed.y*.27),.84,3.);
  gl_PointSize*=1.+.85*smoothstep(.015,.27,birth)*(1.-smoothstep(.42,.9,birth));
}`,T_=`
varying float lum;
uniform float day;
void main(){
  float q=length(gl_PointCoord-.5);
  gl_FragColor=vec4(vec3(1.-day*.84),lum*(1.-smoothstep(.12,.51,q)));
}`;function g0(n,e,t){let i,r=1,s,o,a,l=!1,c=new Map;for(let y of e){let T=ii(y.id);T&&c.set(y.id,T)}let u=e.filter(y=>y.id==="t"||y.id==="j"||c.has(y.id)),d,f,h,m=[];for(let y=0;y<4;y++){let T=y===0?181:y===1?112:y===2?42:47;for(let S=0;S<T;S++){let b=Math.asin(2*(S+.5)/T-1),L=Math.round((y===0?212:y===1?132:y===2?145:87)*Math.cos(b)),w=t();for(let _=0;_<L;_++){let C=(_+w+.32*t())/L*Math.PI*2;m.push(C,b+(t()-.5)*.008,y,(t()-.5)*.65,t(),t())}}}let v={birth:{value:1},capsule:{value:new Ot},time:{value:0},day:{value:0},energy:{value:0},ratio:{value:1},zoom:{value:1}},g=n.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0});if(g)try{i=new oo({canvas:n,context:g,alpha:!0,antialias:!0}),i.setClearColor(0,0),o=new is,a=new ln(45,1,1,2e4);let y=new os(1,96,64);for(let b of u){let L=c.get(b.id),w=new It({vertexShader:L?b_:__,fragmentShader:L?S_:M_,uniforms:{...v,...L?{ink:{value:new Vn(L)}}:{},alpha:{value:1},major:{value:b.id==="t"||b.id==="j"?1:0},pulse:{value:0},phase:{value:b.off*3}},transparent:!0});b.mesh=new Pt(y,w),o.add(b.mesh)}let T=new cn,S=new Wo(new Float32Array(m),6);T.setAttribute("position",new Js(S,3,0)),T.setAttribute("seed",new Js(S,3,3)),s=new tr(T,new It({vertexShader:w_,fragmentShader:T_,uniforms:{...v,alpha:{value:1}},transparent:!0,depthWrite:!1})),s.frustumCulled=!1,s.renderOrder=2,o.add(s),f=p0(o),d=d0(o,v,t,e)}catch{l=!0}else l=!0;n.addEventListener("webglcontextlost",y=>{y.preventDefault(),l=!0,n.hidden=!0}),n.addEventListener("webglcontextrestored",()=>{i&&(l=!1,n.hidden=!1)});function p(y,T,S){r=S,i&&(i.setPixelRatio(r),i.setSize(y,T,!1))}function A(y,T,S,b,L,w){for(let _ of[...u].sort((C,I)=>C.world.z-I.world.z)){if(_.a<.01)continue;let{x:C,y:I,r:B}=_,U=_.id==="t";y.save(),y.translate(C,I),y.globalAlpha=_.a*(U&&w?w.body:1);let F=y.createRadialGradient(-B*.49,-B*.78,.015*B,0,0,B*1.06),O=c.get(_.id),V=O?["#eee","#686868","#222","#0a0a0a","#151515","#aaa"]:U?["#efefef","#686868","#181818","#060606","#0a0a0a","#aaa"]:["#fff","#eaeaea","#777","#222","#292929","#b3b3b3"];if([0,.13,.42,.72,.93,1].forEach((z,Y)=>F.addColorStop(z,V[Y])),y.fillStyle=F,y.beginPath(),y.arc(0,0,B,0,Math.PI*2),y.fill(),O){let z=y.createRadialGradient(0,0,B*.64,0,0,B);z.addColorStop(0,"rgba(0,0,0,0)"),z.addColorStop(.84,"rgba(255,255,255,.06)"),z.addColorStop(1,"rgba(255,255,255,.5)"),y.fillStyle=z,y.fill(),y.drawImage(O,-B,-B,2*B,2*B)}if(U){y.fillStyle=S?"black":"white";let z=L>.8?30:12;for(let Y=0;Y<m.length;Y+=z){let ge=m[Y]+T*.12,ve=m[Y+1],Ce=m[Y+2];ve+=Math.sin(3*ge+T*.3)*.09;let Ge=1.09+.082*Ce+.08*Math.sin(4*ge+3*ve+T*.5)+.075*Math.sin(3*ge-5*ve-T*.46)+b*.09+(Ce>2?.54*m[Y+5]**2:0),ke=Math.sin(ge)*Math.cos(ve)*Ge,se=Math.sin(ve)*Ge,q=Math.hypot(ke,se);if(q<1&&Math.cos(ge)<0)continue;y.globalAlpha=_.a*Math.min(1,Math.max(.015,(q-.8)*3.5))*(.16+.7*m[Y+5])*(.6+.38*Math.sin(2*ge+4*ve));let j=Math.max(.57,Math.min(2.2,B/105*(.48+m[Y+5])));if(w&&w.seed<1){let[Me,Se,W,we]=w.aperture,ue=Math.min(1,Math.max(0,(w.seed-.07*m[Y+4])/.87)),R=ue*ue*(3-2*ue),J=Math.sin(R*Math.PI)*Math.min(120,W*.4),Z=Me-w.x+Math.cos(ge)*W,te=w.y-Se+Math.sign(Math.sin(ge))*we;y.globalAlpha*=Math.min(1,w.seed*17),y.fillRect(Z*(1-R)+ke*B*R+J*.31*Math.sin(ve),te*(1-R)-se*B*R+J*(.81*Math.cos(ge+4*R)-.38),j,j)}else y.fillRect(ke*B,-se*B,j,j)}}y.restore()}}function M(y,{w:T,h:S,cx:b,cy:L,dist:w,time:_,day:C,energy:I,mix:B,rotation:U,progress:F,arrivalFrame:O,binding:V}){if(l){A(y,_,C,I,B,O),m0(y,O,C),V&&n0(y,V),f0(y,e.find(z=>z.id==="v"));return}a.fov=2*Math.atan(S/(2*w))*180/Math.PI,a.position.z=w,a.setViewOffset(T,S,T/2-b,S/2-L,T,S),v.time.value=_,v.day.value=Number(C),v.energy.value=I,v.ratio.value=r,v.birth.value=O?.seed??1,O&&v.capsule.value.fromArray(O.aperture);for(let z of u){let Y=z.mesh;Y.position.copy(z.world),Y.scale.setScalar(z.rr),Y.material.uniforms.alpha.value=z.a,Y.material.uniforms.pulse.value=z.beat||0,Y.visible=z.a>.01,z.id==="t"&&(O&&(Y.material.uniforms.alpha.value*=O.body),s.position.copy(z.world),s.scale.setScalar(z.rr),s.material.uniforms.alpha.value=z.a*(1-.68*B),s.quaternion.copy(U),v.zoom.value=Math.min(2,Math.max(.4,z.r/95)))}f(O,C),d(U,_,F),V&&!h&&(h=t0(o)),h&&h(V),i.render(o,a)}return{resize:p,draw:M}}var Be=n=>document.querySelector(n),E_=n=>[...document.querySelectorAll(n)],Wt=n=>`<svg aria-hidden="true"><use href="#i-${n}"/></svg>`,dn=(n,e,t="",i="")=>`<button class="${t}" data-action="${n}" ${i}>${e}</button>`,Ra=(n,e)=>{Be('[data-action="'+n+'"]').innerHTML=Wt(e)},Aa=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),ci=Be("#studio"),sn=Be("#scene"),tn=Be("#panel"),bi=Be("#details"),xo=Be("#tip"),Ie=Be("#links").getContext("2d"),Pe=Be("#text").getContext("2d"),nd=g0(Be("#objects"),en,bn),ft=matchMedia("(prefers-reduced-motion:reduce)").matches,x={day:!1,theater:!1,second:!1,transition:!1,elapsed:0,pull:0,shownReport:!1,moving:!ft,replay:!1,mode:0,t:64,playing:!1,speed:1,growing:!1,run:!1,answer:null,note:"",chosen:-1,buffer:"",settling:!1,scope:null,trace:null,following:"",mark:0,returnTo:null,panel:null,selected:null,hover:null,edge:null,leaf:null,zoom:1,wantZoom:1,rotation:new Kt,orient:new Kt,fly:0,room:0,center:new G,energy:0},Tt,Bt,Vr,Xu,dr,vo,Ss,ws,bo,eh,Ea,Yu,Lt,oi=0,Ca,Zu,Ju=performance.now()+2200;function wn(){Ju=performance.now()+1650}var st=()=>x.replay||x.growing?x.t:x.answer===null?64:x.settling?x.t:90,Gi=()=>x.answer!==null&&st()>=68,Sn=()=>Gi()&&st()>=89.99,wi=()=>Dr[x.answer]||"\u7B49\u5F85\u786E\u8BA4",li=n=>gt.includes(n.id)?Lc(n,st()):Dn(n.id)?n.id==="b"?"\u6574\u7406\u4E2D":"\u5DF2\u63A5\u6536":st()<n.start?"\u8BA1\u5212\u4E2D":n.id==="u"?Gi()?"\u5DF2\u786E\u8BA4":"\u7B49\u4F60\u786E\u8BA4":st()<n.end?"\u8FDB\u884C\u4E2D":n.id==="f"?"\u5DF2\u4EA4\u4ED8":n.id==="t"?"\u5DF2\u62C6\u89E3":"\u5DF2\u56DE\u62A5",xt=fp({act:dn,svg:Wt,status:li,now:st,isReady:Sn,hasDecision:Gi,state:x}),Gt=vp({answer:()=>x.answer,onExit:()=>{fi(),Dt(),sn.focus()},onView:wn}),tt=Up({studio:ci,stage:sn,state:x,begin:A_,complete:()=>{Si(),zi.ask(!0)},run:Ts,wake:wn,svg:Wt,clean:Aa,reduce:ft}),zi=h0({studio:ci,state:x,bg:Ie,fg:Pe,orbs:nd,tone:bt,shine:ki,svg:Wt,reduce:ft,onHome:()=>fr(),onRestart:()=>fr(!0),onMerge:()=>fr(!0,Bi),onCloud:()=>{di(),ld()},onLeave:()=>{di(),sn.focus({preventScroll:!0})},onChange:()=>{Dt(),wn()}}),Wr=Qp({svg:Wt,state:x,reduce:ft,onExit:()=>{wn(),_o=performance.now()},onOld:()=>{zi.active&&zi.exitToSpace(),tt.mount(),di(),ld()}});function A_(){for(let n of Be("#explanation").getAnimations())n.cancel();di(!0),x.theater&&Ps(),St=As=null,Hi.clear(),x.t=x.mode=x.fly=x.room=x.energy=vn=0,x.zoom=x.wantZoom=Qc=1,x.center.setScalar(0),x.rotation.identity();for(let n of en)n.pos.copy(Tt<700&&Bt>Tt*1.08?n.portrait:n.base),n.a=n.opacity=n.id==="t"?1:0,n.appear=0;x.growing=x.run=!0,Rs(),Dt()}function fr(n=!1,e=!1){x.theater&&Ps(),di(!0),tt.show(),n&&tt.submit(e)}var vn=0,C_=()=>Tt<=760,id=()=>tn.hidden||C_()?0:tn.offsetWidth+32;function _0(){xt.invalidate(),wn(),Tt=sn.clientWidth,Bt=sn.clientHeight,vo=Math.min(2,window.devicePixelRatio||1);for(let n of[Ie,Pe])n.canvas.width=Math.round(Tt*vo),n.canvas.height=Math.round(Bt*vo),n.setTransform(vo,0,0,vo,0,0);nd.resize(Tt,Bt,vo),sn.style.setProperty("--width",Tt+"px"),ci.style.setProperty("--side",id()+"px")}for(let n of E_("[data-icon]"))n.outerHTML=Wt(n.dataset.icon);for(let n of en){let e=document.createElement("button");e.className="node"+(n.id==="t"?" core":n.id==="h"||n.id==="g"?" big":""),e.dataset.node=n.id,e.innerHTML=`<span class="name">${n.name}</span><span class="sub"></span><span class="pin">${Wt("arrow-up-right")}</span>`,Dn(n.id)?(n.a=0,e.hidden=!0):Be("#labels").append(e),n.tag=e,n.subElement=e.querySelector(".sub")}_0();window.addEventListener("resize",_0);function Hr(n){clearTimeout(Ca),Be("#toast").textContent=n,Be("#toast").hidden=!1,Ca=setTimeout(()=>Be("#toast").hidden=!0,2200)}var zr=new G,R_=new G,rd=new Kt,Gr=new Kt,P_=new Kt,St=null,un={x:0,y:0},Cs,v0=1,Qc=ft?1:0;function sd(n,e){let t=rd.setFromEuler(new fn(e*.005,n*.005,0,"YXZ"));x.orient.premultiply(t).normalize()}function I_(n){if(!x.transition)return;x.elapsed=ft||!x.moving?8:Math.min(8,x.elapsed+n);let e=x.elapsed;x.pull=Ft((e-1.96)/2.16),e>=8&&(x.transition=!1,ci.classList.remove("pulling"),Be("#announcement").textContent="\u4E91\u7AEF\u4E3B\u7BA1 Grok Bot \u5DF2\u63A5\u6536\u6837\u4F8B\u4EFB\u52A1 B\u3002",Dt())}function L_(n){let e=ft?1:1-Math.exp(-n*7.6);vn=ie(vn,+(Gt.active&&Tt>920),e),vn<.001&&(vn=0);let t=x.mode=ie(x.mode,+x.replay,e);if(Math.abs(x.mode-Number(x.replay))<.001&&(x.mode=+x.replay),!St&&!x.replay&&Math.abs(un.x)+Math.abs(un.y)>.03&&(sd(un.x*n*50,un.y*n*50),un.x*=Math.exp(-n*6.3),un.y*=Math.exp(-n*6.3)),x.rotation.slerp(x.orient,St||ft?1:1-Math.exp(-n*11)),Gr.copy(x.rotation),!ft){let h=(1-x.fly)*.067;Gr.premultiply(rd.setFromEuler(new fn(h*Math.sin(oi*.246),h*1.32*Math.sin(oi*.28),h*.52*Math.sin(oi*.19))))}Gr.slerp(P_,t),x.room=ie(x.room,id(),e),x.zoom=ie(x.zoom,x.wantZoom,e),x.fly=ie(x.fly,+!!x.scope,e);let i=Tt-x.room,r=Tt<=640;Ea=r?111:Bt<=620?58:79,eh=r?125:Bt<=620?78:106;let o=Bt-Ea-eh;Yu=i,Lt=Tt<700&&Bt>Tt*1.08,Vr=Math.max(52,Math.min(i/(Lt?1.92:3.49),o/(Lt?3.14:1.91))),Xu=Math.max(48,Math.min(i/(Lt?1.95:3.42),o/(Lt?3.18:1.97))),Ss=i*.5,ws=Ea+o*.495,dr=Vr*4.95,tt.active&&tt.paint(Ss,ws,dr,Vr,Lt,Bt);let a=ie(x.zoom,1,t);Qc=Je(Qc+n*.92);let l=en.filter(h=>h.id!=="j"&&(!Dn(h.id)||x.second)),c=x.pull;for(let h of l){let m=Lt?h.portrait:h.base;if(h.target.copy(m).add(h.shift),!Lt&&!x.replay){let v=Je(i/(Vr*3.5),1,1.31);h.target.x*=v}if(!Lt&&h.id==="h"&&(h.target.x+=.076-c*.163),!Lt&&h.id==="c"&&(h.target.x+=.102-c*.12),!Lt&&h.id==="a"&&(h.target.x+=.128-c*.11),!Lt&&h.id==="o"&&(h.target.x+=.08-c*.085),Lt&&h.id==="g"&&(h.target.y+=c*.102),Lt&&h.id==="h"&&Bt<720&&(h.target.y+=.132),Lt&&h.id==="h"&&Bt<720&&(h.target.x+=.075),Lt&&h.id==="b"&&(h.target.y+=c*.17),Lt&&h.id==="v"&&(h.target.y+=c*.17),x.moving&&!ft&&h.id!=="t"&&St?.node!==h&&(h.target.x+=.012*Math.sin(oi*.25+h.off),h.target.y+=.013*Math.cos(oi*.215+h.off),h.target.z+=.016*Math.sin(oi*.217+h.off)),St?.node===h){h.pos.copy(h.target),h.vel.setScalar(0);continue}if(ft){h.pos.copy(h.target);continue}h.vel.addScaledVector(zr.subVectors(h.target,h.pos),n*40);for(let v of l)if(v!==h&&Dn(h.id)===Dn(v.id)&&!["u","f"].includes(v.id)){zr.subVectors(h.pos,v.pos);let g=h.size+v.size+.27-zr.length();g>0&&h.vel.addScaledVector(zr.normalize(),g*95*n)}if(h.parent&&h.parent!=="t"){let v=ye[h.parent];h.vel.addScaledVector(zr.subVectors(v.shift,h.shift),n*4)}h.pos.addScaledVector(h.vel.multiplyScalar(Math.exp(-n*9)),n)}let u=x.scope==="g"?ye.g.pos:R_.setScalar(0);x.center.lerp(u,e),v0=ie(1,1.79,x.scope==="g"?x.fly:0);let d=x.transition?.132*Math.sin(Math.PI*Ft((x.elapsed-1.3)/2.95)):0,f=ie(1,Lt?.973:.91,c)+d;bo=Vr*a*v0*f;for(let h of en){let m=h.flat;if(zr.copy(m),Lt){let U={t:[0,1.33],h:[0,.855],g:[.425,.84],v:[0,0],c:[-.664,.315],a:[0,.315],o:[.66,.315],b:[.689,.092],u:[0,-.27],j:[0,-.81],f:[0,-1.31]};zr.set(...U[h.id],0)}let v=h.id==="j"?ye.t.pos:h.pos,g=Dn(h.id),p=g?Ft((x.elapsed/8-rp[h.id])/(h.id==="g"?.24:.17)):1,A=h.id==="u"?60:h.id==="f"?78:h.start,M=x.growing&&gt.includes(h.id),y=M?1:x.growing&&A>0?Ft((x.t-A+2)/2.5):1,T=ft?1:Ft((Qc-(h.parent==="t"?.09:.24))/.74);if(h.world.subVectors(v,x.center),g&&p<1&&(h.world.lerp(h.id==="g"?ye.t.pos:ye.g.pos,(1-p)*(h.id==="g"?.29:.62)),h.world.z-=.5*(1-p)),x.scope==="g"&&h.id!==x.scope){let U=Lt?.71:.394,F=Lt?.38:.745,O=Math.min(1,U/Math.max(.001,Math.abs(h.world.y)),F/Math.max(.001,Math.abs(h.world.x)));Pc(h.id,x.scope)&&h.world.multiplyScalar(ie(1,O,x.fly))}h.id!=="t"&&!x.replay&&h.world.multiplyScalar(.8+.2*y*T),h.world.applyQuaternion(Gr).multiplyScalar(bo).lerp(zr.multiplyScalar(Xu),t);let S=h.id==="h"||h.id==="g",b=h.parent==="h"||h.id==="b",L=S?.149:b?.084:h.size,w=h.id==="t"?.116:h.id==="j"?.078:S?.086:b?.054:.047,_=Math.max(Xu*w,S?19:b?11:0);if(h.rr=ie(L*bo,_,t),h.id==="t"&&x.scope==="g"&&(h.rr*=1-x.fly*.57),h.id!=="t"&&(h.rr*=.44+.56*y*T),h.id!=="t"&&(h.rr=Math.max(h.rr,h.id==="u"||h.id==="f"?10:7)),!t&&h.orb&&h.id!=="t"&&h.id!=="j"&&(h.rr=Math.max(h.rr,(S?26:b?15:14)*Math.min(1,x.zoom))),g&&(h.rr*=.36+.64*p),xt.position(h,{cx:Ss,cy:ws,D:dr},n,ft),vn){let U=Tt-Math.min(432,Tt*.36)-Tt*.085,F=Math.min(U/750,Bt/800),O={t:[.12,.52,49],h:[.29,.52,31],g:[.55,.51,86],b:[.84,.37,42],v:[.84,.63,43]}[h.id];O&&(h.world.x=ie(h.world.x,U*O[0]-Ss,vn),h.world.y=ie(h.world.y,ws-Bt*O[1],vn),h.world.z*=1-vn,h.rr=ie(h.rr,F*O[2],vn))}tt.active&&tt.shape(h,Ss,ws),od(h),h.beat=!ft&&(x.growing||x.replay||x.settling)&&!xt.on?hp(h.id,st(),x.replay):0;let C=x.replay&&st()<h.start,I=x.selected||x.hover,B=1;if(I&&h.id!==I&&!Pc(I,h.id)&&!(x.edge&&[x.edge.from,x.edge.to].includes(h.id))&&(B=.35),g&&(B*=p*(1-t)),(h.id==="u"||h.id==="f")&&(B*=1-Ft((x.elapsed-.74)/.84)),h.id==="j"&&(B*=t),C&&(B*=.21),!x.replay&&h.id==="f"&&!Sn()&&(B*=.78),x.scope&&!Pc(h.id,x.scope)&&x.selected!==h.id&&(B*=.008),h.id!=="t"&&!x.replay&&(B*=y*T),B=xt.alpha(h,B),vn&&(B=ie(B,["t","h"].includes(h.id)?Gt.localOff()?.27:.64:["b","v","g"].includes(h.id)?1:0,vn)),x.second&&Gt.localOff()&&!vn&&!g&&(B*=.36),x.growing&&!tt.active&&!xt.on&&st()<60){let U=Dc(st())[3];![U,ye[U].parent,"t"].includes(h.id)&&!(st()>=30&&st()<36)&&(B*=.58)}x.following&&x.growing&&!tt.active&&!xt.on&&!x.hover&&!x.selected&&st()<54&&["c","a","o"].includes(h.id)&&(B=h.id===x.following?1:.24),M&&!tt.active&&x.t<h.start&&(B=.66),x.settling&&!["t","u","f"].includes(h.id)&&(B*=.54),tt.active&&!ft&&h.id==="t"&&(B*=1-.49*tt.progress.focus),h.opacity=ie(h.opacity??h.a,B,ft||tt.active?1:1-Math.exp(-n*13)),h.a=h.opacity*h.routeFade,tt.active&&!ft&&(M||h.id==="t")&&(h.a*=h.appear),(h.id==="j"&&t<.01||g&&!x.second)&&(h.a=0),g&&h.a>.03&&!h.tag.isConnected&&Be("#labels").append(h.tag)}}function od(n){let e=n.world,t=dr/Math.max(dr*.1,dr-e.z);n.x=Ss+e.x*t,n.y=ws-e.y*t,n.s=t,n.r=(n.rr||0)*t}function bt(n,e=x.day){return e?"rgba(15,15,15,"+Je(n)+")":"rgba(255,255,255,"+Je(n)+")"}function x0(n,e,t,i,r){n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fillStyle=r,n.fill()}function ki(n,e,t,i,r){if(i<1||r<.001)return;let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,bt(r)),s.addColorStop(.24,bt(r*.48)),s.addColorStop(1,bt(0)),n.fillStyle=s,n.fillRect(e-i,t-i,i*2,i*2)}function D_(n,e,t,i,r,s){n.beginPath(),n.moveTo(e.x,e.y),n.quadraticCurveTo(i.x,i.y,t.x,t.y),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function U_(){let n=(1-x.mode)*(.95-x.fly*.48)*(tt.active&&!ft?tt.progress.world:1);if(n<.01)return;let e=Math.cos(oi*.021),t=Math.sin(oi*.021);for(let i of op){i.world.copy(i.p).sub(x.center).applyQuaternion(Gr).multiplyScalar(bo);let r=i.world.x;if(i.world.x=e*r+t*i.world.z,i.world.z=e*i.world.z-t*r,od(i),i.x<0||i.y<0||i.x>Tt||i.y>Bt)continue;let s=(.32+i.scale**3*1.27)*i.s,o=n*(.075+i.alpha*.39)*i.s;Ie.fillStyle=bt(o),Ie.fillRect(i.x,i.y,s,s)}}var th=[];function N_(){th.length=0;let n=x.transition?1-.9*Math.sin(Math.PI*Ft((x.elapsed-.4)/6.8)):1,e=(1-Ft(x.mode*1.15))*(xt.on?.36:1)*Ft(xt.travel*1.45)*n*(tt.active&&!ft?tt.progress.world:1);if(!(e<.005)){for(let{root:t,verts:i,edges:r}of Ic){if(xt.on&&t.id!==x.scope)continue;let s=t.a*e;if(s<.025)continue;let a=t.id===x.scope||t.id===x.selected||t.id===x.hover?1.54:Lt?.49:.63,l=x.scope===t.id,c=.055*Math.sin(oi*.32+t.off),u=xt.on?t.r*5.2:bo*(l?1.39:1)*(1-.22*vn);for(let d of i)d.world.copy(d.p),d.world.y+=d.p.x*c,d.world.x-=d.p.y*c,d.world.applyQuaternion(Gr).multiplyScalar(u).add(t.world),od(d),d.record&&s>.3&&th.push(d);Ie.lineWidth=.7,Ie.strokeStyle=bt((x.day?.124:.162)*s*a),Ie.beginPath();for(let[d,f]of r){let h=d||t;Ie.moveTo(h.x,h.y),Ie.lineTo(f.x,f.y)}Ie.stroke();for(let d of i){let f=(.7+d.weight*1.68)*d.s*Je(u/350,.7,1.6);if(d.record){let h=l?4:f+1;ki(Ie,d.x,d.y,h*3.2,.14*s),x0(Ie,d.x,d.y,h,bt(.85*s)),(x.leaf===d||l)&&(Ie.strokeStyle=bt(.48),Ie.lineWidth=1,Ie.beginPath(),Ie.arc(d.x,d.y,h+4,0,Math.PI*2),Ie.stroke())}else d.weight>.64&&ki(Ie,d.x,d.y,8,.18*s),x0(Ie,d.x,d.y,f,bt(s*a*(.21+.63*d.weight)))}}if(!xt.on)for(let{root:t,parent:i,vert:r,arc:s,phase:o}of Au){let a={x:(i.x+r.x)*.5+s*Vr,y:(i.y+r.y)*.5+Math.sin(o*6.28)*.105*Vr};D_(Ie,i,r,a,bt(.065*e*t.a),.72)}}}function yo(n,e){let t=ye[n.from],i=ye[n.to],r=1-e;return{x:t.x*r*r*r+3*n.c1.x*r*r*e+3*n.c2.x*r*e*e+i.x*e*e*e,y:t.y*r*r*r+3*n.c1.y*r*r*e+3*n.c2.y*r*e*e+i.y*e*e*e}}function qu(n=1){if(xt.on){let t=x.trace?xt.pathInfo().stages.map(([r])=>ye[r]):null,i=t?t.slice(1).map((r,s)=>[t[s],r]):[...xt.slots.keys()].filter(r=>r!==x.scope).map(r=>[ye[x.scope],ye[r]]);for(let[r,[s,o]]of i.entries()){if(!t&&Tt<=760&&Bt>Tt&&o.id!==ye[x.scope].parent)continue;let a=Math.min(s.a,o.a)*o.edgeProgress,l=t&&(r===x.mark-1||r===x.mark),c=t?Tt>760:Tt>760||Bt<Tt,u=o.x-s.x,d=o.y-s.y;if(Ie.strokeStyle=bt((l?.8:t?.28:.36)*a),Ie.lineWidth=l?1.45:1,Ie.beginPath(),Ie.moveTo(s.x,s.y),Ie.bezierCurveTo(s.x+u*(c?.5:0),s.y+d*(c?0:.5),o.x-u*(c?.5:0),o.y-d*(c?0:.5),o.x,o.y),Ie.stroke(),t){let f={x:(s.x+o.x)/2,y:(s.y+o.y)/2};Ie.save(),Ie.translate(f.x,f.y),c||Ie.rotate(Math.PI/2),Ie.beginPath(),Ie.moveTo(-3,-3.5),Ie.lineTo(1,0),Ie.lineTo(-3,3.5),Ie.stroke(),Ie.restore()}}for(let r of lo)r.a=0;return}let e=x.mode;for(let[t,i]of lo.entries()){let r=ye[i.from],s=ye[i.to],o=s.x-r.x,a=s.y-r.y,l=(t%2?-.19:.15)*(1-e),c=i.mode==="space"?1-e:i.mode==="replay"?e:1,u=x.growing||x.playing||x.settling||x.replay?lp(i,st(),x.replay):null,d=x.following&&x.growing&&st()<54&&[x.following,"h"].includes(s.id),f=d||u||x.edge===i||x.hover===r.id||x.hover===s.id||x.selected===r.id||x.selected===s.id,h=st()<s.start,m=Math.min(r.a,s.a)*c*n;if(!x.replay&&s.id==="f"&&Sn()&&(m=s.a),Dn(i.to)&&!x.second&&(m=0),vn>.4&&r.id==="t"&&s.id==="g"&&Gt.localOff()&&(m*=1-vn),i.a=m,m<.006)continue;let v=!Lt;i.c1={x:r.x+o*ie(.32,v?.54:0,e)+l*a,y:r.y+a*ie(.32,v?0:.54,e)-l*o},i.c2={x:s.x-o*ie(.32,v?.54:0,e)-l*a*.34,y:s.y-a*ie(.32,v?0:.54,e)+l*o*.34};let g=["t","g"].includes(r.id),p=Ie.createLinearGradient(r.x,r.y,s.x,s.y);if(p.addColorStop(0,bt(.11*m)),p.addColorStop(.44,bt(m*(f?1:g?.76:.53))),p.addColorStop(1,bt(m*.24)),Ie.strokeStyle=p,Ie.lineWidth=f?1.65:g?1.15:1,h&&!u&&Ie.setLineDash([3,5]),Ie.beginPath(),Ie.moveTo(r.x,r.y),Ie.bezierCurveTo(i.c1.x,i.c1.y,i.c2.x,i.c2.y,s.x,s.y),Ie.stroke(),Ie.setLineDash([]),!h&&!u&&!x.replay&&g&&s.id!=="f"){let M=yo(i,.642),y=yo(i,.65),T=gt.includes(s.id)&&st()>=s.end&&!Dn(s.id);Ie.save(),Ie.translate(M.x,M.y),Ie.rotate(Math.atan2(y.y-M.y,y.x-M.x)+(T?Math.PI:0));let S=Lt?.77:1;Ie.scale(S,S),Ie.beginPath(),Ie.moveTo(-4,-3.4),Ie.lineTo(1,0),Ie.lineTo(-4,3.4),Ie.lineCap="round",Ie.lineJoin="round",Ie.lineWidth=1.35,Ie.strokeStyle=bt(.87*m),Ie.stroke(),Ie.restore()}if(u&&!ft&&!tt.active){let[,,M,y,T]=u,S=s.y-r.y,b=T&&S>90&&r.id!=="t"?Math.min(.56,(r.r+72)/S):0,L=T&&S<-90?1-Math.min(.56,(s.r+72)/-S):1;up(Ie,w=>yo(i,ie(b,L,w)),(st()-M)/(y-M),x.day,Lt?.62:Je(Vr/300,.76,1.19),T,x.growing&&(!x.following||d||st()>=54)?ut[i.to]?.[0]:"",m)}if(ft||!x.transition)continue;let A=-1;if(x.transition&&s.id==="g"&&(A=Ft((x.elapsed-4.13)/1.78)),x.transition&&s.id==="v"&&(A=Ft((x.elapsed-6.18)/1.52)),A>0&&A<1){let M=yo(i,A),y=yo(i,A+.005),T=m*Math.sin(A*Math.PI)**.38;ki(Ie,M.x,M.y,17,T*.43),Ie.save(),Ie.translate(M.x,M.y),Ie.rotate(Math.atan2(y.y-M.y,y.x-M.x)),Ie.beginPath(),Ie.roundRect(-10,-2.3,20,4.6,2.3),Ie.fillStyle=bt(T),Ie.fill(),Ie.restore()}}}function F_(n){let e=n.id==="u",t=n.r*(e?1.26:1.1);Pe.save(),Pe.translate(n.x,n.y),Pe.globalAlpha=n.a,Pe.lineCap="round",Pe.lineJoin="round",Pe.lineWidth=1.4;let i=x.day?"#101010":"#fcfcfc",r=x.day?"#fafafa":"#080808";if(e){let s=Math.PI/4;!Gi()&&(!x.replay||st()>=64)&&ki(Pe,0,0,3.3*t,.185+.045*Math.sin(oi*2)),Pe.rotate(s);let o=t*.79;Pe.beginPath(),Pe.roundRect(-o,-o,o*2,o*2,t*.22),Pe.fillStyle=i,Pe.fill(),Pe.strokeStyle=bt(.28),Pe.lineWidth=1,Pe.beginPath(),Pe.roundRect(-o-5,-o-5,o*2+10,o*2+10,t*.32),Pe.stroke(),Pe.rotate(-s),Pe.lineWidth=1.6,Pe.strokeStyle=r,Pe.beginPath(),Gi()?(Pe.moveTo(-t*.39,0),Pe.lineTo(-t*.1,t*.29),Pe.lineTo(t*.41,-t*.32)):(Pe.arc(0,-t*.2,t*.195,0,Math.PI*2),Pe.moveTo(-t*.37,t*.36),Pe.bezierCurveTo(-t*.36,t*.01,t*.36,t*.01,t*.37,t*.36)),Pe.stroke()}else{let s=Pe.createLinearGradient(-t,-t,t*.5,t);s.addColorStop(0,bt(.16)),s.addColorStop(.54,bt(.47)),s.addColorStop(.56,bt(.6)),s.addColorStop(1,bt(.24));let o=ft||!x.settling&&!x.growing?1:Ft((st()-73)/17);if(!Lt&&!x.replay&&!xt.on){for(let l=2;l>=1;l--)Pe.save(),Pe.rotate(-l*.135*o),Pe.translate(-t*l*.22*o,t*l*.012),Pe.beginPath(),Pe.roundRect(-.707*t,-.87*t,t*1.4,t*1.76,t*.091),Pe.strokeStyle=s,Pe.fillStyle=r,Pe.fill(),Pe.stroke(),Pe.restore();Pe.translate(t*.11,0),Pe.rotate(.055)}Pe.strokeStyle=i,Pe.fillStyle=r,Pe.beginPath(),Pe.moveTo(-t*.69,-t*.89),Pe.lineTo(t*.21,-t*.89),Pe.lineTo(t*.69,-t*.39),Pe.lineTo(t*.69,t*.89),Pe.lineTo(-t*.69,t*.89),Pe.closePath(),Pe.fill();let a=Pe.createLinearGradient(-t,-t,.67*t,t);a.addColorStop(0,bt(.77)),a.addColorStop(.62,bt(.138)),a.addColorStop(1,bt(.28)),Pe.fillStyle=a,Pe.fill(),Pe.stroke(),Pe.beginPath(),Pe.moveTo(t*.21,-t*.89),Pe.lineTo(t*.21,-t*.39),Pe.lineTo(t*.69,-t*.39);for(let l=0;l<3;l++)Pe.moveTo(-t*.35,t*(-.04+l*.26)),Pe.lineTo(ie(-.35,l===2?.12:.35,Je(o*3-l))*t,t*(-.04+l*.26));Pe.stroke()}Pe.restore()}function B_(){let n=x.mode,e=[],t=Lt,i=[...en].sort((r,s)=>(s.id===x.hover?5:s.id==="t"?4:s.s)-(r.id===x.hover?5:r.id==="t"?4:r.s));for(let r of i){let s=r.tag;if(r.a<.03||r.world.z>dr*.9||Dn(r.id)&&r.a<.55&&x.transition){s.hidden=!0;continue}if(!r.orb&&r.x>-r.r&&r.x<Tt+r.r&&(en.some(S=>S.orb&&S.world.z>r.world.z&&S.a>.46&&Math.hypot(r.x-S.x,r.y-S.y)<S.r*.86)||F_(r)),xt.on&&(r.id!=="t"||!xt.slots.has("t"))){s.hidden=!0;continue}let o=r.sub;if(r.id==="h"&&n>.5&&(o="\u6838\u5BF9\u8D44\u6599"),r.id==="v"&&(o="\u4EFB\u52A1 B \xB7 "+Gt.bState()),x.second&&r.id==="h"&&Gt.localOff()&&(o="\u672C\u673A\u5DF2\u5173\u673A"),x.second&&r.id==="b"&&Gt.localOff()&&(o=Gt.bState()),vn>.5&&r.id==="v"&&(o=Gt.jobs?"B + "+Gt.jobs+" \u9879\u624B\u673A\u4EFB\u52A1":"\u4EFB\u52A1 B \xB7 "+Gt.bState()),x.growing&&gt.includes(r.id)&&st()<r.start&&(o="\u5F85\u6D3E\u53D1"),r.id==="u"&&(o=Gi()?wi():st()<64?"\u786E\u8BA4\u8303\u56F4":"\u7B49\u5F85\u786E\u8BA4"),r.id==="f"&&(o=Sn()?x.answer===1?"4 \u6B3E\u5DE5\u5177 \xB7 \u67E5\u770B\u4F9D\u636E":"3 \u6B3E\u6B63\u5F0F\u7248 \xB7 \u67E5\u770B\u4F9D\u636E":"\u5F85\u6574\u5408"),r.id==="u"&&!Gi()&&!n&&!t&&st()>=64&&(o="\u6D4B\u8BD5\u7248\u662F\u5426\u7EB3\u5165\u4E3B\u8868\uFF1F"),r.id==="t"&&(o=n>.5?"\u4EFB\u52A1\u62C6\u89E3":x.scope==="t"?"\u7EDF\u7B79\u51B3\u7B56":""),(x.growing||x.replay)&&gt.includes(r.id)&&st()>=r.start&&(o=Lc(r,st())+" \xB7 "+r.sub),tt.active&&!ft&&r.id==="h"&&(o=st()<4?"\u672C\u5730\u4E3B\u7BA1":st()<8?"\u7B49\u5F85\u7B7E\u6536":st()<23?"A-01 \xB7 \u5DF2\u7B7E\u6536":st()<30?"\u5206\u53D1\u4E2D":"\u5DF2\u5206\u53D1"),tt.active&&!ft&&tt.progress.time>=Un&&gt.includes(r.id)&&(o=Dp(r.id,tt.progress)),x.growing&&!tt.active&&!xt.on&&["c","a","o"].includes(r.id)&&st()>=30){let T=st()>=r.end-4,S={c:"\u6708\u5747 16",a:"D \u4E3A\u6D4B\u8BD5\u7248",o:"A\u3001C \u652F\u6301\u95EE\u7B54"}[r.id],b={c:"\u590D\u7B97\u4EF7\u683C",a:"\u6838\u9A8C\u7248\u672C",o:"\u6838\u5BF9\u529F\u80FD"}[r.id];o=ut[r.id][0]+" \xB7 "+(T?S:b)}xt.on&&(o=""),r.id==="f"&&(x.settling||x.growing&&x.t>=68&&!Sn())&&(o=st()>=85?"\u5DF2\u91C7\u7528\u51B3\u5B9A":"\u6574\u5408\u4E2D"),r.id==="u"&&st()<64&&!x.replay&&(o="\u8BF7\u786E\u8BA4\u8303\u56F4"),r.subElement.textContent!==o&&(r.subElement.textContent=o);let a=r.id==="t",l=r.id===x.hover,c=a?Je(r.r*.31,10,39):0,u=r.x,d=r.y+(a?0:r.r*(r.id==="u"?1.49:1.04)+5);a&&(s.style.setProperty("--type",c+"px"),r.subElement.style.display=r.r<55?"none":"");let f=a?c*1.7:Math.max(r.name.length*(r.id==="u"||r.id==="f"?7.5:4.5)+6,43),h=t?Bt<720?19:29:50,m=[u-f,d-(a?20:0),u+f,d+(a?20:h)],v=e.some(T=>T[2]>m[0]&&m[2]>T[0]&&m[1]<T[3]&&T[1]<m[3]),g=en.some(T=>r!==T&&T.a>.55&&T.s>r.s&&Math.hypot(T.x-u,T.y-d)<T.r*1.1),p=a&&en.some(T=>T!==r&&T.a>.45&&T.world.z>r.world.z+r.rr*.72&&Math.hypot(u-T.x,d-T.y)<T.r+c*.97),A=!a&&en.some(T=>T!==r&&T.a>.4&&Math.hypot(u-T.x,d+h*.45-T.y)<T.r+8),M=p||!a&&!l&&(g||v||A)||d<Ea-18||d>Bt-eh+12||u<(a?5:Math.min(f,30))||u>Yu-(a?5:Math.min(f,30))||r.a<.04;if(a&&xt.travel<1&&en.some(T=>T!==r&&T.orb&&T.a>.4&&Math.hypot(u-T.x,d-T.y)<T.r+c*1.38)||(M||!a&&xt.travel<.54)&&!xt.on){s.hidden=!0;continue}if(r.a>.4&&e.push(m),!a){let T=x.day?"250,250,250":"0,0,0";Ie.save(),Ie.translate(u,d+h*.5),Ie.scale(1,t?.35:.52);let S=Ie.createRadialGradient(0,0,0,0,0,f*1.58);S.addColorStop(0,"rgba("+T+","+.91*r.a+")"),S.addColorStop(.6,"rgba("+T+","+.69*r.a+")"),S.addColorStop(1,"rgba("+T+",0)"),Ie.fillStyle=S,Ie.fillRect(-f*1.6,-f*1.6,f*3.2,f*3.2),Ie.restore()}if(s.hidden=!1,s.style.left=u.toFixed(1)+"px",s.style.top=d.toFixed(1)+"px",s.style.opacity=String(Math.max(r.a,l?.95:.18)*(a?1:Ft((xt.travel-.52)/.38))*(tt.active&&!ft?a?tt.progress.word:Lp(r,tt.progress):1)),s.classList.toggle("active",l||x.selected===r.id),s.setAttribute("aria-label",r.name+" "+o+"\uFF0C"+li(r)),!a&&(l||x.selected===r.id||x.scope===r.id)){let T=r.r+(r.orb?7:12);Pe.strokeStyle=bt(.45),Pe.lineWidth=1,Pe.beginPath(),Pe.arc(r.x,r.y,T,0,Math.PI*2),Pe.stroke()}}if(x.scope&&!x.replay&&!xt.on){let r=th.filter(s=>s.source.id===x.scope);Pe.save(),Pe.textAlign="center",Pe.font='12px Arial, "Microsoft YaHei", sans-serif';for(let s of r)s.x<45||s.x>Yu-43||s.y<Ea+18||s.y>Bt-eh-10||e.some(o=>o[0]<s.x+40&&o[2]>s.x-40&&o[1]<s.y-8&&o[3]>s.y-25)||(Pe.lineWidth=4,Pe.strokeStyle=x.day?"#fafafa":"#000",Pe.strokeText(s.record,s.x,s.y-14),Pe.fillStyle=bt(.86),Pe.fillText(s.record,s.x,s.y-14));Pe.restore()}}var _o=performance.now(),y0=0;function M0(n){if(requestAnimationFrame(M0),Wr.active){_o=n,Wr.frame(n);return}if(document.hidden||tt.idle||Gt.active&&Tt<=920){_o=n;return}let e=Math.max(0,Math.min(.36,(n-_o)/1e3)),t=Math.min(.046,e);if(_o=n,zi.active){zi.frame(Math.min(.14,e),Tt,Bt);return}if(I_(e),tt.active){if(tt.tick(e),zi.active){zi.frame(0,Tt,Bt);return}}else x.growing&&x.run&&(x.t=Math.min(x.t+e*4,Ht()),x.t>=Ht()&&Si());x.playing&&x.replay&&(x.t=Math.min(x.t+e*x.speed,Ht()),x.t>=Ht()&&(Wi(),x.answer===null&&Hr("\u5DF2\u5230\u786E\u8BA4\u73AF\u8282\uFF0C\u70B9\u51FB\u300C\u4F60\u7684\u51B3\u5B9A\u300D\u7EE7\u7EED\u3002"))),x.settling&&(x.t=Math.min(90,x.t+e*8),x.t>=90&&(x.settling=!1,x.energy=0,Dt(),Hr("\u6837\u4F8B\u62A5\u544A\u5DF2\u751F\u6210\uFF0C\u70B9\u51FB\u62A5\u544A\u67E5\u770B\u4F9D\u636E\u3002"))),x.moving&&x.panel!=="decision"&&!x.replay&&!tt.paused&&!(x.second&&Gt.localOff())&&(oi+=t);let i=x.transition?-.76*Math.sin(Math.PI*Ft((x.elapsed-.8)/3.1)):x.growing&&!tt.active&&!ft&&x.t<8?-.69*Math.sin(Math.PI*Ft(x.t/7)):0;if(x.energy=ie(x.energy,ft?0:x.settling?.78*Math.sin(Math.PI*Je((x.t-68)/22)):x.playing?.32:i,Math.min(1,t*9)),(x.playing||x.settling||x.run)&&!tt.paused&&n>=y0&&(y0=n+80,Dt()),(x.replay||!x.moving||x.panel==="decision")&&!x.playing&&!x.run&&!x.settling&&!x.transition&&!tt.active&&!St&&n>Ju||tt.paused&&n>Ju)return;L_(tt.paused?0:t),Ie.clearRect(0,0,Tt,Bt),Pe.clearRect(0,0,Tt,Bt);let r=ye.t,s=tt.active&&!ft?tt.progress:null;if(ki(Ie,r.x,r.y,r.r*2.5,.082*r.a*(s?.body??1)),U_(),N_(),s&&s.time>=Un){$c(s),Yc(Ie,s,bt,ki),Zc(Ie,s,bt,x.day);let{enter:o,leave:a}=s.frame;(o<1||a>0)&&qu(1-o+a),tt.picks()}else s?(bp(s),Sp(Ie,s,bt,ki),s.frame.back>0&&qu(s.frame.back),tt.picks()):qu();for(let o of en)o.orb&&o.id!=="t"&&ki(Ie,o.x,o.y,o.r*2.4,.096*o.a);for(let o of[ye.t,ye.j]){if(o.a<.015||o.r<2||s&&s.body<.2)continue;let a=Ie.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r*1.06),l=x.day?"250,250,250":"0,0,0";a.addColorStop(0,"rgba("+l+","+o.a+")"),a.addColorStop(.53,"rgba("+l+","+o.a+")"),a.addColorStop(1,"rgba("+l+",0)"),Ie.fillStyle=a,Ie.fillRect(o.x-o.r*1.1,o.y-o.r*1.1,o.r*2.2,o.r*2.2)}nd.draw(Pe,{arrivalFrame:s,w:Tt,h:Bt,cx:Ss,cy:ws,dist:dr,time:ft?0:x.replay?x.t*.46:oi,day:x.day,energy:x.energy,mix:x.mode,rotation:Gr,progress:Ft((x.elapsed-3.26)/2.92)});for(let o of en)o.beat>0&&o.a>.1&&(Pe.strokeStyle=bt(o.beat*o.a*.68),Pe.lineWidth=1.4,Pe.beginPath(),Pe.arc(o.x,o.y,o.r+4+4*o.beat,0,Math.PI*2),Pe.stroke(),ki(Ie,o.x,o.y,o.r*1.96,o.beat*o.a*.42));s&&s.time<Un&&wp(Pe,s,bt),B_()}for(let n of["keydown","pointermove","pointerup","click","input","wheel","visibilitychange"])document.addEventListener(n,wn,{capture:!0,passive:!0});var Ht=()=>x.answer===null?64:90;function Rs(){let n=Be("#growth"),e=x.run?"\u6682\u505C\u6F14\u793A":x.growing?"\u7EE7\u7EED\u6F14\u793A":"\u64AD\u653E\u534F\u4F5C";n.innerHTML=Wt(x.run?"pause":"play")+"<span>"+e+"</span>",n.title=e+"  R",n.setAttribute("aria-label",e)}function Si(){x.growing=x.run=!1,x.following="",x.t=Ht(),Rs(),Dt(),wn()}function Ku(){if(x.growing&&x.scope&&ui(),x.replay&&hi(!1),x.second)return di();if(!x.settling){if(x.growing)x.run=!x.run;else{if(!ft&&!x.theater&&x.answer===null)return fr(!0);ui(),x.growing=x.run=!0,x.t=0;for(let n of en)n.id!=="t"&&(n.a=n.opacity=0)}Rs(),Dt(),wn()}}function Wi(){wn(),x.growing&&(x.run=!1,Rs()),x.playing=!1,Ra("play","play"),(x.replay||x.growing)&&Dt()}function b0(){if(x.replay){if(x.playing){Wi();return}on(),x.t>=Ht()-.02&&(x.t=0),x.playing=!0,Ra("play","pause"),Dt()}}function ad(n){Pa(),Wi(),on(),x.t=Je(n,0,Ht()),Dt(),n>Ht()&&Hr("\u8BF7\u5148\u5728\u300C\u4F60\u7684\u51B3\u5B9A\u300D\u4E2D\u9009\u62E9\u8C03\u7814\u8303\u56F4\u3002")}function ju(n){let e=sp.filter(i=>i<=Ht()),t=n>0?e.find(i=>i>x.t+.04):e.reverse().find(i=>i<x.t-.04);ad(t??(n>0?Ht():0))}function Pa(){x.trace&&(x.trace=null,x.returnTo=null,xt.sync(),wn())}function O_(n="a"){if(!Sn()||!["a","c","o"].includes(n))return;let e={replay:x.replay,theater:x.theater,scope:x.scope,scroll:bi.scrollTop};x.growing&&Si(),x.replay||hi(!0),on(),Wi(),fi(),x.returnTo=e,x.trace=n,x.mark=0,x.t=90,Dt(),wn(),Be("#proof [data-action=backreport]").focus({preventScroll:!0})}function ih(){let n=x.returnTo;Pa(),on(),n?.replay||hi(!1),n?.theater&&!x.theater&&Ps(),n?.scope&&rh(n.scope),wo(),bi.scrollTop=n?.scroll||0}function Qu(n,e=!1){if(!x.trace)return;x.mark=Je(n,0,xt.pathInfo().stages.length-1),on(),Dt(),wn();let t=Be("#proof [aria-pressed=true]");e&&t?.focus({preventScroll:!0}),Be("#announcement").textContent=t?.innerText||""}function hi(n){if(x.trace&&(Pa(),on(),Dt()),n&&x.theater&&Ps(),x.second&&n&&di(),x.replay===n){!n&&x.scope&&ui();return}Wi(),on(),fi();let e=x.growing;e&&(x.growing=!1,Rs()),x.scope=null,x.replay=n,x.settling&&(x.t=90,x.settling=!1),n&&!e&&(x.t=Ht()),un.x=un.y=0,ci.classList.toggle("replay",n),Be("#timeline").hidden=!n,Be('[data-action="space"]').setAttribute("aria-pressed",String(!n)),Be('[data-action="replay"]').setAttribute("aria-pressed",String(n)),Dt()}function jc(){let n=st();if(n<64){let e=Dc(n),t=ye[e[3]];return gt.includes(t.id)&&n>=da(t)&&n<t.end-4&&n<30&&(t.id!=="h"||n<14)?t.name+" \u5DF2\u7B7E\u6536":gt.includes(t.id)&&n>=t.end?t.name+" \u5DF2\u56DE\u62A5":e[1]}return n<68?"TRAE \u63D0\u8BF7\u786E\u8BA4\u8C03\u7814\u8303\u56F4":n<70?"\u4F60\u9009\u62E9\u4E86\u300C"+wi()+"\u300D":n<87?"TRAE \u6309\u6240\u9009\u8303\u56F4\u6574\u5408\u8D44\u6599":n<90?"\u6574\u7406\u4EA4\u4ED8\u4F9D\u636E":"\u8C03\u7814\u62A5\u544A\u5DF2\u4EA4\u4ED8"}function Dt(){xt.sync();let n=Be("#script"),e=(x.growing||x.settling)&&!xt.on&&tn.hidden;if(n.hidden=!e,e){let i=st(),r=Dc(i),s=i>=68,o=s?i<74?"\u4F60\u7684\u51B3\u5B9A\u5DF2\u9001\u51FA":i<85?"TRAE \u6574\u5408\u62A5\u544A":"\u62A5\u544A\u5DF2\u91C7\u7528\u4F60\u7684\u9009\u62E9":r[1],a=s?x.answer===1?"D \u8FDB\u5165\u4E3B\u8868\uFF0C\u5355\u72EC\u6807\u660E\u6D4B\u8BD5\u72B6\u6001\u3002":x.answer===2?"D \u5DF2\u6392\u9664\uFF0C\u6838\u9A8C\u8BB0\u5F55\u4FDD\u7559\u5728\u5DE5\u4F5C\u53F0\u3002":"\u53EA\u4FDD\u7559\u4E09\u6B3E\u6B63\u5F0F\u7248\uFF0CD \u7684\u8BB0\u5F55\u79FB\u81F3\u9644\u5F55\u3002":r[2],l=ye[r[3]],c=ut[l.id],u=s?i<74?"\u5DF2\u7B54\u590D":"\u62A5\u544A \xB7 A":c?c[0]+"\u3000"+Lc(l,i):i<4?"\u4EFB\u52A1 A \xB7 \u672C\u673A":"\u786E\u8BA4\u8303\u56F4",d=x.growing&&i>=30&&i<54,f=d&&x.following?ye[x.following]:null,h=f&&ut[f.id],m=f?"<strong>"+f.name+" \xB7 "+h[1]+"</strong><p>"+(i<f.end-4?h[3]:h[4])+"</p><small>"+(i<f.end-4?"TRAE \u2192 Hermes \u2192 "+f.name:f.name+" \u2192 Hermes")+"</small>":"<strong>"+o+"</strong><p>"+a+"</p><small>"+u+"</small>";n.classList.toggle("late",i>=60),n.dataset.scene!==m&&(Be("#explanation").innerHTML=m,n.dataset.scene=m,!ft&&!tt.active&&Be("#explanation").animate([{opacity:.25},{opacity:1}],{duration:180}));let v=Be("#watch");if(v.hidden=!d,d){v.childElementCount||(v.innerHTML=gt.slice(1).map(g=>dn("follow-"+g,"<b>"+ut[g][0]+"</b><span>"+ut[g][1]+"</span><em></em>","watchRow",'aria-pressed="false" title="\u8DDF\u968F '+ye[g].name+' \u7684\u5DE5\u4F5C\u5355"')).join(""));for(let g of v.children){let p=g.dataset.action.slice(-1),A=ye[p],M=i<A.end-4,y=g.querySelector("em"),T=M?{c:"192 \xF7 12",a:"\u6838\u5BF9\u53D1\u5E03\u6E20\u9053",o:"\u6BD4\u5BF9\u4E09\u9879\u529F\u80FD"}[p]:{c:"\u6708\u5747 16",a:"D \u4E3A\u6D4B\u8BD5\u7248",o:"A\u3001C \u652F\u6301\u95EE\u7B54"}[p];y.textContent!==T&&(y.textContent=T);let S=String(p===x.following);g.getAttribute("aria-pressed")!==S&&g.setAttribute("aria-pressed",S)}}}let t=x.answer!==null;if(Be("#count").textContent=x.second?"6":"4",x.transition&&(Be("#count").textContent="4"),Be("#cue").hidden=!x.theater||!tn.hidden||x.replay||x.transition,Be("#cue").innerHTML=(x.growing?"\u8DF3\u5230\u51B3\u5B9A":x.second?"\u6253\u5F00\u624B\u673A\u7AEF":x.scope?"\u8FD4\u56DE\u5168\u666F":x.shownReport?"\u4E0B\u4E00\u5E55":Sn()?"\u6253\u5F00\u62A5\u544A":"\u51B3\u5B9A\u8303\u56F4")+Wt("chevron-right"),Be("#cue").setAttribute("aria-label",Be("#cue").textContent),Be("#caption").hidden=!x.theater||x.replay||x.transition||!tn.hidden||!!x.scope,Be("#caption").hidden||(Be("#caption").textContent=x.second?"\u4EFB\u52A1 B\u3000\xB7\u3000\u793E\u56E2\u9009\u578B\u8868"+Gt.bState():x.growing?jc():x.settling?"TRAE \u6B63\u5728\u6574\u5408":Sn()?x.answer===1?"4 \u6B3E\u5DE5\u5177\uFF0C1 \u6B3E\u4ECD\u5728\u6D4B\u8BD5":x.answer===2?"3 \u6B3E\u6B63\u5F0F\u7248\uFF0C\u5DF2\u6392\u9664 D":"3 \u6B3E\u6B63\u5F0F\u7248\uFF0C1 \u6B3E\u5217\u5165\u9644\u5F55":"\u5DE5\u5177 D \u53EA\u6709\u6D4B\u8BD5\u7248\uFF0C\u662F\u5426\u7EB3\u5165\u4E3B\u8868\uFF1F"),x.second&&!x.transition&&(Be("#growth").innerHTML=Wt("arrow-left")+"<span>\u56DE\u5230\u672C\u5730</span>",Be("#growth").setAttribute("aria-label","\u56DE\u5230\u672C\u5730"),Be("#growth").title="\u56DE\u5230\u672C\u5730"),Be("#back").hidden=!x.scope,Be("#back span").textContent=x.scope?"\u5168\u5C40 / "+ye[x.scope].name:"\u5168\u5C40",x.replay){Be("#time").textContent=pn(x.t)+" / "+pn(Ht()),Be("#seek").max=Ht(),Be("#seek").value=x.t,Be("#seek").style.setProperty("--p",x.t/Ht()*100+"%"),Be("#seek").setAttribute("aria-valuetext",pn(x.t)+"\uFF0C"+jc());let i=jc()+(x.t>=64&&x.t<68&&!t?dn("prompt","\u67E5\u770B\u95EE\u9898"):Sn()?dn("report","\u67E5\u770B\u62A5\u544A"):"");Be("#chapter").dataset.raw!==i&&(Be("#chapter").innerHTML=i,Be("#chapter").dataset.raw=i);let r=Eu.filter(([o])=>o<=x.t).length-1,s=String(r)+"/"+Ht();Be("#ticks").dataset.key!==s&&(Be("#ticks").dataset.key=s,Be("#ticks").innerHTML=Eu.filter(([o])=>o<=Ht()).map(([o,a],l)=>dn("time-"+o,a,l===r?"current":"",`style="left:${o/Ht()*100}%"`)).join("")),Be('[data-action="prev"]').disabled=x.t<=0,Be('[data-action="next"]').disabled=x.t>=Ht()}else{let i=t?"TRAE \u5DF2\u6574\u5408\u8C03\u7814\u7ED3\u679C":"TRAE \u7B49\u5F85\u4F60\u7684\u51B3\u5B9A",r=t?x.answer===1?"4 \u6B3E\u5DE5\u5177\u5DF2\u7EB3\u5165\u62A5\u544A":"\u5DF2\u6309\u6B63\u5F0F\u7248\u7B5B\u9009 3 \u6B3E\u5DE5\u5177":"\u8C03\u7814\u8303\u56F4\u5305\u62EC\u6D4B\u8BD5\u7248\u5417\uFF1F",s=t?"file-check-2":"user-round";if(x.growing)i=pn(x.t)+" / "+pn(Ht())+" \xB7 "+(x.run?"\u534F\u4F5C\u6F14\u793A 4\xD7":"\u6F14\u793A\u5DF2\u6682\u505C"),r=jc(),s="orbit";else if(x.settling)i=x.t<74?"\u5DF2\u7B54\u590D \xB7 \u7B49\u5F85 TRAE \u63A5\u6536":x.t<85?"TRAE \u6B63\u5728\u6574\u5408":"\u62A5\u544A\u5DF2\u91C7\u7528",r=wi(),s="layers";else if(x.scope){let o=ye[x.scope];i=o.name+" \xB7 "+li(o),r=o.id==="t"?"\u67E5\u770B\u5206\u5DE5\u4E0E\u9A8C\u6536":"\u67E5\u770B "+o.name+" \u7684\u5DE5\u4F5C\u5355",s="list-checks"}x.second&&!x.scope&&!x.transition&&(i="Grok Bot \xB7 \u4E91\u7535\u8111",r="\u9009\u578B\u8868"+Gt.bState()+" \xB7 \u6253\u5F00\u624B\u673A\u7AEF",s="monitor"),Be("#noticeText").innerHTML=`<small>${i}</small><strong>${r}</strong>`,Be("#noticeIcon").innerHTML=Wt(s),Be("#notice").disabled=x.settling,Be("#notice .go").innerHTML=Wt(x.growing?"skip-forward":"arrow-right"),Be("#notice").title=x.growing?"\u7ED3\u675F\u6F14\u793A\uFF0C\u56DE\u5230\u4EFB\u52A1":"",Be("#growth").disabled=x.settling}Be("#scale").textContent=Math.round(x.wantZoom*100)+"%"}function ui(){Pa(),on(),fi(),un.x=un.y=0,x.scope=null,x.orient.identity(),x.wantZoom=1;for(let n of en)n.shift.setScalar(0),n.vel.setScalar(0);Dt()}function rh(n){if(wn(),Dn(n))return Ia(n);if(!gt.includes(n)&&n!=="t"&&n!=="g"){Es(n);return}on(),fi(),x.replay&&hi(!1),un.x=un.y=0,x.orient.identity(),x.growing&&Wi(),!x.settling&&(x.scope=n,x.wantZoom=1,Dt())}function nh(n){x.replay||(x.wantZoom=Je(n,.52,x.scope?1.65:2.1),Be("#scale").textContent=Math.round(x.wantZoom*100)+"%")}function S0(n){x.moving=n,Ra("motion",n?"pause":"play");let e=n?"\u6682\u505C\u7A7A\u95F4\u52A8\u6548":"\u7EE7\u7EED\u7A7A\u95F4\u52A8\u6548";Be("#motion").title=e,Be("#motion").setAttribute("aria-label",e)}var Mo=[];function on(n=!1){Mo.length=0,xt.invalidate(),wn(),!tn.hidden&&(tn.hidden=!0,tn.classList.remove("enter"),ci.classList.remove("open"),ci.style.setProperty("--side","0px"),x.panel=null,x.selected=null,x.edge=null,bi.replaceChildren(),x.transition&&sn.focus(),Dt(),n&&Zu?.isConnected&&Zu.focus({preventScroll:!0}))}function $n(n,e,t,i=null){Wi(),fi(),clearTimeout(Cs),clearTimeout(Ca),Be("#toast").hidden=!0,tn.hidden&&(Zu=document.activeElement),!tn.hidden&&!ed&&bi.innerHTML!==t&&(Mo.push({kind:x.panel,id:x.selected,heading:Be("#panelType").textContent,content:bi.innerHTML,y:bi.scrollTop}),Mo.length>15&&Mo.shift()),Be("[data-action=previous]").hidden=!Mo.length,xt.invalidate(),x.panel=n,x.selected=i,tn.hidden=!1,ci.classList.add("open"),Be("#panelType").textContent=e,Dt(),bi.innerHTML=t,bi.scrollTop=0,ci.style.setProperty("--side",id()+"px"),requestAnimationFrame(()=>{tn.hidden||tn.classList.add("enter")}),tn.querySelector("[data-action=close]").focus({preventScroll:!0})}var ed=!1;function k_(){let n=Mo.pop();if(!n)return on(!0);ed=!0;try{n.kind==="decision"?So():n.kind==="report"?wo():$n(n.kind,n.heading,n.content,n.id),bi.scrollTop=n.y}finally{ed=!1}}var Ct=(n,e,t="",i="",r="")=>dn(n,(i?Wt(i):"")+`<span>${e}${t?" <small>"+t+"</small>":""}</span>${r?"<em>"+r+"</em>":""}${Wt("chevron-right")}`,"row"),Mt=(n,e)=>`<div class="line"><b>${n}</b><span>${e}</span></div>`,Vi=(n,e)=>`<h1>${n}</h1><p>${e}</p>`,ai=(n,e,t="arrow-right")=>dn(n,e+Wt(t),"primary"),z_=n=>`<div class="status">${Wt(st()>=n.end?"check":"clock-3")}${li(n)} \xB7 ${pn(n.start)}${st()>=n.end?" \u2013 "+pn(n.end):""}</div>`,Ti='<p class="note">\u6F14\u793A\u6837\u4F8B \xB7 \u4EC5\u5728\u5F53\u524D\u9875\u9762\u6A21\u62DF\uFF0C\u4E0D\u8C03\u7528 Agent\u3002</p>';function V_(n=!1){$n(n?"orders":"task",n?"\u534F\u4F5C\u5206\u5DE5":"\u8C03\u7814\u4EFB\u52A1",Vi(n?"\u5DE5\u4F5C\u5355":"\u8C03\u7814\u4EFB\u52A1",n?"\u70B9\u9009\u5DE5\u4F5C\u5355\uFF0C\u67E5\u770B\u4EFB\u52A1\u4EA4\u63A5\u548C\u56DE\u62A5\u3002":Aa(tt.task()?.brief||"\u6BD4\u8F83\u56DB\u6B3E\u865A\u6784\u7F16\u7A0B\u5DE5\u5177\u7684\u4EF7\u683C\u3001\u7248\u672C\u548C\u529F\u80FD\u3002"))+(n?"":Mt("\u601D\u8003\u5F3A\u5EA6 \xB7 \u9884\u6F14",tt.task()?.level||"medium")+"<h2>TRAE \u7684\u5B89\u6392</h2><p>"+ni.t[0]+"</p>")+"<h2>\u672C\u5730\u8C03\u7814 \xB7 4 \u4EFD\u5DE5\u4F5C\u5355</h2>"+gt.map(e=>Ct("link-"+ye[e].parent+"-"+e,ut[e][0]+" \xB7 "+ye[e].sub,ye[e].name,"",li(ye[e]))).join("")+(x.second?"<h2>\u4E91\u7AEF\u4EFB\u52A1 B \xB7 2 \u4EFD\u5DE5\u4F5C\u5355</h2>"+["g","b"].map(e=>Ct("node-"+e,ye[e].name,ye[e].sub,"",li(ye[e]))).join(""):"")+"<h2>\u786E\u8BA4\u4E0E\u4EA4\u4ED8</h2>"+Ct("node-u","\u4F60\u7684\u51B3\u5B9A",Gi()?wi():li(ye.u),"user-round")+Ct("report","\u8C03\u7814\u62A5\u544A",Sn()?"\u5DF2\u4EA4\u4ED8":"\u67E5\u770B\u5F53\u524D\u51C6\u5907\u60C5\u51B5","file-text")+Ti)}function w0(n){let e=n.id,t=e==="t"||e==="j";if(Dn(e))return Ia(e);let i=ye[n.parent];if(st()<n.start){let a=n.start<=Ht()?ai("time-"+n.start,"\u5B9A\u4F4D\u5230\u5F00\u59CB\u65F6\u523B","history"):ai("ask","\u53BB\u786E\u8BA4\u8303\u56F4");return $n("agent","\u8BA1\u5212\u4E2D\u7684\u5DE5\u4F5C\u5355",Vi(n.name,ni[e][1]+"\u3002\u8FD9\u4E00\u6B65\u5C1A\u672A\u5F00\u59CB\u3002")+a+Ti,e)}let r=ut[e]&&st()<n.end?ut[e][2]:ni[e][0],s=`<h1>${n.name}</h1>${z_(n)}<h2>${n.sub}</h2><p>${r}</p>`;!x.replay&&!x.growing&&x.scope!==e&&(s+=ai("focus-"+e,"\u8FDB\u5165 "+n.name+" \u5DE5\u4F5C\u533A","focus")),(e==="t"||e==="j")&&(s+="<h2>\u5206\u5DE5\u4F9D\u636E</h2><p>\u4EF7\u683C\u548C\u529F\u80FD\u9700\u8981\u6309\u76F8\u540C\u7248\u672C\u6BD4\u5BF9\u3002Hermes \u6C47\u603B\u4E09\u4EFD\u6838\u9A8C\u5355\uFF0C\u518D\u7531\u4F60\u786E\u8BA4\u4E3B\u8868\u7684\u8303\u56F4\u3002</p>"),st()>=n.start&&gt.includes(e)&&(s+="<h2>\u4EA4\u63A5\u8DEF\u5F84</h2>"+Ct("link-"+n.parent+"-"+e,i.name+" \u2192 "+n.name,ni[e][1],"route"));let o=gt.filter(a=>ye[a].parent===e);o.length&&(s+="<h2>\u4E0B\u6E38\u5DE5\u4F5C\u5355</h2>"+o.map(a=>Ct("node-"+a,ye[a].name,ye[a].sub,"",li(ye[a]))).join("")),!t&&st()>=n.end?s+="<h2>\u56DE\u62A5\u4F9D\u636E</h2>"+ni[e].slice(2).map((a,l)=>Ct("record-"+e+"-"+l,a,"","file-text")).join("")+'<p class="note">\u8FD9\u4E9B\u6750\u6599\u968F\u534F\u8C03\u8005\u56DE\u62A5\u63D0\u4F9B\u3002\u7528\u6237\u5C1A\u672A\u9A8C\u6536\u3002</p>':t||(s+='<p class="note">\u56DE\u653E\u5230 '+pn(n.end)+" \u540E\u53EF\u67E5\u770B\u8FD9\u4EFD\u5DE5\u4F5C\u5355\u7684\u56DE\u62A5\u4F9D\u636E\u3002</p>"),t&&st()>=85&&(s+="<h2>\u9A8C\u6536\u8BB0\u5F55</h2>"+Mt("01:25",wi()+"\u3002"+(x.answer===1?"\u6D4B\u8BD5\u7248 D \u5355\u5217\u4EF7\u683C\u3002":x.answer===2?"D \u5DF2\u6392\u9664\u3002":"D \u4FDD\u7559\u5728\u9644\u5F55\u3002"))),t&&(s+="<h2>\u4EBA\u5DE5\u4ECB\u5165</h2>"+Ct("node-u","\u6D4B\u8BD5\u7248\u662F\u5426\u7EB3\u5165\u8C03\u7814",Gi()?wi():li(ye.u),"user-round")+(Sn()?Ct("report","\u8C03\u7814\u62A5\u544A","\u67E5\u770B\u4F9D\u636E","file-check-2"):"")),x.replay&&n.start<=Ht()?s+=ai("time-"+n.start,"\u5B9A\u4F4D\u5230\u6B64\u4E8B\u4EF6","history"):x.replay?s+=ai("ask","\u53BB\u786E\u8BA4\u8303\u56F4"):x.scope===e&&(s+=dn("reset","\u56DE\u5230\u5168\u666F","secondary")),$n("agent",t?"TRAE \u51B3\u7B56":"\u5DE5\u4F5C\u5355 "+ut[e][0],s+Ti,e)}var H_={h:["\u6BD4\u8F83\u8BA1\u8D39\u65B9\u5F0F\u65F6\u5206\u522B\u5217\u793A\u6708\u4ED8\u548C\u5E74\u4ED8\uFF0C\u907F\u514D\u5C06\u5E74\u4ED8\u7684\u6708\u5747\u4EF7\u5F53\u4F5C\u6708\u4ED8\u62A5\u4EF7\u3002","A\u3001B\u3001C \u5DF2\u53D1\u5E03\u6B63\u5F0F\u7248\u3002D \u7684\u6700\u65B0\u8BB0\u5F55\u4EC5\u6807\u6CE8\u4E3A\u6D4B\u8BD5\u7248\u3002","\u7EDF\u4E00\u4EE5\u516C\u5F00\u8BF4\u660E\u5217\u51FA\u7684\u652F\u6301\u9879\u4E3A\u51C6\uFF0C\u65E0\u6CD5\u6838\u5B9E\u7684\u9879\u76EE\u5355\u5217\u3002"],c:["A\u3001B\u3001C \u7684\u793A\u4F8B\u6708\u4ED8\u5206\u522B\u4E3A 20\u300124\u300118\u3002D \u4EC5\u6709\u6D4B\u8BD5\u540D\u989D\u3002","\u5DE5\u5177 A \u7684\u793A\u4F8B\u5E74\u4ED8\u4E3A 192\uFF0C\u6708\u5747\u4E3A 16\u3002\u4E3B\u8868\u5355\u72EC\u4FDD\u7559\u6708\u4ED8\u62A5\u4EF7\u3002","D \u6CA1\u6709\u53EF\u6BD4\u7684\u6B63\u5F0F\u62A5\u4EF7\uFF0C\u4E0D\u5BF9\u6D4B\u8BD5\u671F\u5B9A\u4EF7\u4F5C\u63A8\u65AD\u3002"],a:["A\u3001B\u3001C \u5217\u5165\u6B63\u5F0F\u7248\u540D\u5355\uFF0CD \u6807\u4E3A\u6D4B\u8BD5\u7248\u3002","D \u53EA\u6709\u6D4B\u8BD5\u5F00\u653E\u65E5\uFF0C\u6B63\u5F0F\u7248\u672C\u7684\u65F6\u95F4\u5C1A\u672A\u786E\u8BA4\u3002","A\u3001B\u3001C \u6765\u81EA\u6B63\u5F0F\u53D1\u5E03\u6E20\u9053\uFF0CD \u6765\u81EA\u6D4B\u8BD5\u9080\u8BF7\u9875\u3002"],o:["\u56DB\u4E2A\u6837\u4F8B\u90FD\u63D0\u4F9B\u4EE3\u7801\u8865\u5168\u3002","A \u548C C \u6807\u6CE8\u652F\u6301\u4ED3\u5E93\u95EE\u7B54\uFF0CB\u3001D \u5F85\u6838\u5B9E\u3002","B \u7684\u8BF4\u660E\u652F\u6301\u672C\u5730\u8FD0\u884C\uFF0C\u5176\u4ED6\u4E09\u6B3E\u672A\u6807\u660E\u3002"]};function G_(n,e){let t={a:[["\u7248\u672C\u6838\u9A8C\u8868","A\u3001B\u3001C","\u6B63\u5F0F\u53D1\u5E03","D","\u4EC5\u9650\u6D4B\u8BD5\u9080\u8BF7"],["\u53D1\u5E03\u8BB0\u5F55","\u6B63\u5F0F\u6E20\u9053","A\u3001B\u3001C","D","\u6B63\u5F0F\u65E5\u671F\u5F85\u6838\u5B9E"],["\u6E20\u9053\u6E05\u5355","A\u3001B\u3001C","\u6B63\u5F0F\u53D1\u884C\u9875","D","\u6D4B\u8BD5\u9080\u8BF7\u9875"]],c:[["\u6708\u4ED8\u62A5\u4EF7","A / B / C","20 / 24 / 18","D","\u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7"],["\u8BA1\u8D39\u8BB0\u5F55","A \u5E74\u4ED8","192 \xF7 12 = 16","A \u6708\u4ED8","20"],["\u4EF7\u683C\u6838\u5BF9\u5355","A / B / C","20 / 24 / 18","D","\u4EC5\u6709\u6D4B\u8BD5\u540D\u989D\uFF0C\u65E0\u6B63\u5F0F\u62A5\u4EF7"]],o:[["\u8865\u5168\u8BF4\u660E","\u5DF2\u5217\u660E","A\u3001B\u3001C\u3001D"],["\u4ED3\u5E93\u95EE\u7B54\u8BF4\u660E","\u5DF2\u5217\u660E","A\u3001C","\u672A\u8BF4\u660E","B\u3001D"],["\u672C\u5730\u8FD0\u884C\u8BF4\u660E","\u5DF2\u5217\u660E","B","\u672A\u8BF4\u660E","A\u3001C\u3001D"]]};if(n==="h"){let l=gt[e+1];return Ct("link-h-"+l,"\u6253\u5F00\u539F\u59CB\u5B50\u5355 "+ut[l][0],ye[l].name,"route")}let[i,r,s,o,a]=t[n][e];return'<section class="source"><h2>'+i+" \xB7 \u6837\u4F8B\u6458\u5F55</h2>"+Mt(r,s)+(o?Mt(o,a):"")+'<p class="note">'+ut[n][0]+" / \u6750\u6599 0"+(e+1)+"\u3000"+pn(ye[n].end)+" \u56DE\u62A5</p></section>"}function T0(n,e){let t=ye[n];if(st()<t.end)return w0(t);$n("record","\u56DE\u62A5\u4F9D\u636E \xB7 "+t.name,Vi(ni[n][2+e],H_[n][e])+G_(n,e)+"<h2>\u6240\u5728\u5DE5\u4F5C\u5355</h2>"+Ct("node-"+n,t.sub,t.name+" \xB7 "+pn(t.end)+" \u56DE\u62A5","route")+Ct("link-"+t.parent+"-"+n,"\u67E5\u770B\u4EFB\u52A1\u4EA4\u63A5",ye[t.parent].name+" \u2192 "+t.name,"link-2")+(Sn()?ai("report","\u8FD4\u56DE\u8C03\u7814\u62A5\u544A","file-text"):"")+Ti,n)}function td(n,e){if(Dn(e))return Ia(e);if(ut[e]){let c=ye[e],[u,d,f,h,m]=ut[e],v=st()>=c.end,g=e==="h",p=Vi(d,ye[n].name+" \u2192 "+c.name)+"<h2>\u5206\u6D3E\u7406\u7531</h2><p>"+f+"</p><h2>\u9A8C\u6536\u6761\u4EF6</h2><p>"+h+"</p><h2>\u4EA4\u63A5\u8BB0\u5F55</h2>"+dp(c,st(),dn,Wt)+(v?"<h2>\u56DE\u62A5</h2><p>"+m+"</p>":"")+(g?"<h2>\u6C47\u603B\u524D\u9700\u6536\u9F50\u4E09\u4EFD\u5B50\u5355</h2>"+gt.slice(1).map(A=>Ct("link-h-"+A,ut[A][0]+" \xB7 "+ye[A].sub,ye[A].name,"",li(ye[A]))).join(""):(v?Ct("record-"+e+"-"+{a:0,c:2,o:1}[e],"\u6253\u5F00\u6838\u9A8C\u8BB0\u5F55",c.name,"file-text"):"")+Ct("link-t-h","\u4E0A\u7EA7\u5DE5\u4F5C\u5355 A-01","\u4E0E\u5176\u4ED6\u5B50\u5355\u5E76\u884C\uFF0C\u65E0\u9700\u7B49\u5F85\u4E3B\u5355\u5B8C\u6210","corner-down-left"))+'<p class="note">\u5982\u9700\u8865\u67E5\uFF0C\u7531 '+ye[n].name+" \u9000\u56DE "+c.name+"\uFF0C\u6CBF\u7528\u6B64\u5355\u3002</p>"+Ct("node-"+e,"\u6210\u5458\u8BE6\u60C5",c.name,"layers")+(Sn()?Ct("report","\u67E5\u770B\u4EA4\u4ED8","\u8C03\u7814\u62A5\u544A","file-check-2"):"")+(!x.replay&&!x.growing?ai("focus-"+e,"\u8FDB\u5165 "+c.name+" \u5DE5\u4F5C\u533A","focus"):"")+Ti;$n("link","\u5DE5\u4F5C\u5355 "+u,p,e),x.edge=lo.find(A=>A.from===n&&A.to===e);return}let t=ye[n],i=ye[e],r=gt.includes(n)&&e==="u"?t:i,s=st()>=r.end,o=e==="u"?"TRAE \u6C47\u603B\u6838\u9A8C\u7ED3\u679C\uFF0C\u8BF7\u4F60\u51B3\u5B9A\u662F\u5426\u5C06\u6D4B\u8BD5\u7248\u7EB3\u5165\u6700\u7EC8\u62A5\u544A\u3002":ni[e][1]+"\u3002",a=gt.includes(n)&&e==="u"?"\u901A\u8FC7 TRAE \u6C47\u603B\u6838\u9A8C\u7ED3\u679C\u3002":o,l=Vi(t.name+" \u2192 "+i.name,a)+"<h2>\u5DE5\u4F5C\u8BB0\u5F55</h2>"+Mt("\u4EA4\u63A5\u72B6\u6001",li(r))+Mt("\u767B\u8BB0\u65F6\u70B9",st()>=r.start?pn(r.start):"\u5C1A\u672A\u767B\u8BB0")+(s?Mt("\u56DE\u62A5\u65F6\u70B9",pn(r.end)):"")+(gt.includes(r.id)&&s?"<h2>\u56DE\u62A5\u6458\u8981</h2><p>"+ni[r.id][0]+"</p>":"")+"<h2>\u76F8\u5173\u8282\u70B9</h2>"+Ct("node-"+n,t.name,t.sub)+Ct("node-"+e,i.name,i.sub)+Ti;$n("link","\u4EFB\u52A1\u4EA4\u63A5",l,e),x.edge=lo.find(c=>c.from===n&&c.to===e)}function E0(n){let e=n!==0&&n!==2;return'<div class="candidates" aria-live="polite"><div><strong>'+(n<0?"4 \u6B3E\u5019\u9009":e?"\u4E3B\u8868 \xB7 4 \u6B3E":"\u4E3B\u8868 \xB7 3 \u6B3E")+"</strong><small>"+(n<0?"\u672A\u9009\u5B9A\u8303\u56F4":e?"D \u6807\u4E3A\u6D4B\u8BD5\u7248":n===2?"\u4E0D\u6536\u5F55 D":"D \u79FB\u5230\u9644\u5F55")+'</small></div><div class="tiles">'+["A","B","C","D"].map(t=>'<span class="'+(t==="D"&&!e?"omitted":"")+'">'+t+"</span>").join("")+"</div></div>"}function So(){if(!x.settling){if((x.replay||x.growing)&&x.t<64){$n("decision","\u4EBA\u5DE5\u4ECB\u5165",Vi("\u8FD8\u6CA1\u6709\u5230\u786E\u8BA4\u73AF\u8282","\u672C\u5730\u5DE5\u4F5C\u5355\u56DE\u62A5\u540E\uFF0CTRAE \u4F1A\u8BF7\u4F60\u51B3\u5B9A\u8C03\u7814\u8303\u56F4\u3002")+ai("time-64","\u5B9A\u4F4D\u5230\u786E\u8BA4\u73AF\u8282","history")+Ti,"u");return}if(x.answer!==null){let n=Gi();$n("decision","\u4EBA\u5DE5\u4ECB\u5165 \xB7 \u56DE\u770B",Vi(n?wi():"\u7B49\u5F85\u4F60\u7684\u51B3\u5B9A",n?x.answer===1?"D \u8FDB\u5165\u5BF9\u7167\u8868\uFF0C\u6807\u6CE8\u4E3A\u6D4B\u8BD5\u7248\uFF0C\u4EF7\u683C\u5355\u5217\u3002":x.answer===2?"D \u5DF2\u4ECE\u62A5\u544A\u6392\u9664\uFF0C\u5DE5\u4F5C\u53F0\u4FDD\u7559\u6838\u9A8C\u8BB0\u5F55\u3002":"D \u8FDB\u5165\u9644\u5F55\uFF0C\u4E3B\u8868\u4FDD\u7559\u6B63\u5F0F\u7248 A\u3001B\u3001C\u3002":"\u8FDB\u5165\u4E0B\u4E00\u6761\u8BB0\u5F55\u5373\u53EF\u67E5\u770B\u5F53\u65F6\u9009\u62E9\u7684\u8303\u56F4\u3002")+(n&&x.note?"<h2>\u4F60\u7684\u8865\u5145</h2><p>"+Aa(x.note)+"</p>":"")+"<h2>\u786E\u8BA4\u8BB0\u5F55</h2>"+Mt("01:04","TRAE \u8BE2\u95EE\u662F\u5426\u7EB3\u5165\u6D4B\u8BD5\u7248\u3002")+(n?Mt("01:08",wi()):"")+(Sn()?Mt("01:30","TRAE \u5DF2\u5C06\u4F60\u9009\u5B9A\u7684\u8303\u56F4\u5199\u5165\u4EA4\u4ED8\u6458\u8981\u3002")+ai("report","\u67E5\u770B\u62A5\u544A\u4E2D\u7684\u5F71\u54CD","file-text"):ai("time-"+(n?90:68),n?"\u5B9A\u4F4D\u5230\u62A5\u544A":"\u67E5\u770B\u51B3\u5B9A","history"))+dn("restart","\u518D\u8BD5\u4E00\u6B21\u5176\u4ED6\u9009\u62E9","secondary")+Ti,"u");return}if(!x.replay&&!x.second)return x.growing&&Si(),on(),zi.ask(!1);$n("decision","TRAE \xB7 \u9700\u8981\u4F60\u786E\u8BA4\u3000Q-01",Vi("\u8C03\u7814\u8303\u56F4\u5305\u62EC\u6D4B\u8BD5\u7248\u5417\uFF1F","Claude Code \u6838\u5B9E D \u4EC5\u9650\u6D4B\u8BD5\uFF0CCodex \u672A\u67E5\u5230\u6B63\u5F0F\u62A5\u4EF7\u3002\u4F60\u7684\u51B3\u5B9A\u4F1A\u6539\u53D8\u62A5\u544A\u5185\u5BB9\u3002")+E0(x.chosen)+"<h2>\u9009\u62E9\u8C03\u7814\u8303\u56F4</h2>"+[1,0,2].map(n=>`<label class="choice"><span class="option"><input type="radio" name="scope" value="${n}" ${x.chosen===n?"checked":""}><span><strong>${Dr[n]}</strong><small>${["\u4E3B\u8868\u6BD4\u8F83\u4E09\u6B3E\u6B63\u5F0F\u7248\uFF0C\u9644\u5F55\u4FDD\u7559 D \u7684\u6838\u9A8C\u7ED3\u679C\u3002","\u6BD4\u8F83\u56DB\u6B3E\u5DE5\u5177\uFF0C\u5355\u72EC\u6807\u6CE8 D \u4ECD\u5728\u6D4B\u8BD5\u3002","\u62A5\u544A\u53EA\u4FDD\u7559\u4E09\u6B3E\u6B63\u5F0F\u7248\uFF0C\u5DE5\u4F5C\u53F0\u4FDD\u7559\u539F\u59CB\u8BB0\u5F55\u3002"][n]}</small></span></span></label>`).join("")+`<textarea aria-label="\u8865\u5145\u8BF4\u660E" maxlength="260" placeholder="\u8865\u5145\u8BF4\u660E\uFF08\u53EF\u9009\uFF09">${Aa(x.buffer)}</textarea>`+dn("answer","\u786E\u8BA4\u8303\u56F4"+Wt("arrow-right"),"primary",x.chosen<0?"disabled":"")+'<p class="note">\u4EC5\u5BF9\u5F53\u524D\u6837\u4F8B\u751F\u6548\u3002\u53EF\u91CD\u65B0\u4F53\u9A8C\u53E6\u4E00\u79CD\u7ED3\u679C\u3002</p><h2>\u5224\u65AD\u4F9D\u636E</h2>'+Ct("record-a-0","\u7248\u672C\u6E05\u5355","Claude Code \xB7 A-03","file-text")+Ct("record-c-2","\u4EF7\u683C\u6838\u5BF9\u5355","Codex \xB7 A-02","file-text")+(!ft&&!x.replay?dn("remerge","\u91CD\u770B Hermes \u6C47\u603B"+Wt("rotate-ccw"),"secondary"):""),"u")}}function A0(){x.chosen<0||x.answer!==null||x.settling||(x.growing&&Si(),x.note=x.buffer.trim(),x.answer=x.chosen,x.scope=null,x.orient.identity(),x.wantZoom=1,on(),x.replay&&hi(!1),x.settling=!ft&&x.moving,x.t=x.settling?68:90,Dt(),Be("#announcement").textContent="Q-01 \u5DF2\u7B54\u590D\uFF0C"+wi(),x.settling||Hr("\u62A5\u544A\u5DF2\u91C7\u7528 \xB7 "+wi()))}function wo(){if(x.trace)return ih();if(!Sn()){$n("report","\u4EA4\u4ED8\u4EA7\u7269",Vi("\u8C03\u7814\u62A5\u544A",x.answer===null?"\u786E\u8BA4\u8C03\u7814\u8303\u56F4\u540E\uFF0CTRAE \u624D\u80FD\u6574\u5408\u6700\u7EC8\u540D\u5355\u3002":"\u5F53\u524D\u56DE\u770B\u4F4D\u7F6E\u8FD8\u6CA1\u6709\u4EA4\u4ED8\u62A5\u544A\u3002")+"<h2>\u73B0\u6709\u4F9D\u636E</h2>"+["h","a"].map(e=>Ct("node-"+e,ye[e].sub,ye[e].name,"",li(ye[e]))).join("")+(x.answer===null?ai("ask","\u53BB\u786E\u8BA4\u8303\u56F4"):ai("time-90","\u5B9A\u4F4D\u5230\u4EA4\u4ED8","history"))+Ti,"f");return}if(!x.replay&&!x.second)return on(),zi.report();let n=x.answer===1;x.replay||(x.shownReport=!0),$n("report","\u4EA4\u4ED8\u4EA7\u7269 \xB7 \u8C03\u7814\u62A5\u544A",dn("trace-a","<span><strong>"+(n?"4 \u6B3E\u5DE5\u5177":"3 \u6B3E\u6B63\u5F0F\u7248")+"</strong><small>\u67E5\u770B\u7ED3\u8BBA\u4F9D\u636E</small></span>"+Wt("arrow-up-right"),"conclusion")+"<p>"+(n?"\u4E3B\u8868\u5305\u542B\u6D4B\u8BD5\u7248 D\uFF0C\u4EF7\u683C\u5355\u5217\u3002":x.answer===2?"\u4EC5\u4EA4\u4ED8\u4E09\u6B3E\u6B63\u5F0F\u7248\u7684\u5BF9\u6BD4\u7ED3\u679C\u3002":"\u6D4B\u8BD5\u7248 D \u7684\u6838\u9A8C\u7ED3\u679C\u4FDD\u7559\u5728\u9644\u5F55\u3002")+'</p><div class="adopted">'+Wt("check")+"\u5DF2\u91C7\u7528\u4F60\u7684\u51B3\u5B9A \xB7 Q-01</div>"+(!x.second&&!x.replay?dn("reveal","\u4E0B\u4E00\u5E55"+Wt("chevrons-right"),"forward"):"")+"<h2>\u5019\u9009\u5DE5\u5177</h2>"+Mt("\u5DE5\u5177 A","\u6B63\u5F0F\u7248 \xB7 \u652F\u6301\u4ED3\u5E93\u95EE\u7B54")+Mt("\u5DE5\u5177 B","\u6B63\u5F0F\u7248 \xB7 \u652F\u6301\u672C\u5730\u8FD0\u884C")+Mt("\u5DE5\u5177 C","\u6B63\u5F0F\u7248 \xB7 \u652F\u6301\u4ED3\u5E93\u95EE\u7B54")+(n?Mt("\u5DE5\u5177 D","\u6D4B\u8BD5\u7248 \xB7 \u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7"):x.answer===2?"":'<div class="asideD">'+Mt("\u9644\u5F55 \xB7 D","\u6D4B\u8BD5\u7248 \xB7 \u672A\u7EB3\u5165\u4E3B\u8868")+"</div>")+"<h2>\u4F60\u7684\u51B3\u5B9A\u5982\u4F55\u5F71\u54CD\u62A5\u544A</h2><p>"+(n?"\u4FDD\u7559 D \u7684\u529F\u80FD\u8D44\u6599\uFF0C\u6807\u6CE8\u6D4B\u8BD5\u72B6\u6001\u3002D \u4E0D\u53C2\u4E0E\u6B63\u5F0F\u7248\u4EF7\u683C\u6BD4\u8F83\u3002":x.answer===2?"\u6D4B\u8BD5\u7248\u5DF2\u4ECE\u4EA4\u4ED8\u5185\u5BB9\u6392\u9664\uFF0C\u539F\u59CB\u8BB0\u5F55\u53EA\u5728\u5DE5\u4F5C\u53F0\u4FDD\u7559\u3002":"D \u79FB\u81F3\u9644\u5F55\uFF0C\u4EF7\u683C\u548C\u529F\u80FD\u5BF9\u7167\u4EC5\u4FDD\u7559 A\u3001B\u3001C\u3002")+"</p>"+(x.note?'<p class="note">\u8865\u5145\u8BF4\u660E \xB7 '+Aa(x.note)+"</p>":"")+Ct("node-u",wi(),"01:08 \xB7 \u4F60\u7684\u51B3\u5B9A","user-round")+"<h2>\u5176\u4ED6\u7ED3\u8BBA</h2>"+Ct("trace-c",x.answer===2?"\u53EA\u6BD4\u8F83\u4E09\u6B3E\u6B63\u5F0F\u62A5\u4EF7":"D \u6682\u65E0\u6B63\u5F0F\u62A5\u4EF7","\u56DE\u770B\u4EF7\u683C\u4F9D\u636E","history")+Ct("trace-o","A\u3001C \u652F\u6301\u4ED3\u5E93\u95EE\u7B54","\u56DE\u770B\u529F\u80FD\u4F9D\u636E","history")+"<h2>\u5DE5\u4F5C\u5355\u4E0E\u4F9D\u636E</h2>"+Ct("record-a-0","\u7248\u672C\u6807\u7B7E","Claude Code","file-text")+Ct("record-c-2","\u4EF7\u683C\u6838\u5BF9\u5355","Codex","file-text")+Ct("record-o-1","\u4ED3\u5E93\u95EE\u7B54","OpenCode","file-text")+dn("restart","\u6362\u4E2A\u8303\u56F4\u518D\u8BD5","secondary")+Ti,"f")}function C0(){$n("help","OPC / Studio",Vi("\u64CD\u4F5C\u6307\u5357","\u8282\u70B9\u4EE3\u8868 Agent\uFF0C\u8FDE\u7EBF\u8868\u793A\u4EFB\u52A1\u4EA4\u63A5\u3002\u5206\u652F\u4E0A\u8F83\u4EAE\u7684\u5C0F\u70B9\u53EF\u4EE5\u6253\u5F00\u56DE\u62A5\u4F9D\u636E\u3002")+"<h2>\u6F14\u793A</h2>"+Mt("R","\u4ECE TRAE \u6D3E\u5355\u5F00\u59CB\u64AD\u653E\uFF0C\u6309\u7A7A\u683C\u6682\u505C\u3002")+Mt("P","\u8FDB\u5165\u6216\u9000\u51FA\u6F14\u793A\u6A21\u5F0F\u3002")+Mt("N / \u7FFB\u9875\u952E","\u524D\u8FDB\u4E00\u5E55\u3002\u67E5\u770B\u62A5\u544A\u540E\u518D\u6B21\u6309\u4E0B\u8FDB\u5165\u4E0B\u4E00\u5E55\u3002")+Mt("B / \u4E0A\u7FFB\u9875","\u8FD4\u56DE\u672C\u5730\u5168\u666F\uFF0C\u4FDD\u7559\u5DF2\u6709\u51B3\u5B9A\u3002")+Mt("Home","\u56DE\u5230\u5DE5\u4F5C\u53F0\uFF0C\u4FDD\u7559\u8F93\u5165\u5185\u5BB9\u3002")+Mt("Shift + R","\u91CD\u65B0\u64AD\u653E\u4ECE\u63D0\u4EA4\u5230\u5C55\u5F00\u7684\u5F00\u573A\u3002")+Mt("\u9884\u6F14\u64CD\u4F5C","\u7A7A\u683C\u6682\u505C\uFF0C\u65B9\u5411\u952E\u5FAE\u8C03\u3002S \u5B9A\u683C\u62C6\u5355\uFF0CW \u770B\u6838\u9A8C\uFF0CM \u770B\u6C47\u603B\uFF0CN \u53BB\u786E\u8BA4\u3002")+Mt("\u5DE5\u4F5C\u7279\u5199","\u5728\u9884\u6F14\u4E2D\u6309 1\u30012\u30013 \u6216\u70B9\u9009\u9ED1\u8272\u7403\u4F53\uFF0C\u5206\u522B\u56DE\u770B\u4EF7\u683C\u3001\u529F\u80FD\u3001\u7248\u672C\u6838\u9A8C\u3002")+dn("advance","\u7EE7\u7EED\u6F14\u793A"+Wt("chevron-right"),"secondary")+"<h2>\u534F\u4F5C\u7A7A\u95F4</h2>"+Mt("\u62D6\u52A8\u7A7A\u767D\u5904","\u65CB\u8F6C\u4E09\u7EF4\u7F51\u7EDC\u3002\u62D6\u52A8\u6210\u5458\u53EF\u4EE5\u8C03\u6574\u8282\u70B9\u4F4D\u7F6E\u3002")+Mt("\u6EDA\u8F6E\u6216\u53CC\u6307","\u7F29\u653E\u7A7A\u95F4\u3002\u53CC\u51FB\u7A7A\u767D\u5904\u6216\u6309 0 \u6062\u590D\u5168\u5C40\u3002")+Mt("\u5355\u51FB\u8282\u70B9","\u67E5\u770B\u5DE5\u4F5C\u5355\u3001\u51B3\u5B9A\u548C\u4EA4\u4ED8\u3002\u5355\u51FB\u8FDE\u7EBF\u67E5\u770B\u4EA4\u63A5\u3002")+Mt("\u53CC\u51FB\u8282\u70B9","\u8FDB\u5165\u6210\u5458\u5DE5\u4F5C\u533A\u3002\u6309 1 \u8FDB\u5165 TRAE\u30012 \u8FDB\u5165 Hermes\u30013 \u81F3 5 \u4F9D\u6B21\u8FDB\u5165\u6267\u884C\u6210\u5458\u3002")+Mt("\u4EA4\u4ED8\u4F9D\u636E","\u70B9\u51FB\u62A5\u544A\u4E2D\u7684\u7ED3\u8BBA\uFF0C\u6CBF\u65F6\u95F4\u987A\u5E8F\u67E5\u770B\u6838\u9A8C\u3001\u51B3\u5B9A\u4E0E\u91C7\u7528\u8BB0\u5F55\u3002")+"<h2>\u8FC7\u7A0B\u56DE\u770B</h2>"+Mt("\u7A7A\u683C","\u64AD\u653E\u6216\u6682\u505C\uFF0C\u672A\u786E\u8BA4\u65F6\u505C\u5728\u63D0\u95EE\u5904\u3002")+Mt("\u2190  /  \u2192","\u524D\u540E\u9010\u6761\u67E5\u770B\u4E8B\u4EF6\u3002\u62D6\u52A8\u65F6\u95F4\u8F74\u53EF\u5B9A\u4F4D\u65F6\u523B\u3002")+Mt("Esc","\u5173\u95ED\u8BE6\u60C5\u6216\u9000\u51FA\u5C40\u90E8\u805A\u7126\u3002")+dn("motion","\u5207\u6362\u7A7A\u95F4\u52A8\u6548","secondary")+dn("reset","\u6062\u590D\u521D\u59CB\u89C6\u89D2","secondary")+Ti)}function Ia(n="home"){!x.second||x.transition||(ui(),clearTimeout(Cs),fi(),Gt.open(n==="home"?"g":n),Be("#relay .rInner").setAttribute("tabindex","-1"),Be("#relay .rInner").focus({preventScroll:!0}))}function di(n=!1){x.following="",Gt.close(!0),Pa(),clearTimeout(Cs),clearTimeout(Ca),Be("#toast").hidden=!0,x.second=x.transition=!1,x.pull=x.elapsed=0,ci.classList.remove("pulling","second");for(let e of Rc){let t=ye[e];t.a=t.opacity=0,t.tag.remove(),t.tag.hidden=!0}Be("#announcement").textContent="",Be("#panelType").textContent="",x.growing=x.run=x.playing=x.settling=!1,x.replay&&hi(!1),n&&(x.answer=null,x.chosen=-1,x.note=x.buffer="",x.shownReport=!1),x.t=Ht(),ui(),Rs(),Dt(),wn()}function ld(){x.second||x.transition||(clearTimeout(Cs),clearTimeout(Ca),Be("#toast").hidden=!0,x.growing&&Si(),x.replay&&hi(!1),x.t=Ht(),x.settling=!1,ui(),St=null,fi(),x.elapsed=0,x.second=x.transition=!0,ci.classList.add("pulling","second"),Dt(),wn())}function R0(){if(x.trace)return ih();if(!(x.transition||x.settling)){if(x.second)return Gt.active?Gt.advance():Ia();if(x.replay&&hi(!1),x.growing&&Si(),x.scope)return ui();if(x.answer===null)return x.panel==="decision"&&x.chosen>=0?A0():So();if(!x.shownReport)return wo();Wr.boot()}}function Ps(){x.replay&&hi(!1),tn.hidden||on(),x.theater=!x.theater,ci.classList.toggle("theater",x.theater);let n=Be('[data-action="theater"]');n.setAttribute("aria-pressed",String(x.theater)),n.title=x.theater?"\u9000\u51FA\u6F14\u793A\u6A21\u5F0F  P":"\u6F14\u793A\u6A21\u5F0F  P",n.setAttribute("aria-label",x.theater?"\u9000\u51FA\u6F14\u793A\u6A21\u5F0F":"\u6F14\u793A\u6A21\u5F0F"),sn.focus(),Dt()}function Es(n){x.settling||(n==="u"?So():n==="f"?wo():w0(ye[n]))}function Ts(n){if(n==="home"||n==="rewind-opening")return fr(n==="rewind-opening");if(n==="remerge")return fr(!0,Bi);let[e,t,i]=n.split("-");if(!(x.settling&&!["theme","fullscreen","theater","motion","local"].includes(e))&&!(x.transition&&!["motion","local","back","theme","fullscreen"].includes(e)))switch(e){case"previous":return k_();case"trace":return O_(t);case"mark":return Qu(+t,!0);case"move":return Qu(x.mark+(t==="next"?1:-1),!0);case"backreport":return ih();case"theater":return Ps();case"local":return di();case"reveal":return ld();case"advance":return R0();case"space":case"replay":return hi(e==="replay");case"task":case"orders":return V_(e==="orders");case"help":return C0();case"theme":x.day=!x.day,document.documentElement.classList.toggle("dark",!x.day),Ra("theme",x.day?"moon":"sun");return;case"fullscreen":if(document.fullscreenElement){document.exitFullscreen().catch(()=>Hr("\u8BF7\u6309 Esc \u9000\u51FA\u5168\u5C4F"));return}if(!document.documentElement.requestFullscreen){Hr("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\u3002");return}document.documentElement.requestFullscreen().catch(()=>Hr("\u8BF7\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u4F7F\u7528\u5168\u5C4F\u3002"));return;case"in":return nh(x.wantZoom*1.16);case"out":return nh(x.wantZoom/1.16);case"reset":case"back":ui();return;case"motion":S0(!x.moving),x.panel==="help"&&Hr(x.moving?"\u7A7A\u95F4\u52A8\u6548\u5DF2\u5F00\u542F":"\u7A7A\u95F4\u52A8\u6548\u5DF2\u6682\u505C");return;case"node":return Es(t);case"focus":return rh(t);case"record":return T0(t,+i);case"link":return td(t,i);case"growth":return Ku();case"follow":if(!x.growing||!gt.slice(1).includes(t))return;x.following=x.following===t?"":t,Dt();return;case"prompt":return x.second&&!x.scope?Ia():x.growing?Si():x.scope?gt.includes(x.scope)?td(ye[x.scope].parent,x.scope):Es(x.scope):Sn()?wo():So();case"ask":return x.growing&&Si(),x.replay&&(x.t=64),Dt(),So();case"answer":return A0();case"report":return wo();case"restart":return di(!0),x.shownReport=!1,Wi(),x.growing&&Si(),x.t=64,x.answer=null,x.chosen=-1,x.note="",x.buffer="",x.settling=!1,Dt(),So();case"close":return on(!0);case"play":return b0();case"next":return ju(1);case"prev":return ju(-1);case"time":return x.replay||hi(!0),ad(+t);case"speed":{let r=[1,2,4,8,.5];x.speed=r[(r.indexOf(x.speed)+1)%r.length],Be("[data-action=speed]").textContent=x.speed+"\xD7";return}}}document.addEventListener("fullscreenchange",()=>Ra("fullscreen",document.fullscreenElement?"shrink":"expand"));document.addEventListener("click",n=>{let e=n.target.closest("[data-action]");e&&Ts(e.dataset.action);let t=n.target.closest("[data-node]");t&&n.detail===0&&Es(t.dataset.node)});bi.addEventListener("change",n=>{n.target.name==="scope"&&(x.chosen=+n.target.value,Be(".candidates").outerHTML=E0(x.chosen),Be("[data-action=answer]").disabled=!1)});bi.addEventListener("input",n=>{n.target.tagName==="TEXTAREA"&&(x.buffer=n.target.value)});Be("#seek").addEventListener("input",n=>ad(+n.target.value));function W_(){return tn.hidden?x.trace?ih():x.scope?ui():x.growing?Si():x.second?di():x.theater?Ps():x.replay?hi(!1):ui():on(!0)}document.addEventListener("keydown",n=>{if(Wr.active){Wr.key(n),n.stopImmediatePropagation();return}n.key.toLowerCase()==="g"&&!n.repeat&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&!n.isComposing&&!n.target.matches("input,textarea,[contenteditable=true]")&&!tt.active&&!Gt.active&&!document.querySelector("dialog[open]")&&(n.preventDefault(),n.stopImmediatePropagation(),Wr.boot())},!0);document.addEventListener("keydown",n=>{if(zi.key(n)||tt.key(n))return;if(!n.repeat&&!n.isComposing&&!n.target.matches("textarea,input")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&(n.key==="Home"||n.shiftKey&&n.key.toLowerCase()==="r"))return n.preventDefault(),fr(n.key!=="Home");if(Gt.active){if(n.key==="Escape"){Gt.escape();return}if(n.target.matches("input,textarea")||n.repeat||n.ctrlKey||n.altKey||n.metaKey)return;["b","B","PageUp","Home"].includes(n.key)&&(n.preventDefault(),di(n.key==="Home")),["n","N","PageDown"].includes(n.key)&&(n.preventDefault(),Gt.advance()),["f","F"].includes(n.key)&&Ts("fullscreen");return}if(n.key==="Escape"){W_();return}if(n.ctrlKey||n.altKey||n.metaKey||n.target.matches("textarea,input:not([type=range]):not([type=radio])")||n.target.matches("input[type=radio]")&&!["PageDown","PageUp","n","b","N","B"].includes(n.key)||n.isComposing||n.repeat&&["p","n","b","g","PageDown","PageUp","Home"].includes(n.key))return;let e=n.key.toLowerCase();if(e==="s"&&!ft&&!x.second&&tn.hidden&&!x.replay&&!x.settling&&x.answer===null)return fr(!0,!0);if((e==="w"||e==="m")&&!ft&&!x.second&&!x.replay&&!x.settling&&x.answer===null)return fr(!0,e==="w"?xs:Bi);if(e==="p")return Ps();if(e==="b"||n.key==="PageUp")return n.preventDefault(),di();if(e==="g")return Wr.boot();if(e==="n"||n.key==="PageDown")return n.preventDefault(),R0();if(!(x.transition||x.settling)){if(e==="r"&&!x.second&&!n.repeat&&!x.settling)return on(),Ku();if(/^[1-5]$/.test(e)&&!x.second&&!x.settling&&!x.replay&&!x.growing)return rh(["t",...gt][Number(e)-1]);if(!(x.trace&&((n.key==="ArrowLeft"||n.key==="ArrowRight")&&(n.preventDefault(),Qu(x.mark+(n.key==="ArrowRight"?1:-1),!0)),e!=="f"))){if(n.key==="?"||n.key==="h")return C0();if(n.key.toLowerCase()==="f")return Ts("fullscreen");if(n.key==="0")return ui();if(n.code==="Space"&&!n.repeat){if(!x.replay&&n.target.matches("button")&&!n.target.closest("#growth")||!tn.hidden)return;n.preventDefault(),x.replay?b0():x.growing?Ku():Ts("motion")}if((n.key==="+"||n.key==="=")&&Ts("in"),n.key==="-"&&Ts("out"),n.key.startsWith("Arrow")&&tn.hidden){if(n.preventDefault(),x.replay){(n.key==="ArrowLeft"||n.key==="ArrowRight")&&ju(n.key==="ArrowRight"?1:-1);return}sd(n.key==="ArrowLeft"?-26:n.key==="ArrowRight"?26:0,n.key==="ArrowUp"?-26:n.key==="ArrowDown"?26:0)}}}});function P0(n,e,t){let i=t.closest?.("[data-node]")?.dataset.node;if(i)return{node:ye[i]};let r=l=>Math.hypot(n-l.x,e-l.y),s=en.filter(l=>l.a>.12&&l.world.z<dr*.9&&!(l.id==="j"&&!x.replay)).sort((l,c)=>c.world.z-l.world.z);for(let l of s)if(r(l)<Math.max(l.r*(l.id==="t"?1.18:1.2)+4,19))return{node:l};for(let l of th)if(r(l)<10&&l.source.a>.33)return{leaf:l};let o=9,a;for(let l of lo){if(!l.c1||l.a<.24)continue;let c=ye[l.from];for(let u=1;u<=28;u++){let d=yo(l,u/28),f=d.x-c.x,h=d.y-c.y,m=Je(((n-c.x)*f+(e-c.y)*h)/(f*f+h*h||1)),v=Math.hypot(n-c.x-f*m,e-c.y-h*m);v<o&&(o=v,a=l),c=d}}return a?{edge:a}:{}}function fi(){x.hover=null,x.edge=null,x.leaf=null,xo.hidden=!0,sn.classList.remove("hit")}function X_(n){if(n.pointerType==="touch"||x.transition||xt.on)return;let{clientX:e,clientY:t}=n,{node:i,edge:r,leaf:s}=P0(e,t,n.target);fi(),!(!i&&!r&&!s)&&(sn.classList.add("hit"),x.hover=i?.id||s?.source.id||null,x.edge=r,x.leaf=s,!i&&(xo.textContent=s?s.source.name+" \xB7 "+s.record:ye[r.from].name+" \u2192 "+ye[r.to].name+"  \xB7  \u67E5\u770B\u4EA4\u63A5",xo.hidden=!1,xo.style.left=Je(e+10,8,Tt-xo.offsetWidth-8)+"px",xo.style.top=Je(t-46,6,Bt-62)+"px"))}var Hi=new Map,As=null,Ta=null;sn.addEventListener("pointerdown",n=>{if(n.button!==0||x.transition)return;if(xt.on){tn.hidden||on();return}clearTimeout(Cs),fi(),un.x=un.y=0;let e=n.clientX,t=n.clientY;if(Hi.set(n.pointerId,[e,t]),sn.setPointerCapture(n.pointerId),Hi.size>1){let[r,s]=[...Hi.values()];As={d:Math.hypot(r[0]-s[0],r[1]-s[1]),zoom:x.wantZoom},St=null;return}let i=P0(e,t,n.target);St={...i,x:e,y:t,lx:e,ly:t,s:i.node?.s,start:i.node?.shift.clone(),active:!1,time:performance.now()}});sn.addEventListener("pointermove",n=>{let e=n.clientX,t=n.clientY;if(Hi.has(n.pointerId)&&Hi.set(n.pointerId,[e,t]),As){let[s,o]=[...Hi.values()];o&&nh(As.zoom*Math.hypot(s[0]-o[0],s[1]-o[1])/Math.max(8,As.d));return}if(!St)return X_(n);let i=e-St.x,r=t-St.y;if(Math.hypot(i,r)>5&&(St.active=!0),!(!St.active||x.replay)){if(sn.classList.add("drag"),St.node&&St.node.id!=="t"&&St.node.id!==x.scope){let s=new G(i,-r,0).multiplyScalar(1/Math.max(1,bo*St.s));s.applyQuaternion(rd.copy(Gr).invert()),St.node.shift.copy(St.start).add(s).clampLength(0,1.75)}else{let s=e-St.lx,o=t-St.ly;sd(s,o),un.x=ft?0:Je(s,-12,12),un.y=ft?0:Je(o,-12,12)}St.lx=e,St.ly=t,St.time=performance.now()}});function I0(n){if(Hi.delete(n.pointerId),Hi.size||(As=null),sn.classList.remove("drag"),!St)return;let e=St;if(St=null,performance.now()-e.time>65&&(un.x=un.y=0),n.type==="pointercancel"||e.active)return;if(e.leaf){T0(e.leaf.source.id,e.leaf.id);return}if(e.edge){td(e.edge.from,e.edge.to);return}let t=e.node?.id||"empty",i=performance.now();if(Ta&&i-Ta.t<325&&Ta.key===t){clearTimeout(Cs),Ta=null,e.node?x.replay?Es(t):rh(t):ui();return}if(Ta={key:t,t:i},!e.node){on();return}t==="u"||t==="f"||x.replay?Es(t):Cs=setTimeout(()=>Es(t),240)}sn.addEventListener("pointerup",I0);sn.addEventListener("pointercancel",I0);sn.addEventListener("pointerleave",()=>{St||fi()});sn.addEventListener("wheel",n=>{x.replay||x.transition||xt.on||(n.preventDefault(),nh(x.wantZoom*Math.exp(-Je(n.deltaY,-150,150)*.00145)))},{passive:!1});window.addEventListener("blur",()=>{St=null,As=null,Hi.clear(),fi(),tt.active||Wi()});document.addEventListener("visibilitychange",()=>{document.hidden&&!tt.active&&Wi(),_o=performance.now()});S0(x.moving);Rs();Dt();tt.show();var $u=location.hash.slice(1)||document.body.dataset.entry;["show","film","reveal","orbit","cloud","dual","phone","credits"].includes($u)?Wr.boot($u,$u!=="show"):location.hash==="#decision"?tt.submit(26.23):!ft&&["#split","#work","#merge"].includes(location.hash)&&tt.submit(location.hash==="#split"?!0:location.hash==="#work"?xs:Bi);requestAnimationFrame(M0);})();
