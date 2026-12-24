(()=>{var os=(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,a=0;r<n;){var o=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],u=i[e.charCodeAt(r++)];s[a++]=o<<2|c>>4,s[a++]=c<<4|l>>2,s[a++]=l<<6|u}return s}})();var zo=0,Ra=1,Vo=2;var Ia=1,Js=2,Ze=3,ln=0,be=1,Je=2,un=0,On=1,Fa=2,Pa=3,La=4,ko=5,Sn=100,Ho=101,Go=102,Qo=103,Wo=104,$o=200,Xo=201,qo=202,Yo=203,As=204,Cs=205,Zo=206,Jo=207,Ko=208,jo=209,tl=210,el=211,nl=212,il=213,sl=214,Ks=0,js=1,tr=2,Bn=3,er=4,nr=5,ir=6,sr=7,rr=0,rl=1,al=2,dn=0,ol=1,ll=2,cl=3,hl=4,ul=5,dl=6,fl=7;var Da=300,kn=301,Hn=302,ar=303,or=304,Zi=306,Rs=1e3,Mn=1001,Is=1002,Ue=1003,pl=1004;var Ji=1005;var ke=1006,lr=1007;var An=1008;var Qe=1009,Ua=1010,Na=1011,gi=1012,cr=1013,Cn=1014,Ke=1015,_i=1016,hr=1017,ur=1018,xi=1020,Oa=35902,Ba=35899,za=1021,Va=1022,Ne=1023,li=1026,vi=1027,ka=1028,dr=1029,Ha=1030,fr=1031;var pr=1033,Ki=33776,ji=33777,ts=33778,es=33779,mr=35840,gr=35841,_r=35842,xr=35843,vr=36196,yr=37492,Mr=37496,Sr=37808,br=37809,Tr=37810,Er=37811,wr=37812,Ar=37813,Cr=37814,Rr=37815,Ir=37816,Fr=37817,Pr=37818,Lr=37819,Dr=37820,Ur=37821,Nr=36492,Or=36494,Br=36495,zr=36283,Vr=36284,kr=36285,Hr=36286;var Ii=2300,Fs=2301,ws=2302,Ma=2400,Sa=2401,ba=2402;var ml=3200,gl=3201;var Ga=0,_l=1,fn="",ye="srgb",zn="srgb-linear",Fi="linear",qt="srgb";var Un=7680;var Ta=519,xl=512,vl=513,yl=514,Qa=515,Ml=516,Sl=517,bl=518,Tl=519,Ea=35044;var Wa="300 es",Ve=2e3,Pi=2001;var cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jr=Math.PI/180,Ps=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pe[i&255]+pe[i>>8&255]+pe[i>>16&255]+pe[i>>24&255]+"-"+pe[t&255]+pe[t>>8&255]+"-"+pe[t>>16&15|64]+pe[t>>24&255]+"-"+pe[e&63|128]+pe[e>>8&255]+"-"+pe[e>>16&255]+pe[e>>24&255]+pe[n&255]+pe[n>>8&255]+pe[n>>16&255]+pe[n>>24&255]).toLowerCase()}function Bt(i,t,e){return Math.max(t,Math.min(e,i))}function hc(i,t){return(i%t+t)%t}function Kr(i,t,e){return(1-e)*i+e*t}function Ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(d!==v||c!==f||l!==m||u!==x){let p=1-o,h=c*f+l*m+u*x+d*v,w=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){let A=Math.sqrt(T),C=Math.atan2(A,h*w);p=Math.sin(p*C)/A,o=Math.sin(o*C)/A}let b=o*w;if(c=c*p+f*b,l=l*p+m*b,u=u*p+x*b,d=d*p+v*b,p===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=A,l*=A,u*=A,d*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+u*d+c*m-l*f,t[e+1]=c*x+u*f+l*d-o*m,t[e+2]=l*x+u*m+o*f-c*d,t[e+3]=u*x-o*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"YXZ":this._x=f*u*d+l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"ZXY":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d-f*m*x;break;case"ZYX":this._x=f*u*d-l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d+f*m*x;break;case"YZX":this._x=f*u*d+l*m*x,this._y=l*m*d+f*u*x,this._z=l*u*x-f*m*d,this._w=l*u*d-f*m*x;break;case"XZY":this._x=f*u*d-l*m*x,this._y=l*m*d-f*u*x,this._z=l*u*x+f*m*d,this._w=l*u*d+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jr=new N,yo=new hn,Lt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],x=n[8],v=s[0],p=s[3],h=s[6],w=s[1],T=s[4],b=s[7],A=s[2],C=s[5],F=s[8];return r[0]=a*v+o*w+c*A,r[3]=a*p+o*T+c*C,r[6]=a*h+o*b+c*F,r[1]=l*v+u*w+d*A,r[4]=l*p+u*T+d*C,r[7]=l*h+u*b+d*F,r[2]=f*v+m*w+x*A,r[5]=f*p+m*T+x*C,r[8]=f*h+m*b+x*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,m=l*r-a*c,x=e*d+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ta=new Lt;function $a(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Li(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function El(){let i=Li("canvas");return i.style.display="block",i}var Mo={};function ci(i){i in Mo||(Mo[i]=!0,console.warn(i))}function wl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var So=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uc(){let i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=on(s.r),s.g=on(s.g),s.b=on(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?Fi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ci("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ci("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:t,whitePoint:n,transfer:Fi,toXYZ:So,fromXYZ:bo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:t,whitePoint:n,transfer:qt,toXYZ:So,fromXYZ:bo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}}),i}var kt=uc();function on(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yn,Ls=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yn===void 0&&(Yn=Li("canvas")),Yn.width=t.width,Yn.height=t.height;let s=Yn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Yn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Li("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=on(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(on(e[n]/255)*255):e[n]=on(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dc=0,hi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ea(s[a].image)):r.push(ea(s[a]))}else r=ea(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ea(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ls.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fc=0,na=new N,Me=class i extends cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=ke,a=An,o=Ne,c=Qe,l=i.DEFAULT_ANISOTROPY,u=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=ns(),this.name="",this.source=new hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Da)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Mn:t.x=t.x<0?0:1;break;case Is:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Mn:t.y=t.y<0?0:1;break;case Is:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Da;Me.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],x=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(m+1)/2,A=(h+1)/2,C=(u+f)/4,F=(d+v)/4,U=(x+p)/4;return T>b&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=C/n,r=F/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=U/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=F/r,s=U/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-x)*(p-x)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-x)/w,this.y=(d-v)/w,this.z=(f-u)/w,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ds=class extends cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Me(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Ds{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Di=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends Me{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oe):Oe.fromBufferAttribute(r,a),Oe.applyMatrix4(t.matrixWorld),this.expandByPoint(Oe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oe),Oe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wi),cs.subVectors(this.max,wi),Zn.subVectors(t.a,wi),Jn.subVectors(t.b,wi),Kn.subVectors(t.c,wi),pn.subVectors(Jn,Zn),mn.subVectors(Kn,Jn),Fn.subVectors(Zn,Kn);let e=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Fn.z,Fn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Fn.z,0,-Fn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Fn.y,Fn.x,0];return!ia(e,Zn,Jn,Kn,cs)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,Zn,Jn,Kn,cs))?!1:(hs.crossVectors(pn,mn),e=[hs.x,hs.y,hs.z],ia(e,Zn,Jn,Kn,cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},en=[new N,new N,new N,new N,new N,new N,new N,new N],Oe=new N,ls=new bn,Zn=new N,Jn=new N,Kn=new N,pn=new N,mn=new N,Fn=new N,wi=new N,cs=new N,hs=new N,Pn=new N;function ia(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pn.fromArray(i,r);let o=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),c=t.dot(Pn),l=e.dot(Pn),u=n.dot(Pn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var pc=new bn,Ai=new N,sa=new N,ui=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ai.subVectors(t,this.center);let e=Ai.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ai,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ai.copy(t.center).add(sa)),this.expandByPoint(Ai.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nn=new N,ra=new N,us=new N,gn=new N,aa=new N,ds=new N,oa=new N,Ns=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ra.copy(t).add(e).multiplyScalar(.5),us.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(ra);let r=t.distanceTo(e)*.5,a=-this.direction.dot(us),o=gn.dot(this.direction),c=-gn.dot(us),l=gn.lengthSq(),u=Math.abs(1-a*a),d,f,m,x;if(u>0)if(d=a*c-o,f=a*o-c,x=r*u,d>=0)if(f>=-x)if(f<=x){let v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ra).addScaledVector(us,f),m}intersectSphere(t,e){nn.subVectors(t.center,this.origin);let n=nn.dot(this.direction),s=nn.dot(nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,n,s,r){aa.subVectors(e,t),ds.subVectors(n,t),oa.crossVectors(aa,ds);let a=this.direction.dot(oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gn.subVectors(this.origin,t);let c=o*this.direction.dot(ds.crossVectors(gn,ds));if(c<0)return null;let l=o*this.direction.dot(aa.cross(gn));if(l<0||c+l>a)return null;let u=-o*gn.dot(oa);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,a,o,c,l,u,d,f,m,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,d,f,m,x,v,p)}set(t,e,n,s,r,a,o,c,l,u,d,f,m,x,v,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=x,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/jn.setFromMatrixColumn(t,0).length(),r=1/jn.setFromMatrixColumn(t,1).length(),a=1/jn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,x=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,m=c*d,x=l*u,v=l*d;e[0]=f+v*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-x,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,m=c*d,x=l*u,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,m=a*d,x=o*u,v=o*d;e[0]=c*u,e[4]=x*l-m,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*l,x=o*c,v=o*l;e[0]=c*u,e[4]=v-f*d,e[8]=x*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*d+x,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,m=a*l,x=o*c,v=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+v,e[5]=a*u,e[9]=m*d-x,e[2]=x*d-m,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mc,t,gc)}lookAt(t,e,n){let s=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),_n.crossVectors(n,Re),_n.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),_n.crossVectors(n,Re)),_n.normalize(),fs.crossVectors(Re,_n),s[0]=_n.x,s[4]=fs.x,s[8]=Re.x,s[1]=_n.y,s[5]=fs.y,s[9]=Re.y,s[2]=_n.z,s[6]=fs.z,s[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],x=n[2],v=n[6],p=n[10],h=n[14],w=n[3],T=n[7],b=n[11],A=n[15],C=s[0],F=s[4],U=s[8],M=s[12],y=s[1],I=s[5],z=s[9],k=s[13],W=s[2],X=s[6],Q=s[10],tt=s[14],V=s[3],rt=s[7],Y=s[11],ut=s[15];return r[0]=a*C+o*y+c*W+l*V,r[4]=a*F+o*I+c*X+l*rt,r[8]=a*U+o*z+c*Q+l*Y,r[12]=a*M+o*k+c*tt+l*ut,r[1]=u*C+d*y+f*W+m*V,r[5]=u*F+d*I+f*X+m*rt,r[9]=u*U+d*z+f*Q+m*Y,r[13]=u*M+d*k+f*tt+m*ut,r[2]=x*C+v*y+p*W+h*V,r[6]=x*F+v*I+p*X+h*rt,r[10]=x*U+v*z+p*Q+h*Y,r[14]=x*M+v*k+p*tt+h*ut,r[3]=w*C+T*y+b*W+A*V,r[7]=w*F+T*I+b*X+A*rt,r[11]=w*U+T*z+b*Q+A*Y,r[15]=w*M+T*k+b*tt+A*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],m=t[14],x=t[3],v=t[7],p=t[11],h=t[15];return x*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*m-n*c*m)+v*(+e*c*m-e*l*f+r*a*f-s*a*m+s*l*u-r*c*u)+p*(+e*l*d-e*o*m-r*a*d+n*a*m+r*o*u-n*l*u)+h*(-s*o*u-e*c*d+e*o*f+s*a*d-n*a*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],m=t[11],x=t[12],v=t[13],p=t[14],h=t[15],w=d*p*l-v*f*l+v*c*m-o*p*m-d*c*h+o*f*h,T=x*f*l-u*p*l-x*c*m+a*p*m+u*c*h-a*f*h,b=u*v*l-x*d*l+x*o*m-a*v*m-u*o*h+a*d*h,A=x*d*c-u*v*c-x*o*f+a*v*f+u*o*p-a*d*p,C=e*w+n*T+s*b+r*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return t[0]=w*F,t[1]=(v*f*r-d*p*r-v*s*m+n*p*m+d*s*h-n*f*h)*F,t[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*h+n*c*h)*F,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*m-n*c*m)*F,t[4]=T*F,t[5]=(u*p*r-x*f*r+x*s*m-e*p*m-u*s*h+e*f*h)*F,t[6]=(x*c*r-a*p*r-x*s*l+e*p*l+a*s*h-e*c*h)*F,t[7]=(a*f*r-u*c*r+u*s*l-e*f*l-a*s*m+e*c*m)*F,t[8]=b*F,t[9]=(x*d*r-u*v*r-x*n*m+e*v*m+u*n*h-e*d*h)*F,t[10]=(a*v*r-x*o*r+x*n*l-e*v*l-a*n*h+e*o*h)*F,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*m-e*o*m)*F,t[12]=A*F,t[13]=(u*v*s-x*d*s+x*n*f-e*v*f-u*n*p+e*d*p)*F,t[14]=(x*o*s-a*v*s-x*n*c+e*v*c+a*n*p-e*o*p)*F,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*f+e*o*f)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,m=r*u,x=r*d,v=a*u,p=a*d,h=o*d,w=c*l,T=c*u,b=c*d,A=n.x,C=n.y,F=n.z;return s[0]=(1-(v+h))*A,s[1]=(m+b)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(m-b)*C,s[5]=(1-(f+h))*C,s[6]=(p+w)*C,s[7]=0,s[8]=(x+T)*F,s[9]=(p-w)*F,s[10]=(1-(f+v))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=jn.set(s[0],s[1],s[2]).length(),a=jn.set(s[4],s[5],s[6]).length(),o=jn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Be.copy(this);let l=1/r,u=1/a,d=1/o;return Be.elements[0]*=l,Be.elements[1]*=l,Be.elements[2]*=l,Be.elements[4]*=u,Be.elements[5]*=u,Be.elements[6]*=u,Be.elements[8]*=d,Be.elements[9]*=d,Be.elements[10]*=d,e.setFromRotationMatrix(Be),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ve,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===Ve)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Pi)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ve,c=!1){let l=this.elements,u=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===Ve)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Pi)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},jn=new N,Be=new oe,mc=new N(0,0,0),gc=new N(1,1,1),_n=new N,fs=new N,Re=new N,To=new oe,Eo=new hn,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return To.makeRotationFromQuaternion(t),this.setFromRotationMatrix(To,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eo.setFromEuler(this),this.setFromQuaternion(Eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Ui=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_c=0,wo=new N,ti=new hn,sn=new oe,ps=new N,Ci=new N,xc=new N,vc=new hn,Ao=new N(1,0,0),Co=new N(0,1,0),Ro=new N(0,0,1),Io={type:"added"},yc={type:"removed"},ei={type:"childadded",child:null},la={type:"childremoved",child:null},Se=class i extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new He,n=new hn,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Lt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ui,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.multiply(ti),this}rotateOnWorldAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.premultiply(ti),this}rotateX(t){return this.rotateOnAxis(Ao,t)}rotateY(t){return this.rotateOnAxis(Co,t)}rotateZ(t){return this.rotateOnAxis(Ro,t)}translateOnAxis(t,e){return wo.copy(t).applyQuaternion(this.quaternion),this.position.add(wo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ao,t)}translateY(t){return this.translateOnAxis(Co,t)}translateZ(t){return this.translateOnAxis(Ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ps.copy(t):ps.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Ci,ps,this.up):sn.lookAt(ps,Ci,this.up),this.quaternion.setFromRotationMatrix(sn),s&&(sn.extractRotation(s.matrixWorld),ti.setFromRotationMatrix(sn),this.quaternion.premultiply(ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Io),ei.child=t,this.dispatchEvent(ei),ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yc),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Io),ei.child=t,this.dispatchEvent(ei),ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,t,xc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,vc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new N(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=new N,rn=new N,ca=new N,an=new N,ni=new N,ii=new N,Fo=new N,ha=new N,ua=new N,da=new N,fa=new se,pa=new se,ma=new se,yn=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ze.subVectors(t,e),s.cross(ze);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ze.subVectors(s,e),rn.subVectors(n,e),ca.subVectors(t,e);let a=ze.dot(ze),o=ze.dot(rn),c=ze.dot(ca),l=rn.dot(rn),u=rn.dot(ca),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-o*u)*f,x=(a*u-o*c)*f;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,an)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,an.x),c.addScaledVector(a,an.y),c.addScaledVector(o,an.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ma,r.z),a}static isFrontFacing(t,e,n,s){return ze.subVectors(n,e),rn.subVectors(t,e),ze.cross(rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ze.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),ze.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ni.subVectors(s,n),ii.subVectors(r,n),ha.subVectors(t,n);let c=ni.dot(ha),l=ii.dot(ha);if(c<=0&&l<=0)return e.copy(n);ua.subVectors(t,s);let u=ni.dot(ua),d=ii.dot(ua);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ni,a);da.subVectors(t,r);let m=ni.dot(da),x=ii.dot(da);if(x>=0&&m<=x)return e.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(ii,o);let p=u*x-m*d;if(p<=0&&d-u>=0&&m-x>=0)return Fo.subVectors(r,s),o=(d-u)/(d-u+(m-x)),e.copy(s).addScaledVector(Fo,o);let h=1/(p+v+f);return a=v*h,o=f*h,e.copy(n).addScaledVector(ni,a).addScaledVector(ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Al={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=kt.workingColorSpace){if(t=hc(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ga(a,r,t+1/3),this.g=ga(a,r,t),this.b=ga(a,r,t-1/3)}return kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=Al[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return kt.workingToColorSpace(me.copy(this),t),Math.round(Bt(me.r*255,0,255))*65536+Math.round(Bt(me.g*255,0,255))*256+Math.round(Bt(me.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=kt.workingColorSpace){kt.workingToColorSpace(me.copy(this),e);let n=me.r,s=me.g,r=me.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=kt.workingColorSpace){return kt.workingToColorSpace(me.copy(this),e),t.r=me.r,t.g=me.g,t.b=me.b,t}getStyle(t=ye){kt.workingToColorSpace(me.copy(this),t);let e=me.r,n=me.g,s=me.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(ms);let n=Kr(xn.h,ms.h,e),s=Kr(xn.s,ms.s,e),r=Kr(xn.l,ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new Vt;Vt.NAMES=Al;var Mc=0,Tn=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=On,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=As,this.blendDst=Cs,this.blendEquation=Sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ta,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==On&&(n.blending=this.blending),this.side!==ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==As&&(n.blendSrc=this.blendSrc),this.blendDst!==Cs&&(n.blendDst=this.blendDst),this.blendEquation!==Sn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ta&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends Tn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=rr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var le=new N,gs=new Gt,Sc=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Ke,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gs.fromBufferAttribute(this,e),gs.applyMatrix3(t),this.setXY(e,gs.x,gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix3(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyMatrix4(t),this.setXYZ(e,le.x,le.y,le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.applyNormalMatrix(t),this.setXYZ(e,le.x,le.y,le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)le.fromBufferAttribute(this,e),le.transformDirection(t),this.setXYZ(e,le.x,le.y,le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}};var Oi=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bi=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},bc=0,De=new oe,_a=new Se,si=new N,Ie=new bn,Ri=new bn,de=new N,Ye=class i extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($a(t)?Bi:Oi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return De.makeRotationFromQuaternion(t),this.applyMatrix4(De),this}rotateX(t){return De.makeRotationX(t),this.applyMatrix4(De),this}rotateY(t){return De.makeRotationY(t),this.applyMatrix4(De),this}rotateZ(t){return De.makeRotationZ(t),this.applyMatrix4(De),this}translate(t,e,n){return De.makeTranslation(t,e,n),this.applyMatrix4(De),this}scale(t,e,n){return De.makeScale(t,e,n),this.applyMatrix4(De),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(de.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(de),de.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(de)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ri.setFromBufferAttribute(o),this.morphTargetsRelative?(de.addVectors(Ie.min,Ri.min),Ie.expandByPoint(de),de.addVectors(Ie.max,Ri.max),Ie.expandByPoint(de)):(Ie.expandByPoint(Ri.min),Ie.expandByPoint(Ri.max))}Ie.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)de.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(de));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)de.fromBufferAttribute(o,l),c&&(si.fromBufferAttribute(t,l),de.add(si)),s=Math.max(s,n.distanceToSquared(de))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new N,c[U]=new N;let l=new N,u=new N,d=new N,f=new Gt,m=new Gt,x=new Gt,v=new N,p=new N;function h(U,M,y){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),u.sub(l),d.sub(l),m.sub(f),x.sub(f);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(I),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(I),o[U].add(v),o[M].add(v),o[y].add(v),c[U].add(p),c[M].add(p),c[y].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,M=w.length;U<M;++U){let y=w[U],I=y.start,z=y.count;for(let k=I,W=I+z;k<W;k+=3)h(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new N,b=new N,A=new N,C=new N;function F(U){A.fromBufferAttribute(s,U),C.copy(A);let M=o[U];T.copy(M),T.sub(A.multiplyScalar(A.dot(M))).normalize(),b.crossVectors(C,M);let I=b.dot(c[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,I)}for(let U=0,M=w.length;U<M;++U){let y=w[U],I=y.start,z=y.count;for(let k=I,W=I+z;k<W;k+=3)F(t.getX(k+0)),F(t.getX(k+1)),F(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N,d=new N;if(t)for(let f=0,m=t.count;f<m;f+=3){let x=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)de.fromBufferAttribute(t,e),de.normalize(),t.setXYZ(e,de.x,de.y,de.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),m=0,x=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let h=0;h<u;h++)f[x++]=l[m++]}return new _e(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],m=t(f,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Po=new oe,Ln=new Ns,_s=new ui,Lo=new N,xs=new N,vs=new N,ys=new N,xa=new N,Ms=new N,Do=new N,Ss=new N,we=class extends Se{constructor(t=new Ye,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ms.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(xa.fromBufferAttribute(d,t),a?Ms.addScaledVector(xa,u):Ms.addScaledVector(xa.sub(e),u))}e.add(Ms)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(r),Ln.copy(t.ray).recast(t.near),!(_s.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(_s,Lo)===null||Ln.origin.distanceToSquared(Lo)>(t.far-t.near)**2))&&(Po.copy(r).invert(),Ln.copy(t.ray).applyMatrix4(Po),!(n.boundingBox!==null&&Ln.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ln)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],h=a[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=w,A=T;b<A;b+=3){let C=o.getX(b),F=o.getX(b+1),U=o.getX(b+2);s=bs(this,h,t,n,l,u,d,C,F,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=x,h=v;p<h;p+=3){let w=o.getX(p),T=o.getX(p+1),b=o.getX(p+2);s=bs(this,a,t,n,l,u,d,w,T,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],h=a[p.materialIndex],w=Math.max(p.start,m.start),T=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let b=w,A=T;b<A;b+=3){let C=b,F=b+1,U=b+2;s=bs(this,h,t,n,l,u,d,C,F,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=x,h=v;p<h;p+=3){let w=p,T=p+1,b=p+2;s=bs(this,a,t,n,l,u,d,w,T,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Tc(i,t,e,n,s,r,a,o){let c;if(t.side===be?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ln,o),c===null)return null;Ss.copy(o),Ss.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ss);return l<e.near||l>e.far?null:{distance:l,point:Ss.clone(),object:i}}function bs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,xs),i.getVertexPosition(c,vs),i.getVertexPosition(l,ys);let u=Tc(i,t,e,n,xs,vs,ys,Do);if(u){let d=new N;yn.getBarycoord(Do,xs,vs,ys,d),s&&(u.uv=yn.getInterpolatedAttribute(s,o,c,l,d,new Gt)),r&&(u.uv1=yn.getInterpolatedAttribute(r,o,c,l,d,new Gt)),a&&(u.normal=yn.getInterpolatedAttribute(a,o,c,l,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};yn.getNormal(xs,vs,ys,f.normal),u.face=f,u.barycoord=d}return u}var di=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function x(v,p,h,w,T,b,A,C,F,U,M){let y=b/F,I=A/U,z=b/2,k=A/2,W=C/2,X=F+1,Q=U+1,tt=0,V=0,rt=new N;for(let Y=0;Y<Q;Y++){let ut=Y*I-k;for(let Et=0;Et<X;Et++){let Qt=Et*y-z;rt[v]=Qt*w,rt[p]=ut*T,rt[h]=W,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[h]=C>0?1:-1,u.push(rt.x,rt.y,rt.z),d.push(Et/F),d.push(1-Y/U),tt+=1}}for(let Y=0;Y<U;Y++)for(let ut=0;ut<F;ut++){let Et=f+ut+X*Y,Qt=f+ut+X*(Y+1),Xt=f+(ut+1)+X*(Y+1),Wt=f+(ut+1)+X*Y;c.push(Et,Qt,Wt),c.push(Qt,Xt,Wt),V+=6}o.addGroup(m,V,M),m+=V,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xe(i){let t={};for(let e=0;e<i.length;e++){let n=Gn(i[e]);for(let s in n)t[s]=n[s]}return t}function Ec(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xa(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:kt.workingColorSpace}var Cl={clone:Gn,merge:xe},wc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ac=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Tn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wc,this.fragmentShader=Ac,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gn(t.uniforms),this.uniformsGroups=Ec(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zi=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new N,Uo=new Gt,No=new Gt,ge=class extends zi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vn.x,vn.y).multiplyScalar(-t/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vn.x,vn.y).multiplyScalar(-t/vn.z)}getViewSize(t,e){return this.getViewBounds(t,Uo,No),e.subVectors(No,Uo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ri=-90,ai=1,Os=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ge(ri,ai,t,e);s.layers=this.layers,this.add(s);let r=new ge(ri,ai,t,e);r.layers=this.layers,this.add(r);let a=new ge(ri,ai,t,e);a.layers=this.layers,this.add(a);let o=new ge(ri,ai,t,e);o.layers=this.layers,this.add(o);let c=new ge(ri,ai,t,e);c.layers=this.layers,this.add(c);let l=new ge(ri,ai,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ve)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vi=class extends Me{constructor(t=[],e=kn,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bs=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Gn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:be,blending:un});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===An&&(e.minFilter=ke),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Nn=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cc={type:"move"},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cc)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ki=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var va=new N,Rc=new N,Ic=new Lt,$e=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=va.subVectors(n,e).cross(Rc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ic.getNormalMatrix(t),s=this.coplanarPoint(va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dn=new ui,Fc=new Gt(.5,.5),Ts=new N,pi=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ve,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],m=r[7],x=r[8],v=r[9],p=r[10],h=r[11],w=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(l-a,m-u,h-x,A-w).normalize(),s[1].setComponents(l+a,m+u,h+x,A+w).normalize(),s[2].setComponents(l+o,m+d,h+v,A+T).normalize(),s[3].setComponents(l-o,m-d,h-v,A-T).normalize(),n)s[4].setComponents(c,f,p,b).normalize(),s[5].setComponents(l-c,m-f,h-p,A-b).normalize();else if(s[4].setComponents(l-c,m-f,h-p,A-b).normalize(),e===Ve)s[5].setComponents(l+c,m+f,h+p,A+b).normalize();else if(e===Pi)s[5].setComponents(c,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dn)}intersectsSprite(t){Dn.center.set(0,0,0);let e=Fc.distanceTo(t.center);return Dn.radius=.7071067811865476+e,Dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ts.x=s.normal.x>0?t.max.x:t.min.x,Ts.y=s.normal.y>0?t.max.y:t.min.y,Ts.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hi=class extends Me{constructor(t,e,n=Cn,s,r,a,o=Ue,c=Ue,l,u=li,d=1){if(u!==li&&u!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gi=class extends Me{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qi=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,m=[],x=[],v=[],p=[];for(let h=0;h<u;h++){let w=h*f-a;for(let T=0;T<l;T++){let b=T*d-r;x.push(b,-w,0),v.push(0,0,1),p.push(T/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let w=0;w<o;w++){let T=w+l*h,b=w+l*(h+1),A=w+1+l*(h+1),C=w+1+l*h;m.push(T,b,C),m.push(b,A,C)}this.setIndex(m),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wi=class extends Tn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=rr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zs=class extends Tn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ml,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vs=class extends Tn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ks=class extends Vn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ma,endingEnd:Ma}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sa:r=t,o=2*e-n;break;case ba:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sa:a=t,c=2*n-e;break;case ba:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,h=-f*p+2*f*v-f*x,w=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*x+1,T=(-1-m)*p+(1.5+m)*v+.5*x,b=m*p-m*v;for(let A=0;A!==o;++A)r[A]=h*a[u+A]+w*a[l+A]+T*a[c+A]+b*a[d+A];return r}},Hs=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Gs=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ks(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ii:e=this.InterpolantFactoryMethodDiscrete;break;case Fs:e=this.InterpolantFactoryMethodLinear;break;case ws:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ii;case this.InterpolantFactoryMethodLinear:return Fs;case this.InterpolantFactoryMethodSmooth:return ws}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Pc(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ws,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,m=d+n;for(let x=0;x!==n;++x){let v=e[d+x];if(v!==e[f+x]||v!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fe.prototype.ValueTypeName="";Fe.prototype.TimeBufferType=Float32Array;Fe.prototype.ValueBufferType=Float32Array;Fe.prototype.DefaultInterpolation=Fs;var En=class extends Fe{constructor(t,e,n){super(t,e,n)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=Ii;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Fe{constructor(t,e,n,s){super(t,e,n,s)}};Qs.prototype.ValueTypeName="color";var Ws=class extends Fe{constructor(t,e,n,s){super(t,e,n,s)}};Ws.prototype.ValueTypeName="number";var $s=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},$i=class extends Fe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $s(this.times,this.values,this.getValueSize(),t)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends Fe{constructor(t,e,n){super(t,e,n)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Ii;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Fe{constructor(t,e,n,s){super(t,e,n,s)}};Xs.prototype.ValueTypeName="vector";var qs=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rl=new qs,Ys=class{constructor(t){this.manager=t!==void 0?t:Rl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ya=new oe,Oo=new N,Bo=new N,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Oo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oo),Bo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bo),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qi=class extends zi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Aa=class extends wa{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mi=class extends Xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Aa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Yi=class extends Xi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zs=class extends ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qa="\\[\\]\\.:\\/",Lc=new RegExp("["+qa+"]","g"),Ya="[^"+qa+"]",Dc="[^"+qa.replace("\\.","")+"]",Uc=/((?:WC+[\/:])*)/.source.replace("WC",Ya),Nc=/(WCOD+)?/.source.replace("WCOD",Dc),Oc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ya),Bc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ya),zc=new RegExp("^"+Uc+Nc+Oc+Bc+"$"),Vc=["material","materials","bones","map"],Ca=class{constructor(t,e,n){let s=n||jt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lc,"")}static parseTrackName(t){let e=zc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Ca;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mp=new Float32Array(1);function Za(i,t,e,n){let s=kc(n);switch(e){case za:return i*t;case ka:return i*t/s.components*s.byteLength;case dr:return i*t/s.components*s.byteLength;case Ha:return i*t*2/s.components*s.byteLength;case fr:return i*t*2/s.components*s.byteLength;case Va:return i*t*3/s.components*s.byteLength;case Ne:return i*t*4/s.components*s.byteLength;case pr:return i*t*4/s.components*s.byteLength;case Ki:case ji:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ts:case es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gr:case xr:return Math.max(i,16)*Math.max(t,8)/4;case mr:case _r:return Math.max(i,8)*Math.max(t,8)/2;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Er:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ar:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ur:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nr:case Or:case Br:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zr:case Vr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case Hr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kc(i){switch(i){case Qe:case Ua:return{byteLength:1,components:1};case gi:case Na:case _i:return{byteLength:2,components:1};case hr:case ur:return{byteLength:2,components:4};case Cn:case cr:case Ke:return{byteLength:4,components:1};case Oa:case Ba:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gc(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<d.length;m++){let x=d[f],v=d[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let v=d[m];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Qc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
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
#endif`,$c=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zc=`#ifdef USE_AOMAP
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
#endif`,Jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kc=`#ifdef USE_BATCHING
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
#endif`,jc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ih=`#ifdef USE_IRIDESCENCE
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
#endif`,sh=`#ifdef USE_BUMPMAP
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
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fh=`#define PI 3.141592653589793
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
} // validated`,ph=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mh=`vec3 transformedNormal = objectNormal;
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
#endif`,gh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_h=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Th=`#ifdef USE_ENVMAP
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
#endif`,Eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,Ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ch=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fh=`#ifdef USE_GRADIENTMAP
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
}`,Ph=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uh=`uniform bool receiveShadow;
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
#endif`,Nh=`#ifdef USE_ENVMAP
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
#endif`,Oh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kh=`PhysicalMaterial material;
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
#endif`,Hh=`struct PhysicalMaterial {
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
}`,Gh=`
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
#endif`,Qh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$h=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jh=`#if defined( USE_POINTS_UV )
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
#endif`,tu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,su=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ru=`#ifdef USE_MORPHTARGETS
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
#endif`,au=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ou=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,du=`#ifdef USE_NORMALMAP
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
#endif`,fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cu=`float getShadowMask() {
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
}`,Ru=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iu=`#ifdef USE_SKINNING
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
#endif`,Fu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pu=`#ifdef USE_SKINNING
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
#endif`,Lu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ou=`#ifdef USE_TRANSMISSION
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
#endif`,Bu=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qu=`uniform sampler2D t2D;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$u=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`#include <common>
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
}`,Zu=`#if DEPTH_PACKING == 3200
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
}`,Ju=`#define DISTANCE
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
}`,Ku=`#define DISTANCE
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
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,td=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ed=`uniform float scale;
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
}`,nd=`uniform vec3 diffuse;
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
}`,id=`#include <common>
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
}`,sd=`uniform vec3 diffuse;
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
}`,rd=`#define LAMBERT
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
}`,ad=`#define LAMBERT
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
}`,od=`#define MATCAP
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
}`,ld=`#define MATCAP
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
}`,cd=`#define NORMAL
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
}`,hd=`#define NORMAL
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
}`,ud=`#define PHONG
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
}`,dd=`#define PHONG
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
}`,fd=`#define STANDARD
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
}`,pd=`#define STANDARD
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
}`,md=`#define TOON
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
}`,gd=`#define TOON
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
}`,_d=`uniform float size;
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
}`,xd=`uniform vec3 diffuse;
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
}`,vd=`#include <common>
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
}`,yd=`uniform vec3 color;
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
}`,Md=`uniform float rotation;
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
}`,Sd=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Qc,alphahash_pars_fragment:Wc,alphamap_fragment:$c,alphamap_pars_fragment:Xc,alphatest_fragment:qc,alphatest_pars_fragment:Yc,aomap_fragment:Zc,aomap_pars_fragment:Jc,batching_pars_vertex:Kc,batching_vertex:jc,begin_vertex:th,beginnormal_vertex:eh,bsdfs:nh,iridescence_fragment:ih,bumpmap_pars_fragment:sh,clipping_planes_fragment:rh,clipping_planes_pars_fragment:ah,clipping_planes_pars_vertex:oh,clipping_planes_vertex:lh,color_fragment:ch,color_pars_fragment:hh,color_pars_vertex:uh,color_vertex:dh,common:fh,cube_uv_reflection_fragment:ph,defaultnormal_vertex:mh,displacementmap_pars_vertex:gh,displacementmap_vertex:_h,emissivemap_fragment:xh,emissivemap_pars_fragment:vh,colorspace_fragment:yh,colorspace_pars_fragment:Mh,envmap_fragment:Sh,envmap_common_pars_fragment:bh,envmap_pars_fragment:Th,envmap_pars_vertex:Eh,envmap_physical_pars_fragment:Nh,envmap_vertex:wh,fog_vertex:Ah,fog_pars_vertex:Ch,fog_fragment:Rh,fog_pars_fragment:Ih,gradientmap_pars_fragment:Fh,lightmap_pars_fragment:Ph,lights_lambert_fragment:Lh,lights_lambert_pars_fragment:Dh,lights_pars_begin:Uh,lights_toon_fragment:Oh,lights_toon_pars_fragment:Bh,lights_phong_fragment:zh,lights_phong_pars_fragment:Vh,lights_physical_fragment:kh,lights_physical_pars_fragment:Hh,lights_fragment_begin:Gh,lights_fragment_maps:Qh,lights_fragment_end:Wh,logdepthbuf_fragment:$h,logdepthbuf_pars_fragment:Xh,logdepthbuf_pars_vertex:qh,logdepthbuf_vertex:Yh,map_fragment:Zh,map_pars_fragment:Jh,map_particle_fragment:Kh,map_particle_pars_fragment:jh,metalnessmap_fragment:tu,metalnessmap_pars_fragment:eu,morphinstance_vertex:nu,morphcolor_vertex:iu,morphnormal_vertex:su,morphtarget_pars_vertex:ru,morphtarget_vertex:au,normal_fragment_begin:ou,normal_fragment_maps:lu,normal_pars_fragment:cu,normal_pars_vertex:hu,normal_vertex:uu,normalmap_pars_fragment:du,clearcoat_normal_fragment_begin:fu,clearcoat_normal_fragment_maps:pu,clearcoat_pars_fragment:mu,iridescence_pars_fragment:gu,opaque_fragment:_u,packing:xu,premultiplied_alpha_fragment:vu,project_vertex:yu,dithering_fragment:Mu,dithering_pars_fragment:Su,roughnessmap_fragment:bu,roughnessmap_pars_fragment:Tu,shadowmap_pars_fragment:Eu,shadowmap_pars_vertex:wu,shadowmap_vertex:Au,shadowmask_pars_fragment:Cu,skinbase_vertex:Ru,skinning_pars_vertex:Iu,skinning_vertex:Fu,skinnormal_vertex:Pu,specularmap_fragment:Lu,specularmap_pars_fragment:Du,tonemapping_fragment:Uu,tonemapping_pars_fragment:Nu,transmission_fragment:Ou,transmission_pars_fragment:Bu,uv_pars_fragment:zu,uv_pars_vertex:Vu,uv_vertex:ku,worldpos_vertex:Hu,background_vert:Gu,background_frag:Qu,backgroundCube_vert:Wu,backgroundCube_frag:$u,cube_vert:Xu,cube_frag:qu,depth_vert:Yu,depth_frag:Zu,distanceRGBA_vert:Ju,distanceRGBA_frag:Ku,equirect_vert:ju,equirect_frag:td,linedashed_vert:ed,linedashed_frag:nd,meshbasic_vert:id,meshbasic_frag:sd,meshlambert_vert:rd,meshlambert_frag:ad,meshmatcap_vert:od,meshmatcap_frag:ld,meshnormal_vert:cd,meshnormal_frag:hd,meshphong_vert:ud,meshphong_frag:dd,meshphysical_vert:fd,meshphysical_frag:pd,meshtoon_vert:md,meshtoon_frag:gd,points_vert:_d,points_frag:xd,shadow_vert:vd,shadow_frag:yd,sprite_vert:Md,sprite_frag:Sd},at={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},je={basic:{uniforms:xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:xe([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:xe([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:xe([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:xe([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:xe([at.points,at.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:xe([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:xe([at.common,at.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:xe([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:xe([at.sprite,at.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:xe([at.common,at.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:xe([at.lights,at.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};je.physical={uniforms:xe([je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Gr={r:0,b:0,g:0},Qn=new He,bd=new oe;function Td(i,t,e,n,s,r,a){let o=new Vt(0),c=r===!0?0:1,l,u,d=null,f=0,m=null;function x(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function v(T){let b=!1,A=x(T);A===null?h(o,c):A&&A.isColor&&(h(A,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,b){let A=x(b);A&&(A.isCubeTexture||A.mapping===Zi)?(u===void 0&&(u=new we(new di(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Gn(je.backgroundCube.uniforms),vertexShader:je.backgroundCube.vertexShader,fragmentShader:je.backgroundCube.fragmentShader,side:be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qn.copy(b.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bd.makeRotationFromEuler(Qn)),u.material.toneMapped=kt.getTransfer(A.colorSpace)!==qt,(d!==A||f!==A.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=A,f=A.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new we(new Qi(2,2),new Ge({name:"BackgroundMaterial",uniforms:Gn(je.background.uniforms),vertexShader:je.background.vertexShader,fragmentShader:je.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=kt.getTransfer(A.colorSpace)!==qt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,f=A.version,m=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,b){T.getRGB(Gr,Xa(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,b,a)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),c=b,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,h(o,c)},render:v,addToRenderList:p,dispose:w}}function Ed(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,I,z,k,W){let X=!1,Q=d(k,z,I);r!==Q&&(r=Q,l(r.object)),X=m(y,k,z,W),X&&x(y,k,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,b(y,I,z,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function d(y,I,z){let k=z.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let X=W[I.id];X===void 0&&(X={},W[I.id]=X);let Q=X[k];return Q===void 0&&(Q=f(c()),X[k]=Q),Q}function f(y){let I=[],z=[],k=[];for(let W=0;W<e;W++)I[W]=0,z[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:k,object:y,attributes:{},index:null}}function m(y,I,z,k){let W=r.attributes,X=I.attributes,Q=0,tt=z.getAttributes();for(let V in tt)if(tt[V].location>=0){let Y=W[V],ut=X[V];if(ut===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),Y===void 0||Y.attribute!==ut||ut&&Y.data!==ut.data)return!0;Q++}return r.attributesNum!==Q||r.index!==k}function x(y,I,z,k){let W={},X=I.attributes,Q=0,tt=z.getAttributes();for(let V in tt)if(tt[V].location>=0){let Y=X[V];Y===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));let ut={};ut.attribute=Y,Y&&Y.data&&(ut.data=Y.data),W[V]=ut,Q++}r.attributes=W,r.attributesNum=Q,r.index=k}function v(){let y=r.newAttributes;for(let I=0,z=y.length;I<z;I++)y[I]=0}function p(y){h(y,0)}function h(y,I){let z=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;z[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),W[y]!==I&&(i.vertexAttribDivisor(y,I),W[y]=I)}function w(){let y=r.newAttributes,I=r.enabledAttributes;for(let z=0,k=I.length;z<k;z++)I[z]!==y[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function T(y,I,z,k,W,X,Q){Q===!0?i.vertexAttribIPointer(y,I,z,W,X):i.vertexAttribPointer(y,I,z,k,W,X)}function b(y,I,z,k){v();let W=k.attributes,X=z.getAttributes(),Q=I.defaultAttributeValues;for(let tt in X){let V=X[tt];if(V.location>=0){let rt=W[tt];if(rt===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let Y=rt.normalized,ut=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;let Qt=Et.buffer,Xt=Et.type,Wt=Et.bytesPerElement,$=Xt===i.INT||Xt===i.UNSIGNED_INT||rt.gpuType===cr;if(rt.isInterleavedBufferAttribute){let J=rt.data,ft=J.stride,It=rt.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<V.locationSize;St++)h(V.location+St,J.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<V.locationSize;St++)p(V.location+St);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let St=0;St<V.locationSize;St++)T(V.location+St,ut/V.locationSize,Xt,Y,ft*Wt,(It+ut/V.locationSize*St)*Wt,$)}else{if(rt.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)h(V.location+J,rt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let J=0;J<V.locationSize;J++)p(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let J=0;J<V.locationSize;J++)T(V.location+J,ut/V.locationSize,Xt,Y,ut*Wt,ut/V.locationSize*J*Wt,$)}}else if(Q!==void 0){let Y=Q[tt];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(V.location,Y);break;case 3:i.vertexAttrib3fv(V.location,Y);break;case 4:i.vertexAttrib4fv(V.location,Y);break;default:i.vertexAttrib1fv(V.location,Y)}}}}w()}function A(){U();for(let y in n){let I=n[y];for(let z in I){let k=I[z];for(let W in k)u(k[W].object),delete k[W];delete I[z]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let z in I){let k=I[z];for(let W in k)u(k[W].object),delete k[W];delete I[z]}delete n[y.id]}function F(y){for(let I in n){let z=n[I];if(z[y.id]===void 0)continue;let k=z[y.id];for(let W in k)u(k[W].object),delete k[W];delete z[y.id]}}function U(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function wd(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,n,1)}function c(l,u,d,f){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)a(l[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v]*f[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ad(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Ne&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let U=F===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(F!==Qe&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Ke&&!U)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:A,maxSamples:C}}function Cd(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new Lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let x=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let w=r?0:n,T=w*4,b=h.clippingState||null;c.value=b,b=u(x,f,T,m);for(let A=0;A!==T;++A)b[A]=e[A];h.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,x){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let h=m+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let T=0,b=m;T!==v;++T,b+=4)a.copy(d[T]).applyMatrix4(w,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Rd(i){let t=new WeakMap;function e(a,o){return o===ar?a.mapping=kn:o===or&&(a.mapping=Hn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ar||o===or)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Bs(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mi=4,Il=[.125,.215,.35,.446,.526,.582],Xn=20,Ja=new qi,Fl=new Vt,Ka=null,ja=0,to=0,eo=!1,$n=(1+Math.sqrt(5))/2,yi=1/$n,Pl=[new N(-$n,yi,0),new N($n,yi,0),new N(-yi,0,$n),new N(yi,0,$n),new N(0,$n,-yi),new N(0,$n,yi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Id=new N,$r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Id}=r;Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,ja,to),this._renderer.xr.enabled=eo,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kn||t.mapping===Hn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:_i,format:Ne,colorSpace:zn,depthBuffer:!1},s=Ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fd(r)),this._blurMaterial=Pd(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,n,s,r){let c=new ge(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Fl),d.toneMapping=dn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new Ni({name:"PMREM.Background",side:be,depthWrite:!1,depthTest:!1}),p=new we(new di,v),h=!1,w=t.background;w?w.isColor&&(v.color.copy(w),t.background=null,h=!0):(v.color.copy(Fl),h=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[T],r.y,r.z)):b===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[T]));let A=this._cubeSize;Qr(s,b*A,T>2?A:0,A,A),d.setRenderTarget(s),h&&d.render(p,c),d.render(t,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===kn||t.mapping===Hn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pl[(s-r-1)%Pl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new we(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Xn-1),v=r/x,p=isFinite(r)?1+Math.floor(u*v):Xn;p>Xn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xn}`);let h=[],w=0;for(let F=0;F<Xn;++F){let U=F/v,M=Math.exp(-U*U/2);h.push(M),F===0?w+=M:F<p&&(w+=2*M)}for(let F=0;F<h.length;F++)h[F]=h[F]/w;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=x,f.mipInt.value=T-n;let b=this._sizeLods[s],A=3*b*(s>T-Mi?s-T+Mi:0),C=4*(this._cubeSize-b);Qr(e,A,C,3*b,2*b),c.setRenderTarget(e),c.render(d,Ja)}};function Fd(i){let t=[],e=[],n=[],s=i,r=i-Mi+1+Il.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Mi?c=Il[a-i+Mi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,v=3,p=2,h=1,w=new Float32Array(v*x*m),T=new Float32Array(p*x*m),b=new Float32Array(h*x*m);for(let C=0;C<m;C++){let F=C%3*2/3-1,U=C>2?0:-1,M=[F,U,0,F+2/3,U,0,F+2/3,U+1,0,F,U,0,F+2/3,U+1,0,F,U+1,0];w.set(M,v*x*C),T.set(f,p*x*C);let y=[C,C,C,C,C,C];b.set(y,h*x*C)}let A=new Ye;A.setAttribute("position",new _e(w,v)),A.setAttribute("uv",new _e(T,p)),A.setAttribute("faceIndex",new _e(b,h)),t.push(A),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ll(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=Zi,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pd(i,t,e){let n=new Float32Array(Xn),s=new N(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uo(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function Dl(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uo(),fragmentShader:`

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
		`,blending:un,depthTest:!1,depthWrite:!1})}function Ul(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:un,depthTest:!1,depthWrite:!1})}function uo(){return`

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
	`}function Ld(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ar||c===or,u=c===kn||c===Hn;if(l||u){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new $r(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new $r(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ud(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(d){let f=[],m=d.index,x=d.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let T=0,b=w.length;T<b;T+=3){let A=w[T+0],C=w[T+1],F=w[T+2];f.push(A,C,C,F,F,A)}}else if(x!==void 0){let w=x.array;v=x.version;for(let T=0,b=w.length/3-1;T<b;T+=3){let A=T+0,C=T+1,F=T+2;f.push(A,C,C,F,F,A)}}else return;let p=new($a(f)?Bi:Oi)(f,1);p.version=v;let h=r.get(d);h&&t.remove(h),r.set(d,p)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Nd(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function l(f,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,f*a,x),e.update(m,n,x))}function u(f,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,x);let p=0;for(let h=0;h<x;h++)p+=m[h];e.update(p,n,1)}function d(f,m,x,v){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,x);let h=0;for(let w=0;w<x;w++)h+=m[w]*v[w];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Od(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bd(i,t,e){let n=new WeakMap,s=new se;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==d){let M=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;m===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let C=new Float32Array(b*A*4*d),F=new Di(C,b,A,d);F.type=Ke,F.needsUpdate=!0;let U=T*4;for(let y=0;y<d;y++){let I=p[y],z=h[y],k=w[y],W=b*A*4*y;for(let X=0;X<I.count;X++){let Q=X*U;m===!0&&(s.fromBufferAttribute(I,X),C[W+Q+0]=s.x,C[W+Q+1]=s.y,C[W+Q+2]=s.z,C[W+Q+3]=0),x===!0&&(s.fromBufferAttribute(z,X),C[W+Q+4]=s.x,C[W+Q+5]=s.y,C[W+Q+6]=s.z,C[W+Q+7]=0),v===!0&&(s.fromBufferAttribute(k,X),C[W+Q+8]=s.x,C[W+Q+9]=s.y,C[W+Q+10]=s.z,C[W+Q+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:F,size:new Gt(b,A)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var tc=new Me,Nl=new Hi(1,1),ec=new Di,nc=new Us,ic=new Vi,Ol=[],Bl=[],zl=new Float32Array(16),Vl=new Float32Array(9),kl=new Float32Array(4);function bi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ol[s];if(r===void 0&&(r=new Float32Array(s),Ol[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function he(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qr(i,t){let e=Bl[t];e===void 0&&(e=new Int32Array(t),Bl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2fv(this.addr,t),he(e,t)}}function Hd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;i.uniform3fv(this.addr,t),he(e,t)}}function Gd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4fv(this.addr,t),he(e,t)}}function Qd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;kl.set(n),i.uniformMatrix2fv(this.addr,!1,kl),he(e,n)}}function Wd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;Vl.set(n),i.uniformMatrix3fv(this.addr,!1,Vl),he(e,n)}}function $d(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(ce(e,n))return;zl.set(n),i.uniformMatrix4fv(this.addr,!1,zl),he(e,n)}}function Xd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2iv(this.addr,t),he(e,t)}}function Yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3iv(this.addr,t),he(e,t)}}function Zd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4iv(this.addr,t),he(e,t)}}function Jd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2uiv(this.addr,t),he(e,t)}}function jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3uiv(this.addr,t),he(e,t)}}function tf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4uiv(this.addr,t),he(e,t)}}function ef(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nl.compareFunction=Qa,r=Nl):r=tc,e.setTexture2D(t||r,s)}function nf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nc,s)}function sf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ic,s)}function rf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ec,s)}function af(i){switch(i){case 5126:return Vd;case 35664:return kd;case 35665:return Hd;case 35666:return Gd;case 35674:return Qd;case 35675:return Wd;case 35676:return $d;case 5124:case 35670:return Xd;case 35667:case 35671:return qd;case 35668:case 35672:return Yd;case 35669:case 35673:return Zd;case 5125:return Jd;case 36294:return Kd;case 36295:return jd;case 36296:return tf;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return rf}}function of(i,t){i.uniform1fv(this.addr,t)}function lf(i,t){let e=bi(t,this.size,2);i.uniform2fv(this.addr,e)}function cf(i,t){let e=bi(t,this.size,3);i.uniform3fv(this.addr,e)}function hf(i,t){let e=bi(t,this.size,4);i.uniform4fv(this.addr,e)}function uf(i,t){let e=bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function df(i,t){let e=bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ff(i,t){let e=bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pf(i,t){i.uniform1iv(this.addr,t)}function mf(i,t){i.uniform2iv(this.addr,t)}function gf(i,t){i.uniform3iv(this.addr,t)}function _f(i,t){i.uniform4iv(this.addr,t)}function xf(i,t){i.uniform1uiv(this.addr,t)}function vf(i,t){i.uniform2uiv(this.addr,t)}function yf(i,t){i.uniform3uiv(this.addr,t)}function Mf(i,t){i.uniform4uiv(this.addr,t)}function Sf(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||tc,r[a])}function bf(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nc,r[a])}function Tf(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ic,r[a])}function Ef(i,t,e){let n=this.cache,s=t.length,r=qr(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),he(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ec,r[a])}function wf(i){switch(i){case 5126:return of;case 35664:return lf;case 35665:return cf;case 35666:return hf;case 35674:return uf;case 35675:return df;case 35676:return ff;case 5124:case 35670:return pf;case 35667:case 35671:return mf;case 35668:case 35672:return gf;case 35669:case 35673:return _f;case 5125:return xf;case 36294:return vf;case 36295:return yf;case 36296:return Mf;case 35678:case 36198:case 36298:case 36306:case 35682:return Sf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return Ef}}var io=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=af(e.type)}},so=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wf(e.type)}},ro=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},no=/(\w+)(\])?(\[|\.)?/g;function Hl(i,t){i.seq.push(t),i.map[t.id]=t}function Af(i,t,e){let n=i.name,s=n.length;for(no.lastIndex=0;;){let r=no.exec(n),a=no.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hl(e,l===void 0?new io(o,i,t):new so(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ro(o),Hl(e,d)),e=d}}}var Si=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Af(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cf=37297,Rf=0;function If(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ql=new Lt;function Ff(i){kt._getMatrix(Ql,kt.workingColorSpace,i);let t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch(kt.getTransfer(i)){case Fi:return[t,"LinearTransferOETF"];case qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+If(i.getShaderSource(t),o)}else return r}function Pf(i,t){let e=Ff(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lf(i,t){let e;switch(t){case ol:e="Linear";break;case ll:e="Reinhard";break;case cl:e="Cineon";break;case hl:e="ACESFilmic";break;case dl:e="AgX";break;case fl:e="Neutral";break;case ul:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wr=new N;function Df(){kt.getLuminanceCoefficients(Wr);let i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function Nf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Of(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function is(i){return i!==""}function $l(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(i){return i.replace(Bf,Vf)}var zf=new Map;function Vf(i,t){let e=Nt[t];if(e===void 0){let n=zf.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ao(e)}var kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(i){return i.replace(kf,Hf)}function Hf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ia?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Js?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ze&&(t="SHADOWMAP_TYPE_VSM"),t}function Qf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kn:case Hn:t="ENVMAP_TYPE_CUBE";break;case Zi:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hn:t="ENVMAP_MODE_REFRACTION";break}return t}function $f(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rr:t="ENVMAP_BLENDING_MULTIPLY";break;case rl:t="ENVMAP_BLENDING_MIX";break;case al:t="ENVMAP_BLENDING_ADD";break}return t}function Xf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qf(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Gf(e),l=Qf(e),u=Wf(e),d=$f(e),f=Xf(e),m=Uf(e),x=Nf(r),v=s.createProgram(),p,h,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(is).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(is).join(`
`),h.length>0&&(h+=`
`)):(p=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),h=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dn?"#define TONE_MAPPING":"",e.toneMapping!==dn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==dn?Lf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Pf("linearToOutputTexel",e.outputColorSpace),Df(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),a=ao(a),a=$l(a,e),a=Xl(a,e),o=ao(o),o=$l(o,e),o=Xl(o,e),a=ql(a),o=ql(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===Wa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let T=w+p+a,b=w+h+o,A=Gl(s,s.VERTEX_SHADER,T),C=Gl(s,s.FRAGMENT_SHADER,b);s.attachShader(v,A),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(C)||"",X=z.trim(),Q=k.trim(),tt=W.trim(),V=!0,rt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,C);else{let Y=Wl(s,A,"vertex"),ut=Wl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+Y+`
`+ut)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Q===""||tt==="")&&(rt=!1);rt&&(I.diagnostics={runnable:V,programLog:X,vertexShader:{log:Q,prefix:p},fragmentShader:{log:tt,prefix:h}})}s.deleteShader(A),s.deleteShader(C),U=new Si(s,v),M=Of(s,v)}let U;this.getUniforms=function(){return U===void 0&&F(this),U};let M;this.getAttributes=function(){return M===void 0&&F(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Cf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rf++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}var Yf=0,oo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lo(t),e.set(t,n)),n}},lo=class{constructor(t){this.id=Yf++,this.code=t,this.usedTimes=0}};function Zf(i,t,e,n,s,r,a){let o=new Ui,c=new oo,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,y,I,z,k){let W=z.fog,X=k.geometry,Q=M.isMeshStandardMaterial?z.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||Q),V=tt&&tt.mapping===Zi?tt.image.height:null,rt=x[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let Y=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ut=Y!==void 0?Y.length:0,Et=0;X.morphAttributes.position!==void 0&&(Et=1),X.morphAttributes.normal!==void 0&&(Et=2),X.morphAttributes.color!==void 0&&(Et=3);let Qt,Xt,Wt,$;if(rt){let $t=je[rt];Qt=$t.vertexShader,Xt=$t.fragmentShader}else Qt=M.vertexShader,Xt=M.fragmentShader,c.update(M),Wt=c.getVertexShaderID(M),$=c.getFragmentShaderID(M);let J=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),It=k.isInstancedMesh===!0,St=k.isBatchedMesh===!0,zt=!!M.map,fe=!!M.matcap,E=!!tt,te=!!M.aoMap,Pt=!!M.lightMap,Ct=!!M.bumpMap,gt=!!M.normalMap,ee=!!M.displacementMap,_t=!!M.emissiveMap,Ut=!!M.metalnessMap,ue=!!M.roughnessMap,ae=M.anisotropy>0,S=M.clearcoat>0,g=M.dispersion>0,D=M.iridescence>0,G=M.sheen>0,Z=M.transmission>0,H=ae&&!!M.anisotropyMap,Mt=S&&!!M.clearcoatMap,it=S&&!!M.clearcoatNormalMap,xt=S&&!!M.clearcoatRoughnessMap,vt=D&&!!M.iridescenceMap,et=D&&!!M.iridescenceThicknessMap,ct=G&&!!M.sheenColorMap,At=G&&!!M.sheenRoughnessMap,yt=!!M.specularMap,ot=!!M.specularColorMap,Dt=!!M.specularIntensityMap,R=Z&&!!M.transmissionMap,nt=Z&&!!M.thicknessMap,st=!!M.gradientMap,dt=!!M.alphaMap,K=M.alphaTest>0,q=!!M.alphaHash,mt=!!M.extensions,Ft=dn;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let Jt={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:Qt,fragmentShader:Xt,defines:M.defines,customVertexShaderID:Wt,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:St,batchingColor:St&&k._colorsTexture!==null,instancing:It,instancingColor:It&&k.instanceColor!==null,instancingMorph:It&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:zn,alphaToCoverage:!!M.alphaToCoverage,map:zt,matcap:fe,envMap:E,envMapMode:E&&tt.mapping,envMapCubeUVHeight:V,aoMap:te,lightMap:Pt,bumpMap:Ct,normalMap:gt,displacementMap:f&&ee,emissiveMap:_t,normalMapObjectSpace:gt&&M.normalMapType===_l,normalMapTangentSpace:gt&&M.normalMapType===Ga,metalnessMap:Ut,roughnessMap:ue,anisotropy:ae,anisotropyMap:H,clearcoat:S,clearcoatMap:Mt,clearcoatNormalMap:it,clearcoatRoughnessMap:xt,dispersion:g,iridescence:D,iridescenceMap:vt,iridescenceThicknessMap:et,sheen:G,sheenColorMap:ct,sheenRoughnessMap:At,specularMap:yt,specularColorMap:ot,specularIntensityMap:Dt,transmission:Z,transmissionMap:R,thicknessMap:nt,gradientMap:st,opaque:M.transparent===!1&&M.blending===On&&M.alphaToCoverage===!1,alphaMap:dt,alphaTest:K,alphaHash:q,combine:M.combine,mapUv:zt&&v(M.map.channel),aoMapUv:te&&v(M.aoMap.channel),lightMapUv:Pt&&v(M.lightMap.channel),bumpMapUv:Ct&&v(M.bumpMap.channel),normalMapUv:gt&&v(M.normalMap.channel),displacementMapUv:ee&&v(M.displacementMap.channel),emissiveMapUv:_t&&v(M.emissiveMap.channel),metalnessMapUv:Ut&&v(M.metalnessMap.channel),roughnessMapUv:ue&&v(M.roughnessMap.channel),anisotropyMapUv:H&&v(M.anisotropyMap.channel),clearcoatMapUv:Mt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:it&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(M.sheenRoughnessMap.channel),specularMapUv:yt&&v(M.specularMap.channel),specularColorMapUv:ot&&v(M.specularColorMap.channel),specularIntensityMapUv:Dt&&v(M.specularIntensityMap.channel),transmissionMapUv:R&&v(M.transmissionMap.channel),thicknessMapUv:nt&&v(M.thicknessMap.channel),alphaMapUv:dt&&v(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(gt||ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(zt||dt),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Et,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:zt&&M.map.isVideoTexture===!0&&kt.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:_t&&M.emissiveMap.isVideoTexture===!0&&kt.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Je,flipSided:M.side===be,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function h(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)y.push(I),y.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(w(y,M),T(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function T(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let y=x[M.type],I;if(y){let z=je[y];I=Cl.clone(z.uniforms)}else I=M.uniforms;return I}function A(M,y){let I;for(let z=0,k=u.length;z<k;z++){let W=u[z];if(W.cacheKey===y){I=W,++I.usedTimes;break}}return I===void 0&&(I=new qf(i,y,M,r),u.push(I)),I}function C(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function F(M){c.remove(M)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:b,acquireProgram:A,releaseProgram:C,releaseShaderCache:F,programs:u,dispose:U}}function Jf(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,x,v,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:x,renderOrder:d.renderOrder,z:v,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=x,h.renderOrder=d.renderOrder,h.z=v,h.group=p),t++,h}function o(d,f,m,x,v,p){let h=a(d,f,m,x,v,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function c(d,f,m,x,v,p){let h=a(d,f,m,x,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function l(d,f){e.length>1&&e.sort(d||Kf),n.length>1&&n.sort(f||Zl),s.length>1&&s.sort(f||Zl)}function u(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function jf(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jl,i.set(n,[a])):s>=r.length?(a=new Jl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function tp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function ep(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var np=0;function ip(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sp(i){let t=new tp,e=ep(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new oe,a=new oe;function o(l){let u=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,x=0,v=0,p=0,h=0,w=0,T=0,b=0,A=0,C=0,F=0;l.sort(ip);for(let M=0,y=l.length;M<y;M++){let I=l[M],z=I.color,k=I.intensity,W=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=z.r*k,d+=z.g*k,f+=z.b*k;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(I.sh.coefficients[Q],k);F++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,V=e.get(I);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=Q,m++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(z).multiplyScalar(k),Q.distance=W,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[v]=Q;let tt=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,tt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=tt.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=X,b++}v++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(z).multiplyScalar(k),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=Q,p++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let tt=I.shadow,V=e.get(I);V.shadowIntensity=tt.intensity,V.shadowBias=tt.bias,V.shadowNormalBias=tt.normalBias,V.shadowRadius=tt.radius,V.shadowMapSize=tt.mapSize,V.shadowCameraNear=tt.camera.near,V.shadowCameraFar=tt.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=I.shadow.matrix,T++}n.point[x]=Q,x++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(k),Q.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[h]=Q,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==m||U.pointLength!==x||U.spotLength!==v||U.rectAreaLength!==p||U.hemiLength!==h||U.numDirectionalShadows!==w||U.numPointShadows!==T||U.numSpotShadows!==b||U.numSpotMaps!==A||U.numLightProbes!==F)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+A-C,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=F,U.directionalLength=m,U.pointLength=x,U.spotLength=v,U.rectAreaLength=p,U.hemiLength=h,U.numDirectionalShadows=w,U.numPointShadows=T,U.numSpotShadows=b,U.numSpotMaps=A,U.numLightProbes=F,n.version=np++)}function c(l,u){let d=0,f=0,m=0,x=0,v=0,p=u.matrixWorldInverse;for(let h=0,w=l.length;h<w;h++){let T=l[h];if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(T.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(T.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Kl(i){let t=new sp(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function rp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Kl(i),t.set(s,[o])):r>=a.length?(o=new Kl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ap=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,op=`uniform sampler2D shadow_pass;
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
}`;function lp(i,t,e){let n=new pi,s=new Gt,r=new Gt,a=new se,o=new zs({depthPacking:gl}),c=new Vs,l={},u=e.maxTextureSize,d={[ln]:be,[be]:ln,[Je]:Je},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ap,fragmentShader:op}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let h=this.type;this.render=function(C,F,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(un),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=h!==Ze&&this.type===Ze,W=h===Ze&&this.type!==Ze;for(let X=0,Q=C.length;X<Q;X++){let tt=C[X],V=tt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let rt=V.getFrameExtents();if(s.multiply(rt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,V.mapSize.y=r.y)),V.map===null||k===!0||W===!0){let ut=this.type!==Ze?{minFilter:Ue,magFilter:Ue}:{};V.map!==null&&V.map.dispose(),V.map=new qe(s.x,s.y,ut),V.map.texture.name=tt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let Y=V.getViewportCount();for(let ut=0;ut<Y;ut++){let Et=V.getViewport(ut);a.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),z.viewport(a),V.updateMatrices(tt,ut),n=V.getFrustum(),b(F,U,V.camera,tt,this.type)}V.isPointLightShadow!==!0&&this.type===Ze&&w(V,U),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(M,y,I)};function w(C,F){let U=t.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qe(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(F,null,U,f,v,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(F,null,U,m,v,null)}function T(C,F,U,M){let y=null,I=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=U.isPointLight===!0?c:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let z=y.uuid,k=F.uuid,W=l[z];W===void 0&&(W={},l[z]=W);let X=W[k];X===void 0&&(X=y.clone(),W[k]=X,F.addEventListener("dispose",A)),y=X}if(y.visible=F.visible,y.wireframe=F.wireframe,M===Ze?y.side=F.shadowSide!==null?F.shadowSide:F.side:y.side=F.shadowSide!==null?F.shadowSide:d[F.side],y.alphaMap=F.alphaMap,y.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,y.map=F.map,y.clipShadows=F.clipShadows,y.clippingPlanes=F.clippingPlanes,y.clipIntersection=F.clipIntersection,y.displacementMap=F.displacementMap,y.displacementScale=F.displacementScale,y.displacementBias=F.displacementBias,y.wireframeLinewidth=F.wireframeLinewidth,y.linewidth=F.linewidth,U.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=U}return y}function b(C,F,U,M,y){if(C.visible===!1)return;if(C.layers.test(F.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Ze)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let k=t.update(C),W=C.material;if(Array.isArray(W)){let X=k.groups;for(let Q=0,tt=X.length;Q<tt;Q++){let V=X[Q],rt=W[V.materialIndex];if(rt&&rt.visible){let Y=T(C,rt,M,y);C.onBeforeShadow(i,C,F,U,k,Y,V),i.renderBufferDirect(U,null,k,Y,C,V),C.onAfterShadow(i,C,F,U,k,Y,V)}}}else if(W.visible){let X=T(C,W,M,y);C.onBeforeShadow(i,C,F,U,k,X,null),i.renderBufferDirect(U,null,k,X,C,null),C.onAfterShadow(i,C,F,U,k,X,null)}}let z=C.children;for(let k=0,W=z.length;k<W;k++)b(z[k],F,U,M,y)}function A(C){C.target.removeEventListener("dispose",A);for(let U in l){let M=l[U],y=C.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var cp={[Ks]:js,[tr]:ir,[er]:sr,[Bn]:nr,[js]:Ks,[ir]:tr,[sr]:er,[nr]:Bn};function hp(i,t){function e(){let R=!1,nt=new se,st=null,dt=new se(0,0,0,0);return{setMask:function(K){st!==K&&!R&&(i.colorMask(K,K,K,K),st=K)},setLocked:function(K){R=K},setClear:function(K,q,mt,Ft,Jt){Jt===!0&&(K*=Ft,q*=Ft,mt*=Ft),nt.set(K,q,mt,Ft),dt.equals(nt)===!1&&(i.clearColor(K,q,mt,Ft),dt.copy(nt))},reset:function(){R=!1,st=null,dt.set(-1,0,0,0)}}}function n(){let R=!1,nt=!1,st=null,dt=null,K=null;return{setReversed:function(q){if(nt!==q){let mt=t.get("EXT_clip_control");q?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),nt=q;let Ft=K;K=null,this.setClear(Ft)}},getReversed:function(){return nt},setTest:function(q){q?J(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(q){st!==q&&!R&&(i.depthMask(q),st=q)},setFunc:function(q){if(nt&&(q=cp[q]),dt!==q){switch(q){case Ks:i.depthFunc(i.NEVER);break;case js:i.depthFunc(i.ALWAYS);break;case tr:i.depthFunc(i.LESS);break;case Bn:i.depthFunc(i.LEQUAL);break;case er:i.depthFunc(i.EQUAL);break;case nr:i.depthFunc(i.GEQUAL);break;case ir:i.depthFunc(i.GREATER);break;case sr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=q}},setLocked:function(q){R=q},setClear:function(q){K!==q&&(nt&&(q=1-q),i.clearDepth(q),K=q)},reset:function(){R=!1,st=null,dt=null,K=null,nt=!1}}}function s(){let R=!1,nt=null,st=null,dt=null,K=null,q=null,mt=null,Ft=null,Jt=null;return{setTest:function($t){R||($t?J(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function($t){nt!==$t&&!R&&(i.stencilMask($t),nt=$t)},setFunc:function($t,tn,We){(st!==$t||dt!==tn||K!==We)&&(i.stencilFunc($t,tn,We),st=$t,dt=tn,K=We)},setOp:function($t,tn,We){(q!==$t||mt!==tn||Ft!==We)&&(i.stencilOp($t,tn,We),q=$t,mt=tn,Ft=We)},setLocked:function($t){R=$t},setClear:function($t){Jt!==$t&&(i.clearStencil($t),Jt=$t)},reset:function(){R=!1,nt=null,st=null,dt=null,K=null,q=null,mt=null,Ft=null,Jt=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,m=[],x=null,v=!1,p=null,h=null,w=null,T=null,b=null,A=null,C=null,F=new Vt(0,0,0),U=0,M=!1,y=null,I=null,z=null,k=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,tt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(V)[1]),Q=tt>=1):V.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Q=tt>=2);let rt=null,Y={},ut=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Qt=new se().fromArray(ut),Xt=new se().fromArray(Et);function Wt(R,nt,st,dt){let K=new Uint8Array(4),q=i.createTexture();i.bindTexture(R,q),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<st;mt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(nt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return q}let $={};$[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(Bn),Ct(!1),gt(Ra),J(i.CULL_FACE),te(un);function J(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function ft(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function It(R,nt){return d[R]!==nt?(i.bindFramebuffer(R,nt),d[R]=nt,R===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=nt),R===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function St(R,nt){let st=m,dt=!1;if(R){st=f.get(nt),st===void 0&&(st=[],f.set(nt,st));let K=R.textures;if(st.length!==K.length||st[0]!==i.COLOR_ATTACHMENT0){for(let q=0,mt=K.length;q<mt;q++)st[q]=i.COLOR_ATTACHMENT0+q;st.length=K.length,dt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,dt=!0);dt&&i.drawBuffers(st)}function zt(R){return x!==R?(i.useProgram(R),x=R,!0):!1}let fe={[Sn]:i.FUNC_ADD,[Ho]:i.FUNC_SUBTRACT,[Go]:i.FUNC_REVERSE_SUBTRACT};fe[Qo]=i.MIN,fe[Wo]=i.MAX;let E={[$o]:i.ZERO,[Xo]:i.ONE,[qo]:i.SRC_COLOR,[As]:i.SRC_ALPHA,[tl]:i.SRC_ALPHA_SATURATE,[Ko]:i.DST_COLOR,[Zo]:i.DST_ALPHA,[Yo]:i.ONE_MINUS_SRC_COLOR,[Cs]:i.ONE_MINUS_SRC_ALPHA,[jo]:i.ONE_MINUS_DST_COLOR,[Jo]:i.ONE_MINUS_DST_ALPHA,[el]:i.CONSTANT_COLOR,[nl]:i.ONE_MINUS_CONSTANT_COLOR,[il]:i.CONSTANT_ALPHA,[sl]:i.ONE_MINUS_CONSTANT_ALPHA};function te(R,nt,st,dt,K,q,mt,Ft,Jt,$t){if(R===un){v===!0&&(ft(i.BLEND),v=!1);return}if(v===!1&&(J(i.BLEND),v=!0),R!==ko){if(R!==p||$t!==M){if((h!==Sn||b!==Sn)&&(i.blendEquation(i.FUNC_ADD),h=Sn,b=Sn),$t)switch(R){case On:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFunc(i.ONE,i.ONE);break;case Pa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case La:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case La:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}w=null,T=null,A=null,C=null,F.set(0,0,0),U=0,p=R,M=$t}return}K=K||nt,q=q||st,mt=mt||dt,(nt!==h||K!==b)&&(i.blendEquationSeparate(fe[nt],fe[K]),h=nt,b=K),(st!==w||dt!==T||q!==A||mt!==C)&&(i.blendFuncSeparate(E[st],E[dt],E[q],E[mt]),w=st,T=dt,A=q,C=mt),(Ft.equals(F)===!1||Jt!==U)&&(i.blendColor(Ft.r,Ft.g,Ft.b,Jt),F.copy(Ft),U=Jt),p=R,M=!1}function Pt(R,nt){R.side===Je?ft(i.CULL_FACE):J(i.CULL_FACE);let st=R.side===be;nt&&(st=!st),Ct(st),R.blending===On&&R.transparent===!1?te(un):te(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let dt=R.stencilWrite;o.setTest(dt),dt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),_t(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(R){y!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),y=R)}function gt(R){R!==zo?(J(i.CULL_FACE),R!==I&&(R===Ra?i.cullFace(i.BACK):R===Vo?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),I=R}function ee(R){R!==z&&(Q&&i.lineWidth(R),z=R)}function _t(R,nt,st){R?(J(i.POLYGON_OFFSET_FILL),(k!==nt||W!==st)&&(i.polygonOffset(nt,st),k=nt,W=st)):ft(i.POLYGON_OFFSET_FILL)}function Ut(R){R?J(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function ue(R){R===void 0&&(R=i.TEXTURE0+X-1),rt!==R&&(i.activeTexture(R),rt=R)}function ae(R,nt,st){st===void 0&&(rt===null?st=i.TEXTURE0+X-1:st=rt);let dt=Y[st];dt===void 0&&(dt={type:void 0,texture:void 0},Y[st]=dt),(dt.type!==R||dt.texture!==nt)&&(rt!==st&&(i.activeTexture(st),rt=st),i.bindTexture(R,nt||$[R]),dt.type=R,dt.texture=nt)}function S(){let R=Y[rt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function D(){try{i.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function G(){try{i.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{i.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function it(){try{i.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xt(){try{i.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function vt(){try{i.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function et(){try{i.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ct(R){Qt.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Qt.copy(R))}function At(R){Xt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Xt.copy(R))}function yt(R,nt){let st=l.get(nt);st===void 0&&(st=new WeakMap,l.set(nt,st));let dt=st.get(R);dt===void 0&&(dt=i.getUniformBlockIndex(nt,R.name),st.set(R,dt))}function ot(R,nt){let dt=l.get(nt).get(R);c.get(nt)!==dt&&(i.uniformBlockBinding(nt,dt,R.__bindingPointIndex),c.set(nt,dt))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,Y={},d={},f=new WeakMap,m=[],x=null,v=!1,p=null,h=null,w=null,T=null,b=null,A=null,C=null,F=new Vt(0,0,0),U=0,M=!1,y=null,I=null,z=null,k=null,W=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ft,bindFramebuffer:It,drawBuffers:St,useProgram:zt,setBlending:te,setMaterial:Pt,setFlipSided:Ct,setCullFace:gt,setLineWidth:ee,setPolygonOffset:_t,setScissorTest:Ut,activeTexture:ue,bindTexture:ae,unbindTexture:S,compressedTexImage2D:g,compressedTexImage3D:D,texImage2D:vt,texImage3D:et,updateUBOMapping:yt,uniformBlockBinding:ot,texStorage2D:it,texStorage3D:xt,texSubImage2D:G,texSubImage3D:Z,compressedTexSubImage2D:H,compressedTexSubImage3D:Mt,scissor:ct,viewport:At,reset:Dt}}function up(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,g){return m?new OffscreenCanvas(S,g):Li("canvas")}function v(S,g,D){let G=1,Z=ae(S);if((Z.width>D||Z.height>D)&&(G=D/Math.max(Z.width,Z.height)),G<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let H=Math.floor(G*Z.width),Mt=Math.floor(G*Z.height);d===void 0&&(d=x(H,Mt));let it=g?x(H,Mt):d;return it.width=H,it.height=Mt,it.getContext("2d").drawImage(S,0,0,H,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+H+"x"+Mt+")."),it}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function p(S){return S.generateMipmaps}function h(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,g,D,G,Z=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let H=g;if(g===i.RED&&(D===i.FLOAT&&(H=i.R32F),D===i.HALF_FLOAT&&(H=i.R16F),D===i.UNSIGNED_BYTE&&(H=i.R8)),g===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.R8UI),D===i.UNSIGNED_SHORT&&(H=i.R16UI),D===i.UNSIGNED_INT&&(H=i.R32UI),D===i.BYTE&&(H=i.R8I),D===i.SHORT&&(H=i.R16I),D===i.INT&&(H=i.R32I)),g===i.RG&&(D===i.FLOAT&&(H=i.RG32F),D===i.HALF_FLOAT&&(H=i.RG16F),D===i.UNSIGNED_BYTE&&(H=i.RG8)),g===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RG8UI),D===i.UNSIGNED_SHORT&&(H=i.RG16UI),D===i.UNSIGNED_INT&&(H=i.RG32UI),D===i.BYTE&&(H=i.RG8I),D===i.SHORT&&(H=i.RG16I),D===i.INT&&(H=i.RG32I)),g===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGB8UI),D===i.UNSIGNED_SHORT&&(H=i.RGB16UI),D===i.UNSIGNED_INT&&(H=i.RGB32UI),D===i.BYTE&&(H=i.RGB8I),D===i.SHORT&&(H=i.RGB16I),D===i.INT&&(H=i.RGB32I)),g===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),D===i.UNSIGNED_INT&&(H=i.RGBA32UI),D===i.BYTE&&(H=i.RGBA8I),D===i.SHORT&&(H=i.RGBA16I),D===i.INT&&(H=i.RGBA32I)),g===i.RGB&&(D===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),g===i.RGBA){let Mt=Z?Fi:kt.getTransfer(G);D===i.FLOAT&&(H=i.RGBA32F),D===i.HALF_FLOAT&&(H=i.RGBA16F),D===i.UNSIGNED_BYTE&&(H=Mt===qt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function b(S,g){let D;return S?g===null||g===Cn||g===xi?D=i.DEPTH24_STENCIL8:g===Ke?D=i.DEPTH32F_STENCIL8:g===gi&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Cn||g===xi?D=i.DEPTH_COMPONENT24:g===Ke?D=i.DEPTH_COMPONENT32F:g===gi&&(D=i.DEPTH_COMPONENT16),D}function A(S,g){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ue&&S.minFilter!==ke?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function C(S){let g=S.target;g.removeEventListener("dispose",C),U(g),g.isVideoTexture&&u.delete(g)}function F(S){let g=S.target;g.removeEventListener("dispose",F),y(g)}function U(S){let g=n.get(S);if(g.__webglInit===void 0)return;let D=S.source,G=f.get(D);if(G){let Z=G[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(S),Object.keys(G).length===0&&f.delete(D)}n.remove(S)}function M(S){let g=n.get(S);i.deleteTexture(g.__webglTexture);let D=S.source,G=f.get(D);delete G[g.__cacheKey],a.memory.textures--}function y(S){let g=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(g.__webglFramebuffer[G]))for(let Z=0;Z<g.__webglFramebuffer[G].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[G][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[G]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[G])}else{if(Array.isArray(g.__webglFramebuffer))for(let G=0;G<g.__webglFramebuffer.length;G++)i.deleteFramebuffer(g.__webglFramebuffer[G]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let G=0;G<g.__webglColorRenderbuffer.length;G++)g.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[G]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let D=S.textures;for(let G=0,Z=D.length;G<Z;G++){let H=n.get(D[G]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(D[G])}n.remove(S)}let I=0;function z(){I=0}function k(){let S=I;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),I+=1,S}function W(S){let g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function X(S,g){let D=n.get(S);if(S.isVideoTexture&&Ut(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&D.__version!==S.version){let G=S.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(D,S,g);return}}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+g)}function Q(S,g){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){$(D,S,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+g)}function tt(S,g){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){$(D,S,g);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+g)}function V(S,g){let D=n.get(S);if(S.version>0&&D.__version!==S.version){J(D,S,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+g)}let rt={[Rs]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Is]:i.MIRRORED_REPEAT},Y={[Ue]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[lr]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},ut={[xl]:i.NEVER,[Tl]:i.ALWAYS,[vl]:i.LESS,[Qa]:i.LEQUAL,[yl]:i.EQUAL,[bl]:i.GEQUAL,[Ml]:i.GREATER,[Sl]:i.NOTEQUAL};function Et(S,g){if(g.type===Ke&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===ke||g.magFilter===lr||g.magFilter===Ji||g.magFilter===An||g.minFilter===ke||g.minFilter===lr||g.minFilter===Ji||g.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,rt[g.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[g.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[g.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Y[g.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Y[g.minFilter]),g.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ue||g.minFilter!==Ji&&g.minFilter!==An||g.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Qt(S,g){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",C));let G=g.source,Z=f.get(G);Z===void 0&&(Z={},f.set(G,Z));let H=W(g);if(H!==S.__cacheKey){Z[H]===void 0&&(Z[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),Z[H].usedTimes++;let Mt=Z[S.__cacheKey];Mt!==void 0&&(Z[S.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(g)),S.__cacheKey=H,S.__webglTexture=Z[H].texture}return D}function Xt(S,g,D){return Math.floor(Math.floor(S/D)/g)}function Wt(S,g,D,G){let H=S.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,D,G,g.data);else{H.sort((et,ct)=>et.start-ct.start);let Mt=0;for(let et=1;et<H.length;et++){let ct=H[Mt],At=H[et],yt=ct.start+ct.count,ot=Xt(At.start,g.width,4),Dt=Xt(ct.start,g.width,4);At.start<=yt+1&&ot===Dt&&Xt(At.start+At.count-1,g.width,4)===ot?ct.count=Math.max(ct.count,At.start+At.count-ct.start):(++Mt,H[Mt]=At)}H.length=Mt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let et=0,ct=H.length;et<ct;et++){let At=H[et],yt=Math.floor(At.start/4),ot=Math.ceil(At.count/4),Dt=yt%g.width,R=Math.floor(yt/g.width),nt=ot,st=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,R),e.texSubImage2D(i.TEXTURE_2D,0,Dt,R,nt,st,D,G,g.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function $(S,g,D){let G=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(G=i.TEXTURE_3D);let Z=Qt(S,g),H=g.source;e.bindTexture(G,S.__webglTexture,i.TEXTURE0+D);let Mt=n.get(H);if(H.version!==Mt.__version||Z===!0){e.activeTexture(i.TEXTURE0+D);let it=kt.getPrimaries(kt.workingColorSpace),xt=g.colorSpace===fn?null:kt.getPrimaries(g.colorSpace),vt=g.colorSpace===fn||it===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let et=v(g.image,!1,s.maxTextureSize);et=ue(g,et);let ct=r.convert(g.format,g.colorSpace),At=r.convert(g.type),yt=T(g.internalFormat,ct,At,g.colorSpace,g.isVideoTexture);Et(G,g);let ot,Dt=g.mipmaps,R=g.isVideoTexture!==!0,nt=Mt.__version===void 0||Z===!0,st=H.dataReady,dt=A(g,et);if(g.isDepthTexture)yt=b(g.format===vi,g.type),nt&&(R?e.texStorage2D(i.TEXTURE_2D,1,yt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,yt,et.width,et.height,0,ct,At,null));else if(g.isDataTexture)if(Dt.length>0){R&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,yt,Dt[0].width,Dt[0].height);for(let K=0,q=Dt.length;K<q;K++)ot=Dt[K],R?st&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,ct,At,ot.data):e.texImage2D(i.TEXTURE_2D,K,yt,ot.width,ot.height,0,ct,At,ot.data);g.generateMipmaps=!1}else R?(nt&&e.texStorage2D(i.TEXTURE_2D,dt,yt,et.width,et.height),st&&Wt(g,et,ct,At)):e.texImage2D(i.TEXTURE_2D,0,yt,et.width,et.height,0,ct,At,et.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){R&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,yt,Dt[0].width,Dt[0].height,et.depth);for(let K=0,q=Dt.length;K<q;K++)if(ot=Dt[K],g.format!==Ne)if(ct!==null)if(R){if(st)if(g.layerUpdates.size>0){let mt=Za(ot.width,ot.height,g.format,g.type);for(let Ft of g.layerUpdates){let Jt=ot.data.subarray(Ft*mt/ot.data.BYTES_PER_ELEMENT,(Ft+1)*mt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Ft,ot.width,ot.height,1,ct,Jt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ot.width,ot.height,et.depth,ct,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,yt,ot.width,ot.height,et.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?st&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,ot.width,ot.height,et.depth,ct,At,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,yt,ot.width,ot.height,et.depth,0,ct,At,ot.data)}else{R&&nt&&e.texStorage2D(i.TEXTURE_2D,dt,yt,Dt[0].width,Dt[0].height);for(let K=0,q=Dt.length;K<q;K++)ot=Dt[K],g.format!==Ne?ct!==null?R?st&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,ct,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,K,yt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?st&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ot.width,ot.height,ct,At,ot.data):e.texImage2D(i.TEXTURE_2D,K,yt,ot.width,ot.height,0,ct,At,ot.data)}else if(g.isDataArrayTexture)if(R){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,yt,et.width,et.height,et.depth),st)if(g.layerUpdates.size>0){let K=Za(et.width,et.height,g.format,g.type);for(let q of g.layerUpdates){let mt=et.data.subarray(q*K/et.data.BYTES_PER_ELEMENT,(q+1)*K/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,et.width,et.height,1,ct,At,mt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ct,At,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,et.width,et.height,et.depth,0,ct,At,et.data);else if(g.isData3DTexture)R?(nt&&e.texStorage3D(i.TEXTURE_3D,dt,yt,et.width,et.height,et.depth),st&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ct,At,et.data)):e.texImage3D(i.TEXTURE_3D,0,yt,et.width,et.height,et.depth,0,ct,At,et.data);else if(g.isFramebufferTexture){if(nt)if(R)e.texStorage2D(i.TEXTURE_2D,dt,yt,et.width,et.height);else{let K=et.width,q=et.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,yt,K,q,0,ct,At,null),K>>=1,q>>=1}}else if(Dt.length>0){if(R&&nt){let K=ae(Dt[0]);e.texStorage2D(i.TEXTURE_2D,dt,yt,K.width,K.height)}for(let K=0,q=Dt.length;K<q;K++)ot=Dt[K],R?st&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,ct,At,ot):e.texImage2D(i.TEXTURE_2D,K,yt,ct,At,ot);g.generateMipmaps=!1}else if(R){if(nt){let K=ae(et);e.texStorage2D(i.TEXTURE_2D,dt,yt,K.width,K.height)}st&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,At,et)}else e.texImage2D(i.TEXTURE_2D,0,yt,ct,At,et);p(g)&&h(G),Mt.__version=H.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function J(S,g,D){if(g.image.length!==6)return;let G=Qt(S,g),Z=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let H=n.get(Z);if(Z.version!==H.__version||G===!0){e.activeTexture(i.TEXTURE0+D);let Mt=kt.getPrimaries(kt.workingColorSpace),it=g.colorSpace===fn?null:kt.getPrimaries(g.colorSpace),xt=g.colorSpace===fn||Mt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let vt=g.isCompressedTexture||g.image[0].isCompressedTexture,et=g.image[0]&&g.image[0].isDataTexture,ct=[];for(let q=0;q<6;q++)!vt&&!et?ct[q]=v(g.image[q],!0,s.maxCubemapSize):ct[q]=et?g.image[q].image:g.image[q],ct[q]=ue(g,ct[q]);let At=ct[0],yt=r.convert(g.format,g.colorSpace),ot=r.convert(g.type),Dt=T(g.internalFormat,yt,ot,g.colorSpace),R=g.isVideoTexture!==!0,nt=H.__version===void 0||G===!0,st=Z.dataReady,dt=A(g,At);Et(i.TEXTURE_CUBE_MAP,g);let K;if(vt){R&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Dt,At.width,At.height);for(let q=0;q<6;q++){K=ct[q].mipmaps;for(let mt=0;mt<K.length;mt++){let Ft=K[mt];g.format!==Ne?yt!==null?R?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,Ft.width,Ft.height,yt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Dt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,Ft.width,Ft.height,yt,ot,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Dt,Ft.width,Ft.height,0,yt,ot,Ft.data)}}}else{if(K=g.mipmaps,R&&nt){K.length>0&&dt++;let q=ae(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Dt,q.width,q.height)}for(let q=0;q<6;q++)if(et){R?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ct[q].width,ct[q].height,yt,ot,ct[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Dt,ct[q].width,ct[q].height,0,yt,ot,ct[q].data);for(let mt=0;mt<K.length;mt++){let Jt=K[mt].image[q].image;R?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,Jt.width,Jt.height,yt,ot,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Dt,Jt.width,Jt.height,0,yt,ot,Jt.data)}}else{R?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,yt,ot,ct[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Dt,yt,ot,ct[q]);for(let mt=0;mt<K.length;mt++){let Ft=K[mt];R?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,yt,ot,Ft.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Dt,yt,ot,Ft.image[q])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),H.__version=Z.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function ft(S,g,D,G,Z,H){let Mt=r.convert(D.format,D.colorSpace),it=r.convert(D.type),xt=T(D.internalFormat,Mt,it,D.colorSpace),vt=n.get(g),et=n.get(D);if(et.__renderTarget=g,!vt.__hasExternalTextures){let ct=Math.max(1,g.width>>H),At=Math.max(1,g.height>>H);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,H,xt,ct,At,g.depth,0,Mt,it,null):e.texImage2D(Z,H,xt,ct,At,0,Mt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,Z,et.__webglTexture,0,ee(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,Z,et.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(S,g,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),g.depthBuffer){let G=g.depthTexture,Z=G&&G.isDepthTexture?G.type:null,H=b(g.stencilBuffer,Z),Mt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=ee(g);_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,H,g.width,g.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,H,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,H,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,S)}else{let G=g.textures;for(let Z=0;Z<G.length;Z++){let H=G[Z],Mt=r.convert(H.format,H.colorSpace),it=r.convert(H.type),xt=T(H.internalFormat,Mt,it,H.colorSpace),vt=ee(g);D&&_t(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,xt,g.width,g.height):_t(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,xt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,xt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(S,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(g.depthTexture);G.__renderTarget=g,(!G.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),X(g.depthTexture,0);let Z=G.__webglTexture,H=ee(g);if(g.depthTexture.format===li)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(g.depthTexture.format===vi)_t(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function zt(S){let g=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){let G=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),G){let Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,G.removeEventListener("dispose",Z)};G.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=G}if(S.depthTexture&&!g.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let G=S.texture.mipmaps;G&&G.length>0?St(g.__webglFramebuffer[0],S):St(g.__webglFramebuffer,S)}else if(D){g.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[G]),g.__webglDepthbuffer[G]===void 0)g.__webglDepthbuffer[G]=i.createRenderbuffer(),It(g.__webglDepthbuffer[G],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=g.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,H)}}else{let G=S.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),It(g.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(S,g,D){let G=n.get(S);g!==void 0&&ft(G.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&zt(S)}function E(S){let g=S.texture,D=n.get(S),G=n.get(g);S.addEventListener("dispose",F);let Z=S.textures,H=S.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=g.version,a.memory.textures++),H){D.__webglFramebuffer=[];for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer[it]=[];for(let xt=0;xt<g.mipmaps.length;xt++)D.__webglFramebuffer[it][xt]=i.createFramebuffer()}else D.__webglFramebuffer[it]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){D.__webglFramebuffer=[];for(let it=0;it<g.mipmaps.length;it++)D.__webglFramebuffer[it]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let it=0,xt=Z.length;it<xt;it++){let vt=n.get(Z[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&_t(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let it=0;it<Z.length;it++){let xt=Z[it];D.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[it]);let vt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),ct=T(xt.internalFormat,vt,et,xt.colorSpace,S.isXRRenderTarget===!0),At=ee(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,D.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),It(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Et(i.TEXTURE_CUBE_MAP,g);for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)ft(D.__webglFramebuffer[it][xt],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,xt);else ft(D.__webglFramebuffer[it],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);p(g)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let it=0,xt=Z.length;it<xt;it++){let vt=Z[it],et=n.get(vt),ct=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ct=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,et.__webglTexture),Et(ct,vt),ft(D.__webglFramebuffer,S,vt,i.COLOR_ATTACHMENT0+it,ct,0),p(vt)&&h(ct)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(it=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,G.__webglTexture),Et(it,g),g.mipmaps&&g.mipmaps.length>0)for(let xt=0;xt<g.mipmaps.length;xt++)ft(D.__webglFramebuffer[xt],S,g,i.COLOR_ATTACHMENT0,it,xt);else ft(D.__webglFramebuffer,S,g,i.COLOR_ATTACHMENT0,it,0);p(g)&&h(it),e.unbindTexture()}S.depthBuffer&&zt(S)}function te(S){let g=S.textures;for(let D=0,G=g.length;D<G;D++){let Z=g[D];if(p(Z)){let H=w(S),Mt=n.get(Z).__webglTexture;e.bindTexture(H,Mt),h(H),e.unbindTexture()}}}let Pt=[],Ct=[];function gt(S){if(S.samples>0){if(_t(S)===!1){let g=S.textures,D=S.width,G=S.height,Z=i.COLOR_BUFFER_BIT,H=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(S),it=g.length>1;if(it)for(let vt=0;vt<g.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let xt=S.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<g.length;vt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let et=n.get(g[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,D,G,0,0,D,G,Z,i.NEAREST),c===!0&&(Pt.length=0,Ct.length=0,Pt.push(i.COLOR_ATTACHMENT0+vt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Pt.push(H),Ct.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<g.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let et=n.get(g[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let g=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ee(S){return Math.min(s.maxSamples,S.samples)}function _t(S){let g=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ut(S){let g=a.render.frame;u.get(S)!==g&&(u.set(S,g),S.update())}function ue(S,g){let D=S.colorSpace,G=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==zn&&D!==fn&&(kt.getTransfer(D)===qt?(G!==Ne||Z!==Qe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),g}function ae(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=X,this.setTexture2DArray=Q,this.setTexture3D=tt,this.setTextureCube=V,this.rebindTextures=fe,this.setupRenderTarget=E,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=_t}function dp(i,t){function e(n,s=fn){let r,a=kt.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===hr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ur)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ba)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ua)return i.BYTE;if(n===Na)return i.SHORT;if(n===gi)return i.UNSIGNED_SHORT;if(n===cr)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===za)return i.ALPHA;if(n===Va)return i.RGB;if(n===Ne)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===dr)return i.RED_INTEGER;if(n===Ha)return i.RG;if(n===fr)return i.RG_INTEGER;if(n===pr)return i.RGBA_INTEGER;if(n===Ki||n===ji||n===ts||n===es)if(a===qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ki)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ki)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mr||n===gr||n===_r||n===xr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_r)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vr||n===yr||n===Mr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vr||n===yr)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sr||n===br||n===Tr||n===Er||n===wr||n===Ar||n===Cr||n===Rr||n===Ir||n===Fr||n===Pr||n===Lr||n===Dr||n===Ur)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===br)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Er)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ar)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dr)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ur)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Or||n===Br)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Or)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Br)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zr||n===Vr||n===kr||n===Hr)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pp=`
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

}`,co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gi(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:fp,fragmentShader:pp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ho=class extends cn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,x=null,v=typeof XRWebGLBinding!="undefined",p=new co,h={},w=e.getContextAttributes(),T=null,b=null,A=[],C=[],F=new Gt,U=null,M=new ge;M.viewport=new se;let y=new ge;y.viewport=new se;let I=[M,y],z=new Zs,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=A[$];return J===void 0&&(J=new fi,A[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=A[$];return J===void 0&&(J=new fi,A[$]=J),J.getGripSpace()},this.getHand=function($){let J=A[$];return J===void 0&&(J=new fi,A[$]=J),J.getHandSpace()};function X($){let J=C.indexOf($.inputSource);if(J===-1)return;let ft=A[J];ft!==void 0&&(ft.update($.inputSource,$.frame,l||a),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",tt);for(let $=0;$<A.length;$++){let J=C[$];J!==null&&(C[$]=null,A[$].disconnect(J))}k=null,W=null,p.reset();for(let $ in h)delete h[$];t.setRenderTarget(T),m=null,f=null,d=null,s=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",tt),w.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,It=null,St=null;w.depth&&(St=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=w.stencil?vi:li,It=w.stencil?xi:Cn);let zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new qe(f.textureWidth,f.textureHeight,{format:Ne,type:Qe,depthTexture:new Hi(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ft={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new qe(m.framebufferWidth,m.framebufferHeight,{format:Ne,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt($){for(let J=0;J<$.removed.length;J++){let ft=$.removed[J],It=C.indexOf(ft);It>=0&&(C[It]=null,A[It].disconnect(ft))}for(let J=0;J<$.added.length;J++){let ft=$.added[J],It=C.indexOf(ft);if(It===-1){for(let zt=0;zt<A.length;zt++)if(zt>=C.length){C.push(ft),It=zt;break}else if(C[zt]===null){C[zt]=ft,It=zt;break}if(It===-1)break}let St=A[It];St&&St.connect(ft)}}let V=new N,rt=new N;function Y($,J,ft){V.setFromMatrixPosition(J.matrixWorld),rt.setFromMatrixPosition(ft.matrixWorld);let It=V.distanceTo(rt),St=J.projectionMatrix.elements,zt=ft.projectionMatrix.elements,fe=St[14]/(St[10]-1),E=St[14]/(St[10]+1),te=(St[9]+1)/St[5],Pt=(St[9]-1)/St[5],Ct=(St[8]-1)/St[0],gt=(zt[8]+1)/zt[0],ee=fe*Ct,_t=fe*gt,Ut=It/(-Ct+gt),ue=Ut*-Ct;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(Ut),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),St[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ae=fe+Ut,S=E+Ut,g=ee-ue,D=_t+(It-ue),G=te*E/S*ae,Z=Pt*E/S*ae;$.projectionMatrix.makePerspective(g,D,G,Z,ae,S),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let J=$.near,ft=$.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(ft=p.depthFar)),z.near=y.near=M.near=J,z.far=y.far=M.far=ft,(k!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,W=z.far),z.layers.mask=$.layers.mask|6,M.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;let It=$.parent,St=z.cameras;ut(z,It);for(let zt=0;zt<St.length;zt++)ut(St[zt],It);St.length===2?Y(z,M,y):z.projectionMatrix.copy(M.projectionMatrix),Et($,z,It)};function Et($,J,ft){ft===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ps*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function($){return h[$]};let Qt=null;function Xt($,J){if(u=J.getViewerPose(l||a),x=J,u!==null){let ft=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let It=!1;ft.length!==z.cameras.length&&(z.cameras.length=0,It=!0);for(let E=0;E<ft.length;E++){let te=ft[E],Pt=null;if(m!==null)Pt=m.getViewport(te);else{let gt=d.getViewSubImage(f,te);Pt=gt.viewport,E===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let Ct=I[E];Ct===void 0&&(Ct=new ge,Ct.layers.enable(E),Ct.viewport=new se,I[E]=Ct),Ct.matrix.fromArray(te.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(te.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),E===0&&(z.matrix.copy(Ct.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),It===!0&&z.cameras.push(Ct)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let E=d.getDepthInformation(ft[0]);E&&E.isValid&&E.texture&&p.init(E,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let E=0;E<ft.length;E++){let te=ft[E].camera;if(te){let Pt=h[te];Pt||(Pt=new Gi,h[te]=Pt);let Ct=d.getCameraImage(te);Pt.sourceTexture=Ct}}}}for(let ft=0;ft<A.length;ft++){let It=C[ft],St=A[ft];It!==null&&St!==void 0&&St.update(It,J,l||a)}Qt&&Qt($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let Wt=new jl;Wt.setAnimationLoop(Xt),this.setAnimationLoop=function($){Qt=$},this.dispose=function(){}}},Wn=new He,mp=new oe;function gp(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Xa(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,w,T,b){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,b)):h.isMeshMatcapMaterial?(r(p,h),x(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,w,T):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===be&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===be&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let w=t.get(h),T=w.envMap,b=w.envMapRotation;T&&(p.envMap.value=T,Wn.copy(b),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),p.envMapRotation.value.setFromMatrix4(mp.makeRotationFromEuler(Wn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,w,T){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=T*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===be&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let w=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _p(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let b=T.program;n.uniformBlockBinding(w,b)}function l(w,T){let b=s[w.id];b===void 0&&(x(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(w,A);let C=t.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function u(w){let T=d();w.__bindingPointIndex=T;let b=i.createBuffer(),A=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let T=s[w.id],b=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let C=0,F=b.length;C<F;C++){let U=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,y=U.length;M<y;M++){let I=U[M];if(m(I,C,M,A)===!0){let z=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],W=0;for(let X=0;X<k.length;X++){let Q=k[X],tt=v(Q);typeof Q=="number"||typeof Q=="boolean"?(I.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,z+W,I.__data)):Q.isMatrix3?(I.__data[0]=Q.elements[0],I.__data[1]=Q.elements[1],I.__data[2]=Q.elements[2],I.__data[3]=0,I.__data[4]=Q.elements[3],I.__data[5]=Q.elements[4],I.__data[6]=Q.elements[5],I.__data[7]=0,I.__data[8]=Q.elements[6],I.__data[9]=Q.elements[7],I.__data[10]=Q.elements[8],I.__data[11]=0):(Q.toArray(I.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,T,b,A){let C=w.value,F=T+"_"+b;if(A[F]===void 0)return typeof C=="number"||typeof C=="boolean"?A[F]=C:A[F]=C.clone(),!0;{let U=A[F];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return A[F]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function x(w){let T=w.uniforms,b=0,A=16;for(let F=0,U=T.length;F<U;F++){let M=Array.isArray(T[F])?T[F]:[T[F]];for(let y=0,I=M.length;y<I;y++){let z=M[y],k=Array.isArray(z.value)?z.value:[z.value];for(let W=0,X=k.length;W<X;W++){let Q=k[W],tt=v(Q),V=b%A,rt=V%tt.boundary,Y=V+rt;b+=rt,Y!==0&&A-Y<tt.storage&&(b+=A-Y),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=tt.storage}}}let C=b%A;return C>0&&(b+=A-C),w.__size=b,w.__cache={},this}function v(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function p(w){let T=w.target;T.removeEventListener("dispose",p);let b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}var Xr=class{constructor(t={}){let{canvas:e=El(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,w=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=ye;let C=0,F=0,U=null,M=-1,y=null,I=new se,z=new se,k=null,W=new Vt(0),X=0,Q=e.width,tt=e.height,V=1,rt=null,Y=null,ut=new se(0,0,Q,tt),Et=new se(0,0,Q,tt),Qt=!1,Xt=new pi,Wt=!1,$=!1,J=new oe,ft=new N,It=new se,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function fe(){return U===null?V:1}let E=n;function te(_,P){return e.getContext(_,P)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",K,!1),E===null){let P="webgl2";if(E=te(P,_),E===null)throw te(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Pt,Ct,gt,ee,_t,Ut,ue,ae,S,g,D,G,Z,H,Mt,it,xt,vt,et,ct,At,yt,ot,Dt;function R(){Pt=new Dd(E),Pt.init(),yt=new dp(E,Pt),Ct=new Ad(E,Pt,t,yt),gt=new hp(E,Pt),Ct.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),ee=new Od(E),_t=new Jf,Ut=new up(E,Pt,gt,_t,Ct,yt,ee),ue=new Rd(b),ae=new Ld(b),S=new Gc(E),ot=new Ed(E,S),g=new Ud(E,S,ee,ot),D=new zd(E,g,S,ee),et=new Bd(E,Ct,Ut),it=new Cd(_t),G=new Zf(b,ue,ae,Pt,Ct,ot,it),Z=new gp(b,_t),H=new jf,Mt=new rp(Pt),vt=new Td(b,ue,ae,gt,D,m,c),xt=new lp(b,D,Ct),Dt=new _p(E,ee,Ct,gt),ct=new wd(E,Pt,ee),At=new Nd(E,Pt,ee),ee.programs=G.programs,b.capabilities=Ct,b.extensions=Pt,b.properties=_t,b.renderLists=H,b.shadowMap=xt,b.state=gt,b.info=ee}R();let nt=new ho(b,E);this.xr=nt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let _=Pt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Pt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(_){_!==void 0&&(V=_,this.setSize(Q,tt,!1))},this.getSize=function(_){return _.set(Q,tt)},this.setSize=function(_,P,O=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=_,tt=P,e.width=Math.floor(_*V),e.height=Math.floor(P*V),O===!0&&(e.style.width=_+"px",e.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(Q*V,tt*V).floor()},this.setDrawingBufferSize=function(_,P,O){Q=_,tt=P,V=O,e.width=Math.floor(_*O),e.height=Math.floor(P*O),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(I)},this.getViewport=function(_){return _.copy(ut)},this.setViewport=function(_,P,O,B){_.isVector4?ut.set(_.x,_.y,_.z,_.w):ut.set(_,P,O,B),gt.viewport(I.copy(ut).multiplyScalar(V).round())},this.getScissor=function(_){return _.copy(Et)},this.setScissor=function(_,P,O,B){_.isVector4?Et.set(_.x,_.y,_.z,_.w):Et.set(_,P,O,B),gt.scissor(z.copy(Et).multiplyScalar(V).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(_){gt.setScissorTest(Qt=_)},this.setOpaqueSort=function(_){rt=_},this.setTransparentSort=function(_){Y=_},this.getClearColor=function(_){return _.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(_=!0,P=!0,O=!0){let B=0;if(_){let L=!1;if(U!==null){let j=U.texture.format;L=j===pr||j===fr||j===dr}if(L){let j=U.texture.type,lt=j===Qe||j===Cn||j===gi||j===xi||j===hr||j===ur,pt=vt.getClearColor(),ht=vt.getClearAlpha(),wt=pt.r,Rt=pt.g,bt=pt.b;lt?(x[0]=wt,x[1]=Rt,x[2]=bt,x[3]=ht,E.clearBufferuiv(E.COLOR,0,x)):(v[0]=wt,v[1]=Rt,v[2]=bt,v[3]=ht,E.clearBufferiv(E.COLOR,0,v))}else B|=E.COLOR_BUFFER_BIT}P&&(B|=E.DEPTH_BUFFER_BIT),O&&(B|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),vt.dispose(),H.dispose(),Mt.dispose(),_t.dispose(),ue.dispose(),ae.dispose(),D.dispose(),ot.dispose(),Dt.dispose(),G.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",We),nt.removeEventListener("sessionend",po),Rn.stop()};function st(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let _=ee.autoReset,P=xt.enabled,O=xt.autoUpdate,B=xt.needsUpdate,L=xt.type;R(),ee.autoReset=_,xt.enabled=P,xt.autoUpdate=O,xt.needsUpdate=B,xt.type=L}function K(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function q(_){let P=_.target;P.removeEventListener("dispose",q),mt(P)}function mt(_){Ft(_),_t.remove(_)}function Ft(_){let P=_t.get(_).programs;P!==void 0&&(P.forEach(function(O){G.releaseProgram(O)}),_.isShaderMaterial&&G.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,O,B,L,j){P===null&&(P=St);let lt=L.isMesh&&L.matrixWorld.determinant()<0,pt=sc(_,P,O,B,L);gt.setMaterial(B,lt);let ht=O.index,wt=1;if(B.wireframe===!0){if(ht=g.getWireframeAttribute(O),ht===void 0)return;wt=2}let Rt=O.drawRange,bt=O.attributes.position,Ot=Rt.start*wt,Yt=(Rt.start+Rt.count)*wt;j!==null&&(Ot=Math.max(Ot,j.start*wt),Yt=Math.min(Yt,(j.start+j.count)*wt)),ht!==null?(Ot=Math.max(Ot,0),Yt=Math.min(Yt,ht.count)):bt!=null&&(Ot=Math.max(Ot,0),Yt=Math.min(Yt,bt.count));let re=Yt-Ot;if(re<0||re===1/0)return;ot.setup(L,B,pt,O,ht);let Kt,Zt=ct;if(ht!==null&&(Kt=S.get(ht),Zt=At,Zt.setIndex(Kt)),L.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*fe()),Zt.setMode(E.LINES)):Zt.setMode(E.TRIANGLES);else if(L.isLine){let Tt=B.linewidth;Tt===void 0&&(Tt=1),gt.setLineWidth(Tt*fe()),L.isLineSegments?Zt.setMode(E.LINES):L.isLineLoop?Zt.setMode(E.LINE_LOOP):Zt.setMode(E.LINE_STRIP)}else L.isPoints?Zt.setMode(E.POINTS):L.isSprite&&Zt.setMode(E.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Tt=L._multiDrawStarts,ne=L._multiDrawCounts,Ht=L._multiDrawCount,Ae=ht?S.get(ht).bytesPerElement:1,qn=_t.get(B).currentProgram.getUniforms();for(let Ce=0;Ce<Ht;Ce++)qn.setValue(E,"_gl_DrawID",Ce),Zt.render(Tt[Ce]/Ae,ne[Ce])}else if(L.isInstancedMesh)Zt.renderInstances(Ot,re,L.count);else if(O.isInstancedBufferGeometry){let Tt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ne=Math.min(O.instanceCount,Tt);Zt.renderInstances(Ot,re,ne)}else Zt.render(Ot,re)};function Jt(_,P,O){_.transparent===!0&&_.side===Je&&_.forceSinglePass===!1?(_.side=be,_.needsUpdate=!0,as(_,P,O),_.side=ln,_.needsUpdate=!0,as(_,P,O),_.side=Je):as(_,P,O)}this.compile=function(_,P,O=null){O===null&&(O=_),h=Mt.get(O),h.init(P),T.push(h),O.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(h.pushLight(L),L.castShadow&&h.pushShadow(L))}),_!==O&&_.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(h.pushLight(L),L.castShadow&&h.pushShadow(L))}),h.setupLights();let B=new Set;return _.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let j=L.material;if(j)if(Array.isArray(j))for(let lt=0;lt<j.length;lt++){let pt=j[lt];Jt(pt,O,L),B.add(pt)}else Jt(j,O,L),B.add(j)}),h=T.pop(),B},this.compileAsync=function(_,P,O=null){let B=this.compile(_,P,O);return new Promise(L=>{function j(){if(B.forEach(function(lt){_t.get(lt).currentProgram.isReady()&&B.delete(lt)}),B.size===0){L(_);return}setTimeout(j,10)}Pt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let $t=null;function tn(_){$t&&$t(_)}function We(){Rn.stop()}function po(){Rn.start()}let Rn=new jl;Rn.setAnimationLoop(tn),typeof self!="undefined"&&Rn.setContext(self),this.setAnimationLoop=function(_){$t=_,nt.setAnimationLoop(_),_===null?Rn.stop():Rn.start()},nt.addEventListener("sessionstart",We),nt.addEventListener("sessionend",po),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),_.isScene===!0&&_.onBeforeRender(b,_,P,U),h=Mt.get(_,T.length),h.init(P),T.push(h),J.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Xt.setFromProjectionMatrix(J,Ve,P.reversedDepth),$=this.localClippingEnabled,Wt=it.init(this.clippingPlanes,$),p=H.get(_,w.length),p.init(),w.push(p),nt.enabled===!0&&nt.isPresenting===!0){let j=b.xr.getDepthSensingMesh();j!==null&&Yr(j,P,-1/0,b.sortObjects)}Yr(_,P,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(rt,Y),zt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,zt&&vt.addToRenderList(p,_),this.info.render.frame++,Wt===!0&&it.beginShadows();let O=h.state.shadowsArray;xt.render(O,_,P),Wt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=p.opaque,L=p.transmissive;if(h.setupLights(),P.isArrayCamera){let j=P.cameras;if(L.length>0)for(let lt=0,pt=j.length;lt<pt;lt++){let ht=j[lt];go(B,L,_,ht)}zt&&vt.render(_);for(let lt=0,pt=j.length;lt<pt;lt++){let ht=j[lt];mo(p,_,ht,ht.viewport)}}else L.length>0&&go(B,L,_,P),zt&&vt.render(_),mo(p,_,P);U!==null&&F===0&&(Ut.updateMultisampleRenderTarget(U),Ut.updateRenderTargetMipmap(U)),_.isScene===!0&&_.onAfterRender(b,_,P),ot.resetDefaultState(),M=-1,y=null,T.pop(),T.length>0?(h=T[T.length-1],Wt===!0&&it.setGlobalState(b.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Yr(_,P,O,B){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)h.pushLight(_),_.castShadow&&h.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Xt.intersectsSprite(_)){B&&It.setFromMatrixPosition(_.matrixWorld).applyMatrix4(J);let lt=D.update(_),pt=_.material;pt.visible&&p.push(_,lt,pt,O,It.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Xt.intersectsObject(_))){let lt=D.update(_),pt=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),It.copy(_.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),It.copy(lt.boundingSphere.center)),It.applyMatrix4(_.matrixWorld).applyMatrix4(J)),Array.isArray(pt)){let ht=lt.groups;for(let wt=0,Rt=ht.length;wt<Rt;wt++){let bt=ht[wt],Ot=pt[bt.materialIndex];Ot&&Ot.visible&&p.push(_,lt,Ot,O,It.z,bt)}}else pt.visible&&p.push(_,lt,pt,O,It.z,null)}}let j=_.children;for(let lt=0,pt=j.length;lt<pt;lt++)Yr(j[lt],P,O,B)}function mo(_,P,O,B){let L=_.opaque,j=_.transmissive,lt=_.transparent;h.setupLightsView(O),Wt===!0&&it.setGlobalState(b.clippingPlanes,O),B&&gt.viewport(I.copy(B)),L.length>0&&rs(L,P,O),j.length>0&&rs(j,P,O),lt.length>0&&rs(lt,P,O),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function go(_,P,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[B.id]===void 0&&(h.state.transmissionRenderTarget[B.id]=new qe(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?_i:Qe,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let j=h.state.transmissionRenderTarget[B.id],lt=B.viewport||I;j.setSize(lt.z*b.transmissionResolutionScale,lt.w*b.transmissionResolutionScale);let pt=b.getRenderTarget(),ht=b.getActiveCubeFace(),wt=b.getActiveMipmapLevel();b.setRenderTarget(j),b.getClearColor(W),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),zt&&vt.render(O);let Rt=b.toneMapping;b.toneMapping=dn;let bt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),h.setupLightsView(B),Wt===!0&&it.setGlobalState(b.clippingPlanes,B),rs(_,O,B),Ut.updateMultisampleRenderTarget(j),Ut.updateRenderTargetMipmap(j),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Yt=0,re=P.length;Yt<re;Yt++){let Kt=P[Yt],Zt=Kt.object,Tt=Kt.geometry,ne=Kt.material,Ht=Kt.group;if(ne.side===Je&&Zt.layers.test(B.layers)){let Ae=ne.side;ne.side=be,ne.needsUpdate=!0,_o(Zt,O,B,Tt,ne,Ht),ne.side=Ae,ne.needsUpdate=!0,Ot=!0}}Ot===!0&&(Ut.updateMultisampleRenderTarget(j),Ut.updateRenderTargetMipmap(j))}b.setRenderTarget(pt,ht,wt),b.setClearColor(W,X),bt!==void 0&&(B.viewport=bt),b.toneMapping=Rt}function rs(_,P,O){let B=P.isScene===!0?P.overrideMaterial:null;for(let L=0,j=_.length;L<j;L++){let lt=_[L],pt=lt.object,ht=lt.geometry,wt=lt.group,Rt=lt.material;Rt.allowOverride===!0&&B!==null&&(Rt=B),pt.layers.test(O.layers)&&_o(pt,P,O,ht,Rt,wt)}}function _o(_,P,O,B,L,j){_.onBeforeRender(b,P,O,B,L,j),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),L.onBeforeRender(b,P,O,B,_,j),L.transparent===!0&&L.side===Je&&L.forceSinglePass===!1?(L.side=be,L.needsUpdate=!0,b.renderBufferDirect(O,P,B,L,_,j),L.side=ln,L.needsUpdate=!0,b.renderBufferDirect(O,P,B,L,_,j),L.side=Je):b.renderBufferDirect(O,P,B,L,_,j),_.onAfterRender(b,P,O,B,L,j)}function as(_,P,O){P.isScene!==!0&&(P=St);let B=_t.get(_),L=h.state.lights,j=h.state.shadowsArray,lt=L.state.version,pt=G.getParameters(_,L.state,j,P,O),ht=G.getProgramCacheKey(pt),wt=B.programs;B.environment=_.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(_.isMeshStandardMaterial?ae:ue).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,wt===void 0&&(_.addEventListener("dispose",q),wt=new Map,B.programs=wt);let Rt=wt.get(ht);if(Rt!==void 0){if(B.currentProgram===Rt&&B.lightsStateVersion===lt)return vo(_,pt),Rt}else pt.uniforms=G.getUniforms(_),_.onBeforeCompile(pt,b),Rt=G.acquireProgram(pt,ht),wt.set(ht,Rt),B.uniforms=pt.uniforms;let bt=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(bt.clippingPlanes=it.uniform),vo(_,pt),B.needsLights=ac(_),B.lightsStateVersion=lt,B.needsLights&&(bt.ambientLightColor.value=L.state.ambient,bt.lightProbe.value=L.state.probe,bt.directionalLights.value=L.state.directional,bt.directionalLightShadows.value=L.state.directionalShadow,bt.spotLights.value=L.state.spot,bt.spotLightShadows.value=L.state.spotShadow,bt.rectAreaLights.value=L.state.rectArea,bt.ltc_1.value=L.state.rectAreaLTC1,bt.ltc_2.value=L.state.rectAreaLTC2,bt.pointLights.value=L.state.point,bt.pointLightShadows.value=L.state.pointShadow,bt.hemisphereLights.value=L.state.hemi,bt.directionalShadowMap.value=L.state.directionalShadowMap,bt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,bt.spotShadowMap.value=L.state.spotShadowMap,bt.spotLightMatrix.value=L.state.spotLightMatrix,bt.spotLightMap.value=L.state.spotLightMap,bt.pointShadowMap.value=L.state.pointShadowMap,bt.pointShadowMatrix.value=L.state.pointShadowMatrix),B.currentProgram=Rt,B.uniformsList=null,Rt}function xo(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=Si.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function vo(_,P){let O=_t.get(_);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function sc(_,P,O,B,L){P.isScene!==!0&&(P=St),Ut.resetTextureUnits();let j=P.fog,lt=B.isMeshStandardMaterial?P.environment:null,pt=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:zn,ht=(B.isMeshStandardMaterial?ae:ue).get(B.envMap||lt),wt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Rt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),bt=!!O.morphAttributes.position,Ot=!!O.morphAttributes.normal,Yt=!!O.morphAttributes.color,re=dn;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(re=b.toneMapping);let Kt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Zt=Kt!==void 0?Kt.length:0,Tt=_t.get(B),ne=h.state.lights;if(Wt===!0&&($===!0||_!==y)){let ve=_===y&&B.id===M;it.setState(B,_,ve)}let Ht=!1;B.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ne.state.version||Tt.outputColorSpace!==pt||L.isBatchedMesh&&Tt.batching===!1||!L.isBatchedMesh&&Tt.batching===!0||L.isBatchedMesh&&Tt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Tt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Tt.instancing===!1||!L.isInstancedMesh&&Tt.instancing===!0||L.isSkinnedMesh&&Tt.skinning===!1||!L.isSkinnedMesh&&Tt.skinning===!0||L.isInstancedMesh&&Tt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Tt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Tt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Tt.instancingMorph===!1&&L.morphTexture!==null||Tt.envMap!==ht||B.fog===!0&&Tt.fog!==j||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==it.numPlanes||Tt.numIntersection!==it.numIntersection)||Tt.vertexAlphas!==wt||Tt.vertexTangents!==Rt||Tt.morphTargets!==bt||Tt.morphNormals!==Ot||Tt.morphColors!==Yt||Tt.toneMapping!==re||Tt.morphTargetsCount!==Zt)&&(Ht=!0):(Ht=!0,Tt.__version=B.version);let Ae=Tt.currentProgram;Ht===!0&&(Ae=as(B,P,L));let qn=!1,Ce=!1,Ti=!1,ie=Ae.getUniforms(),Pe=Tt.uniforms;if(gt.useProgram(Ae.program)&&(qn=!0,Ce=!0,Ti=!0),B.id!==M&&(M=B.id,Ce=!0),qn||y!==_){gt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ie.setValue(E,"projectionMatrix",_.projectionMatrix),ie.setValue(E,"viewMatrix",_.matrixWorldInverse);let Te=ie.map.cameraPosition;Te!==void 0&&Te.setValue(E,ft.setFromMatrixPosition(_.matrixWorld)),Ct.logarithmicDepthBuffer&&ie.setValue(E,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ie.setValue(E,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,Ce=!0,Ti=!0)}if(L.isSkinnedMesh){ie.setOptional(E,L,"bindMatrix"),ie.setOptional(E,L,"bindMatrixInverse");let ve=L.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ie.setValue(E,"boneTexture",ve.boneTexture,Ut))}L.isBatchedMesh&&(ie.setOptional(E,L,"batchingTexture"),ie.setValue(E,"batchingTexture",L._matricesTexture,Ut),ie.setOptional(E,L,"batchingIdTexture"),ie.setValue(E,"batchingIdTexture",L._indirectTexture,Ut),ie.setOptional(E,L,"batchingColorTexture"),L._colorsTexture!==null&&ie.setValue(E,"batchingColorTexture",L._colorsTexture,Ut));let Le=O.morphAttributes;if((Le.position!==void 0||Le.normal!==void 0||Le.color!==void 0)&&et.update(L,O,Ae),(Ce||Tt.receiveShadow!==L.receiveShadow)&&(Tt.receiveShadow=L.receiveShadow,ie.setValue(E,"receiveShadow",L.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Pe.envMap.value=ht,Pe.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&(Pe.envMapIntensity.value=P.environmentIntensity),Ce&&(ie.setValue(E,"toneMappingExposure",b.toneMappingExposure),Tt.needsLights&&rc(Pe,Ti),j&&B.fog===!0&&Z.refreshFogUniforms(Pe,j),Z.refreshMaterialUniforms(Pe,B,V,tt,h.state.transmissionRenderTarget[_.id]),Si.upload(E,xo(Tt),Pe,Ut)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Si.upload(E,xo(Tt),Pe,Ut),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ie.setValue(E,"center",L.center),ie.setValue(E,"modelViewMatrix",L.modelViewMatrix),ie.setValue(E,"normalMatrix",L.normalMatrix),ie.setValue(E,"modelMatrix",L.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let ve=B.uniformsGroups;for(let Te=0,Zr=ve.length;Te<Zr;Te++){let In=ve[Te];Dt.update(In,Ae),Dt.bind(In,Ae)}}return Ae}function rc(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function ac(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(_,P,O){let B=_t.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),_t.get(_.texture).__webglTexture=P,_t.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,P){let O=_t.get(_);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0};let oc=E.createFramebuffer();this.setRenderTarget=function(_,P=0,O=0){U=_,C=P,F=O;let B=!0,L=null,j=!1,lt=!1;if(_){let ht=_t.get(_);if(ht.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(E.FRAMEBUFFER,null),B=!1;else if(ht.__webglFramebuffer===void 0)Ut.setupRenderTarget(_);else if(ht.__hasExternalTextures)Ut.rebindTextures(_,_t.get(_.texture).__webglTexture,_t.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let bt=_.depthTexture;if(ht.__boundDepthTexture!==bt){if(bt!==null&&_t.has(bt)&&(_.width!==bt.image.width||_.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(_)}}let wt=_.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(lt=!0);let Rt=_t.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?L=Rt[P][O]:L=Rt[P],j=!0):_.samples>0&&Ut.useMultisampledRTT(_)===!1?L=_t.get(_).__webglMultisampledFramebuffer:Array.isArray(Rt)?L=Rt[O]:L=Rt,I.copy(_.viewport),z.copy(_.scissor),k=_.scissorTest}else I.copy(ut).multiplyScalar(V).floor(),z.copy(Et).multiplyScalar(V).floor(),k=Qt;if(O!==0&&(L=oc),gt.bindFramebuffer(E.FRAMEBUFFER,L)&&B&&gt.drawBuffers(_,L),gt.viewport(I),gt.scissor(z),gt.setScissorTest(k),j){let ht=_t.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,O)}else if(lt){let ht=P;for(let wt=0;wt<_.textures.length;wt++){let Rt=_t.get(_.textures[wt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,O,ht)}}else if(_!==null&&O!==0){let ht=_t.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ht.__webglTexture,O)}M=-1},this.readRenderTargetPixels=function(_,P,O,B,L,j,lt,pt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=_t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&lt!==void 0&&(ht=ht[lt]),ht){gt.bindFramebuffer(E.FRAMEBUFFER,ht);try{let wt=_.textures[pt],Rt=wt.format,bt=wt.type;if(!Ct.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-B&&O>=0&&O<=_.height-L&&(_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+pt),E.readPixels(P,O,B,L,yt.convert(Rt),yt.convert(bt),j))}finally{let wt=U!==null?_t.get(U).__webglFramebuffer:null;gt.bindFramebuffer(E.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(_,P,O,B,L,j,lt,pt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=_t.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&lt!==void 0&&(ht=ht[lt]),ht)if(P>=0&&P<=_.width-B&&O>=0&&O<=_.height-L){gt.bindFramebuffer(E.FRAMEBUFFER,ht);let wt=_.textures[pt],Rt=wt.format,bt=wt.type;if(!Ct.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.bufferData(E.PIXEL_PACK_BUFFER,j.byteLength,E.STREAM_READ),_.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+pt),E.readPixels(P,O,B,L,yt.convert(Rt),yt.convert(bt),0);let Yt=U!==null?_t.get(U).__webglFramebuffer:null;gt.bindFramebuffer(E.FRAMEBUFFER,Yt);let re=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await wl(E,re,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,j),E.deleteBuffer(Ot),E.deleteSync(re),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,P=null,O=0){let B=Math.pow(2,-O),L=Math.floor(_.image.width*B),j=Math.floor(_.image.height*B),lt=P!==null?P.x:0,pt=P!==null?P.y:0;Ut.setTexture2D(_,0),E.copyTexSubImage2D(E.TEXTURE_2D,O,0,0,lt,pt,L,j),gt.unbindTexture()};let lc=E.createFramebuffer(),cc=E.createFramebuffer();this.copyTextureToTexture=function(_,P,O=null,B=null,L=0,j=null){j===null&&(L!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=L,L=0):j=0);let lt,pt,ht,wt,Rt,bt,Ot,Yt,re,Kt=_.isCompressedTexture?_.mipmaps[j]:_.image;if(O!==null)lt=O.max.x-O.min.x,pt=O.max.y-O.min.y,ht=O.isBox3?O.max.z-O.min.z:1,wt=O.min.x,Rt=O.min.y,bt=O.isBox3?O.min.z:0;else{let Le=Math.pow(2,-L);lt=Math.floor(Kt.width*Le),pt=Math.floor(Kt.height*Le),_.isDataArrayTexture?ht=Kt.depth:_.isData3DTexture?ht=Math.floor(Kt.depth*Le):ht=1,wt=0,Rt=0,bt=0}B!==null?(Ot=B.x,Yt=B.y,re=B.z):(Ot=0,Yt=0,re=0);let Zt=yt.convert(P.format),Tt=yt.convert(P.type),ne;P.isData3DTexture?(Ut.setTexture3D(P,0),ne=E.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ut.setTexture2DArray(P,0),ne=E.TEXTURE_2D_ARRAY):(Ut.setTexture2D(P,0),ne=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,P.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,P.unpackAlignment);let Ht=E.getParameter(E.UNPACK_ROW_LENGTH),Ae=E.getParameter(E.UNPACK_IMAGE_HEIGHT),qn=E.getParameter(E.UNPACK_SKIP_PIXELS),Ce=E.getParameter(E.UNPACK_SKIP_ROWS),Ti=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Kt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Kt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,wt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Rt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,bt);let ie=_.isDataArrayTexture||_.isData3DTexture,Pe=P.isDataArrayTexture||P.isData3DTexture;if(_.isDepthTexture){let Le=_t.get(_),ve=_t.get(P),Te=_t.get(Le.__renderTarget),Zr=_t.get(ve.__renderTarget);gt.bindFramebuffer(E.READ_FRAMEBUFFER,Te.__webglFramebuffer),gt.bindFramebuffer(E.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let In=0;In<ht;In++)ie&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.get(_).__webglTexture,L,bt+In),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.get(P).__webglTexture,j,re+In)),E.blitFramebuffer(wt,Rt,lt,pt,Ot,Yt,lt,pt,E.DEPTH_BUFFER_BIT,E.NEAREST);gt.bindFramebuffer(E.READ_FRAMEBUFFER,null),gt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(L!==0||_.isRenderTargetTexture||_t.has(_)){let Le=_t.get(_),ve=_t.get(P);gt.bindFramebuffer(E.READ_FRAMEBUFFER,lc),gt.bindFramebuffer(E.DRAW_FRAMEBUFFER,cc);for(let Te=0;Te<ht;Te++)ie?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Le.__webglTexture,L,bt+Te):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Le.__webglTexture,L),Pe?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ve.__webglTexture,j,re+Te):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ve.__webglTexture,j),L!==0?E.blitFramebuffer(wt,Rt,lt,pt,Ot,Yt,lt,pt,E.COLOR_BUFFER_BIT,E.NEAREST):Pe?E.copyTexSubImage3D(ne,j,Ot,Yt,re+Te,wt,Rt,lt,pt):E.copyTexSubImage2D(ne,j,Ot,Yt,wt,Rt,lt,pt);gt.bindFramebuffer(E.READ_FRAMEBUFFER,null),gt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Pe?_.isDataTexture||_.isData3DTexture?E.texSubImage3D(ne,j,Ot,Yt,re,lt,pt,ht,Zt,Tt,Kt.data):P.isCompressedArrayTexture?E.compressedTexSubImage3D(ne,j,Ot,Yt,re,lt,pt,ht,Zt,Kt.data):E.texSubImage3D(ne,j,Ot,Yt,re,lt,pt,ht,Zt,Tt,Kt):_.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,j,Ot,Yt,lt,pt,Zt,Tt,Kt.data):_.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,j,Ot,Yt,Kt.width,Kt.height,Zt,Kt.data):E.texSubImage2D(E.TEXTURE_2D,j,Ot,Yt,lt,pt,Zt,Tt,Kt);E.pixelStorei(E.UNPACK_ROW_LENGTH,Ht),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ae),E.pixelStorei(E.UNPACK_SKIP_PIXELS,qn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ce),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ti),j===0&&P.generateMipmaps&&E.generateMipmap(ne),gt.unbindTexture()},this.initRenderTarget=function(_){_t.get(_).__webglFramebuffer===void 0&&Ut.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ut.setTextureCube(_,0):_.isData3DTexture?Ut.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ut.setTexture2DArray(_,0):Ut.setTexture2D(_,0),gt.unbindTexture()},this.resetState=function(){C=0,F=0,U=null,gt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=kt._getUnpackColorSpace()}};var ss=os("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n9o050YRn9o050YRttqI4QEQttqI4YASttqI4YASzdrM5wEQzdrM50YRzdrM50YR8Npl4QEQ8Npl4UYR8Npl4UYRE9vX5wEQE9vX50YRE9vX50YRKtvj5QEQKtvj5UYRKtvj5UYRNttA5wEQNttA50YRNttA50YRQdv84QEQQdv84YASQdv84YASQdvv5AEQQdvv5IASQdvv5IASTdse5QEQTdse5VEUTdse5VEUWdvM5QEQWdvM5YASWdvM5YAScNsL1gEQcNsL1oAScNsL1oAScNtM5QEQcNtM5VEUcNtM5VEUh9s24gEQh9s24oASh9s24oASk9tY5QEQk9tY5YASk9tY5YASqtt84QEQqtt84YASqtt84YASqttM5wEQqttM50YRqttM50YRttvH9gEQttvH9lEUttvH9lEUwdvd1gEQwdvd1lEUwdvd1lEU2Nsd5wEQ2Nsd51EU2Nsd51EU+9ve0wEQ+9ve01EU+9ve01EUNdzp0wEQNdzp01EUNdzp01EUh9xR1gEQh9xR1oASh9xR1oAStdwr3wEQtdwr30YRtdwr30YRzdx93gEQzdx93kYRzdx93kYR2Nzd1AEQ2Nzd1IAS2Nzd1IAS2NxG+gEQ2NxG+lEU2NxG+lEUEt1O3wEQEt1O31EUEt1O31EUTN1p1AEQTN1p1FEUTN1p1FEUWN2X1QEQWN2X1YASWN2X1YASe90g3gEQe90g3kYRe90g3kYRht3V7QEQht3V7VEUht3V7VEUkt165wEQkt1651EUkt1651EUnt1p0wEQnt1p04ASnt1p04AStd36xAEQtd36xIAStd36xIAS491q9AEQ491q9FEU491q9FEU793j5wEQ793j50YR793j50YRBt5lBgEQBt5lBgEQQN4FxQEQQN4FxYASQN4FxYASY94e5AEQY94e5FEUY94e5FEUht5N5AEQht5N5FEUht5N5FEUwN443AEQwN443FEUwN443FEUb9+M+QEQb9+M+VEUb9+M+VEUnd975QEQnd975VEUnd975VEU1d/3B40O1d/3B40O1d/3B6/rHeCQ7AEQHeCQ7FEUHeCQ7FEUKeBz2AEQKeBz2FEUKeBz2FEUV+BgzQEQV+BgzUYRV+BgzUYRkeA61QEQkeA61UYRkeA61UYRkeBY5QEQkeBY5UYRkeBY5UYRtOB19gEQtOB19lEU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H/6RxEYRH/6RxEYRQv4RxQEQQv4RxYASQv4RxYASk/5ZvwEQk/5Zv1EUk/5Zv1EUzf6qvgEQzf6qvoASzf6qvoASABwABAAcAATdgKa4ABwABAAcAAT0gAu4AAQABAAEAAQKgSy4ACQABAAkAARXgQq5ABwABAAcAASPgRy/AAQABAAEAASagZe+ABwABAAcAASagYW4ABwABAAcAAQfgoC+ACQABAAkAAT9gi+1AAQABAAEAASvgw+zACQABAAkAAQphH6zACQABAAkAATOhZigACQABAAkAARIhjulACQABAAkAARoiFKzAAQABAAEAASViJWyACQABAAkAASriF2lAAwABAAsAAQADAAEACQABAAkAARciYSrACwABJSJw3cAJAAEACQABAKLnbYAHAAEABwABFCLQrkABAAEAAQABJKLkrYAJAAEACQABLSLhrcAJAAEACQABNWLvLkAHAAEABwABNWLyLgAHAAEABwABAGMbrkAJAAEACQABAyM3bkAJAAEACQABAyMY7kAJAAEACQABBeMkbcAJAAEACQABESMQrkAJAAEACQABN+MTbkAJAAEACQABFmNbqsABAAEACwABAAEAAQADAAEABwABAAcAASyjb7TACQABAAkAAQWjvqxABwABAAcAAQsjiLUAAQABAAEAARCjqfTACwABGOOWeIAJAAEACQABPSOoHoABAAEAAQABPSOkeEABAAEACwABAAEAAQADAAEACwABGOP0+IABAAEAAQABJqP3+EAHAAEABwABEyQG7IAHAAEABwABMaQ6bgABAAEAAQABNGQzc0AJAAEACQABNyQ23UAJAAEACQABP2QXXoAJAAEACQABP2QBbIAHAAEABwABAiRANQAJAAEACQABAiRebkABAAEAAQABECRWtMAJAAEACQABECR+rEAJAAEACQABEuRsrcAHAAEABwABGyRR84AHAAEABwABLqRhtMAJAAEACQABNuRdLIAJAAEACQABNuRzbEAJAAEACQABI2S2LEAJAAEACQABGqUd3UAJAAEACQABHWUvXEABAAEACwABAAEAAQADAAEACQABAAkAAQQlqdwACwABHOWFUgAJAAEACQABO2Wp3AAJAAEACQABLWXunQAHAAEABwABJ6Yoc0ABAAEAAQABA2Z+8wABAAEAAQABDqZSM0ABAAEAAQABEWZYa4AHAAEABwABFCZSLEAHAAEABwABFCZorAAJAAEACQABFuZ2LEAHAAEABwABIeZYtcAHAAEABwABOuZ59cAJAAEACQABPaZgLEAHAAEABwABAGaEbEAJAAEACQABAya264ABAAEAAQABCOabdcAHAAEABwABCOadLEAHAAEABwABHCaE9gABAAEAAQABNSaUqQABAAEAAQABHub5KIAJAAEACQABJybzaMAJAAEACQABKebunQABAAEAAQABL2bCK4AJAAEACQABNObo64AJAAEACQABAucwngAJAAEACQABEKcKa4ABAAEAAQABJucYKEABAAEAAQABP+cNdcAHAAEABwABCudr9cAHAAEABwABI+dKtcAJAAEACQABPOd26AAJAAEACQABJqe73gABAAEAAQABPKeYZ8AJAAEACQABHegNZ8ABAAEAAQABMSgeJ4AJAAEACQABAWjH58ABAAEAAQABF6j3Z0AJAAEACQABAWkhqkABAAEAAQABIqkTqkAJAAEACQABH6lxZ8AJAAEACQABNel06kAHAAEABwABH2mNKAAHAAEABwABKmmF6kAHAAEABwABFCnnKkAJAAEACQABFCn/Z8AJAAEACQABFunp6kAHAAEABwABFun6qgAJAAEACQABMqnLakAHAAEABwABL6okakABAAEAAQABE6pAakAHAAEABwABHupi7EAJAAEACQABL2p5p8AHAAEABwABN+pELIABAAEAAQABBaqobEAJAAEACQABE6qOJsAHAAEABwABGSqPLIAJAAEACQABGSqpJ8AJAAEACQABE2rmKAAHAAEABwABI+rmZ8ABAAEAAwABAAsAAQABAAEAAwABAAcAAQAHAAE3aspoAAkAAQAJAAE86sHkwAkAAQAJAAEeKzqmgAkAAQAJAAE0axTsQAkAAQAJAAE3Kx0sQAkAAQAJAAENa1esQAcAAQAHAAEYa3usQAcAAQAHAAEYa0ysQAkAAQAJAAEeK3YsQAsAATnrZ9fABwABAAcAAQTrkixACQABAAkAASTtHSxACQABAAkAATWtPizAAQABAAEAAQCta2wAAQABAAEAARmtdezACQABAAkAAR8tX20ACQABAAkAATVtYOfABwABAAcAAQ5trWzACQABAAkAAREtoOeACwABMm2Vp8ABAAEAAQABNS24rMAJAAEACQABN+2fbQAJAAEACQABN+217MAHAAEABwABOu2tbMAHAAEABwABOu2MbIAJAAEACQABPa2crQAJAAEACQABAy325EAJAAEACQABFq3XLQAJAAEACQABKe3trIAJAAEACQABOq3RZkAJAAEACQABCy42qEAJAAEACQABDe4daIAJAAEACQABIW4Np0AJAAEACQABJC4hZwAJAAEACQABN64daIABAAEABQABAAsAAQABAAEAAwABAAUAAQAHAAEABwABFi50tUAHAAEABwABLy5V9YAJAAEACQABOi5ZJwABAAEAAQABAq69NUAHAAEABwABEG6hNYAJAAEACQABNG6MaQAJAAEACQABNy6zKQAJAAEACQABPO6lbIAJAAEACQABEu7GbUAHAAEABwABEu7wrEAHAAEABwABI677rEAJAAEACQABJm74qQAHAAEABwABMW7tbQABAAEAAQABAi8NsgAHAAEABwABKO8bcgAJAAEACQABKO8cbUAHAAEABwABB29NtYAHAAEABwABDS94bQABAAEAAQABD+9m9UAJAAEACQABGu9iKYAJAAEACQABHa9I6cAHAAEABwABM+9kNUAJAAEACQABBG+65kAJAAEACQABB2+T8UAJAAEACQABB2+I6cAJAAEACQABB2+ApkAJAAEACQABEm+55AAJAAEACQABIy+ycUAHAAEABwABK2+F8UAJAAEACQABMO+95gAHAAEABwABFO/ZcUAHAAEABwABFO/h8QAHAAEABwABJa/XbMAJAAEACQABKy/95gAHAAEABwABM2/OMYAHAAEABwABAXAj8gABAAEAAQABAXA98MAJAAEACQABAXA1KgAJAAEACQABBDAcKkAJAAEACQABCbAqZgAJAAEACQABDHADpgAJAAEACQABDzAOMUAJAAEACQABEfA1MUAJAAEACQABF7AwbMAHAAEABwABGnAkcUAHAAEABwABH/ATsYABAAEAAQABJXAecgAJAAEACQABKvAcKkAHAAEABwABNjACckAJAAEACQABBrBLcUAJAAEACQABCXBh8QAHAAEABwABDvBxK4AHAAEABwABFLB38UAJAAEACQABFLBycUAHAAEABwABHPB+bIAJAAEACQABH7B4pcAJAAEACQABMHBT8UAJAAEACQABO3BO7MAJAAEACQABO3BSq8AJAAEACQABFzC6aoAJAAEACQABKrCx6sAJAAEACQABFDDx6sABAAEAAQABJ3EpboALAAEs8RBHgAkAAQAJAAEIsVhrQAkAAQAJAAEOMVVrgAMAAQAFAAEACwABAAMAAQAFAAEABwABAAcAARPxRS7ACQABAAkAARlxeauABwABAAcAASyxY/IAAQABAAEAATUxfPHACQABAAkAATUxUquABwABAAcAAQLxkquABwABAAcAARkxujHACQABAAkAATuzuiPACQABAAkAATuzgqPABwABAAcAATV0fO5ABwABAAcAATg0b24ABwABAAcAAQY0je5AAQABAAEAARx0k25ABwABAAcAASo0nm5ABwABAAcAAQB02K6AAQABAAEAARw0yu6ABwABAAcAAR70yu6ABwABAAcAASn06W6ABwABAAcAARD1Ny6ABwABAAcAARv1JjLACQABAAkAAR61JF/ABwABAAcAATT1B3MAAQABAAEAAQW1bnLACQABAAkAAS81VCLABwABAAcAATH1UnMACQABAAkAAS71kWLACQABAAkAATG1i+KACQABAAkAASN2C+KACQABAAkAAQH2lGJACQABAAkAAQd2jGIAAQABAAEAASt2mTGAAQABAAEAAQR2zTLABwABAAcAARI26PLABwABAAcAART297GABwABAAcAASs2x3LACQABAAkAATk2zGIACQABAAkAATC3KyHACQABAAkAAQE3d2AACQABAAkAAQa3YyFACwABKDdR4gAJAAEACQABOLdsYAAJAAEACQABBrehn4ABAAEAAwABAAsAAQABAAEAAwABAAcAAQAHAAE7N56xgAcAAQAHAAEL9/+yAAEAAQABAAEW9/fxQAEAAQABAAEiN8WxgAcAAQAHAAEk9+DyQAEAAQABAAE1t8fyQAcAAQAHAAEGOCvyQAcAAQAHAAE9OLzxwAcAAQAHAAELONtyQAEAAQABAAEQuPGyAAcAAQAHAAEkOPkzQAEAAQABAAEvOPoyAAcAAQAHAAE6eMfyQAcAAQAHAAE9ONpzgAcAAQAHAAENuQUyQAEAAQABAAEQeQFzgAcAAQAHAAEhOSVzgAcAAQAHAAESeg8zgAcAAQAHAAEjOjwzAAcAAQAHAAEzuh1zQAsAAQc6ZVBAAQABAAEAAQy6YvNABwABAAcAARf6bfNAAwABAAUAAQALAAEAAwABAAUAAQABAAEAAQABIL1mNgALAAE+vdr2QAEAAQAFAAEACwABAAEAAQADAAEABQABAAMAAQALAAEAAwABAAEAAQADAAEACwABAAEAAQADAAE5Aec4QAsAAQmCFniACwABAAEAAQABAAE7gg54QAEAAQABAAEDwlw4V0JZOIALAAEAAQABAAsAAQABAAEAAwABAAcAATrC8rRABwABAAcAAQuDDvQABwABAAEAAQABAAERAxR0AAcAARmDA/PABwABAAEAAQABAAEcQyJ0AAcAARxDDvQABwABAAcAARPDUvKABwABAAcAARaDZLgABwABAAcAAScDf3JABwABAAEAAQABAAE3w1m4AAcAAQUEfa2ABwABAAcAARWEuWvABwABAAcAATQEnjJABwABAAcAAT8EpevABwABAAEAAQABAAEHRQO0AAcAATDFInQABwABAAEAAQABAAElhXW3gAEAAQABAAEzRXYzgAEAAQABAAE2RXXzwAcAAQQFrXeABwABAAcAAQQFkbQABwABAAEAAQABAAEGxa2zgAcAAR/FkfPABwABAAkAARPG56KACQABAAcAASnG83OABwABAAcAAQAHAAEABxP0gAEAAQABAAEIhwxzgAcAAQAHAAEbxz20gAEAAQABAAEnBxx0gAcAAQAHAAE9Bwi0wAEAAQABAAEFh2S0gAkAASmHa6uACQABAAkAARBHhKvACQABAAkAARBHmyuACQABAAEAAQABAAEmh6rzwAcAAQAHAAEpR720gAEAAQABAAExh5b0gAkAATzHneuACQABAAcAAQAHAAENR8w0AAcAAQAHAAEQB+H0gAcAAQAHAAEayH4zwAEAAQABAAEdiFdzwAEAAQABAAE7yOxZAAEAAQABAAEGyTdZAAEAAQABAAEUyRyfAAEAAQABAAEXiRbfQAkAAQAJAAEXiTQrgAcAAQAHAAEzST9rQAcAAQAHAAE2CRm0QAcAAQAHAAEGiVO1AAEAAQABAAEMSU9eAAEAAQABAAEXSX30AAcAAQAHAAEfiXT1AAEAAQABAAEtiUhZAAEAAQABAAEtiVk1AAkAAQAJAAE+CUxwAAcAAQAHAAEGib/1AAEAAQABAAEMCa+YQAEAAQABAAEUSZ5yAAEAAQABAAEciY2yAAEAAQABAAEnybocwAcAAQAHAAEnyZ0wAAkAAQAJAAEqiYEwQAcAAQAHAAEAye7yAAEAAQABAAEJCe9YwAEAAQABAAEUCdO1AAEAAQABAAEZyfJ0wAcAAQAHAAEkye91AAEAAQABAAEvyfOdwAcAAQAHAAE9yc41AAEAAQABAAEfCg4cAAEAAQABAAEfCjsXwAEAAQABAAE6yjoZAAEAAQABAAEDCkgZQAMAAQALAAEAAwABAAkAAQAJAAEySlniQAEAAQABAAE1CnOdwAEAAQABAAE1CnadgAEAAQABAAE9SmQY04qHy0ALAAEAAQABAAEAARkKh90AAQABAAEAAScKv5zAAQABAAEAAScKlxtAAQABAAEAARCK7ZeAAQABAAEAAT0K7BlAAQABAAEAAQVLNxlAAQABAAEAAT+LCZrAAQABAAEAAQqLaZyAAQABAAEAARiLZxiABwABAAcAARiLce5ABwABAAcAASkLZu5ABwABAAcAATcLc2/ACQABAAkAAQTLo+5ACQABAAkAAQqLkfAAAQABAAEAARLLkdeACQABAAkAARWLjS8ABwABAAcAAR3LhXIAAQABAAEAAS6LnlkAAQABAAEAATxLuhyAAQABAAEAATxLmygAAQABAAEAAT8LnnHACQABAAkAAQILymgAAQABAAEAAQTLxVzAAQABAAEAAQeL1pwAAQABAAEAAQpL6OgACQABAAkAARVLx68AAQABAAEAAR2LxRmACQABAAkAASNLz+gABwABAAcAASjL6fTAAQABAAEAASjL8edACQABAAkAATEL6S7ACQABAAkAATELyq7AAQABAAEAAQoMIbTAAQABAAEAAQzMD5pACQABAAkAARJMPWbABwABAAcAAR2MCLUAAQABAAEAAStMJJ9AAQABAAEAAStMAybAAQABAAEAAS4MNVuAAQABAAEAATlMJV5AAQABAAEAATwMGOAAAQABAAEAARfMZ9eAAQABAAEAARfMcuJACQABAAkAARqMTaeAAQABAAEAASWMXZ2AAQABAAEAATDMROEAAQABAAEAATZMUJkAAQABAAEAAQFMoiYAAQABAAEAASVMtFzAAQABAAEAATYMvqGAAQABAAEAAT5MoZ+ACQABAAkAAT5MpucAAQABAAEAAQmM21mAAQABAAEAAR+MyloACQABAAkAASKM/WbACQABAAkAASgM96bAAQABAAEAATtMxhvAAQABAAEAAQPNLydABwABAAcAAQaNGq+ACQABAAkAAQaNJKaAAQABAAEAAQlNMKVAAQABAAEAAQlNKCHACQABAAkAAQwNBSeAAQABAAEAAQwNPOdABwABAAcAAQ7NL7TACQABAAkAAQ7NJucACQABAAkAARGNE6bAAQABAAEAARRNCLTAAQABAAEAARRNJqBAAQABAAEAARnNKpfAAQABAAEAASJNM15AAQABAAEAASJNGVwAAQABAAEAASUNJqBAAQABAAEAATANMmaABwABAAcAATtNC3TACQABAAkAAQkNd6cABwABAAcAARRNeXLAAQABAAEAASeNex8ABwABAAcAATLNbrJABwABAAcAATsNUmhABwABAAcAAQNNknMAAQABAAEAAQYNvuTACQABAAkAAQ6NnCaAAQABAAEAARbNgZ4AAQABAAEAASHNsN3AAQABAAEAASoNtl3AAQABAAEAATKNohtABwABAAcAATKNvSqAAQABAAEAATVNgV5AAQABAAEAAQMNxB5AAQABAAEAAQjNzKGAAQABAAEAAQuN0RhABwABAAcAAREN/6rABwABAAcAAREN2OrAAQABAAEAAREN9aKAAQABAAEAARPNwKLAAQABAAEAARlN/SqACQABAAkAARlN96cACQABAAkAARwN2B2AAQABAAEAARwNwiuABwABAAcAAR7NzGyACQABAAkAASSN8ZzABwABAAcAASSN3qcACQABAAkAASdN4SdACQABAAkAASoN4x2AAQABAAEAASoN7SZAAQABAAEAASzN+unAAQABAAEAAS+N6NnABwABAAcAAS+N16xAAQABAAEAATJNxyxABwABAAcAATUN/GgABwABAAcAATfNwWyACQABAAkAAT1N/J0ACQABAAkAAQAOAd2ABwABAAcAAQAOFirAAQABAAEAAQMODGyAAQABAAEAAQXOPy8ABwABAAcAAQXOOm4ACQABAAkAAQiOP5zAAQABAAEAAQiOKOSACQABAAkAARDOGJzACQABAAkAARDOP+cAAQABAAEAAROODulAAQABAAEAARZOApzAAQABAAEAARZOJWyABwABAAcAARZOIuxABwABAAcAARZOJ6nABwABAAcAARvOLG5AAQABAAEAASGOBVzACQABAAkAASROGJzABwABAAcAASROBW5ACQABAAkAASnOAl0AAQABAAEAASnOFKyABwABAAcAATTOPuvAAQABAAEAATTONSaABwABAAcAATpOI+5AAQABAAEAAT1OKN1AAQABAAEAAT1OAGbACQABAAkAAQLOcuXABwABAAcAAQWOcnTAAQABAAEAAQWOXOIAAQABAAEAAQhOcV1ABwABAAcAAQhOW/UAAQABAAEAAQsOfqwACQABAAkAAQ3OQd2ABwABAAcAARNOQq5AAQABAAEAARYOWqiACQABAAkAASFOWJzACQABAAkAASFOSFyABwABAAcAASFOSiwABwABAAcAASQOWmjAAQABAAEAASbOWTUABwABAAcAASmOenUABwABAAcAASmOYGvAAQABAAEAASmOfiXAAQABAAEAATTOamKABwABAAcAATeOTOwAAQABAAEAAT0OZtjABwABAAcAAT/OZevACQABAAkAAQgOkJyAAQABAAEAAQgOnaFACQABAAkAAQrOldzACQABAAkAARNOiJwAAQABAAEAARuOpmRABwABAAcAAR5OvuvABwABAAcAASPOqKwAAQABAAEAASaOlirAAQABAAEAASlOpFwAAQABAAEAASlOvKfACQABAAkAASwOqdwACQABAAkAATdOgFwABwABAAcAAToOq6gAAQABAAEAAQJO3NeAAQABAAEAASwO1tuACQABAAkAATGO2eYACQABAAkAATRO6dwABwABAAcAATcO9PUACQABAAkAATyO75vAAQABAAEAAQIPDiNABwABAAcAAQqPJrWAAQABAAEAAQqPGSNAAQABAAEAAQ1PMRaABwABAAcAAQ1PCGcAAQABAAEAARAPJqdABwABAAcAARhPHubACQABAAkAARsPFdzAAQABAAEAARsPEPUACQABAAkAARsPHKYACQABAAkAARsPMuXACQABAAkAAR3PDmaACQABAAkAASZPK90AAQABAAEAASkPHnWACQABAAkAASkPIWcABwABAAcAAS6PG+4ACQABAAkAAS6POKXAAQABAAEAAS6PJSXABwABAAcAATQPMedABwABAAcAATxPBacACQABAAkAAT9PBmYAAQABAAEAAQTPVN5ACQABAAkAAQTPTibAAQABAAEAAQ0PdyQAAQABAAEAARVPU64AAQABAAEAARgPUONAAQABAAEAARgPeyKAAQABAAEAARsPeCLAAQABAAEAASCPVSFAAQABAAEAAS5PbVtAAQABAAEAATPPX1tAAQABAAEAATPPTZXACQABAAkAAQ+Pr5vACQABAAkAAStPmVwABwABAAcAATlPtijAAQABAAEAAQGP+hyAAQABAAEAAQRP8ttACQABAAkAARUP6R0AAQABAAEAARUP5FiAAQABAAEAARfP1JsAAQABAAEAAR1PwWkABwABAAcAATZPz6iAAQABAAEAATkP/t3AAQABAAEAATkPwFUABwABAAcAAReQBGiAAQABAAEAAR0QHxgAAQABAAEAASKQJF+AAQABAAEAASKQCZdAAQABAAEAAS3QFx7AAQABAAEAAS3QJWkAAQABAAEAATCQLRuAAQABAAEAATCQNqhAAQABAAEAATCQJmQAAQABAAEAATCQE2OAAQABAAEAATNQAaGAAQABAAEAATuQEZ7AAQABAAEAAQFQZWkABwABAAcAAQbQV+iAAQABAAEAATXQYhtAAQABAAEAATXQZzFAAQABAAEAATiQcrSAAQABAAEAAQ7QljVAAQABAAEAARGQkhcAAQABAAEAARRQn1RAAQABAAEAARRQgehABwABAAcAARzQhbGABwABAAcAAR+Qi3TABwABAAcAAR+QmGfABwABAAcAASfQkLVAAQABAAEAASqQqNnAAQABAAEAAQDQ0paAAQABAAEAAQDQ0TSAAQABAAEAAQOQ+FfABwABAAcAAQvQ+DSAAQABAAEAARRQ8t7AAQABAAEAARnQ6VXABwABAAcAARnQwmeAAQABAAEAASIQxxcABwABAAcAASTQ1vSAAQABAAEAASpQ26AAAQABAAEAAS0Q1OHAAQABAAEAATAQ9yQAAQABAAEAATLQ0KAABwABAAcAAThQ3ieAAQABAAEAAQNRK+fABwABAAcAAQjRKWeABwABAAcAAQjROidAAQABAAEAAQjRNKPAAQABAAEAAQvRP2fABwABAAcAARQRP6dAAQABAAEAASHRCudABwABAAcAAS0REyeAAQABAAEAAS/RNdPAAQABAAEAATKRE9vAAQABAAEAATrRFpwAAQABAAEAAT2RE9vAAQABAAEAAQMRSJwABwABAAcAAQ5RcnFAAQABAAEAARPRS3FAAQABAAEAARaRedmAAQABAAEAASSRaVXAAQABAAEAASdRU5UAAQABAAEAASoRU25AAQABAAEAASoRfSOABwABAAcAATqRSLFAAQABAAEAAQMRjBeABwABAAcAAQiRh+7AAQABAAEAAQ4RptjAAQABAAEAAQ4RgSJAAQABAAEAARDRtxXAAQABAAEAARORvSAAAQABAAEAASRRiN9AAQABAAEAASRRpiEAAQABAAEAASnRmZuAAQABAAEAASyRoKEAAQABAAEAAS9RiNTAAQABAAEAATIRo6tAAQABAAEAATTRjRoABwABAAcAATqRmmxAAQABAAEAAQLR46RAAQABAAEAAQsR2yDAAQABAAEAARZR0NUAAQABAAEAASFR6ebAAQABAAEAASxR3tUAAQABAAEAAS8RxZyAAQABAAEAATIR6FOAAQABAAEAATeR8hxAAQABAAEAATpR5VdAAQABAAEAAT/R56KABwABAAcAARuSOuZAAQABAAEAARuSASJAAQABAAEAAR5SANRAAQABAAEAASlSIRlAAQABAAEAASlSOKIAAQABAAEAASxSEmiAAQABAAEAAS8SLJwABwABAAcAAS8SA+lAAQABAAEAATHSJx+AAQABAAEAATzSDGIAAQABAAEAAQUSX1RABwABAAcAAQ2Se2zABwABAAcAARXSZ/CAAQABAAEAARXSeuZAAQABAAEAASDSfCFAAQABAAEAAS7SbO2AAQABAAEAAS7SRmKABwABAAcAATRSeqpAAQABAAEAATySSTDAAQABAAEAAT9SUddABwABAAcAAQfSqd/AAQABAAEAAQfSkutABwABAAcAAQfSp6YABwABAAcAAQ1SrGAAAQABAAEAARASklpAAQABAAEAARWSoVxAAQABAAEAARWSptkABwABAAcAARWSkfPAAQABAAEAARhSuuLAAQABAAEAARsSrtzAAQABAAEAASOSo9zABwABAAcAASvSoZ+AAQABAAEAAS6SpxiABwABAAcAATQSk2AABwABAAcAATbSn2YABwABAAcAATmSvChABwABAAcAATySiXQAAQABAAEAATySl2lABwABAAcAAT9Sk9+AAQABAAEAAQIS6vPAAQABAAEAAQIS9KAAAQABAAEAAQpS7SYAAQABAAEAARhSxxOABwABAAcAAR3S+yYAAQABAAEAASCS1dzAAQABAAEAASCS0hOABwABAAcAASNS5KZAAQABAAEAASuS5uOABwABAAcAATxSx6DAAQABAAEAAQzTKWeAAQABAAEAARKTMhjABwABAAcAARVTDDQAAQABAAEAASMTMlwABwABAAcAAStTE9+ABwABAAcAAS5TBfTAAQABAAEAATETFaDAAQABAAEAATaTJTPAAQABAAEAAQnTYx2AAQABAAEAAQnTevSAAQABAAEAAQzTcZ0ACwABD5N9dMABAAEAAQABElN82QAHAAEABwABElNOpkAHAAEABwABElNw4UABAAEAAQABGpNEGsABAAEAAQABGpNf10ABAAEACwABAAEAAQADAAEAAQABAAEAATvTTqZAAQABAAEAAT6TeWFABwABAAcAAQnTsCYAAQABAAEAARITvjPABwABAAcAARTTgSJAAQABAAEAAR/TlvSABwABAAcAATYTk+MAAQABAAEAATuTgSJABwABAAcAAT6Tpx+ABwABAAcAAT6TmfQABwABAAcAAQQT0TSABwABAAcAAQ8T9SMAAQABAAEAARdTyPSAAQABAAEAARoTy6aAAQABAAEAASKT7OMAAQABAAEAAS2T+BhACwABONP9tIABAAEAAQABEZQn20AHAAEABwABEZQ1IwABAAEAAQABGhQaF4ABAAEAAQABGhQOtEABAAEACwABAAEAAQADAAEABwABAAcAAS1UEbQAAQABAAEAATiULbPABwABAAcAATtUC1/ABwABAAcAATtUPjPABwABAAcAATtUKiaAAQABAAEAAT4UDB7ACwABC9R1dEABAAEAAQABDtRMHsABAAEAAQABFxRSnYABAAEAAQABFxRCmUABAAEAAQABH1R0mQABAAEAAQABH1R9ZsABAAEAAQABJNR1GIADAAEACwABAAMAAQALAAE4VEl0AAsAAQYUkweAAQABAAMAAQALAAEAAQABAAMAAQABAAEAAQABGZSe3AABAAEAAQABHFSnGIABAAEAAQABKlSql8ABAAEAAQABKlSqokABAAEAAQABOBSyGMABAAEAAQABAFTm2MAHAAEABwABDlTQoAADAAEACwABAAMAAQAHAAEABwABGVTg5AAHAAEABwABGVTpY8AHAAEABwABL5ThJ0ABAAEAAQABOtT+XkABAAEAAQABOtT6psAHAAEABwABAFUNo8ABAAEAAQABBdUAJwAHAAEABwABC1UsZwABAAEAAQABENUKnQAHAAEABwABENUJYkAHAAEABwABFlUm5wAHAAEABwABHtUdbAAHAAEABwABHtUTZ0AHAAEABwABLJUFZ0ABAAEAAQABLJUJogABAAEAAQABMhU0J8AHAAEABwABNRUH5EABAAEAAQABOpUpJ8AHAAEABwABABVII8ABAAEAAQABAtV4GEABAAEAAQABCxVsY4AHAAEABwABDdVsZwAHAAEABwABDdVpYEALAAEQ1XvsAAcAAQAHAAETlUGsAAcAAQAHAAEb1U3jgAEAAQABAAE6VVTeQAcAAQAHAAE/1VJsAAcAAQAHAAEClYTkQAEAAQABAAEQlb0YwAEAAQADAAEACwABAAEAAQADAAEAAQABAAEAAR5VsePAAQABAAEAASPVmV+AAQABAAEAASPVlGXABwABAAcAATHVqSQAAQABAAEAATSVmV+AAQABAAEAATzVj+gABwABAAcAATzVkuDAAQABAAEAAT+VqiMABwABAAcAAQVVySYABwABAAcAAQrV36XABwABAAcAAQrVyKNAAQABAAEAARtV8OGABwABAAcAAR4V6mYAAQABAAEAASPV1eQABwABAAcAASPVy6MABwABAAcAATGVw+XAAQABAAEAAQJWJSXABwABAAcAAQJWPWNABwABAAcAAQUWMSEABwABAAcAAQ1WFSGABwABAAcAARAWAiRABwABAAcAASOWAGMABwABAAcAASZWCWXABwABAAcAASkWHqNABwABAAcAAS6WL6MABwABAAcAATFWKyGABwABAAcAATcWE6NABwABAAcAATcWDKGABwABAAcAATyWMeOABwABAAcAATyWAuOABwABAAcAAQIWUyQABwABAAcAAQeWcOiABwABAAcAAQ0WdONABwABAAcAARhWdyQABwABAAcAAR3WbOMAAQABAAEAASYWcqKAAQABAAEAASjWSihAAQABAAEAASjWRyGABwABAAcAASuWbyOABwABAAcAAS5WfChABwABAAcAAS5WWKQAAQABAAEAATQWViOABwABAAcAATbWYuiABwABAAcAATbWeWhAAQABAAEAATbWZCOAAQABAAEAATmWVGlAAQABAAEAATxWTqYAAQABAAEAAT8WcqZAAQABAAEAAQHWiWlABwABAAcAAQdWnWiABwABAAcAARrWvChABwABAAcAASXWuKXABwABAAcAASiWiKbABwABAAcAATlWlSiAAQABAAEAASiW8aQAAQABAAEAATvW4aMAAQABAAEAATvW86FAAQABAAEAAT6W12WAAQABAAEAASWXJ6nAAQABAAEAATCXG+cACQABAAkAATjXFGYACQABAAkAAT6XDqYABwABAAcAAQQXaWdACQABAAkAAQmXaqXACQABAAkAARHXcedACQABAAkAARpXZ+XACQABAAkAAR/XXyZACQABAAkAASKXS+YABwABAAcAASVXTadABwABAAcAASVXWWaAAQABAAEAASgXTmaABwABAAcAASrXZKZABwABAAcAATBXZ2oAAQABAAEAATBXQyaABwABAAcAATYXf+cABwABAAcAATjXQGaABwABAAcAAT5XbCdACQABAAkAAT5XSSYAAQABAAEAAQEXlyJAAQABAAEAAQPXtWnAAQABAAEAAQlXlGYAAQABAAEAARHXrGqAAQABAAEAAR+XqaqABwABAAcAATMXlqoACQABAAkAAT4XuafACQABAAkAAQOX42gABwABAAcAAQZX72pAAQABAAEAAQZXwaGAAQABAAEAARRX8WfAAQABAAEAASIXyyqABwABAAcAASTXwypACQABAAkAAS1X+agAAQABAAEAATAX+aRAAQABAAEAATLX/iXABwABAAcAATWXyCrABwABAAcAATsX+m4AAQABAAEAAQZYJ2LACQABAAkAAQkYJSXACwABDpgc3oAHAAEABwABHFg3rgABAAEAAQABJNgLZsABAAEAAQABLRgAZsABAAEAAQABOtguKIABAAEAAQABJJht4YABAAEAAQABL5h4JkADAAEACwABAAMAAQABAAEAAQABDhiHZMABAAEAAQABENiUaYAJAAEACQABHBi5LAAJAAEACQABKdiZakAJAAEACQABKdiAZoABAAEAAQABMliqokAJAAEACQABN9iua4AJAAEACQABABjR7IABAAEAAQABCFjN6oABAAEAAQABGRjwbIABAAEAAQABJBjPLIAJAAEACQABJBjorAAJAAEACQABJBjHa8ABAAEAAQABJBj5q4AJAAEACQABJBjd64AJAAEACQABJtjSLEABAAEAAQABJtjhpoABAAEAAQABN5jSZQAJAAEACQABPRjDJoAJAAEACQABBVk3LsABAAEAAQABCxkBIgAHAAEABwABLFkE7wAJAAEACQABLxkgrwAHAAEABwABMdkEr0AJAAEACQABNJkSLEAJAAEACQABN1kgq4AJAAEACQABOhk3LsABAAEAAQABP5kvJ0AJAAEACQABBVlaZUAJAAEACQABCBlUpYABAAEAAQABDZlmp0AJAAEACQABLBlDJsAJAAEACQABLBlG5YAJAAEACQABLtlJ5UABAAEAAQABNFlPJYABAAEAAQABPNlUYkABAAEAAQABEBmIZwAJAAEACQABEtm1pcAJAAEACQABK9mUZcAJAAEACQABBNn+JcABAAEAAQABBNnfYoAJAAEACQABGxniJgAJAAEACQABHdnDJsABAAEAAQABJhny5gAJAAEACQABPFnXJcAJAAEACQABClotJkABAAEAAQABF9pZJwALAAEXmoJSQAEAAQABAAEamoToAAEAAQABAAEt2oToAAkAAQAJAAEU2vOlAAEAAQADAAEACwABAAEAAQADAAEACQABAAkAATVbvmyACQABAAkAATVb6+7AAQABAAEAAQXcEGPACQABAAkAAREcDS9ABwABAAcAARPcOe6ACQABAAkAASncFW9ACQABAAkAASncK68AAQABAAEAATJcNelAAQABAAEAATJcAiDAAQABAAEAATqcKqlAAQABAAEAATqcNyCABwABAAcAAQhcZPCAAQABAAEAARkcWh6AAQABAAEAAR6cXi6ACQABAAkAASQca68ACQABAAkAASncT+9AAQABAAEAASncS6MACQABAAkAAT0cTS9ACQABAAkAAT0cQSzACQABAAkAAT0cV2yABwABAAcAAT/carCABwABAAcAAQKcvjBAAQABAAEAAQhcpSlAAQABAAEAAQhcruCABwABAAcAAQ3crvIACQABAAkAAQ3cvO6ABwABAAcAASQcrDIAAQABAAEAASQcle6ACQABAAkAASbcuOyAAQABAAEAASxchW6AAQABAAEAATHcjXJABwABAAcAATHcqrCABwABAAcAATSckDJACQABAAkAAQgc2K6AAQABAAEAAQrc1J6ABwABAAcAAQ2c/PIAAQABAAEAAQ1dGuFAAQABAAEAATQdWuFAAQABAAEAAQ+dz2VAAQABAAEAAQaes2VACQABAAkAASUerihACQABAAkAATXegigACQABAAkAAQwe4GhACQABAAkAAQ7e42gACQABAAkAASfe9ysACQABAAkAAQOfFatAAQABAAEAAQvfLusACQABAAkAAQufWytAAQABAAEAASzfcasABwABAAcAAREfsi4ACQABAAkAARPfv+4ABwABAAcAATJfl++ABwABAAcAATUfiy4ACQABAAkAATffk25ABwABAAcAAQAf9O4AAQABAAEAAROf0m+ABwABAAcAASFf+++tQDBALwAtQDEAMEAsgDEALUAsgD9AMQAsgAGAf0AiwAGAbIAjgAGAYsAjgAbAQYBjgAzARsBcwAzAY4ArAD6AHMA+gAYAXMAGAEhAXMAIQEnAXMAJwEzAXMALQEzAScBLQFCATMBLQFLAUIBJgwsDCkMLAwjAC8MLAwmACMAJgwmACwMMgwmACYMrADoAPoA6AAJAfoAMgwvACYAMgw1AC8ALQFFAUsBNgFFAS0BNQBoAF4AMgxoADUANQw7DDIMOwxoADIMRAwgADsMIABoADsM6AADAQkBrADiAOgArADZAOIArwDZAKwAnQDZAK8AnQCpANkAIACRAGgAIAApAJEAKQCgAJEAOgCgACkARAwaACAARAwLABoARgBDADoAQwCgADoAVQCgAEMAWACgAFUAWACXAKAATQwLAEQMWwCXAFgAUgCXAFsATwCXAFIA3QOsBHoE+wMHBN0DBwQjBN0DIwSsBN0DfgW8BiYGfgWSBrwGvwbaBs4GvwbgBtoGfgW5BpIGfgW/BrkGfgXgBr8GOQXgBn4FLQVOBTkFTgXgBjkFTgXIBuAGSwXIBk4FxwQqBe4ExwQhBSoFSwWrBcgGqwXzBcgGxwQJBSEFCQVLBSEFCQVpBUsFaQWrBUsFCQVCBWkFvQXzBasFxwTZBAkF9QMjBAcE+AMjBPUDPgSsBCMEPgTlBKwEPgS1BOUEtQTiBOUEtQTTBOIEPgSvBLUEUwSvBD4EdAuVC6YLlQuuC6YLcQuVC3QLaAtxC2ULaAuVC3ELgAuDC2gLgwuVC2gLgAuGC4MLmAuuC5ULkQodC/cKiwqXCrsKiwq7CpEKuwodC5EKnQodC7sKmgodC50KlAqaCogKjwuYC4wLlAodC5oKjwuuC5gLlApHCx0LlApuC0cLlAqPC24LlAquC48L0AquC5QK0wrlCtAK5QquC9AKGguuC+UKIws7CxoLOwtcCxoLXAuuCxoLIws1CzsLWQuuC1wLFws+CzILJgs+CxcLJgtZCz4LJguuC1kLSguuCyYL5AsCDOcL5AsRDAIMSgvkC64LSgsRDOQLSgv5CxEMSguxC/kLsQvYC/kL2AvhC/kLSgtfC7ELXwtTC7ELtwvAC7ELwAvYC7ELtwu9C8AL2wvhC9gLLwLAAsMCLwKGAsACOAJZAi8CWQKGAi8CdwHJAcABegHJAXcBOAJWAlkCOAJEAlYCyQEjAiwCegEjAskBegHnASMCYAHnAXoBZgHVAWAB1QHnAWABZgHSAdUBZgGpAdIBZgGjAakBZgHMAaMBVwHMAWYBaQHMAVcBfQHMAWkBfQHPAcwBfQHYAc8BfQHwAdgBfQHzAfABfQECAvMBfQEaAgICfQEdAhoCfQEpAh0CfQFQAikCfQFTAlACfQFuAlMCfQGSAm4CfQGVApICfQGYApUCfQGgApgCfQGjAqACowKuArcCfQGuAqMCfQGPAq4CfQGUAY8ClAGMAo8CgwGUAX0BgAGUAYMBjAGUAYABlwHGAZQBxgH2AZQB9gGMApQB+QGMAvYBlwG0AcYBtAHDAcYB+QFiAowC+QEOAmICDgKJAmIClwGxAbQBvQHDAbQBoAGxAZcBJgJ3Ag4CdwKJAg4CJgJ0AncCgAKJAncCJgJcAnQCJgJfAlwCMgJfAiYC5wIiAyUD8AIaA+cCGgMiA+cC8AL5AhoD+QIdAxoD+QICAx0DAgMXAx0DAgMUAxcD+QL/AgID+QL8Av8C8AL2AvkClQb+BpsGlQYBB/4GbgaDBoYGRAaDBm4GlQYNBwEHRAaVBoMGRAZlBpUGZQYNB5UGQQZlBkQGQQY4BmUGawazBmUGswYNB2UGwgYNB7MGtwXqBfAFEQZBBgsGEQY4BkEGrgXqBbcFrgXYBeoF2AURBuoF2AU4BhEGrgXABdgF2wU4BtgFKwwuDC0MKwwtDCoMLgwiACEALgwhAC0MIgAlACQAIgAkACEAJQAuAC0AJQAtACQALgA0ADMALgAzAC0ANABdAFwANABcADMAXQBnAGYAXQBmAFwAZwCQAI8AZwCPAGYAkACfAJ4AkACeAI8AnwCWAJUAnwCVAJ4AlgBOAE0AlgBNAJUATgBRAFAATgBQAE0AUQBaAFkAUQBZAFAAWgBXAFYAWgBWAFkAVwBUAFMAVwBTAFYAVABCAEEAVABBAFMAQgBFAEQAQgBEAEEARQA5ADgARQA4AEQAOQAoACcAOQAnADgAKAAfAB4AKAAeACcAHwAZABgAHwAYAB4AGQAKAAkAGQAJABgACgBMDEsMCgBLDAkATAxDDEIMTAxCDEsMQww6DDkMQww5DEIMOgw0DDMMOgwzDDkMNAwxDDAMNAwwDDMMMQwlDCQMMQwkDDAMJQwoDCcMJQwnDCQMKAwrDCoMKAwqDCcM3wbHBsYG3wbGBt4GxwbyBfEFxwbxBcYG8gW8BbsF8gW7BfEFvAWqBakFvAWpBbsFqgVoBWcFqgVnBakFaAVBBUAFaAVABWcFQQUIBQcFQQUHBUAFCAXYBNcECAXXBAcF2ATGBMUE2ATFBNcExgTtBOwExgTsBMUE7QQpBSgF7QQoBewEKQUgBR8FKQUfBSgFIAVKBUkFIAVJBR8FSgVNBUwFSgVMBUkFTQUsBSsFTQUrBUwFLAU4BTcFLAU3BSsFOAV9BXwFOAV8BTcFfQUlBiQGfQUkBnwFJQa7BroGJQa6BiQGuwaRBpAGuwaQBroGkQa4BrcGkQa3BpAGuAa+Br0GuAa9BrcGvgbNBswGvgbMBr0GzQbZBtgGzQbYBswG2QbfBt4G2QbeBtgG9gocCxsL9gobC/UKHAtGC0ULHAtFCxsLRgttC2wLRgtsC0ULbQuOC40LbQuNC2wLjguLC4oLjguKC40LiwuXC5YLiwuWC4oLlwuUC5MLlwuTC5YLlAuCC4ELlAuBC5MLgguFC4QLgguEC4ELhQt/C34LhQt+C4QLfwtnC2YLfwtmC34LZwtkC2MLZwtjC2YLZAtwC28LZAtvC2MLcAtzC3ILcAtyC28LcwulC6QLcwukC3ILpQutC6wLpQusC6QLrQvjC+ILrQviC6wL4wvmC+UL4wvlC+IL5gsBDAAM5gsADOULAQwQDA8MAQwPDAAMEAz4C/cLEAz3Cw8M+AvgC98L+AvfC/cL4AvaC9kL4AvZC98L2gvXC9YL2gvWC9kL1wu/C74L1wu+C9YLvwu8C7sLvwu7C74LvAu2C7ULvAu1C7sLtguwC68LtguvC7ULsAtSC1ELsAtRC68LUgteC10LUgtdC1ELXgtJC0gLXgtIC10LSQslCyQLSQskC0gLJQsWCxULJQsVCyQLFgsxCzALFgswCxULMQs9CzwLMQs8CzALPQtYC1cLPQtXCzwLWAtbC1oLWAtaC1cLWws6CzkLWws5C1oLOgs0CzMLOgszCzkLNAsiCyELNAshCzMLIgsZCxgLIgsYCyELGQvkCuMKGQvjChgL5ArSCtEK5ArRCuMK0grPCs4K0grOCtEKzwqTCpIKzwqSCs4KkwqHCoYKkwqGCpIKhwqZCpgKhwqYCoYKmQqcCpsKmQqbCpgKnAq6CrkKnAq5CpsKugqWCpUKugqVCrkKlgqKCokKlgqJCpUKigqQCo8KigqPCokKkAr2CvUKkAr1Co8KvwHIAccBvwHHAb4ByAErAioCyAEqAscBKwIiAiECKwIhAioCIgLmAeUBIgLlASEC5gHUAdMB5gHTAeUB1AHRAdAB1AHQAdMB0QGoAacB0QGnAdABqAGiAaEBqAGhAacBogHLAcoBogHKAaEBywHOAc0BywHNAcoBzgHXAdYBzgHWAc0B1wHvAe4B1wHuAdYB7wHyAfEB7wHxAe4B8gEBAgAC8gEAAvEBAQIZAhgCAQIYAgACGQIcAhsCGQIbAhgCHAIoAicCHAInAhsCKAJPAk4CKAJOAicCTwJSAlECTwJRAk4CUgJtAmwCUgJsAlECbQKRApACbQKQAmwCkQKUApMCkQKTApAClAKXApYClAKWApMClwKfAp4ClwKeApYCnwKiAqECnwKhAp4CogK2ArUCogK1AqECtgKtAqwCtgKsArUCrQKOAo0CrQKNAqwCjgKLAooCjgKKAo0CiwJhAmACiwJgAooCYQKIAocCYQKHAmACiAJ/An4CiAJ+AocCfwJ2AnUCfwJ1An4CdgJzAnICdgJyAnUCcwJbAloCcwJaAnICWwJeAl0CWwJdAloCXgIxAjACXgIwAl0CMQIlAiQCMQIkAjACJQINAgwCJQIMAiQCDQL4AfcBDQL3AQwC+AH1AfQB+AH0AfcB9QHFAcQB9QHEAfQBxQHCAcEBxQHBAcQBwgG8AbsBwgG7AcEBvAGzAbIBvAGyAbsBswGwAa8BswGvAbIBsAGfAZ4BsAGeAa8BnwGWAZUBnwGVAZ4BlgGTAZIBlgGSAZUBkwGLAYoBkwGKAZIBiwF/AX4BiwF+AYoBfwGCAYEBfwGBAX4BggF8AXsBggF7AYEBfAFoAWcBfAFnAXsBaAFWAVUBaAFVAWcBVgFlAWQBVgFkAVUBZQFfAV4BZQFeAWQBXwF5AXgBXwF4AV4BeQF2AXUBeQF1AXgBdgG/Ab4BdgG+AXUBvwKFAoQCvwKEAr4ChQJYAlcChQJXAoQCWAJVAlQCWAJUAlcCVQJDAkICVQJCAlQCQwI3AjYCQwI2AkICNwIuAi0CNwItAjYCLgLCAsECLgLBAi0CwgK/Ar4CwgK+AsECqwTkBOMEqwTjBKoE5AThBOAE5ATgBOME4QTSBNEE4QTRBOAE0gS0BLME0gSzBNEEtASuBK0EtAStBLMErgRSBFEErgRRBK0EUgQ9BDwEUgQ8BFEEPQQiBCEEPQQhBDwEIgT5A/cDIgT3AyEE+QP2A/QD+QP0A/cD9gMIBAYE9gMGBPQDCAT8A/oDCAT6AwYE/APeA9wD/APcA/oD3gN5BHgE3gN4BNwDeQSrBKoEeQSqBHgEIQMZAxgDIQMYAyADGQMcAxsDGQMbAxgDHAMWAxUDHAMVAxsDFgMTAxIDFgMSAxUDEwMBAwADEwMAAxIDAQP+Av0CAQP9AgAD/gL7AvoC/gL6Av0C+wL4AvcC+wL3AvoC+AL1AvQC+AL0AvcC9QLvAu4C9QLuAvQC7wLmAuUC7wLlAu4C5gIkAyMD5gIjA+UCJAMhAyADJAMgAyMDwwD8APsAwwD7AMIA/AAFAQQB/AAEAfsABQEaARkBBQEZAQQBGgEyATEBGgExARkBMgFBAUABMgFAATEBQQFKAUkBQQFJAUABSgFEAUMBSgFDAUkBRAE1ATQBRAE0AUMBNQEsASsBNQErATQBLAEmASUBLAElASsBJgEgAR8BJgEfASUBIAEXARYBIAEWAR8BFwH5APgAFwH4ABYB+QAIAQcB+QAHAfgACAECAQEBCAEBAQcBAgHnAOYAAgHmAAEB5wDhAOAA5wDgAOYA4QDYANcA4QDXAOAA2ACoAKcA2ACnANcAqACcAJsAqACbAKcAnACuAK0AnACtAJsArgCrAKoArgCqAK0AqwByAHEAqwBxAKoAcgCNAIwAcgCMAHEAjQCKAIkAjQCJAIwAigCxALAAigCwAIkAsQC0ALMAsQCzALAAtAC7ALoAtAC6ALMAuwDAAL8AuwC/ALoAwADDAMIAwADCAL8AAAcMBwsHAAcLB/8GDAfBBsAGDAfABgsHwQayBrEGwQaxBsAGsgZqBmkGsgZpBrEGagZkBmMGagZjBmkGZAY3BjYGZAY2BmMGNwbaBdkFNwbZBTYG2gXXBdYF2gXWBdkF1wW/Bb4F1wW+BdYFvwWtBawFvwWsBb4FrQW2BbUFrQW1BawFtgXvBe4FtgXuBbUF7wXpBegF7wXoBe4F6QUQBg8G6QUPBugFEAYKBgkGEAYJBg8GCgZABj8GCgY/BgkGQAZDBkIGQAZCBj8GQwZtBmwGQwZsBkIGbQaFBoQGbQaEBmwGhQaCBoEGhQaBBoQGggaUBpMGggaTBoEGlAaaBpkGlAaZBpMGmgb9BvwGmgb8BpkG/QYAB/8G/Qb/BvwGUAvPC7oLVgvPC1AL9gvPC1YL6gsLDO0L9gvqC88L9gsLDOoL9gv8CwsM/AsXDAsMDgwXDPwL1QLeAtsC5ALeAtUC5ALhAt4C5AIOA+ECDgMtA+ECLQNCA+ECMANCAy0D5AIRAw4DMANRA0IDOQNRAzADUQNjA1cDOQNFA1EDRQNjA1EDOQM/A0UDSwNjA0UD5AILAxED6gILA+QC6gLzAgsDSwNmA2MDSwNuA2YDSwNgA24DVANgA0sDVANdA2ADAgAUAAUAQQxQDEoMAgAXABQAUAwXAAIARwxQDEEMRwwXAFAMVgwXAEcMVgwOABcAugH/AfwBugEFAv8BtwEFAroB4QG3AaYB4QEFArcB4QEUAgUC4QELAhQCCwI1AhQCNQI7Aj4CCwI7AjUC4QEgAgsC4QERAiAC5AERAuEB5AHtAREC0wDlANYA0wDuAOUAggDuANMAggAVAe4AhQAVAYIAPQBMAEkATADHAIUAxwAVAYUAZQBMAD0AZQCjAEwAowDHAEwA3AAVAccAZQCmAKMAZQCUAKYAawCUAGUA3AASARUB3wASAdwA3wDxABIB7wkWCgEK7wltChYK7AltCu8J7AmpCm0K+AmpCuwJYwiiCIcIIQiiCGMIcAqpCvgJ2gg4CfAIIQirCKIIigg4CdoIIQg2CKsIcAq1CqkKrwc2CCEIcAqjCrUKcAqyCqMKigh8CTgJjgqyCnAKqgbXBrAGqgbUBtcGugXUBqoG0gXUBroFnQm1CZQJfAmaCYsJnQkxCrUJjgqgCrIKmgkxCp0Jjgq4CqAKfAkxCpoJiggxCnwJ0gWJBtQGggeXB6AHnQevB6kHZweXB4IHnQc2CK8HZwedB5cHZwc2CJ0HSQc2CGcH0gVKBokGdQVKBtIFjQVKBnUFZwpqClUKVAgxCooIMQpSCkkKZwpzCmoKGQdJByIHBAdJBxkHZwqsCnMKBAc2CEkHUgqsCmcKMQqsClIKVAisCjEKjQUCBkoGywY2CAQHywYACDYIjQXeBQIGrAriCs0KVAjiCqwKVAjWCuIK1gruCuIKVAjGCdYKxgn8CtYKQgi9CVQIvQnGCVQInwXeBY0FnwWcBd4FFwZHBlMGXAZ0BmIG/wVHBhcGXAZ3BnQGQgiXCb0J/wVcBkcG/wV3BlwG8Qr8CsYJQgg1CZcJ/wU7BncG1QX/BcwFywbcBwAI1QU7Bv8FtAU7BtUF5wU7BrQFRQg1CUIIKQbcB8sGDgY7BucFDgYdBjsGBQYdBg4GKQZhB9wHYQfWB9wHcgg1CUUIYQfBB9YHKQaIB2EHjQg1CXIIjQgsCTUJuggsCY0IwwgFCboIBQksCboIwwgICQUJKQZ5B4gHKQZkB3kHKQZqB2QHMgZqBykGUAaYBjIGmAZqBzIGoQZqB5gGegLJAroCgwLJAnoCQQLJAoMCfQKrAkECqwLJAkECqwLMAskCqwLSAswCqwLGAtICfQK9AqsCRwJoAmUCaAK9An0CSgJoAkcCSgK9AmgCSgKxAr0CcQKxAkoCvwNQBCYEuQNQBL8DtgNQBLkDvANQBLYDowQ2BaYEqQQ2BaMEqQRsBTYFUARsBakEvAO4BFAEuARsBVAEvANWBLgE3ARsBbgEvAMpBFYEKQRoBFYEsAMRBLwDEQQpBLwDbAV4BXIFqgMRBLADoQPgA6oD4AMRBKoD3AR4BWwF3ARmBXgFoQPaA+AD5AMLBOADCwQRBOADpwPaA6EDpwPUA9oD5AMOBAsEmAOnA5sDmAPUA6cDmAPFA9QDmAPRA8UDLARoBCkErQPRA5gD6gMOBOQD6gMCBA4E8AMCBOoD3ARIBWYF8QRIBdwELARiBGgENQRiBCwENQRBBGIEOQF0AWwBOQGJAXQBSAFOATkBTgGJATkBPAFOAUgBPwFOATwBVAGJAU4BVAGRAYkBVAGGAZEBWgGGAVQBWgFjAYYBfgjACJMIfggCCcAIhAgCCX4IhAgyCQIJhAhwCTIJZgiECF0IhAi4CXAJZgi4CYQIsQi4CWYIsQjmCbgJ3QjmCbEI3QgKCuYJ3QgNCgoK9ggNCt0IDQofCiUK9ggfCg0K9giRCR8K/AiRCfYI/AgfCZEJ/gk6ChMK8gkcCv4JHAo6Cv4JCwkfCfwI8gkiChwKBwoiCvIJBwoZCiIKBwo0ChkKBworCjQKwAkrCgcKwAlGCisKrAkoCsAJKApGCsAJrAkuCigKhQkuCqwJeQkuCoUJdgkuCnkJdglMCi4KdgndCUwK3Qk3CkwKpgndCXYJpgnJCd0JEAo3Ct0JuQvOC80LuQvNC7gLzgvpC+gLzgvoC80L6QvsC+sL6QvrC+gL7AsKDAkM7AsJDOsLCgwWDBUMCgwVDAkMFgwNDAwMFgwMDBUMDQz7C/oLDQz6CwwM+wv1C/QL+wv0C/oL9QtVC1QL9QtUC/QLVQtPC04LVQtOC1QLTwu5C7gLTwu4C04L2gLdAtwC2gLcAtkC3QLgAt8C3QLfAtwC4AJBA0AD4AJAA98CQQNQA08DQQNPA0ADUANWA1UDUANVA08DVgNiA2EDVgNhA1UDYgNlA2QDYgNkA2EDZQNtA2wDZQNsA2QDbQNfA14DbQNeA2wDXwNcA1sDXwNbA14DXANTA1IDXANSA1sDUwNKA0kDUwNJA1IDSgNEA0MDSgNDA0kDRAM+Az0DRAM9A0MDPgM4AzcDPgM3Az0DOAMvAy4DOAMuAzcDLwMsAysDLwMrAy4DLAMNAwwDLAMMAysDDQMQAw8DDQMPAwwDEAMKAwkDEAMJAw8DCgPyAvECCgPxAgkD8gLpAugC8gLoAvEC6QLjAuIC6QLiAugC4wLUAtMC4wLTAuIC1ALaAtkC1ALZAtMCTwwBAAAATwwAAE4MAQAEAAMAAQADAAAABAATABIABAASAAMAEwAWABUAEwAVABIAFgANAAwAFgAMABUADQBVDFQMDQBUDAwAVQxGDEUMVQxFDFQMRgxADD8MRgw/DEUMQAxJDEgMQAxIDD8MSQxPDE4MSQxODEgM/gEEAgMC/gEDAv0BBAITAhICBAISAgMCEwI0AjMCEwIzAhICNAI9AjwCNAI8AjMCPQI6AjkCPQI5AjwCOgIKAgkCOgIJAjkCCgIfAh4CCgIeAgkCHwIQAg8CHwIPAh4CEALsAesBEALrAQ8C7AHjAeIB7AHiAesB4wHgAd8B4wHfAeIB4AGlAaQB4AGkAd8BpQG2AbUBpQG1AaQBtgG5AbgBtgG4AbUBuQH7AfoBuQH6AbgB+wH+Af0B+wH9AfoB5ADtAOwA5ADsAOMA7QAUARMB7QATAewAFAERARABFAEQARMBEQHwAO8AEQHvABAB8ADeAN0A8ADdAO8A3gDbANoA3gDaAN0A2wDGAMUA2wDFANoAxgCiAKEAxgChAMUAogClAKQAogCkAKEApQCTAJIApQCSAKQAkwBqAGkAkwBpAJIAagBkAGMAagBjAGkAZAA8ADsAZAA7AGMAPABIAEcAPABHADsASABLAEoASABKAEcASwCEAIMASwCDAEoAhACBAIAAhACAAIMAgQDSANEAgQDRAIAA0gDVANQA0gDUANEA1QDkAOMA1QDjANQARgZbBloGRgZaBkUGWwZhBmAGWwZgBloGYQZzBnIGYQZyBmAGcwZ2BnUGcwZ1BnIGdgY6BjkGdgY5BnUGOgYcBhsGOgYbBjkGHAYEBgMGHAYDBhsGBAYNBgwGBAYMBgMGDQbmBeUFDQblBQwG5gWzBbIF5gWyBeUFswXUBdMFswXTBbIF1AXLBcoF1AXKBdMFywX+Bf0FywX9BcoF/gUWBhUG/gUVBv0FFgZSBlEGFgZRBhUGUgZGBkUGUgZFBlEGyALLAsoCyALKAscCywLRAtACywLQAsoC0QLFAsQC0QLEAtACxQKqAqkCxQKpAsQCqgK8ArsCqgK7AqkCvAKwAq8CvAKvArsCsAJwAm8CsAJvAq8CcAJJAkgCcAJIAm8CSQJGAkUCSQJFAkgCRgJkAmMCRgJjAkUCZAJnAmYCZAJmAmMCZwJ8AnsCZwJ7AmYCfAJAAj8CfAI/AnsCQAKCAoECQAKBAj8CggJ5AngCggJ4AoECeQK5ArgCeQK4AngCuQLIAscCuQLHArgCTwSoBKcETwSnBE4EqASiBKEEqAShBKcEogSlBKQEogSkBKEEpQQ1BTQFpQQ0BaQENQVrBWoFNQVqBTQFawVxBXAFawVwBWoFcQV3BXYFcQV2BXAFdwVlBWQFdwVkBXYFZQVHBUYFZQVGBWQFRwXwBO8ERwXvBEYF8ATbBNoE8ATaBO8E2wS3BLYE2wS2BNoEtwRVBFQEtwRUBLYEVQRnBGYEVQRmBFQEZwRhBGAEZwRgBGYEYQRABD8EYQQ/BGAEQAQ0BDMEQAQzBD8ENAQrBCoENAQqBDMEKwQoBCcEKwQnBCoEKAQQBA8EKAQPBCcEEAQKBAkEEAQJBA8ECgQNBAwECgQMBAkEDQQBBAAEDQQABAwEAQTvA+4DAQTuAwAE7wPpA+gD7wPoA+4D6QPjA+ID6QPiA+gD4wPhA98D4wPfA+ID4QPbA9kD4QPZA98D2wPVA9MD2wPTA9kD1QPGA8QD1QPEA9MDxgPSA9ADxgPQA8QD0gOuA6wD0gOsA9ADrgOZA5cDrgOXA6wDmQOcA5oDmQOaA5cDnAOoA6YDnAOmA5oDqAOiA6ADqAOgA6YDogOrA6kDogOpA6ADqwOxA68DqwOvA6kDsQO9A7sDsQO7A68DvQO3A7UDvQO1A7sDtwO6A7gDtwO4A7UDugPAA74DugO+A7gDwAMlBCQEwAMkBL4DJQRPBE4EJQROBCQEcwGIAYcBcwGHAXIBiAGQAY8BiAGPAYcBkAGFAYQBkAGEAY8BhQFiAWEBhQFhAYQBYgFZAVgBYgFYAWEBWQFTAVIBWQFSAVgBUwFNAUwBUwFMAVIBTQE+AT0BTQE9AUwBPgE7AToBPgE6AT0BOwFHAUYBOwFGAToBRwE4ATcBRwE3AUYBOAFrAWoBOAFqATcBawFzAXIBawFyAWoB1gbTBtIG1gbSBtUG0waIBocG0waHBtIGiAZJBkgGiAZIBocGSQYBBgAGSQYABkgGAQbdBdwFAQbcBQAG3QWbBZoF3QWaBdwFmwWeBZ0FmwWdBZoFngWMBYsFngWLBZ0FjAV0BXMFjAVzBYsFdAXRBdAFdAXQBXMF0QW5BbgF0QW4BdAFuQWpBqgGuQWoBrgFqQavBq4GqQauBqgGrwbWBtUGrwbVBq4GNwl7CXoJNwl6CTYJewmKCYkJewmJCXoJigmZCZgJigmYCYkJmQmcCZsJmQmbCZgJnAmTCZIJnAmSCZsJkwm0CbMJkwmzCZIJtAkwCi8KtAkvCrMJMApICkcKMApHCi8KSApRClAKSApQCkcKUQpmCmUKUQplClAKZgpUClMKZgpTCmUKVAppCmgKVApoClMKaQpyCnEKaQpxCmgKcgqrCqoKcgqqCnEKqwrMCssKqwrLCqoKzArhCuAKzArgCssK4QrtCuwK4QrsCuAK7QrVCtQK7QrUCuwK1Qr7CvoK1Qr6CtQK+wrwCu8K+wrvCvoK8ArFCcQJ8ArECe8KxQm8CbsJxQm7CcQJvAmWCZUJvAmVCbsJlgk0CTMJlgkzCZUJNAkrCSoJNAkqCTMJKwkECQMJKwkDCSoJBAkHCQYJBAkGCQMJBwnCCMEIBwnBCAYJwgi5CLgIwgi4CMEIuQiMCIsIuQiLCLgIjAhxCHAIjAhwCIsIcQhECEMIcQhDCHAIRAhBCEAIRAhACEMIQQhTCFIIQQhSCEAIUwiJCIgIUwiICFIIiQjZCNgIiQjYCIgI2QjvCO4I2QjuCNgI7wg3CTYJ7wg2Ce4IoQiqCKkIoQipCKAIqgg1CDQIqgg0CKkINQj/B/4HNQj+BzQI/wfbB9oH/wfaB/4H2wfVB9QH2wfUB9oH1QfAB78H1Qe/B9QHwAdgB18HwAdfB78HYAeHB4YHYAeGB18Hhwd4B3cHhwd3B4YHeAdjB2IHeAdiB3cHYwdpB2gHYwdoB2IHaQegBp8GaQefBmgHoAaXBpYGoAaWBp8GlwZPBk4GlwZOBpYGTwYxBjAGTwYwBk4GMQYoBicGMQYnBjAGKAbKBskGKAbJBicGygYDBwIHygYCB8kGAwcYBxcHAwcXBwIHGAchByAHGAcgBxcHIQdIB0cHIQdHByAHSAdmB2UHSAdlB0cHZgeBB4AHZgeAB2UHgQefB54HgQeeB4AHnweWB5UHnweVB54HlgecB5sHlgebB5UHnAeoB6cHnAenB5sHqAeuB60HqAetB6cHrgcgCB8IrgcfCK0HIAhiCGEIIAhhCB8IYgiGCIUIYgiFCGEIhgihCKAIhgigCIUIAAoVChQKAAoUCv8JFQpsCmsKFQprChQKbAqoCqcKbAqnCmsKqAq0CrMKqAqzCqcKtAqiCqEKtAqhCrMKogqxCrAKogqwCqEKsQqfCp4KsQqeCrAKnwq3CrYKnwq2Cp4KtwqNCowKtwqMCrYKjQpvCm4KjQpuCowKbwr3CfYJbwr2CW4K9wnrCeoJ9wnqCfYJ6wnuCe0J6wntCeoJ7gkACv8J7gn/Ce0JOQobChoKOQoaCjgKGwohCiAKGwogChoKIQoYChcKIQoXCiAKGAozCjIKGAoyChcKMwoqCikKMwopCjIKKgpFCkQKKgpECikKRQonCiYKRQomCkQKJwotCiwKJwosCiYKLQpLCkoKLQpKCiwKSwo2CjUKSwo1CkoKNgoPCg4KNgoOCjUKDwrcCdsJDwrbCQ4K3AnICccJ3AnHCdsJyAmlCaQJyAmkCccJpQl1CXQJpQl0CaQJdQl4CXcJdQl3CXQJeAmECYMJeAmDCXcJhAmrCaoJhAmqCYMJqwm/Cb4Jqwm+CaoJvwkGCgUKvwkFCr4JBgrxCfAJBgrwCQUK8Qn9CfwJ8Qn8CfAJ/QkSChEK/QkRCvwJEgo5CjgKEgo4ChEKkgi/CL4Ikgi+CJEIvwgBCQAJvwgACb4IAQkxCTAJAQkwCQAJMQlvCW4JMQluCTAJbwm3CbYJbwm2CW4JtwnlCeQJtwnkCbYJ5QkJCggK5QkICuQJCQoMCgsKCQoLCggKDAokCiMKDAojCgsKJAoeCh0KJAodCiMKHgqQCY8JHgqPCR0KkAkeCR0JkAkdCY8JHgkKCQkJHgkJCR0JCgn7CPoICgn6CAkJ+wj1CPQI+wj0CPoI9QjcCNsI9QjbCPQI3AiwCK8I3AivCNsIsAhlCGQIsAhkCK8IZQhcCFsIZQhbCGQIXAiDCIIIXAiCCFsIgwh9CHwIgwh8CIIIfQiSCJEIfQiRCHwIjQOlA58DjQO0A6UDjQOQA7QDFQioCJ8IFQgnCKgIsgcnCBUIWwcnCLIHWwc/CCcIHwc/CFsHHwf3Bz8IHwfNB/cH+wbNBx8HzQcPCAkI+wYPCM0H+wZ/Bw8IpwZ/B/sGpwbKB38HpwblB8oHpwZwB+UHpwYrB3AHjAYrB6cGWAclB4UHKwclB1gHjAYlBysHGwjjCFoIGwgiCeMI2QciCRsIdgciCdkHkQQDBbIEdgdkCSIJXwYlB4wGkQRXBQMFbgRXBZEEbgSZBVcFdgevCWQJEAcXCXYHFwmvCXYHRASZBW4EXwYQByUHRARfBpkFFwQ4BEQEOARZBEQEWQSgBEQEoARfBkQEEAeBCBcJgQhJCRcJTwmvCRcJTwlhCa8JYQnMCa8JXwaBCBAHWQSDBKAEgwR0BKAElAS7BKAEuwRfBqAEXwbfB4EI3we3CIEIRglJCYEITwltCWEJagltCU8JcQR0BIMEuwQSBV8GEgXfB18GEgUqCN8Hbwi3CN8HbwjXCLcIFwQaBDgE1gQqCBIFlASXBLsE1gTHByoIJAXHB9YEyQXHByQFyQVtB8cHJwVtB8kFJwX9B20H6wT9BycF6wRpCP0HmgRpCOsEmgTgCGkImgQTB+AIEwccCeAIjgQTB5oEjgT4BhMH+AYKBxMHCgc0BxMHTAccCRMHawSKBY4EigX4Bo4EigX1BvgGawT6BIoF+gQwBYoFXQX1BooFuAe1B0wHtQfxB0wH8QccCUwH8QdeCRwJXQWPBvUGjwYHB/UGXQV9Bo8G3QYHB48GtQe7B/EHuwcYCPEHMwheCfEHawTNBPoEvgQwBfoEvgTKBDAFuAe+B7UHEggYCLsHTQTNBGsETQSdBM0EGAV9Bl0FMwi9CF4JvQiOCV4JGAX5BX0G+QUIBn0GCAYvBn0GeAhsCDMIbAi9CDMIbAjSCL0IOwlDCb0IQwmOCb0IeAh7CGwIpQjSCGwITQSLBJ0EiwR9BJ0E3QYcBwcHGAWHBfkFhwWTBfkFIAYvBggGzAjSCKUIDAWEBRgFhAWHBRgFLwSIBE0EiASLBE0EgAR9BIsELwRlBIgEQwnDCY4JOwlACUMJfwnDCUMJ/QSEBQwF/QSBBYQFLwQgBGUEkAWTBYcF3QYoBxwH/QRaBYEFWgVvBYEFHQQgBC8E8gYoB90GfwngCcMJ9ARaBf0E9AQeBVoFHgVgBVoF1wngCX8JLgd8B0MH6Ad8By4H6AfrB3wH6Ac5COsHAAUeBfQEAAUbBR4FVAVgBR4F8gZABygH6AeZCDkIiwfoB5QHDwUbBQAFBgjoB4sH6AfGCJkIBgjGCOgHBgjtCMYISwjtCAYI7gdLCPQHPAhLCO4HaAZAB/IGlgVAB2gGQwrZCnwKSwj/CO0IPAj/CEsIlgWOB0AHQwoIC9kK9QkIC0MKPwWOB5YF9QlNCwgLoAlNC/UJPwXiB44HBgUsBj8FLAbiBz8FoAl6C00LZwm+CqAJvgp6C6AJUQj/CDwIogXiBywGJAhRCC0IogVZBuIHWQYeCOIHdQhRCCQIUQgUCf8IvgogC3oLIAuJC3oLZwn0Cr4KFAk9CmcJPQr0CmcJdQgUCVEIWQbsBh4I7AauCB4IogWlBVkGFAl5Cj0K7wauCOwGngbpBu8G6QauCO8GrggUCXUIFAnpCXkKFAlPCukJrghPChQJpAbpBp4G4wY9B+kGPQeuCOkG4wY6Bz0H0weuCD0HrghYCk8KrgiyCVgK0weyCa4I0wfUCbIJowfUCdMHowf7CdQJAwj7CaMHAwh2CvsJ4waRBzoHAwjoCnYKcQaRB+MGcQYDCJEHcQboCgMI7QXoCnEG7QURC+gKewURC+0FewVECxELPAVEC3sFPAV3C0QLFQXRBjwF0QZ/CjwFfwp3CzwFfwqSC3cL0QbaCX8K2gkECn8KBApeCn8KXgqvCn8KxArrCn8K6wqSC38K0QZhCtoJFQVWBtEGVgYjBtEGrQacCNEGnAhhCtEGFQXDBVYGGgYjBlYGxAoCC+sKCwuSC+sKpgqvCl4K/woCC8QK9wTDBRUFrQZICJwIMAjqCJwI6ghhCpwICwubC5ILMAi0COoIEQlhCuoI9wRjBcMFYwVFBcMFEQmFCmEKYgtBCwsLQQubCwsLrQYMCEgITAmCCREJggmFChEJYgtrC0ELfQubC0EL9wTQBGMFMwVFBWMF3wTQBPcErQasBwwIrAemBwwITAmpCYIJiAmFCoIJowmpCUwJ4wmFCogJoAubC30LoAujC5sL4wncCoUKrQZeB6wHmgemB6wHgAZeB60GwQTQBN8EMAiQCLQI4wkFC9wKPgZeB4AGWwpACuMJQAoFC+MJPgY3B14HNwdGB14HWwpkCkAKggoFC0AKPgYWBzcHMQdGBzcH+geQCDAI9gUWBz4GggoUCwUL9gV6BhYHegbmBhYHxgV6BvYF+gdgCJAIggrBChQLwQopCxQLxwrBCoIKxwrKCsEK3wopC8EKqAV6BsYFLAspC98KLAs4CykLsQV6BqgFsQU1BnoG5AXmBnoG+gdOCGAI0AdOCPoHzwU1BrEFLAsvCzgLzwUUBjUG4QUUBs8F/AUUBuEF0AdXCE4I5AVNBuYGxAdXCNAHUQVNBuQFxAeWCFcITweWCMQHcweWCE8HSgToBMQERwToBEoEXwToBEcE2APtA+cDzAPtA9gDzwPtA8wD/wMyBBQElgjPCMkIBQQyBP8DcwfPCJYI8wglCS8JwwPtA88D+QglCfMIyQPtA8MDBQQ7BDIE+QgOCSUJUgfPCHMH8wM7BAUEyQPzA+0DyQM7BPMDVQfPCFIH6ARNBlEFXwRNBugEXARNBl8ETQbFBrYGOwRNBlwEyQNNBjsEyQPFBk0G0gsaDBQM8wsaDNILzAsaDPMLxgsaDMwL3gsaDMYL3gsdDBoM3gsgDB0MtAsgDN4L8AsgDLQL8AsjDCAM8As4DCMMJAEwASoBHgEwASQBDAEwAR4B9wAwAQwB9AAwAfcAAAEwAfQAyQs4DPALwws4DMkLBQw4DMMLMAFdAVEBAAFdATABBQw+DDgMBQxTDD4M0ABdAQABDwFdAdAAXQGdAZoBDwGdAV0BHQBAACwACABAAB0ADwGuAZ0BDwHqAa4BCABuAEAAEQBuAAgAmwLYAs8C/wtTDAUMmwLtAtgC1QtTDP8LCAxTDNULtALtApsCCAwRAFMMCAxuABEACAJrAk0CBQM2AzMDBQM8AzYDCAM8AwUDawLtArQCFwJrAggCFwLtAmsCPANOA0gDPANaA04DCANaAzwDdgBuAAgM7QJaAwgDFwJaA+0CiADNAMoAiADrAM0AWgN2A2sDmgDrAIgAFwJ2A1oDbgDrAJoAdgDrAG4A6gF2AxcCDwF2A+oB6wB2Aw8BdgB2A+sAdgB/AHYDpAOzA7IDpAOyA6MDswOPA44DswOOA7IDjwOMA4sDjwOLA44DjAOeA50DjAOdA4sDngOkA6MDngOjA50DJAkNCQwJJAkMCSMJDQn4CPcIDQn3CAwJ+AjyCPEI+AjxCPcI8gguCS0J8ggtCfEILgkkCSMJLgkjCS0JEwwZDBgMEwwYDBIMGQwcDBsMGQwbDBgMHAwfDB4MHAweDBsMHwwiDCEMHwwhDB4MIgw3DDYMIgw2DCEMNww9DDwMNww8DDYMPQxSDFEMPQxRDDwMUgwQAA8AUgwPAFEMEAAHAAYAEAAGAA8ABwAcABsABwAbAAYAHAArACoAHAAqABsAKwA/AD4AKwA+ACoAPwBtAGwAPwBsAD4AbQCZAJgAbQCYAGwAmQCHAIYAmQCGAJgAhwDJAMgAhwDIAIYAyQDMAMsAyQDLAMgAzADqAOkAzADpAMsA6gAOAQ0B6gANAekADgHPAM4ADgHOAA0BzwD/AP4AzwD+AM4A/wDzAPIA/wDyAP4A8wD2APUA8wD1APIA9gALAQoB9gAKAfUACwEdARwBCwEcAQoBHQEjASIBHQEiARwBIwEpASgBIwEoASIBKQEvAS4BKQEuASgBLwFQAU8BLwFPAS4BUAFcAVsBUAFbAU8BXAGZAZgBXAGYAVsBmQGcAZsBmQGbAZgBnAGtAawBnAGsAZsBrQHpAegBrQHoAawB6QEWAhUC6QEVAugBFgIHAgYCFgIGAhUCBwJMAksCBwJLAgYCTAJqAmkCTAJpAksCagKzArICagKyAmkCswKaApkCswKZArICmgLOAs0CmgLNApkCzgLXAtYCzgLWAs0C1wLsAusC1wLrAtYC7AIHAwYD7AIGA+sCBwMEAwMDBwMDAwYDBAMyAzEDBAMxAwMDMgM1AzQDMgM0AzEDNQM7AzoDNQM6AzQDOwNHA0YDOwNGAzoDRwNNA0wDRwNMA0YDTQNZA1gDTQNYA0wDWQNqA2kDWQNpA1gDagN1A3QDagN0A2kDdQN+AH0AdQN9AHQDfgB1AHQAfgB0AH0AdQAHDAYMdQAGDHQABwzUC9MLBwzTCwYM1Av+C/0L1Av9C9ML/gsEDAMM/gsDDP0LBAzCC8ELBAzBCwMMwgvIC8cLwgvHC8ELyAvvC+4LyAvuC8cL7wuzC7IL7wuyC+4LswvdC9wLswvcC7IL3QvFC8QL3QvEC9wLxQvLC8oLxQvKC8QLywvyC/ELywvxC8oL8gvRC9AL8gvQC/EL0QsTDBIM0QsSDNALpwgmCCUIpwglCKYIJgg+CD0IJgg9CCUIPgj2B/UHPgj1Bz0I9gfMB8sH9gfLB/UHzAcICAcIzAcHCMsHCAgOCA0ICAgNCAcIDgh+B30HDgh9Bw0IfgfJB8gHfgfIB30HyQfkB+MHyQfjB8gH5AdvB24H5AduB+MHbwcqBykHbwcpB24HKgdXB1YHKgdWBykHVweEB4MHVweDB1YHhAckByMHhAcjB4MHJAcPBw4HJAcOByMHDwd1B3QHDwd0Bw4HdQfYB9cHdQfXB3QH2AcaCBkI2AcZCNcHGghZCFgIGghYCBkIWQjiCOEIWQjhCFgI4gghCSAJ4gggCeEIIQljCWIJIQliCSAJYwmuCa0JYwmtCWIJrgnLCcoJrgnKCa0JywlgCV8JywlfCcoJYAlsCWsJYAlrCV8JbAlpCWgJbAloCWsJaQlOCU0JaQlNCWgJTgkWCRUJTgkVCU0JFglICUcJFglHCRUJSAlFCUQJSAlECUcJRQmACH8IRQl/CEQJgAi2CLUIgAi1CH8ItgjWCNUItgjVCLUI1ghuCG0I1ghtCNUIbgjeB90HbgjdB20I3gcpCCgI3gcoCN0HKQjGB8UHKQjFBygIxgdsB2sHxgdrB8UHbAf8B/sHbAf7B2sH/AdoCGcI/AdnCPsHaAjfCN4IaAjeCGcI3wgbCRoJ3wgaCd4IGwldCVwJGwlcCRoJXQmNCYwJXQmMCVwJjQnCCcEJjQnBCYwJwgnfCd4JwgneCcEJ3wnWCdUJ3wnVCd4J1gl+CX0J1gl9CdUJfglCCUEJfglBCX0JQgk/CT4JQgk+CUEJPwk6CTkJPwk5CT4JOgm8CLsIOgm7CDkJvAjRCNAIvAjQCLsI0QjLCMoI0QjKCNAIywikCKMIywijCMoIpAhrCGoIpAhqCKMIawh6CHkIawh5CGoIegh3CHYIegh2CHkIdwgyCDEIdwgxCHYIMgjwB+8HMgjvBzEI8AcXCBYI8AcWCO8HFwgRCBAIFwgQCBYIEQi6B7kHEQi5BxAIuge0B7MHugezB7kHtAe9B7wHtAe8B7MHvQe3B7YHvQe2B7wHtwdLB0oHtwdKB7YHSwcSBxEHSwcRB0oHEgczBzIHEgcyBxEHMwcJBwgHMwcIBzIHCQf3BvYGCQf2BggH9wb0BvMG9wbzBvYG9AYGBwUH9AYFB/MGBgcbBxoHBgcaBwUHGwcnByYHGwcmBxoHJwc/Bz4HJwc+ByYHPweNB4wHPweMBz4HjQfhB+AHjQfgB4wH4QcdCBwI4QccCOAHHQitCKwIHQisCBwIrQh0CHMIrQhzCKwIdAgjCCIIdAgiCHMIIwgsCCsIIwgrCCIILAhQCE8ILAhPCCsIUAg7CDoIUAg6CE8IOwjtB+wHOwjsBzoI7QfzB/IH7QfyB+wH8wdKCEkI8wdJCPIHSggFCAQISggECEkIBQiKB4kHBQiJBwQIigeTB5IHigeSB4kHkwfnB+YHkwfmB5IH5wctBywH5wcsB+YHLQdCB0EHLQdBBywHQgd7B3oHQgd6B0EHewfqB+kHewfpB3oH6gc4CDcI6gc3COkHOAiYCJcIOAiXCDcImAjFCMQImAjECJcIxQjsCOsIxQjrCMQI7Aj+CP0I7Aj9COsI/ggTCRIJ/ggSCf0IEwlmCWUJEwllCRIJZgmfCZ4JZgmeCWUJnwn0CfMJnwnzCZ4J9AlCCkEK9AlBCvMJQgp7CnoKQgp6CkEKewrYCtcKewrXCnoK2AoHCwYL2AoGC9cKBwtMC0sLBwtLCwYLTAt5C3gLTAt4C0sLeQuIC4cLeQuHC3gLiAsfCx4LiAseC4cLHwu9CrwKHwu8Ch4LvQrzCvIKvQryCrwK8wo8CjsK8wo7CvIKPAp4CncKPAp3CjsKeAroCecJeArnCXcK6AlOCk0K6AlNCucJTgpXClYKTgpWCk0KVwqxCbAJVwqwCVYKsQnTCdIJsQnSCbAJ0wn6CfkJ0wn5CdIJ+gl1CnQK+gl0CvkJdQrnCuYKdQrmCnQK5woQCw8L5woPC+YKEAtDC0ILEAtCCw8LQwt2C3ULQwt1C0ILdguRC5ALdguQC3ULkQuaC5kLkQuZC5ALmguiC6ELmguhC5kLogufC54LogueC6ELnwt8C3sLnwt7C54LfAtACz8LfAs/C3sLQAtqC2kLQAtpCz8LagthC2ALagtgC2kLYQsKCwkLYQsJC2ALCgvqCukKCgvpCgkL6goBCwAL6goAC+kKAQv+Cv0KAQv9CgAL/grDCsIK/grCCv0Kwwp+Cn0Kwwp9CsIKfgquCq0KfgqtCn0KrgqlCqQKrgqkCq0KpQpdClwKpQpcCqQKXQoDCgIKXQoCClwKAwrZCdgJAwrYCQIK2QlgCl8K2QlfCtgJYAqECoMKYAqDCl8KhArbCtoKhAraCoMK2woECwML2woDC9oKBAsTCxILBAsSCwMLEwsoCycLEwsnCxILKAs3CzYLKAs2CycLNwsuCy0LNwstCzYLLgsrCyoLLgsqCy0LKwveCt0KKwvdCioL3grACr8K3gq/Ct0KwArJCsgKwArICr8KyQrGCsUKyQrFCsgKxgqBCoAKxgqACsUKgQo/Cj4KgQo+CoAKPwpjCmIKPwpiCj4KYwpaClkKYwpZCmIKWgriCeEJWgrhCVkK4gmHCYYJ4gmGCeEJhwmBCYAJhwmACYYJgQmoCacJgQmnCYAJqAmiCaEJqAmhCacJoglLCUoJoglKCaEJSwkQCQ8JSwkPCUoJEAnpCOgIEAnoCA8J6QizCLII6QiyCOgIswiPCI4IswiOCLIIjwhfCF4IjwheCI4IXwhNCEwIXwhMCF4ITQhWCFUITQhVCEwIVgiVCJQIVgiUCFUIlQjICMcIlQjHCJQIyAjOCM0IyAjNCMcIzghUB1MHzghTB80IVAdRB1AHVAdQB1MHUQdyB3EHUQdxB1AHcgdOB00HcgdNB3EHTgfDB8IHTgfCB00HwwfPB84HwwfOB8IHzwf5B/gHzwf4B84H+QcvCC4I+QcuCPgHLwibCJoILwiaCC4ImwhHCEYImwhGCJoIRwgLCAoIRwgKCEYICwilB6QHCwikBwoIpQeZB5gHpQeYB6QHmQerB6oHmQeqB5gHqwddB1wHqwdcB6oHXQdFB0QHXQdEB1wHRQcwBy8HRQcvB0QHMAc2BzUHMAc1By8HNgcVBxQHNgcUBzUHFQflBuQGFQfkBhQH5QZMBksG5QZLBuQGTAa1BrQGTAa0BksGtQbEBsMGtQbDBrQGxAbIA8cDxAbHA8MGyAPCA8EDyAPBA8cDwgPOA80DwgPNA8EDzgPLA8oDzgPKA80DywPXA9YDywPWA8oD1wPmA+UD1wPlA9YD5gPsA+sD5gPrA+UD7APyA/ED7APxA+sD8gMEBAME8gMDBPEDBAT+A/0DBAT9AwME/gMTBBIE/gMSBP0DEwQxBDAEEwQwBBIEMQQ6BDkEMQQ5BDAEOgRbBFoEOgRaBDkEWwReBF0EWwRdBFoEXgRGBEUEXgRFBF0ERgRJBEgERgRIBEUESQTDBMIESQTCBEgEwwTnBOYEwwTmBMIE5wRQBU8F5wRPBeYEUAXjBeIFUAXiBU8F4wV5BngG4wV4BuIFeQY0BjMGeQYzBngGNAYTBhIGNAYSBjMGEwb7BfoFEwb6BRIG+wXgBd8F+wXfBfoF4AXOBc0F4AXNBd8FzgWwBa8FzgWvBc0FsAWnBaYFsAWmBa8FpwXFBcQFpwXEBaYFxQX1BfQFxQX0BcQF9QU9BjwG9QU8BvQFPQZ/Bn4GPQZ+BjwGfwasBqsGfwarBn4GrAbQBs8GrAbPBqsG0AYiBiEG0AYhBs8GIgYZBhgGIgYYBiEGGQZVBlQGGQZUBhgGVQbCBcEFVQbBBVQGwgVEBUMFwgVDBcEFRAUyBTEFRAUxBUMFMgViBWEFMgVhBTEFYgXPBM4EYgXOBGEFzwTABL8EzwS/BM4EwATeBN0EwATdBL8E3gT2BPUE3gT1BN0E9gQUBRMF9gQTBfUEFAU7BToFFAU6BRMFOwV6BXkFOwV5BToFegXsBesFegXrBXkF7AVwBm8G7AVvBusFcAbiBuEGcAbhBm8G4gboBucG4gbnBuEG6AajBqIG6AaiBucGowadBpwGowacBqIGnQbuBu0GnQbtBpwG7gbrBuoG7gbqBu0G6wZYBlcG6wZXBuoGWAakBaMFWAajBVcGpAWhBaAFpAWgBaMFoQUrBioGoQUqBqAFKwYFBQQFKwYEBSoGBQU+BT0FBQU9BQQFPgWVBZQFPgWUBT0FlQVnBmYGlQVmBpQFZwbxBvAGZwbwBmYG8QbcBtsG8QbbBvAG3AaOBo0G3AaNBtsGjgZ8BnsGjgZ7Bo0GfAYuBi0GfAYtBnsGLgYfBh4GLgYeBi0GHwYHBgYGHwYGBh4GBwb4BfcFBwb3BQYG+AWSBZEF+AWRBfcFkgWPBY4FkgWOBZEFjwWGBYUFjwWFBY4FhgWDBYIFhgWCBYUFgwWABX8FgwV/BYIFgAVuBW0FgAVtBX8FbgVZBVgFbgVYBW0FWQVfBV4FWQVeBVgFXwVTBVIFXwVSBV4FUwUdBRwFUwUcBVIFHQUaBRkFHQUZBRwFGgUOBQ0FGgUNBRkFDgX/BP4EDgX+BA0F/wTzBPIE/wTyBP4E8wT8BPsE8wT7BPIE/AQLBQoF/AQKBfsECwUXBRYFCwUWBQoFFwVcBVsFFwVbBRYFXAWJBYgFXAWIBVsFiQUvBS4FiQUuBYgFLwXJBMgELwXIBC4FyQS9BLwEyQS8BMgEvQT5BPgEvQT4BLwE+QTMBMsE+QTLBPgEzAScBJsEzASbBMsEnAR8BHsEnAR7BJsEfAR/BH4EfAR+BHsEfwSKBIkEfwSJBH4EigSHBIYEigSGBIkEhwRkBGMEhwRjBIYEZAQfBB4EZAQeBGMEHwQcBBsEHwQbBB4EHAQuBC0EHAQtBBsELgRMBEsELgRLBC0ETARqBGkETARpBEsEagSNBIwEagSMBGkEjQSZBJgEjQSYBIwEmQTqBOkEmQTpBJgE6gQmBSUF6gQlBekEJgXIBccFJgXHBSUFyAUjBSIFyAUiBccFIwXVBNQEIwXUBCIF1QQRBRAF1QQQBdQEEQW6BLkEEQW5BBAFugSWBJUEugSVBLkElgSTBJIElgSSBJUEkwSfBJ4EkwSeBJIEnwRzBHIEnwRyBJ4EcwRwBG8EcwRvBHIEcASCBIEEcASBBG8EggRYBFcEggRXBIEEWAQ3BDYEWAQ2BFcENwQZBBgENwQYBDYEGQQWBBUEGQQVBBgEFgRDBEIEFgRCBBUEQwRtBGwEQwRsBEIEbQSQBI8EbQSPBGwEkASxBLAEkASwBI8EsQQCBQEFsQQBBbAEAgVWBVUFAgVVBQEFVgWYBZcFVgWXBVUFmAVeBl0GmAVdBpcFXgaLBooGXgaKBl0GiwamBqUGiwalBooGpgb6BvkGpgb5BqUG+gYeBx0H+gYdB/kGHgdaB1kHHgdZBx0HWgexB7AHWgewB1kHsQcUCBMIsQcTCLAHFAieCJ0IFAidCBMInginCKYIngimCJ0IOQeQB48HOQePBzgHkAcCCAEIkAcBCI8HAgiiB6EHAgihBwEIogfSB9EHogfRB6EH0gc8BzsH0gc7B9EHPAc5BzgHPAc4BzsHnAJnA3EDnAJxA6YCpQJwA3MDpQJzA6gCVQmcAqYCVQmmAlEJUAmkAqcCUAmnAlIJhQRVCVEJhQRRCXYEdQRQCVIJdQRSCXcEiAOFBHYEiAN2BIADfwN1BHcEfwN3BIEDigOIA4ADigOAA4QDgwN/A4EDgwOBA4YDkgOKA4QDkgOEA5QDkwOCA4UDkwOFA5UD0wiSA5QD0wiUA+UI5AiTA5UD5AiVA+YIGAnTCOUIGAnlCCcJJgnkCOYIJgnmCCgJPAkYCScJPAknCVkJVwkmCSgJVwkoCVoJUwk8CVkJUwlZCXIJcQlYCVsJcQlbCXMJuQlTCXIJuQlyCc8JzglxCXMJzglzCdEJbwC5Cc8JbwDPCWAAXwDNCdAJXwDQCWEAewBvAGAAewBgAHgAdwBfAGEAdwBhAHkAdwN7AHgAdwN4AHsDeQN3AHkAeQN5AHwDqgF3A3sDqgF7A9sB2gF6A34D2gF+A94BHgOqAdsBHgPbASgDJgPZAdwBJgPcASkDZwMeAygDZwMoA3EDbwMnAyoDbwMqA3IDvQCcC6kLvQCpC7cAtgCnC6oLtgCqC7gAjQG9ALcAjQG3AG8BbQG2ALgAbQG4AHABNgCNAW8BNgBvATEAMABuAXEBMABxATIA+Ao2ADEA+AoxAA0LDAswADIADAsyAA4LnAv4Cg0LnAsNC6kLqAsMCw4LqAsOC6sLaAOdAlYJaANWCYQEaAOEBJ0LnQuEBIcDHwNoA74AvgBoA50LHwO+AI4B+QqdC4cDHwOOATcAHwM3APkKHwP5CroJugn5CocDqwEfA7oJeAOrAboJeAO6CXAAVAm6CYcDPQlUCYcDGQk9CYcD1AgZCYcDkQPUCIcDfAB4A3AAkQOHA4kDcgNSCacCcgN3BFIJcgOrC3cEqwuBA3cEKgO5AHIDuQCrC3IDKgNxAbkADguBA6sLKgMyAHEBKgMOCzIAKgPRCQ4L0QmBAw4L3QHRCSoDfQPRCd0BfQNiANEJcwmBA9EJWwmBA3MJKQmBA1sJ5wiBAykJlgOBA+cIegBiAH0DlgOGA4ED");var fo=os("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");(function(){let i=document.querySelector(".duv"),t=i&&i.querySelector(".duv__medal");if(!t||t.querySelector("canvas"))return;let e=matchMedia("(prefers-reduced-motion: reduce)"),n=matchMedia("(max-width: 900px)"),s;try{s=new Xr({alpha:!0,antialias:!0})}catch{return}let r=s.domElement;r.className="duv__r3d",s.shadowMap.enabled=!0,s.shadowMap.type=Js;let a=ss.buffer.slice(ss.byteOffset,ss.byteOffset+ss.byteLength),o=new DataView(a),c=o.getFloat32(0,!0),l=o.getUint32(4,!0),u=o.getUint32(8,!0),d=new Int16Array(a,12,l*3),f=new Uint16Array(a,12+l*6,l*2),m=new Uint16Array(a,12+l*10,u),x=new Float32Array(u*3),v=new Float32Array(u*2);for(let Y=0;Y<u;Y++){let ut=m[Y];for(let Et=0;Et<3;Et++)x[Y*3+Et]=d[ut*3+Et]/32767*c;v[Y*2]=f[ut*2]/65535,v[Y*2+1]=f[ut*2+1]/65535}let p=new Ye;p.setAttribute("position",new _e(x,3)),p.setAttribute("uv",new _e(v,2)),p.computeVertexNormals();let h=new ki,w=new ge(28,1,.1,50);w.position.z=7.3,h.add(new Yi(16777215,1.1));let T=new mi(16777215,1.7);T.position.set(-2.2,3,5),T.castShadow=!0,T.shadow.mapSize.set(1024,1024),Object.assign(T.shadow.camera,{left:-1.8,right:1.8,top:1.8,bottom:-1.8,near:1,far:12}),T.shadow.bias=-8e-4,T.shadow.normalBias=.006,h.add(T);let b=new mi(16732120,2.4);b.position.set(4,1.5,-1),h.add(b);let A,C=0,F=0,U=0,M=0,y=1,I=0,z=!0,k=!1,W=!1,X=()=>{let Y=r.clientWidth;Y&&(s.setPixelRatio(Math.min(devicePixelRatio||1,n.matches?1.5:2)),s.setSize(Y,Y,!1))},Q=Y=>{let ut=Math.min((Y-I)/1e3,.05);I=Y;let Et=1-Math.exp(-6*ut);U+=(C-U)*Et,M+=(F-M)*Et,y=Math.min(1,y+ut/1.1);let Qt=1-Math.pow(1-y,3),Xt=e.matches?0:Y/1e3;A.rotation.y=-.38+U*.42+Math.sin(Xt*.8)*.12+Qt*Math.PI*2,A.rotation.x=.04+M*.2+Math.sin(Xt*.6)*.03,s.render(h,w),k||(k=!0,t.classList.add("is-3d"))},tt=()=>s.setAnimationLoop(z&&A&&!W?Q:null),V=new Image;V.onload=()=>{let Y=new Me(V);Y.flipY=!1,Y.colorSpace=ye,Y.anisotropy=Math.min(8,s.capabilities.getMaxAnisotropy()),Y.needsUpdate=!0,A=new we(p,new Wi({map:Y,emissiveMap:Y,emissive:16777215,emissiveIntensity:.42,color:16777215})),A.material.color.setScalar(.62),A.castShadow=A.receiveShadow=!0,h.add(A),t.appendChild(r),X(),new ResizeObserver(X).observe(r),tt()};let rt="";for(let Y=0;Y<fo.length;Y+=8192)rt+=String.fromCharCode.apply(null,fo.subarray(Y,Y+8192));V.src="data:image/webp;base64,"+btoa(rt),i.addEventListener("pointermove",Y=>{if(Y.pointerType!=="mouse")return;let ut=i.getBoundingClientRect(),Et=t.getBoundingClientRect(),Qt=Xt=>Math.max(-1,Math.min(1,Xt));C=Qt((Y.clientX-Et.left-Et.width/2)/(ut.width/2)),F=Qt((Y.clientY-Et.top-Et.height/2)/(ut.height/2))}),i.addEventListener("pointerleave",()=>{C=F=0}),i.addEventListener("faqchange",()=>{e.matches||(y=0)}),new IntersectionObserver(Y=>{z=Y[Y.length-1].isIntersecting,tt()}).observe(i),r.addEventListener("webglcontextlost",Y=>{Y.preventDefault(),W=!0,k=!1,t.classList.remove("is-3d"),tt()}),r.addEventListener("webglcontextrestored",()=>{W=!1,tt()})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
