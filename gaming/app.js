(()=>{var Bp=Object.defineProperty;var kp=(i,e)=>{for(var t in e)Bp(i,t,{get:e[t],enumerable:!0})};var Vp=0,Gh=1,Hp=2;var xf=1,Gp=2,ki=3,Ai=0,zn=1,Dn=2,Si=0,ms=1,xs=2,Wh=3,qh=4,Wp=5,Hs=100,qp=101,Xp=102,$p=103,Yp=104,Kp=200,Zp=201,Jp=202,jp=203,n0=204,i0=205,Qp=206,em=207,tm=208,nm=209,im=210,sm=211,rm=212,am=213,om=214,s0=0,r0=1,a0=2,Fr=3,o0=4,l0=5,c0=6,u0=7,yf=0,lm=1,cm=2,Ti=0,Mu=1,bu=2,Su=3,Tu=4,um=5,Au=6,na=7,Xh="attached",hm="detached",vf=300,Or=301,zr=302,h0=303,d0=304,Gl=306,pi=1e3,Vi=1001,Oa=1002,wn=1003,wu=1004;var Ir=1005;var fn=1006,Pa=1007;var On=1008;var Wi=1009,_f=1010,Mf=1011,za=1012,Eu=1013,Ws=1014,fi=1015,vn=1016,Ru=1017,Cu=1018,Br=1020,bf=35902,Sf=1021,Tf=1022,jn=1023,Af=1024,wf=1025,Dr=1026,kr=1027,Iu=1028,Pu=1029,Ef=1030,Lu=1031;var Du=1033,rl=33776,al=33777,ol=33778,ll=33779,f0=35840,p0=35841,m0=35842,g0=35843,x0=36196,y0=37492,v0=37496,_0=37808,M0=37809,b0=37810,S0=37811,T0=37812,A0=37813,w0=37814,E0=37815,R0=37816,C0=37817,I0=37818,P0=37819,L0=37820,D0=37821,cl=36492,N0=36494,U0=36495,Rf=36283,F0=36284,O0=36285,z0=36286;var Vr=2300,Hr=2301,_c=2302,$h=2400,Yh=2401,Kh=2402,dm=2500;var Cf=0,Wl=1,no=2,fm=3200,pm=3201;var If=0,mm=1,ds="",Ot="srgb",En="srgb-linear",ql="linear",wt="srgb";var hr=7680;var Zh=519,gm=512,xm=513,ym=514,Pf=515,vm=516,_m=517,Mm=518,bm=519,B0=35044;var Jh="300 es",Hi=2e3,ul=2001,ys=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jh=1234567,La=Math.PI/180,Gr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function Sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function Da(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return Da(i,e,1-Math.exp(-t*n))}function wm(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Im(i,e){return i+Math.random()*(e-i)}function Pm(i){return i*(.5-Math.random())}function Lm(i){i!==void 0&&(jh=i);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dm(i){return i*La}function Nm(i){return i*Gr}function Um(i){return(i&i-1)===0&&i!==0}function Fm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Om(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lf={DEG2RAD:La,RAD2DEG:Gr,generateUUID:Qn,clamp:an,euclideanModulo:Nu,mapLinear:Sm,inverseLerp:Tm,lerp:Da,damp:Am,pingpong:wm,smoothstep:Em,smootherstep:Rm,randInt:Cm,randFloat:Im,randFloatSpread:Pm,seededRandom:Lm,degToRad:Dm,radToDeg:Nm,isPowerOfTwo:Um,ceilPowerOfTwo:Fm,floorPowerOfTwo:Om,setQuaternionFromProperEuler:zm,normalize:Ct,denormalize:di},ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],S=s[4],v=s[7],U=s[2],I=s[5],D=s[8];return r[0]=a*x+o*M+l*U,r[3]=a*m+o*S+l*I,r[6]=a*p+o*v+l*D,r[1]=c*x+u*M+h*U,r[4]=c*m+u*S+h*I,r[7]=c*p+u*v+h*D,r[2]=d*x+f*M+g*U,r[5]=d*m+f*S+g*I,r[8]=d*p+f*v+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new ct;function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bm(){let i=Ba("canvas");return i.style.display="block",i}var Qh={};function Ca(i){i in Qh||(Qh[i]=!0,console.warn(i))}function km(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:En,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===wt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===wt&&(i.r=Nr(i.r),i.g=Nr(i.g),i.b=Nr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ds?ql:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ed=[.64,.33,.3,.6,.15,.06],td=[.2126,.7152,.0722],nd=[.3127,.329],id=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[En]:{primaries:ed,whitePoint:nd,transfer:ql,toXYZ:id,fromXYZ:sd,luminanceCoefficients:td,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:ed,whitePoint:nd,transfer:wt,toXYZ:id,fromXYZ:sd,luminanceCoefficients:td,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var dr,k0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dr===void 0&&(dr=Ba("canvas")),dr.width=e.width,dr.height=e.height;let n=dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,hl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?k0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,pn=class i extends ys{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=fn,a=On,o=jn,l=Wi,c=i.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Qn(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=vf;pn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(f+1)/2,U=(p+1)/2,I=(u+d)/4,D=(h+x)/4,N=(g+m)/4;return S>v&&S>U?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=I/n,r=D/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=N/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=D/r,s=N/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},V0=class extends ys{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new hl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends V0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dl=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var H0=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-o,p=l*d+c*f+u*g+h*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let U=Math.sqrt(S),I=Math.atan2(U,p*M);m=Math.sin(m*I)/U,o=Math.sin(o*I)/U}let v=o*M;if(l=l*m+d*v,c=c*m+f*v,u=u*m+g*v,h=h*m+x*v,m===1-o){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new P,rd=new mi,Bn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Eo.subVectors(this.max,ya),fr.subVectors(e.a,ya),pr.subVectors(e.b,ya),mr.subVectors(e.c,ya),as.subVectors(pr,fr),os.subVectors(mr,pr),Us.subVectors(fr,mr);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Us.z,Us.y,as.z,0,-as.x,os.z,0,-os.x,Us.z,0,-Us.x,-as.y,as.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return!Tc(t,fr,pr,mr,Eo)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,fr,pr,mr,Eo))?!1:(Ro.crossVectors(as,os),t=[Ro.x,Ro.y,Ro.z],Tc(t,fr,pr,mr,Eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new P,new P,new P,new P,new P,new P,new P,new P],li=new P,wo=new Bn,fr=new P,pr=new P,mr=new P,as=new P,os=new P,Us=new P,ya=new P,Eo=new P,Ro=new P,Fs=new P;function Tc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qm=new Bn,va=new P,Ac=new P,qn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Ac)),this.expandByPoint(va.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new P,wc=new P,Co=new P,ls=new P,Ec=new P,Io=new P,Rc=new P,qs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wc.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=ls.dot(this.direction),l=-ls.dot(Co),c=ls.lengthSq(),u=Math.abs(1-a*a),h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wc).addScaledVector(Co,d),f}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){Ec.subVectors(t,e),Io.subVectors(n,e),Rc.crossVectors(Ec,Io);let a=this.direction.dot(Rc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,e);let l=o*this.direction.dot(Io.crossVectors(ls,Io));if(l<0)return null;let c=o*this.direction.dot(Ec.cross(ls));if(c<0||l+c>a)return null;let u=-o*ls.dot(Rc);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,$m)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),cs.crossVectors(n,Gn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),cs.crossVectors(n,Gn)),cs.normalize(),Po.crossVectors(Gn,cs),s[0]=cs.x,s[4]=Po.x,s[8]=Gn.x,s[1]=cs.y,s[5]=Po.y,s[9]=Gn.y,s[2]=cs.z,s[6]=Po.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],U=n[15],I=s[0],D=s[4],N=s[8],w=s[12],b=s[1],C=s[5],$=s[9],k=s[13],W=s[2],Z=s[6],X=s[10],ne=s[14],Y=s[3],me=s[7],we=s[11],Re=s[15];return r[0]=a*I+o*b+l*W+c*Y,r[4]=a*D+o*C+l*Z+c*me,r[8]=a*N+o*$+l*X+c*we,r[12]=a*w+o*k+l*ne+c*Re,r[1]=u*I+h*b+d*W+f*Y,r[5]=u*D+h*C+d*Z+f*me,r[9]=u*N+h*$+d*X+f*we,r[13]=u*w+h*k+d*ne+f*Re,r[2]=g*I+x*b+m*W+p*Y,r[6]=g*D+x*C+m*Z+p*me,r[10]=g*N+x*$+m*X+p*we,r[14]=g*w+x*k+m*ne+p*Re,r[3]=M*I+S*b+v*W+U*Y,r[7]=M*D+S*C+v*Z+U*me,r[11]=M*N+S*$+v*X+U*we,r[15]=M*w+S*k+v*ne+U*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-t*l*h+t*o*d+s*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*c-x*d*c+x*l*f-o*m*f-h*l*p+o*d*p,S=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,v=u*x*c-g*h*c+g*o*f-a*x*f-u*o*p+a*h*p,U=g*h*l-u*x*l-g*o*d+a*x*d+u*o*m-a*h*m,I=t*M+n*S+s*v+r*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=M*D,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*D,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*D,e[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*D,e[4]=S*D,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*D,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*D,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*f+t*l*f)*D,e[8]=v*D,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*D,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*D,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*f-t*o*f)*D,e[12]=U*D,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*D,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*D,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*d+t*o*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,x=a*u,m=a*h,p=o*h,M=l*c,S=l*u,v=l*h,U=n.x,I=n.y,D=n.z;return s[0]=(1-(x+p))*U,s[1]=(f+v)*U,s[2]=(g-S)*U,s[3]=0,s[4]=(f-v)*I,s[5]=(1-(d+p))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(g+S)*D,s[9]=(m-M)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),o=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let c=1/r,u=1/a,h=1/o;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,t.setFromRotationMatrix(ci),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Hi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===Hi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ul)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hi){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),d=(t+e)*c,f=(n+s)*u,g,x;if(o===Hi)g=(a+r)*h,x=-2*h;else if(o===ul)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new P,ci=new Ye,Xm=new P(0,0,0),$m=new P(1,1,1),cs=new P,Po=new P,Gn=new P,ad=new Ye,od=new mi,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ym=0,ld=new P,xr=new mi,Fi=new Ye,Lo=new P,_a=new P,Km=new P,Zm=new mi,cd=new P(1,0,0),ud=new P(0,1,0),hd=new P(0,0,1),dd={type:"added"},Jm={type:"removed"},yr={type:"childadded",child:null},Cc={type:"childremoved",child:null},zt=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new wi,n=new mi,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ct}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(_a,Lo,this.up):Fi.lookAt(Lo,_a,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Fi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),yr.child=e,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new P(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new P,Oi=new P,Ic=new P,zi=new P,vr=new P,_r=new P,fd=new P,Pc=new P,Lc=new P,Dc=new P,Nc=new Mt,Uc=new Mt,Fc=new Mt,fs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Oi.subVectors(n,t),Ic.subVectors(e,t);let a=ui.dot(ui),o=ui.dot(Oi),l=ui.dot(Ic),c=Oi.dot(Oi),u=Oi.dot(Ic),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Oi.subVectors(e,t),ui.cross(Oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ui.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),_r.subVectors(r,n),Pc.subVectors(e,n);let l=vr.dot(Pc),c=_r.dot(Pc);if(l<=0&&c<=0)return t.copy(n);Lc.subVectors(e,s);let u=vr.dot(Lc),h=_r.dot(Lc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(vr,a);Dc.subVectors(e,r);let f=vr.dot(Dc),g=_r.dot(Dc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(_r,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return fd.subVectors(r,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(fd,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(vr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},Do={h:0,s:0,l:0};function Oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Nu(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oc(a,r,e+1/3),this.g=Oc(a,r,e),this.b=Oc(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ft.fromWorkingColorSpace(An.copy(this),e),Math.round(an(An.r*255,0,255))*65536+Math.round(an(An.g*255,0,255))*256+Math.round(an(An.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Ot){ft.fromWorkingColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(Do);let n=Da(us.h,Do.h,t),s=Da(us.s,Do.s,t),r=Da(us.l,Do.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Me;Me.NAMES=Nf;var jm=0,kn=class extends ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Qn(),this.name="",this.blending=ms,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=n0,this.blendDst=i0,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==n0&&(n.blendSrc=this.blendSrc),this.blendDst!==i0&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new P,No=new ee,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=B0,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==B0&&(e.usage=this.usage),e}};var fl=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pl=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=0,Jn=new Ye,zc=new zt,Mr=new P,Wn=new Bn,Ma=new Bn,dn=new P,Lt=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?pl:fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Wn.min,Ma.min),Wn.expandByPoint(dn),dn.addVectors(Wn.max,Ma.max),Wn.expandByPoint(dn)):(Wn.expandByPoint(Ma.min),Wn.expandByPoint(Ma.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)dn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),dn.add(Mr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let c=new P,u=new P,h=new P,d=new ee,f=new ee,g=new ee,x=new P,m=new P;function p(N,w,b){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),o[N].add(x),o[w].add(x),o[b].add(x),l[N].add(m),l[w].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,w=M.length;N<w;++N){let b=M[N],C=b.start,$=b.count;for(let k=C,W=C+$;k<W;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new P,v=new P,U=new P,I=new P;function D(N){U.fromBufferAttribute(s,N),I.copy(U);let w=o[N];S.copy(w),S.sub(U.multiplyScalar(U.dot(w))).normalize(),v.crossVectors(I,w);let C=v.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,C)}for(let N=0,w=M.length;N<w;++N){let b=M[N],C=b.start,$=b.count;for(let k=C,W=C+$;k<W;k+=3)D(e.getX(k+0)),D(e.getX(k+1)),D(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Pt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new Ye,Os=new qs,Uo=new qn,md=new P,Fo=new P,Oo=new P,zo=new P,Bc=new P,Bo=new P,gd=new P,ko=new P,it=class extends zt{constructor(e=new Lt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Bc.fromBufferAttribute(h,e),a?Bo.addScaledVector(Bc,u):Bo.addScaledVector(Bc.sub(t),u))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Uo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Uo,md)===null||Os.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,U=S;v<U;v+=3){let I=o.getX(v),D=o.getX(v+1),N=o.getX(v+2);s=Vo(this,p,e,n,c,u,h,I,D,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=Vo(this,a,e,n,c,u,h,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,U=S;v<U;v+=3){let I=v,D=v+1,N=v+2;s=Vo(this,p,e,n,c,u,h,I,D,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,S=m+1,v=m+2;s=Vo(this,a,e,n,c,u,h,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e1(i,e,t,n,s,r,a,o){let l;if(e.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ai,o),l===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ko);return c<t.near||c>t.far?null:{distance:c,point:ko.clone(),object:i}}function Vo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Fo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,zo);let u=e1(i,e,t,n,Fo,Oo,zo,gd);if(u){let h=new P;fs.getBarycoord(gd,Fo,Oo,zo,h),s&&(u.uv=fs.getInterpolatedAttribute(s,o,l,c,h,new ee)),r&&(u.uv1=fs.getInterpolatedAttribute(r,o,l,c,h,new ee)),a&&(u.normal=fs.getInterpolatedAttribute(a,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};fs.getNormal(Fo,Oo,zo,d.normal),u.face=d,u.barycoord=h}return u}var ei=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function g(x,m,p,M,S,v,U,I,D,N,w){let b=v/D,C=U/N,$=v/2,k=U/2,W=I/2,Z=D+1,X=N+1,ne=0,Y=0,me=new P;for(let we=0;we<X;we++){let Re=we*C-k;for(let Je=0;Je<Z;Je++){let _t=Je*b-$;me[x]=_t*M,me[m]=Re*S,me[p]=W,c.push(me.x,me.y,me.z),me[x]=0,me[m]=0,me[p]=I>0?1:-1,u.push(me.x,me.y,me.z),h.push(Je/D),h.push(1-we/N),ne+=1}}for(let we=0;we<N;we++)for(let Re=0;Re<D;Re++){let Je=d+Re+Z*we,_t=d+Re+Z*(we+1),Q=d+(Re+1)+Z*(we+1),ue=d+(Re+1)+Z*we;l.push(Je,_t,ue),l.push(_t,Q,ue),Y+=6}o.addGroup(f,Y,w),f+=Y,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Wr(i[t]);for(let s in n)e[s]=n[s]}return e}function t1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Ei={clone:Wr,merge:Ln},n1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends kn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n1,this.fragmentShader=i1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=t1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ml=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new P,xd=new ee,yd=new ee,jt=class extends ml{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,xd,yd),t.subVectors(yd,xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(La*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Sr=1,Va=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(br,Sr,e,t);s.layers=this.layers,this.add(s);let r=new jt(br,Sr,e,t);r.layers=this.layers,this.add(r);let a=new jt(br,Sr,e,t);a.layers=this.layers,this.add(a);let o=new jt(br,Sr,e,t);o.layers=this.layers,this.add(o);let l=new jt(br,Sr,e,t);l.layers=this.layers,this.add(l);let c=new jt(br,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends pn{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Or,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Si});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===On&&(t.minFilter=fn),new Va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kc=new P,s1=new P,r1=new ct,hi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kc.subVectors(n,t).cross(s1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r1.getNormalMatrix(e),s=this.coplanarPoint(kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new qn,Ho=new P,Ha=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],S=s[14],v=s[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+u,m+g,v+M).normalize(),n[3].setComponents(l-a,d-u,m-g,v-M).normalize(),n[4].setComponents(l-o,d-h,m-x,v-S).normalize(),t===Hi)n[5].setComponents(l+o,d+h,m+x,v+S).normalize();else if(t===ul)n[5].setComponents(o,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){return zs.center.set(0,0,0),zs.radius=.7071067811865476,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function a1(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gi=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-a;for(let S=0;S<c;S++){let v=S*h-r;g.push(v,-M,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let S=M+c*p,v=M+c*(p+1),U=M+1+c*(p+1),I=M+1+c*p;f.push(S,v,I),f.push(v,U,I)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I1=`#define PI 3.141592653589793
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
} // validated`,P1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O1="gl_FragColor = linearToOutputTexel( gl_FragColor );",z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y1=`#ifdef USE_GRADIENTMAP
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
}`,K1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j1=`uniform bool receiveShadow;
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
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,e2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s2=`PhysicalMaterial material;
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
#endif`,r2=`struct PhysicalMaterial {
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
}`,a2=`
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
#endif`,o2=`#if defined( RE_IndirectDiffuse )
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g2=`#if defined( USE_POINTS_UV )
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
#endif`,x2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b2=`#ifdef USE_MORPHTARGETS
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
#endif`,S2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C2=`#ifdef USE_NORMALMAP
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
#endif`,I2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q2=`float getShadowMask() {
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
}`,X2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$2=`#ifdef USE_SKINNING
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
#endif`,Y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,Z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:o1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:u1,alphatest_fragment:h1,alphatest_pars_fragment:d1,aomap_fragment:f1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:y1,bsdfs:v1,iridescence_fragment:_1,bumpmap_pars_fragment:M1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:A1,color_fragment:w1,color_pars_fragment:E1,color_pars_vertex:R1,color_vertex:C1,common:I1,cube_uv_reflection_fragment:P1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:U1,emissivemap_pars_fragment:F1,colorspace_fragment:O1,colorspace_pars_fragment:z1,envmap_fragment:B1,envmap_common_pars_fragment:k1,envmap_pars_fragment:V1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:Q1,envmap_vertex:G1,fog_vertex:W1,fog_pars_vertex:q1,fog_fragment:X1,fog_pars_fragment:$1,gradientmap_pars_fragment:Y1,lightmap_pars_fragment:K1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:J1,lights_pars_begin:j1,lights_toon_fragment:e2,lights_toon_pars_fragment:t2,lights_phong_fragment:n2,lights_phong_pars_fragment:i2,lights_physical_fragment:s2,lights_physical_pars_fragment:r2,lights_fragment_begin:a2,lights_fragment_maps:o2,lights_fragment_end:l2,logdepthbuf_fragment:c2,logdepthbuf_pars_fragment:u2,logdepthbuf_pars_vertex:h2,logdepthbuf_vertex:d2,map_fragment:f2,map_pars_fragment:p2,map_particle_fragment:m2,map_particle_pars_fragment:g2,metalnessmap_fragment:x2,metalnessmap_pars_fragment:y2,morphinstance_vertex:v2,morphcolor_vertex:_2,morphnormal_vertex:M2,morphtarget_pars_vertex:b2,morphtarget_vertex:S2,normal_fragment_begin:T2,normal_fragment_maps:A2,normal_pars_fragment:w2,normal_pars_vertex:E2,normal_vertex:R2,normalmap_pars_fragment:C2,clearcoat_normal_fragment_begin:I2,clearcoat_normal_fragment_maps:P2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:D2,opaque_fragment:N2,packing:U2,premultiplied_alpha_fragment:F2,project_vertex:O2,dithering_fragment:z2,dithering_pars_fragment:B2,roughnessmap_fragment:k2,roughnessmap_pars_fragment:V2,shadowmap_pars_fragment:H2,shadowmap_pars_vertex:G2,shadowmap_vertex:W2,shadowmask_pars_fragment:q2,skinbase_vertex:X2,skinning_pars_vertex:$2,skinning_vertex:Y2,skinnormal_vertex:K2,specularmap_fragment:Z2,specularmap_pars_fragment:J2,tonemapping_fragment:j2,tonemapping_pars_fragment:Q2,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:ug,cube_frag:hg,depth_vert:dg,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:yg,linedashed_frag:vg,meshbasic_vert:_g,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Fg,shadow_frag:Og,sprite_vert:zg,sprite_frag:Bg},_e={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},bi={basic:{uniforms:Ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Ln([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Ln([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Ln([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Me(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Ln([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Ln([_e.points,_e.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Ln([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Ln([_e.common,_e.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Ln([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Ln([_e.sprite,_e.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Ln([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Ln([_e.lights,_e.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};bi.physical={uniforms:Ln([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Go={r:0,b:0,g:0},Bs=new wi,kg=new Ye;function Vg(i,e,t,n,s,r,a){let o=new Me(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function x(M){let S=!1,v=g(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),S=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===Gl)?(u===void 0&&(u=new it(new ei(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Wr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bs.copy(S.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Bs)),u.material.toneMapped=ft.getTransfer(v.colorSpace)!==wt,(h!==v||d!==v.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new it(new gi(2,2),new $t({name:"BackgroundMaterial",uniforms:Wr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Go,Uf(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:m}}function Hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,C,$,k,W){let Z=!1,X=h(k,$,C);r!==X&&(r=X,c(r.object)),Z=f(b,k,$,W),Z&&g(b,k,$,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(b,C,$,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,C,$){let k=$.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let Z=W[C.id];Z===void 0&&(Z={},W[C.id]=Z);let X=Z[k];return X===void 0&&(X=d(l()),Z[k]=X),X}function d(b){let C=[],$=[],k=[];for(let W=0;W<t;W++)C[W]=0,$[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:$,attributeDivisors:k,object:b,attributes:{},index:null}}function f(b,C,$,k){let W=r.attributes,Z=C.attributes,X=0,ne=$.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let we=W[Y],Re=Z[Y];if(Re===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Re=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Re=b.instanceColor)),we===void 0||we.attribute!==Re||Re&&we.data!==Re.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(b,C,$,k){let W={},Z=C.attributes,X=0,ne=$.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let we=Z[Y];we===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(we=b.instanceColor));let Re={};Re.attribute=we,we&&we.data&&(Re.data=we.data),W[Y]=Re,X++}r.attributes=W,r.attributesNum=X,r.index=k}function x(){let b=r.newAttributes;for(let C=0,$=b.length;C<$;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let $=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;$[b]=1,k[b]===0&&(i.enableVertexAttribArray(b),k[b]=1),W[b]!==C&&(i.vertexAttribDivisor(b,C),W[b]=C)}function M(){let b=r.newAttributes,C=r.enabledAttributes;for(let $=0,k=C.length;$<k;$++)C[$]!==b[$]&&(i.disableVertexAttribArray($),C[$]=0)}function S(b,C,$,k,W,Z,X){X===!0?i.vertexAttribIPointer(b,C,$,W,Z):i.vertexAttribPointer(b,C,$,k,W,Z)}function v(b,C,$,k){x();let W=k.attributes,Z=$.getAttributes(),X=C.defaultAttributeValues;for(let ne in Z){let Y=Z[ne];if(Y.location>=0){let me=W[ne];if(me===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),me!==void 0){let we=me.normalized,Re=me.itemSize,Je=e.get(me);if(Je===void 0)continue;let _t=Je.buffer,Q=Je.type,ue=Je.bytesPerElement,Le=Q===i.INT||Q===i.UNSIGNED_INT||me.gpuType===Eu;if(me.isInterleavedBufferAttribute){let de=me.data,ke=de.stride,Ke=me.offset;if(de.isInstancedInterleavedBuffer){for(let We=0;We<Y.locationSize;We++)p(Y.location+We,de.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let We=0;We<Y.locationSize;We++)m(Y.location+We);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let We=0;We<Y.locationSize;We++)S(Y.location+We,Re/Y.locationSize,Q,we,ke*ue,(Ke+Re/Y.locationSize*We)*ue,Le)}else{if(me.isInstancedBufferAttribute){for(let de=0;de<Y.locationSize;de++)p(Y.location+de,me.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let de=0;de<Y.locationSize;de++)m(Y.location+de);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let de=0;de<Y.locationSize;de++)S(Y.location+de,Re/Y.locationSize,Q,we,Re*ue,Re/Y.locationSize*de*ue,Le)}}else if(X!==void 0){let we=X[ne];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(Y.location,we);break;case 3:i.vertexAttrib3fv(Y.location,we);break;case 4:i.vertexAttrib4fv(Y.location,we);break;default:i.vertexAttrib1fv(Y.location,we)}}}}M()}function U(){N();for(let b in n){let C=n[b];for(let $ in C){let k=C[$];for(let W in k)u(k[W].object),delete k[W];delete C[$]}delete n[b]}}function I(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let $ in C){let k=C[$];for(let W in k)u(k[W].object),delete k[W];delete C[$]}delete n[b.id]}function D(b){for(let C in n){let $=n[C];if($[b.id]===void 0)continue;let k=$[b.id];for(let W in k)u(k[W].object),delete k[W];delete $[b.id]}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Gg(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==jn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let N=D===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Wi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==fi&&!N)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:U,maxSamples:I}}function qg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,S=M*4,v=p.clippingState||null;l.value=v,v=u(g,d,S,f);for(let U=0;U!==S;++U)v[U]=t[U];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==x;++S,v+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Xg(i){let e=new WeakMap;function t(a,o){return o===h0?a.mapping=Or:o===d0&&(a.mapping=zr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===h0||o===d0)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qr(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var vs=class extends ml{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,vd=[.125,.215,.35,.446,.526,.582],Gs=20,Vc=new vs,_d=new Me,Hc=null,Gc=0,Wc=0,qc=!1,Vs=(1+Math.sqrt(5))/2,Tr=1/Vs,Md=[new P(-Vs,Tr,0),new P(Vs,Tr,0),new P(-Tr,0,Vs),new P(Tr,0,Vs),new P(0,Vs,-Tr),new P(0,Vs,Tr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hc,Gc,Wc),this._renderer.xr.enabled=qc,e.scissorTest=!1,Wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Or||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:vn,format:jn,colorSpace:En,depthBuffer:!1},s=bd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Yg(r,e,t)}return s}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Vc)}_sceneToCubeUV(e,t,n,s){let o=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(_d),u.toneMapping=Ti,u.autoClear=!1;let f=new Bt({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),g=new it(new ei,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(_d),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let S=this._cubeSize;Wo(s,M*S,p>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Or||e.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Wo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new it(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Gs;m>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let p=[],M=0;for(let D=0;D<Gs;++D){let N=D/x,w=Math.exp(-N*N/2);p.push(w),D===0?M+=w:D<m&&(M+=2*w)}for(let D=0;D<p.length;D++)p[D]=p[D]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let v=this._sizeLods[s],U=3*v*(s>S-Pr?s-S+Pr:0),I=4*(this._cubeSize-v);Wo(t,U,I,3*v,2*v),l.setRenderTarget(t),l.render(h,Vc)}};function $g(i){let e=[],t=[],n=[],s=i,r=i-Pr+1+vd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Pr?l=vd[a-i+Pr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),S=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let I=0;I<f;I++){let D=I%3*2/3-1,N=I>2?0:-1,w=[D,N,0,D+2/3,N,0,D+2/3,N+1,0,D,N,0,D+2/3,N+1,0,D,N+1,0];M.set(w,x*g*I),S.set(d,m*g*I);let b=[I,I,I,I,I,I];v.set(b,p*g*I)}let U=new Lt;U.setAttribute("position",new Pt(M,x)),U.setAttribute("uv",new Pt(S,m)),U.setAttribute("faceIndex",new Pt(v,p)),e.push(U),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bd(i,e,t){let n=new on(i,e,t);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yg(i,e,t){let n=new Float32Array(Gs),s=new P(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Sd(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Td(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Uu(){return`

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
	`}function Kg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===h0||l===d0,u=l===Or||l===zr;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Xr(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Xr(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jg(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let S=0,v=M.length;S<v;S+=3){let U=M[S+0],I=M[S+1],D=M[S+2];d.push(U,I,I,D,D,U)}}else if(g!==void 0){let M=g.array;x=g.version;for(let S=0,v=M.length/3-1;S<v;S+=3){let U=S+0,I=S+1,D=S+2;d.push(U,I,I,D,D,U)}}else return;let m=new(Df(d)?pl:fl)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function jg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Qg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e3(i,e,t){let n=new WeakMap,s=new Mt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let w=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=o.attributes.position.count*S,U=1;v>e.maxTextureSize&&(U=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let I=new Float32Array(v*U*4*h),D=new dl(I,v,U,h);D.type=fi,D.needsUpdate=!0;let N=S*4;for(let b=0;b<h;b++){let C=m[b],$=p[b],k=M[b],W=v*U*4*b;for(let Z=0;Z<C.count;Z++){let X=Z*N;f===!0&&(s.fromBufferAttribute(C,Z),I[W+X+0]=s.x,I[W+X+1]=s.y,I[W+X+2]=s.z,I[W+X+3]=0),g===!0&&(s.fromBufferAttribute($,Z),I[W+X+4]=s.x,I[W+X+5]=s.y,I[W+X+6]=s.z,I[W+X+7]=0),x===!0&&(s.fromBufferAttribute(k,Z),I[W+X+8]=s.x,I[W+X+9]=s.y,I[W+X+10]=s.z,I[W+X+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:D,size:new ee(v,U)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function t3(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xl=class extends pn{constructor(e,t,n,s,r,a,o,l,c,u=Dr){if(u!==Dr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Dr&&(n=Ws),n===void 0&&u===kr&&(n=Br),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Of=new pn,Ad=new xl(1,1),zf=new dl,Bf=new H0,kf=new gl,wd=[],Ed=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xl(i,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function s3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function r3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function a3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),cn(t,n)}}function o3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),cn(t,n)}}function l3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),cn(t,n)}}function c3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function h3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function d3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function f3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function m3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function g3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function x3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ad.compareFunction=Pf,r=Ad):r=Of,t.setTexture2D(e||r,s)}function y3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function v3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||kf,s)}function _3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function M3(i){switch(i){case 5126:return n3;case 35664:return i3;case 35665:return s3;case 35666:return r3;case 35674:return a3;case 35675:return o3;case 35676:return l3;case 5124:case 35670:return c3;case 35667:case 35671:return u3;case 35668:case 35672:return h3;case 35669:case 35673:return d3;case 5125:return f3;case 36294:return p3;case 36295:return m3;case 36296:return g3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return _3}}function b3(i,e){i.uniform1fv(this.addr,e)}function S3(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function T3(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function A3(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function w3(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E3(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R3(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C3(i,e){i.uniform1iv(this.addr,e)}function I3(i,e){i.uniform2iv(this.addr,e)}function P3(i,e){i.uniform3iv(this.addr,e)}function L3(i,e){i.uniform4iv(this.addr,e)}function D3(i,e){i.uniform1uiv(this.addr,e)}function N3(i,e){i.uniform2uiv(this.addr,e)}function U3(i,e){i.uniform3uiv(this.addr,e)}function F3(i,e){i.uniform4uiv(this.addr,e)}function O3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Of,r[a])}function z3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function B3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kf,r[a])}function k3(i,e,t){let n=this.cache,s=e.length,r=Xl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function V3(i){switch(i){case 5126:return b3;case 35664:return S3;case 35665:return T3;case 35666:return A3;case 35674:return w3;case 35675:return E3;case 35676:return R3;case 5124:case 35670:return C3;case 35667:case 35671:return I3;case 35668:case 35672:return P3;case 35669:case 35673:return L3;case 5125:return D3;case 36294:return N3;case 36295:return U3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return O3;case 35679:case 36299:case 36307:return z3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return k3}}var G0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M3(t.type)}},W0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V3(t.type)}},q0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function H3(i,e,t){let n=i.name,s=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),a=Xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pd(t,c===void 0?new G0(o,i,e):new W0(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new q0(o),Pd(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);H3(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G3=37297,W3=0;function q3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dd=new ct;function X3(i){ft._getMatrix(Dd,ft.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ql:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+q3(i.getShaderSource(e),a)}else return s}function $3(i,e){let t=X3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y3(i,e){let t;switch(e){case Mu:t="Linear";break;case bu:t="Reinhard";break;case Su:t="Cineon";break;case Tu:t="ACESFilmic";break;case Au:t="AgX";break;case na:t="Neutral";break;case um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qo=new P;function K3(){ft.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function J3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q3=/^[ \t]*#include +<([\w\d./]+)>/gm;function X0(i){return i.replace(Q3,tx)}var ex=new Map;function tx(i,e){let t=st[e];if(t===void 0){let n=ex.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return X0(t)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Od(i){return i.replace(nx,ix)}function ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function rx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case zr:e="ENVMAP_TYPE_CUBE";break;case Gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ax(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zr&&(e="ENVMAP_MODE_REFRACTION"),e}function ox(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yf:e="ENVMAP_BLENDING_MULTIPLY";break;case lm:e="ENVMAP_BLENDING_MIX";break;case cm:e="ENVMAP_BLENDING_ADD";break}return e}function lx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sx(t),c=rx(t),u=ax(t),h=ox(t),d=lx(t),f=Z3(t),g=J3(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(m=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?st.tonemapping_pars_fragment:"",t.toneMapping!==Ti?Y3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,$3("linearToOutputTexel",t.outputColorSpace),K3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=X0(a),a=Ud(a,t),a=Fd(a,t),o=X0(o),o=Ud(o,t),o=Fd(o,t),a=Od(a),o=Od(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+a,v=M+p+o,U=Ld(s,s.VERTEX_SHADER,S),I=Ld(s,s.FRAGMENT_SHADER,v);s.attachShader(x,U),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(C){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(U).trim(),W=s.getShaderInfoLog(I).trim(),Z=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,I);else{let ne=Nd(s,U,"vertex"),Y=Nd(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+ne+`
`+Y)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||W==="")&&(X=!1);X&&(C.diagnostics={runnable:Z,programLog:$,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(U),s.deleteShader(I),N=new Ur(s,x),w=j3(s,x)}let N;this.getUniforms=function(){return N===void 0&&D(this),N};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,G3)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=I,this}var ux=0,$0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Y0(e),t.set(e,n)),n}},Y0=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function hx(i,e,t,n,s,r,a){let o=new ka,l=new $0,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,C,$,k){let W=$.fog,Z=k.geometry,X=w.isMeshStandardMaterial?$.environment:null,ne=(w.isMeshStandardMaterial?t:e).get(w.envMap||X),Y=ne&&ne.mapping===Gl?ne.image.height:null,me=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Re=we!==void 0?we.length:0,Je=0;Z.morphAttributes.position!==void 0&&(Je=1),Z.morphAttributes.normal!==void 0&&(Je=2),Z.morphAttributes.color!==void 0&&(Je=3);let _t,Q,ue,Le;if(me){let bt=bi[me];_t=bt.vertexShader,Q=bt.fragmentShader}else _t=w.vertexShader,Q=w.fragmentShader,l.update(w),ue=l.getVertexShaderID(w),Le=l.getFragmentShaderID(w);let de=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),Ke=k.isInstancedMesh===!0,We=k.isBatchedMesh===!0,xt=!!w.map,ie=!!w.matcap,ae=!!ne,L=!!w.aoMap,Oe=!!w.lightMap,oe=!!w.bumpMap,fe=!!w.normalMap,pe=!!w.displacementMap,qe=!!w.emissiveMap,Ee=!!w.metalnessMap,E=!!w.roughnessMap,_=w.anisotropy>0,V=w.clearcoat>0,J=w.dispersion>0,se=w.iridescence>0,j=w.sheen>0,Ne=w.transmission>0,ge=_&&!!w.anisotropyMap,Te=V&&!!w.clearcoatMap,ot=V&&!!w.clearcoatNormalMap,le=V&&!!w.clearcoatRoughnessMap,Ie=se&&!!w.iridescenceMap,He=se&&!!w.iridescenceThicknessMap,$e=j&&!!w.sheenColorMap,Pe=j&&!!w.sheenRoughnessMap,yt=!!w.specularMap,nt=!!w.specularColorMap,Rt=!!w.specularIntensityMap,F=Ne&&!!w.transmissionMap,xe=Ne&&!!w.thicknessMap,q=!!w.gradientMap,te=!!w.alphaMap,be=w.alphaTest>0,ye=!!w.alphaHash,Qe=!!w.extensions,Ht=Ti;w.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let hn={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:_t,fragmentShader:Q,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:Le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:We,batchingColor:We&&k._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&k.instanceColor!==null,instancingMorph:Ke&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:En,alphaToCoverage:!!w.alphaToCoverage,map:xt,matcap:ie,envMap:ae,envMapMode:ae&&ne.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:Oe,bumpMap:oe,normalMap:fe,displacementMap:d&&pe,emissiveMap:qe,normalMapObjectSpace:fe&&w.normalMapType===mm,normalMapTangentSpace:fe&&w.normalMapType===If,metalnessMap:Ee,roughnessMap:E,anisotropy:_,anisotropyMap:ge,clearcoat:V,clearcoatMap:Te,clearcoatNormalMap:ot,clearcoatRoughnessMap:le,dispersion:J,iridescence:se,iridescenceMap:Ie,iridescenceThicknessMap:He,sheen:j,sheenColorMap:$e,sheenRoughnessMap:Pe,specularMap:yt,specularColorMap:nt,specularIntensityMap:Rt,transmission:Ne,transmissionMap:F,thicknessMap:xe,gradientMap:q,opaque:w.transparent===!1&&w.blending===ms&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:be,alphaHash:ye,combine:w.combine,mapUv:xt&&x(w.map.channel),aoMapUv:L&&x(w.aoMap.channel),lightMapUv:Oe&&x(w.lightMap.channel),bumpMapUv:oe&&x(w.bumpMap.channel),normalMapUv:fe&&x(w.normalMap.channel),displacementMapUv:pe&&x(w.displacementMap.channel),emissiveMapUv:qe&&x(w.emissiveMap.channel),metalnessMapUv:Ee&&x(w.metalnessMap.channel),roughnessMapUv:E&&x(w.roughnessMap.channel),anisotropyMapUv:ge&&x(w.anisotropyMap.channel),clearcoatMapUv:Te&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(w.sheenRoughnessMap.channel),specularMapUv:yt&&x(w.specularMap.channel),specularColorMapUv:nt&&x(w.specularColorMap.channel),specularIntensityMapUv:Rt&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:xe&&x(w.thicknessMap.channel),alphaMapUv:te&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(fe||_),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(xt||te),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ke,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Je,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:xt&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===wt,decodeVideoTextureEmissive:qe&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dn,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&w.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(M(b,w),S(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function S(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let b=g[w.type],C;if(b){let $=bi[b];C=Ei.clone($.uniforms)}else C=w.uniforms;return C}function U(w,b){let C;for(let $=0,k=u.length;$<k;$++){let W=u[$];if(W.cacheKey===b){C=W,++C.usedTimes;break}}return C===void 0&&(C=new cx(i,b,w,r),u.push(C)),C}function I(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function D(w){l.remove(w)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:U,releaseProgram:I,releaseShaderCache:D,programs:u,dispose:N}}function dx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=a(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||fx),n.length>1&&n.sort(d||Bd),s.length>1&&s.sort(d||Bd)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function px(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new kd,i.set(n,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Me};break;case"SpotLight":t={position:new P,direction:new P,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xx=0;function yx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vx(i){let e=new mx,t=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Ye,a=new Ye;function o(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,S=0,v=0,U=0,I=0,D=0;c.sort(yx);for(let w=0,b=c.length;w<b;w++){let C=c[w],$=C.color,k=C.intensity,W=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=$.r*k,h+=$.g*k,d+=$.b*k;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],k);D++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ne=C.shadow,Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=X,f++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy($).multiplyScalar(k),X.distance=W,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[x]=X;let ne=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,ne.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[x]=ne.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=Z,v++}x++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy($).multiplyScalar(k),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let ne=C.shadow,Y=t.get(C);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,Y.shadowCameraNear=ne.camera.near,Y.shadowCameraFar=ne.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(k),X.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==M||N.numPointShadows!==S||N.numSpotShadows!==v||N.numSpotMaps!==U||N.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+U-I,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=D,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=M,N.numPointShadows=S,N.numSpotShadows=v,N.numSpotMaps=U,N.numLightProbes=D,n.version=xx++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let S=c[p];if(S.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(S.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Vd(i){let e=new vx(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _x(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vd(i),e.set(s,[o])):r>=a.length?(o=new Vd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var K0=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Z0=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;function Sx(i,e,t){let n=new Ha,s=new ee,r=new ee,a=new Mt,o=new K0({depthPacking:pm}),l=new Z0,c={},u=t.maxTextureSize,h={[Ai]:zn,[zn]:Ai,[Dn]:Dn},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let p=this.type;this.render=function(I,D,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Si),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=p!==ki&&this.type===ki,W=p===ki&&this.type!==ki;for(let Z=0,X=I.length;Z<X;Z++){let ne=I[Z],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let me=Y.getFrameExtents();if(s.multiply(me),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||W===!0){let Re=this.type!==ki?{minFilter:wn,magFilter:wn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new on(s.x,s.y,Re),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let we=Y.getViewportCount();for(let Re=0;Re<we;Re++){let Je=Y.getViewport(Re);a.set(r.x*Je.x,r.y*Je.y,r.x*Je.z,r.y*Je.w),$.viewport(a),Y.updateMatrices(ne,Re),n=Y.getFrustum(),v(D,N,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===ki&&M(Y,N),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,C)};function M(I,D){let N=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,N,d,x,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,N,f,x,null)}function S(I,D,N,w){let b=null,C=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(C!==void 0)b=C;else if(b=N.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let $=b.uuid,k=D.uuid,W=c[$];W===void 0&&(W={},c[$]=W);let Z=W[k];Z===void 0&&(Z=b.clone(),W[k]=Z,D.addEventListener("dispose",U)),b=Z}if(b.visible=D.visible,b.wireframe=D.wireframe,w===ki?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:h[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=i.properties.get(b);$.light=N}return b}function v(I,D,N,w,b){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===ki)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);let k=e.update(I),W=I.material;if(Array.isArray(W)){let Z=k.groups;for(let X=0,ne=Z.length;X<ne;X++){let Y=Z[X],me=W[Y.materialIndex];if(me&&me.visible){let we=S(I,me,w,b);I.onBeforeShadow(i,I,D,N,k,we,Y),i.renderBufferDirect(N,null,k,we,I,Y),I.onAfterShadow(i,I,D,N,k,we,Y)}}}else if(W.visible){let Z=S(I,W,w,b);I.onBeforeShadow(i,I,D,N,k,Z,null),i.renderBufferDirect(N,null,k,Z,I,null),I.onAfterShadow(i,I,D,N,k,Z,null)}}let $=I.children;for(let k=0,W=$.length;k<W;k++)v($[k],D,N,w,b)}function U(I){I.target.removeEventListener("dispose",U);for(let N in c){let w=c[N],b=I.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var Tx={[s0]:r0,[a0]:c0,[o0]:u0,[Fr]:l0,[r0]:s0,[c0]:a0,[u0]:o0,[l0]:Fr};function Ax(i,e){function t(){let F=!1,xe=new Mt,q=null,te=new Mt(0,0,0,0);return{setMask:function(be){q!==be&&!F&&(i.colorMask(be,be,be,be),q=be)},setLocked:function(be){F=be},setClear:function(be,ye,Qe,Ht,hn){hn===!0&&(be*=Ht,ye*=Ht,Qe*=Ht),xe.set(be,ye,Qe,Ht),te.equals(xe)===!1&&(i.clearColor(be,ye,Qe,Ht),te.copy(xe))},reset:function(){F=!1,q=null,te.set(-1,0,0,0)}}}function n(){let F=!1,xe=!1,q=null,te=null,be=null;return{setReversed:function(ye){if(xe!==ye){let Qe=e.get("EXT_clip_control");xe?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Ht=be;be=null,this.setClear(Ht)}xe=ye},getReversed:function(){return xe},setTest:function(ye){ye?de(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ye){q!==ye&&!F&&(i.depthMask(ye),q=ye)},setFunc:function(ye){if(xe&&(ye=Tx[ye]),te!==ye){switch(ye){case s0:i.depthFunc(i.NEVER);break;case r0:i.depthFunc(i.ALWAYS);break;case a0:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case o0:i.depthFunc(i.EQUAL);break;case l0:i.depthFunc(i.GEQUAL);break;case c0:i.depthFunc(i.GREATER);break;case u0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ye}},setLocked:function(ye){F=ye},setClear:function(ye){be!==ye&&(xe&&(ye=1-ye),i.clearDepth(ye),be=ye)},reset:function(){F=!1,q=null,te=null,be=null,xe=!1}}}function s(){let F=!1,xe=null,q=null,te=null,be=null,ye=null,Qe=null,Ht=null,hn=null;return{setTest:function(bt){F||(bt?de(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(bt){xe!==bt&&!F&&(i.stencilMask(bt),xe=bt)},setFunc:function(bt,Nn,Xt){(q!==bt||te!==Nn||be!==Xt)&&(i.stencilFunc(bt,Nn,Xt),q=bt,te=Nn,be=Xt)},setOp:function(bt,Nn,Xt){(ye!==bt||Qe!==Nn||Ht!==Xt)&&(i.stencilOp(bt,Nn,Xt),ye=bt,Qe=Nn,Ht=Xt)},setLocked:function(bt){F=bt},setClear:function(bt){hn!==bt&&(i.clearStencil(bt),hn=bt)},reset:function(){F=!1,xe=null,q=null,te=null,be=null,ye=null,Qe=null,Ht=null,hn=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,v=null,U=null,I=null,D=new Me(0,0,0),N=0,w=!1,b=null,C=null,$=null,k=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ne>=2);let me=null,we={},Re=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),_t=new Mt().fromArray(Re),Q=new Mt().fromArray(Je);function ue(F,xe,q,te){let be=new Uint8Array(4),ye=i.createTexture();i.bindTexture(F,ye),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<q;Qe++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(xe+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ye}let Le={};Le[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Fr),oe(!1),fe(Gh),de(i.CULL_FACE),L(Si);function de(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function ke(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ke(F,xe){return h[F]!==xe?(i.bindFramebuffer(F,xe),h[F]=xe,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function We(F,xe){let q=f,te=!1;if(F){q=d.get(xe),q===void 0&&(q=[],d.set(xe,q));let be=F.textures;if(q.length!==be.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Qe=be.length;ye<Qe;ye++)q[ye]=i.COLOR_ATTACHMENT0+ye;q.length=be.length,te=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,te=!0);te&&i.drawBuffers(q)}function xt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ie={[Hs]:i.FUNC_ADD,[qp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};ie[$p]=i.MIN,ie[Yp]=i.MAX;let ae={[Kp]:i.ZERO,[Zp]:i.ONE,[Jp]:i.SRC_COLOR,[n0]:i.SRC_ALPHA,[im]:i.SRC_ALPHA_SATURATE,[tm]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[i0]:i.ONE_MINUS_SRC_ALPHA,[nm]:i.ONE_MINUS_DST_COLOR,[em]:i.ONE_MINUS_DST_ALPHA,[sm]:i.CONSTANT_COLOR,[rm]:i.ONE_MINUS_CONSTANT_COLOR,[am]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,xe,q,te,be,ye,Qe,Ht,hn,bt){if(F===Si){x===!0&&(ke(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),F!==Wp){if(F!==m||bt!==w){if((p!==Hs||v!==Hs)&&(i.blendEquation(i.FUNC_ADD),p=Hs,v=Hs),bt)switch(F){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,S=null,U=null,I=null,D.set(0,0,0),N=0,m=F,w=bt}return}be=be||xe,ye=ye||q,Qe=Qe||te,(xe!==p||be!==v)&&(i.blendEquationSeparate(ie[xe],ie[be]),p=xe,v=be),(q!==M||te!==S||ye!==U||Qe!==I)&&(i.blendFuncSeparate(ae[q],ae[te],ae[ye],ae[Qe]),M=q,S=te,U=ye,I=Qe),(Ht.equals(D)===!1||hn!==N)&&(i.blendColor(Ht.r,Ht.g,Ht.b,hn),D.copy(Ht),N=hn),m=F,w=!1}function Oe(F,xe){F.side===Dn?ke(i.CULL_FACE):de(i.CULL_FACE);let q=F.side===zn;xe&&(q=!q),oe(q),F.blending===ms&&F.transparent===!1?L(Si):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let te=F.stencilWrite;o.setTest(te),te&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function fe(F){F!==Vp?(de(i.CULL_FACE),F!==C&&(F===Gh?i.cullFace(i.BACK):F===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),C=F}function pe(F){F!==$&&(X&&i.lineWidth(F),$=F)}function qe(F,xe,q){F?(de(i.POLYGON_OFFSET_FILL),(k!==xe||W!==q)&&(i.polygonOffset(xe,q),k=xe,W=q)):ke(i.POLYGON_OFFSET_FILL)}function Ee(F){F?de(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function E(F){F===void 0&&(F=i.TEXTURE0+Z-1),me!==F&&(i.activeTexture(F),me=F)}function _(F,xe,q){q===void 0&&(me===null?q=i.TEXTURE0+Z-1:q=me);let te=we[q];te===void 0&&(te={type:void 0,texture:void 0},we[q]=te),(te.type!==F||te.texture!==xe)&&(me!==q&&(i.activeTexture(q),me=q),i.bindTexture(F,xe||Le[F]),te.type=F,te.texture=xe)}function V(){let F=we[me];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ie(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $e(F){_t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),_t.copy(F))}function Pe(F){Q.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function yt(F,xe){let q=c.get(xe);q===void 0&&(q=new WeakMap,c.set(xe,q));let te=q.get(F);te===void 0&&(te=i.getUniformBlockIndex(xe,F.name),q.set(F,te))}function nt(F,xe){let te=c.get(xe).get(F);l.get(xe)!==te&&(i.uniformBlockBinding(xe,te,F.__bindingPointIndex),l.set(xe,te))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},me=null,we={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,v=null,U=null,I=null,D=new Me(0,0,0),N=0,w=!1,b=null,C=null,$=null,k=null,W=null,_t.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:ke,bindFramebuffer:Ke,drawBuffers:We,useProgram:xt,setBlending:L,setMaterial:Oe,setFlipSided:oe,setCullFace:fe,setLineWidth:pe,setPolygonOffset:qe,setScissorTest:Ee,activeTexture:E,bindTexture:_,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:se,texImage2D:Ie,texImage3D:He,updateUBOMapping:yt,uniformBlockBinding:nt,texStorage2D:ot,texStorage3D:le,texSubImage2D:j,texSubImage3D:Ne,compressedTexSubImage2D:ge,compressedTexSubImage3D:Te,scissor:$e,viewport:Pe,reset:Rt}}function Hd(i,e,t,n){let s=wx(n);switch(t){case Sf:return i*e;case Af:return i*e;case wf:return i*e*2;case Iu:return i*e/s.components*s.byteLength;case Pu:return i*e/s.components*s.byteLength;case Ef:return i*e*2/s.components*s.byteLength;case Lu:return i*e*2/s.components*s.byteLength;case Tf:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case Du:return i*e*4/s.components*s.byteLength;case rl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case p0:case g0:return Math.max(i,16)*Math.max(e,8)/4;case f0:case m0:return Math.max(i,8)*Math.max(e,8)/2;case x0:case y0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case v0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _0:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case M0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case b0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case S0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case T0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case A0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case w0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case E0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case R0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case C0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case I0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case P0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case L0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case D0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case N0:case U0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rf:case F0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case O0:case z0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wx(i){switch(i){case Wi:case _f:return{byteLength:1,components:1};case za:case Mf:case vn:return{byteLength:2,components:1};case Ru:case Cu:return{byteLength:2,components:4};case Ws:case Eu:case fi:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ex(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return f?new OffscreenCanvas(E,_):Ba("canvas")}function x(E,_,V){let J=1,se=Ee(E);if((se.width>V||se.height>V)&&(J=V/Math.max(se.width,se.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(J*se.width),Ne=Math.floor(J*se.height);h===void 0&&(h=g(j,Ne));let ge=_?g(j,Ne):h;return ge.width=j,ge.height=Ne,ge.getContext("2d").drawImage(E,0,0,j,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+j+"x"+Ne+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,_,V,J,se=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=_;if(_===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),_===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),_===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),_===i.RGBA){let Ne=se?ql:ft.getTransfer(J);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Ne===wt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(E,_){let V;return E?_===null||_===Ws||_===Br?V=i.DEPTH24_STENCIL8:_===fi?V=i.DEPTH32F_STENCIL8:_===za&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ws||_===Br?V=i.DEPTH_COMPONENT24:_===fi?V=i.DEPTH_COMPONENT32F:_===za&&(V=i.DEPTH_COMPONENT16),V}function U(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==fn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function I(E){let _=E.target;_.removeEventListener("dispose",I),N(_),_.isVideoTexture&&u.delete(_)}function D(E){let _=E.target;_.removeEventListener("dispose",D),b(_)}function N(E){let _=n.get(E);if(_.__webglInit===void 0)return;let V=E.source,J=d.get(V);if(J){let se=J[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(E),Object.keys(J).length===0&&d.delete(V)}n.remove(E)}function w(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let V=E.source,J=d.get(V);delete J[_.__cacheKey],a.memory.textures--}function b(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let se=0;se<_.__webglFramebuffer[J].length;se++)i.deleteFramebuffer(_.__webglFramebuffer[J][se]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=E.textures;for(let J=0,se=V.length;J<se;J++){let j=n.get(V[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(E)}let C=0;function $(){C=0}function k(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function W(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Z(E,_){let V=n.get(E);if(E.isVideoTexture&&pe(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,E,_);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function X(E,_){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function ne(E,_){let V=n.get(E);if(E.version>0&&V.__version!==E.version){Q(V,E,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function Y(E,_){let V=n.get(E);if(E.version>0&&V.__version!==E.version){ue(V,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let me={[pi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},we={[wn]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Re={[gm]:i.NEVER,[bm]:i.ALWAYS,[xm]:i.LESS,[Pf]:i.LEQUAL,[ym]:i.EQUAL,[Mm]:i.GEQUAL,[vm]:i.GREATER,[_m]:i.NOTEQUAL};function Je(E,_){if(_.type===fi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===fn||_.magFilter===Pa||_.magFilter===Ir||_.magFilter===On||_.minFilter===fn||_.minFilter===Pa||_.minFilter===Ir||_.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,me[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,me[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,me[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,we[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,we[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Re[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===wn||_.minFilter!==Ir&&_.minFilter!==On||_.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function _t(E,_){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",I));let J=_.source,se=d.get(J);se===void 0&&(se={},d.set(J,se));let j=W(_);if(j!==E.__cacheKey){se[j]===void 0&&(se[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[j].usedTimes++;let Ne=se[E.__cacheKey];Ne!==void 0&&(se[E.__cacheKey].usedTimes--,Ne.usedTimes===0&&w(_)),E.__cacheKey=j,E.__webglTexture=se[j].texture}return V}function Q(E,_,V){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let se=_t(E,_),j=_.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+V);let Ne=n.get(j);if(j.version!==Ne.__version||se===!0){t.activeTexture(i.TEXTURE0+V);let ge=ft.getPrimaries(ft.workingColorSpace),Te=_.colorSpace===ds?null:ft.getPrimaries(_.colorSpace),ot=_.colorSpace===ds||ge===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let le=x(_.image,!1,s.maxTextureSize);le=qe(_,le);let Ie=r.convert(_.format,_.colorSpace),He=r.convert(_.type),$e=S(_.internalFormat,Ie,He,_.colorSpace,_.isVideoTexture);Je(J,_);let Pe,yt=_.mipmaps,nt=_.isVideoTexture!==!0,Rt=Ne.__version===void 0||se===!0,F=j.dataReady,xe=U(_,le);if(_.isDepthTexture)$e=v(_.format===kr,_.type),Rt&&(nt?t.texStorage2D(i.TEXTURE_2D,1,$e,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,$e,le.width,le.height,0,Ie,He,null));else if(_.isDataTexture)if(yt.length>0){nt&&Rt&&t.texStorage2D(i.TEXTURE_2D,xe,$e,yt[0].width,yt[0].height);for(let q=0,te=yt.length;q<te;q++)Pe=yt[q],nt?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Ie,He,Pe.data):t.texImage2D(i.TEXTURE_2D,q,$e,Pe.width,Pe.height,0,Ie,He,Pe.data);_.generateMipmaps=!1}else nt?(Rt&&t.texStorage2D(i.TEXTURE_2D,xe,$e,le.width,le.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Ie,He,le.data)):t.texImage2D(i.TEXTURE_2D,0,$e,le.width,le.height,0,Ie,He,le.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){nt&&Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,$e,yt[0].width,yt[0].height,le.depth);for(let q=0,te=yt.length;q<te;q++)if(Pe=yt[q],_.format!==jn)if(Ie!==null)if(nt){if(F)if(_.layerUpdates.size>0){let be=Hd(Pe.width,Pe.height,_.format,_.type);for(let ye of _.layerUpdates){let Qe=Pe.data.subarray(ye*be/Pe.data.BYTES_PER_ELEMENT,(ye+1)*be/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ye,Pe.width,Pe.height,1,Ie,Qe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Pe.width,Pe.height,le.depth,Ie,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,$e,Pe.width,Pe.height,le.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Pe.width,Pe.height,le.depth,Ie,He,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,$e,Pe.width,Pe.height,le.depth,0,Ie,He,Pe.data)}else{nt&&Rt&&t.texStorage2D(i.TEXTURE_2D,xe,$e,yt[0].width,yt[0].height);for(let q=0,te=yt.length;q<te;q++)Pe=yt[q],_.format!==jn?Ie!==null?nt?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,q,$e,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Pe.width,Pe.height,Ie,He,Pe.data):t.texImage2D(i.TEXTURE_2D,q,$e,Pe.width,Pe.height,0,Ie,He,Pe.data)}else if(_.isDataArrayTexture)if(nt){if(Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,$e,le.width,le.height,le.depth),F)if(_.layerUpdates.size>0){let q=Hd(le.width,le.height,_.format,_.type);for(let te of _.layerUpdates){let be=le.data.subarray(te*q/le.data.BYTES_PER_ELEMENT,(te+1)*q/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,le.width,le.height,1,Ie,He,be)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ie,He,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,le.width,le.height,le.depth,0,Ie,He,le.data);else if(_.isData3DTexture)nt?(Rt&&t.texStorage3D(i.TEXTURE_3D,xe,$e,le.width,le.height,le.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ie,He,le.data)):t.texImage3D(i.TEXTURE_3D,0,$e,le.width,le.height,le.depth,0,Ie,He,le.data);else if(_.isFramebufferTexture){if(Rt)if(nt)t.texStorage2D(i.TEXTURE_2D,xe,$e,le.width,le.height);else{let q=le.width,te=le.height;for(let be=0;be<xe;be++)t.texImage2D(i.TEXTURE_2D,be,$e,q,te,0,Ie,He,null),q>>=1,te>>=1}}else if(yt.length>0){if(nt&&Rt){let q=Ee(yt[0]);t.texStorage2D(i.TEXTURE_2D,xe,$e,q.width,q.height)}for(let q=0,te=yt.length;q<te;q++)Pe=yt[q],nt?F&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ie,He,Pe):t.texImage2D(i.TEXTURE_2D,q,$e,Ie,He,Pe);_.generateMipmaps=!1}else if(nt){if(Rt){let q=Ee(le);t.texStorage2D(i.TEXTURE_2D,xe,$e,q.width,q.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,He,le)}else t.texImage2D(i.TEXTURE_2D,0,$e,Ie,He,le);m(_)&&p(J),Ne.__version=j.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ue(E,_,V){if(_.image.length!==6)return;let J=_t(E,_),se=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let j=n.get(se);if(se.version!==j.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Ne=ft.getPrimaries(ft.workingColorSpace),ge=_.colorSpace===ds?null:ft.getPrimaries(_.colorSpace),Te=_.colorSpace===ds||Ne===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ot=_.isCompressedTexture||_.image[0].isCompressedTexture,le=_.image[0]&&_.image[0].isDataTexture,Ie=[];for(let te=0;te<6;te++)!ot&&!le?Ie[te]=x(_.image[te],!0,s.maxCubemapSize):Ie[te]=le?_.image[te].image:_.image[te],Ie[te]=qe(_,Ie[te]);let He=Ie[0],$e=r.convert(_.format,_.colorSpace),Pe=r.convert(_.type),yt=S(_.internalFormat,$e,Pe,_.colorSpace),nt=_.isVideoTexture!==!0,Rt=j.__version===void 0||J===!0,F=se.dataReady,xe=U(_,He);Je(i.TEXTURE_CUBE_MAP,_);let q;if(ot){nt&&Rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,yt,He.width,He.height);for(let te=0;te<6;te++){q=Ie[te].mipmaps;for(let be=0;be<q.length;be++){let ye=q[be];_.format!==jn?$e!==null?nt?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,ye.width,ye.height,$e,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,yt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,ye.width,ye.height,$e,Pe,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,yt,ye.width,ye.height,0,$e,Pe,ye.data)}}}else{if(q=_.mipmaps,nt&&Rt){q.length>0&&xe++;let te=Ee(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,yt,te.width,te.height)}for(let te=0;te<6;te++)if(le){nt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ie[te].width,Ie[te].height,$e,Pe,Ie[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,yt,Ie[te].width,Ie[te].height,0,$e,Pe,Ie[te].data);for(let be=0;be<q.length;be++){let Qe=q[be].image[te].image;nt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,Qe.width,Qe.height,$e,Pe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,yt,Qe.width,Qe.height,0,$e,Pe,Qe.data)}}else{nt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,$e,Pe,Ie[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,yt,$e,Pe,Ie[te]);for(let be=0;be<q.length;be++){let ye=q[be];nt?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,$e,Pe,ye.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,yt,$e,Pe,ye.image[te])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),j.__version=se.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Le(E,_,V,J,se,j){let Ne=r.convert(V.format,V.colorSpace),ge=r.convert(V.type),Te=S(V.internalFormat,Ne,ge,V.colorSpace),ot=n.get(_),le=n.get(V);if(le.__renderTarget=_,!ot.__hasExternalTextures){let Ie=Math.max(1,_.width>>j),He=Math.max(1,_.height>>j);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,j,Te,Ie,He,_.depth,0,Ne,ge,null):t.texImage2D(se,j,Te,Ie,He,0,Ne,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),fe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,se,le.__webglTexture,0,oe(_)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,se,le.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(E,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let J=_.depthTexture,se=J&&J.isDepthTexture?J.type:null,j=v(_.stencilBuffer,se),Ne=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=oe(_);fe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,j,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,E)}else{let J=_.textures;for(let se=0;se<J.length;se++){let j=J[se],Ne=r.convert(j.format,j.colorSpace),ge=r.convert(j.type),Te=S(j.internalFormat,Ne,ge,j.colorSpace),ot=oe(_);V&&fe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Te,_.width,_.height):fe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Te,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let se=J.__webglTexture,j=oe(_);if(_.depthTexture.format===Dr)fe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(_.depthTexture.format===kr)fe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ke(E){let _=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",se)};J.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=J}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ke(_.__webglFramebuffer,E)}else if(V){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),de(_.__webglDepthbuffer[J],E,!1);else{let se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),de(_.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(E,_,V){let J=n.get(E);_!==void 0&&Le(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ke(E)}function xt(E){let _=E.texture,V=n.get(E),J=n.get(_);E.addEventListener("dispose",D);let se=E.textures,j=E.isWebGLCubeRenderTarget===!0,Ne=se.length>1;if(Ne||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),j){V.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[ge]=[];for(let Te=0;Te<_.mipmaps.length;Te++)V.__webglFramebuffer[ge][Te]=i.createFramebuffer()}else V.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let ge=0;ge<_.mipmaps.length;ge++)V.__webglFramebuffer[ge]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ge=0,Te=se.length;ge<Te;ge++){let ot=n.get(se[ge]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ge=0;ge<se.length;ge++){let Te=se[ge];V.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ge]);let ot=r.convert(Te.format,Te.colorSpace),le=r.convert(Te.type),Ie=S(Te.internalFormat,ot,le,Te.colorSpace,E.isXRRenderTarget===!0),He=oe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,V.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),de(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Je(i.TEXTURE_CUBE_MAP,_);for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)Le(V.__webglFramebuffer[ge][Te],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Te);else Le(V.__webglFramebuffer[ge],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ge=0,Te=se.length;ge<Te;ge++){let ot=se[ge],le=n.get(ot);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Je(i.TEXTURE_2D,ot),Le(V.__webglFramebuffer,E,ot,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(ot)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,J.__webglTexture),Je(ge,_),_.mipmaps&&_.mipmaps.length>0)for(let Te=0;Te<_.mipmaps.length;Te++)Le(V.__webglFramebuffer[Te],E,_,i.COLOR_ATTACHMENT0,ge,Te);else Le(V.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,ge,0);m(_)&&p(ge),t.unbindTexture()}E.depthBuffer&&Ke(E)}function ie(E){let _=E.textures;for(let V=0,J=_.length;V<J;V++){let se=_[V];if(m(se)){let j=M(E),Ne=n.get(se).__webglTexture;t.bindTexture(j,Ne),p(j),t.unbindTexture()}}}let ae=[],L=[];function Oe(E){if(E.samples>0){if(fe(E)===!1){let _=E.textures,V=E.width,J=E.height,se=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(E),ge=_.length>1;if(ge)for(let Te=0;Te<_.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Te]);let ot=n.get(_[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,se,i.NEAREST),l===!0&&(ae.length=0,L.length=0,ae.push(i.COLOR_ATTACHMENT0+Te),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ae.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Te=0;Te<_.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Te]);let ot=n.get(_[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function oe(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function pe(E){let _=a.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function qe(E,_){let V=E.colorSpace,J=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==En&&V!==ds&&(ft.getTransfer(V)===wt?(J!==jn||se!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=$,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=Y,this.rebindTextures=We,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=fe}function Rx(i,e){function t(n,s=ds){let r,a=ft.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===Ru)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.BYTE;if(n===Mf)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===Eu)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===jn)return i.RGBA;if(n===Af)return i.LUMINANCE;if(n===wf)return i.LUMINANCE_ALPHA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===Iu)return i.RED;if(n===Pu)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===Lu)return i.RG_INTEGER;if(n===Du)return i.RGBA_INTEGER;if(n===rl||n===al||n===ol||n===ll)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===f0||n===p0||n===m0||n===g0)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===f0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===p0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===m0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===g0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===x0||n===y0||n===v0)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===x0||n===y0)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===v0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_0||n===M0||n===b0||n===S0||n===T0||n===A0||n===w0||n===E0||n===R0||n===C0||n===I0||n===P0||n===L0||n===D0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===M0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===b0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===S0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===T0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===A0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===w0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===E0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===R0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===C0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===I0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===P0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===L0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===D0)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===N0||n===U0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===N0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===U0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===F0||n===O0||n===z0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===F0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===O0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===z0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J0=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cx={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,j0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Q0=class extends ys{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=new j0,m=t.getContextAttributes(),p=null,M=null,S=[],v=[],U=new ee,I=null,D=new jt;D.viewport=new Mt;let N=new jt;N.viewport=new Mt;let w=[D,N],b=new J0,C=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=S[Q];return ue===void 0&&(ue=new Na,S[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=S[Q];return ue===void 0&&(ue=new Na,S[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=S[Q];return ue===void 0&&(ue=new Na,S[Q]=ue),ue.getHandSpace()};function k(Q){let ue=v.indexOf(Q.inputSource);if(ue===-1)return;let Le=S[ue];Le!==void 0&&(Le.update(Q.inputSource,Q.frame,c||a),Le.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<S.length;Q++){let ue=v[Q];ue!==null&&(v[Q]=null,S[Q].disconnect(ue))}C=null,$=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,M=null,_t.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new on(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,Le=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?kr:Dr,Le=m.stencil?Br:Ws);let ke={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new on(d.textureWidth,d.textureHeight,{format:jn,type:Wi,depthTexture:new xl(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(Q){for(let ue=0;ue<Q.removed.length;ue++){let Le=Q.removed[ue],de=v.indexOf(Le);de>=0&&(v[de]=null,S[de].disconnect(Le))}for(let ue=0;ue<Q.added.length;ue++){let Le=Q.added[ue],de=v.indexOf(Le);if(de===-1){for(let Ke=0;Ke<S.length;Ke++)if(Ke>=v.length){v.push(Le),de=Ke;break}else if(v[Ke]===null){v[Ke]=Le,de=Ke;break}if(de===-1)break}let ke=S[de];ke&&ke.connect(Le)}}let X=new P,ne=new P;function Y(Q,ue,Le){X.setFromMatrixPosition(ue.matrixWorld),ne.setFromMatrixPosition(Le.matrixWorld);let de=X.distanceTo(ne),ke=ue.projectionMatrix.elements,Ke=Le.projectionMatrix.elements,We=ke[14]/(ke[10]-1),xt=ke[14]/(ke[10]+1),ie=(ke[9]+1)/ke[5],ae=(ke[9]-1)/ke[5],L=(ke[8]-1)/ke[0],Oe=(Ke[8]+1)/Ke[0],oe=We*L,fe=We*Oe,pe=de/(-L+Oe),qe=pe*-L;if(ue.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qe),Q.translateZ(pe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ke[10]===-1)Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ee=We+pe,E=xt+pe,_=oe-qe,V=fe+(de-qe),J=ie*xt/E*Ee,se=ae*xt/E*Ee;Q.projectionMatrix.makePerspective(_,V,J,se,Ee,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function me(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ue=Q.near,Le=Q.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),b.near=N.near=D.near=ue,b.far=N.far=D.far=Le,(C!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,$=b.far),D.layers.mask=Q.layers.mask|2,N.layers.mask=Q.layers.mask|4,b.layers.mask=D.layers.mask|N.layers.mask;let de=Q.parent,ke=b.cameras;me(b,de);for(let Ke=0;Ke<ke.length;Ke++)me(ke[Ke],de);ke.length===2?Y(b,D,N):b.projectionMatrix.copy(D.projectionMatrix),we(Q,b,de)};function we(Q,ue,Le){Le===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(Le.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Gr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Re=null;function Je(Q,ue){if(u=ue.getViewerPose(c||a),g=ue,u!==null){let Le=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let de=!1;Le.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let Ke=0;Ke<Le.length;Ke++){let We=Le[Ke],xt=null;if(f!==null)xt=f.getViewport(We);else{let ae=h.getViewSubImage(d,We);xt=ae.viewport,Ke===0&&(e.setRenderTargetTextures(M,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(M))}let ie=w[Ke];ie===void 0&&(ie=new jt,ie.layers.enable(Ke),ie.viewport=new Mt,w[Ke]=ie),ie.matrix.fromArray(We.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(We.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(xt.x,xt.y,xt.width,xt.height),Ke===0&&(b.matrix.copy(ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(ie)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")){let Ke=h.getDepthInformation(Le[0]);Ke&&Ke.isValid&&Ke.texture&&x.init(e,Ke,s.renderState)}}for(let Le=0;Le<S.length;Le++){let de=v[Le],ke=S[Le];de!==null&&ke!==void 0&&ke.update(de,ue,c||a)}Re&&Re(Q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let _t=new Ff;_t.setAnimationLoop(Je),this.setAnimationLoop=function(Q){Re=Q},this.dispose=function(){}}},ks=new wi,Lx=new Ye;function Dx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,ks.copy(v),ks.x*=-1,ks.y*=-1,ks.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(ks)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let v=S.program;n.uniformBlockBinding(M,v)}function c(M,S){let v=s[M.id];v===void 0&&(g(M),v=u(M),s[M.id]=v,M.addEventListener("dispose",m));let U=S.program;n.updateUBOMapping(M,U);let I=e.render.frame;r[M.id]!==I&&(d(M),r[M.id]=I)}function u(M){let S=h();M.__bindingPointIndex=S;let v=i.createBuffer(),U=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],v=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let I=0,D=v.length;I<D;I++){let N=Array.isArray(v[I])?v[I]:[v[I]];for(let w=0,b=N.length;w<b;w++){let C=N[w];if(f(C,I,w,U)===!0){let $=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],W=0;for(let Z=0;Z<k.length;Z++){let X=k[Z],ne=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,$+W,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,v,U){let I=M.value,D=S+"_"+v;if(U[D]===void 0)return typeof I=="number"||typeof I=="boolean"?U[D]=I:U[D]=I.clone(),!0;{let N=U[D];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return U[D]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function g(M){let S=M.uniforms,v=0,U=16;for(let D=0,N=S.length;D<N;D++){let w=Array.isArray(S[D])?S[D]:[S[D]];for(let b=0,C=w.length;b<C;b++){let $=w[b],k=Array.isArray($.value)?$.value:[$.value];for(let W=0,Z=k.length;W<Z;W++){let X=k[W],ne=x(X),Y=v%U,me=Y%ne.boundary,we=Y+me;v+=me,we!==0&&U-we<ne.storage&&(v+=U-we),$.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=v,v+=ne.storage}}}let I=v%U;return I>0&&(v+=U-I),M.__size=v,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ga=class{constructor(e={}){let{canvas:t=Bm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Ti,this.toneMappingExposure=1;let v=this,U=!1,I=0,D=0,N=null,w=-1,b=null,C=new Mt,$=new Mt,k=null,W=new Me(0),Z=0,X=t.width,ne=t.height,Y=1,me=null,we=null,Re=new Mt(0,0,X,ne),Je=new Mt(0,0,X,ne),_t=!1,Q=new Ha,ue=!1,Le=!1,de=new Ye,ke=new Ye,Ke=new P,We=new Mt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ae(){return N===null?Y:1}let L=n;function Oe(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){let z="webgl2";if(L=Oe(z,T),L===null)throw Oe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let oe,fe,pe,qe,Ee,E,_,V,J,se,j,Ne,ge,Te,ot,le,Ie,He,$e,Pe,yt,nt,Rt,F;function xe(){oe=new Zg(L),oe.init(),nt=new Rx(L,oe),fe=new Wg(L,oe,e,nt),pe=new Ax(L,oe),fe.reverseDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),qe=new Qg(L),Ee=new dx,E=new Ex(L,oe,pe,Ee,fe,nt,qe),_=new Xg(v),V=new Kg(v),J=new a1(L),Rt=new Hg(L,J),se=new Jg(L,J,qe,Rt),j=new t3(L,se,J,qe),$e=new e3(L,fe,E),le=new qg(Ee),Ne=new hx(v,_,V,oe,fe,Rt,le),ge=new Dx(v,Ee),Te=new px,ot=new _x(oe),He=new Vg(v,_,V,pe,j,f,l),Ie=new Sx(v,j,fe),F=new Nx(L,qe,fe,pe),Pe=new Gg(L,oe,qe),yt=new jg(L,oe,qe),qe.programs=Ne.programs,v.capabilities=fe,v.extensions=oe,v.properties=Ee,v.renderLists=Te,v.shadowMap=Ie,v.state=pe,v.info=qe}xe();let q=new Q0(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(X,ne,!1))},this.getSize=function(T){return T.set(X,ne)},this.setSize=function(T,z,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,ne=z,t.width=Math.floor(T*Y),t.height=Math.floor(z*Y),H===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(X*Y,ne*Y).floor()},this.setDrawingBufferSize=function(T,z,H){X=T,ne=z,Y=H,t.width=Math.floor(T*H),t.height=Math.floor(z*H),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,z,H,G){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,z,H,G),pe.viewport(C.copy(Re).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(Je)},this.setScissor=function(T,z,H,G){T.isVector4?Je.set(T.x,T.y,T.z,T.w):Je.set(T,z,H,G),pe.scissor($.copy(Je).multiplyScalar(Y).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){pe.setScissorTest(_t=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(T=!0,z=!0,H=!0){let G=0;if(T){let O=!1;if(N!==null){let he=N.texture.format;O=he===Du||he===Lu||he===Pu}if(O){let he=N.texture.type,ve=he===Wi||he===Ws||he===za||he===Br||he===Ru||he===Cu,De=He.getClearColor(),Ue=He.getClearAlpha(),Ze=De.r,et=De.g,Fe=De.b;ve?(g[0]=Ze,g[1]=et,g[2]=Fe,g[3]=Ue,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ze,x[1]=et,x[2]=Fe,x[3]=Ue,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}z&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Te.dispose(),ot.dispose(),Ee.dispose(),_.dispose(),V.dispose(),j.dispose(),Rt.dispose(),F.dispose(),Ne.dispose(),q.dispose(),q.removeEventListener("sessionstart",vo),q.removeEventListener("sessionend",fa),Pi.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let T=qe.autoReset,z=Ie.enabled,H=Ie.autoUpdate,G=Ie.needsUpdate,O=Ie.type;xe(),qe.autoReset=T,Ie.enabled=z,Ie.autoUpdate=H,Ie.needsUpdate=G,Ie.type=O}function ye(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){let z=T.target;z.removeEventListener("dispose",Qe),Ht(z)}function Ht(T){hn(T),Ee.remove(T)}function hn(T){let z=Ee.get(T).programs;z!==void 0&&(z.forEach(function(H){Ne.releaseProgram(H)}),T.isShaderMaterial&&Ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,H,G,O,he){z===null&&(z=xt);let ve=O.isMesh&&O.matrixWorld.determinant()<0,De=yc(T,z,H,G,O);pe.setMaterial(G,ve);let Ue=H.index,Ze=1;if(G.wireframe===!0){if(Ue=se.getWireframeAttribute(H),Ue===void 0)return;Ze=2}let et=H.drawRange,Fe=H.attributes.position,Ge=et.start*Ze,tt=(et.start+et.count)*Ze;he!==null&&(Ge=Math.max(Ge,he.start*Ze),tt=Math.min(tt,(he.start+he.count)*Ze)),Ue!==null?(Ge=Math.max(Ge,0),tt=Math.min(tt,Ue.count)):Fe!=null&&(Ge=Math.max(Ge,0),tt=Math.min(tt,Fe.count));let Ut=tt-Ge;if(Ut<0||Ut===1/0)return;Rt.setup(O,G,De,H,Ue);let rn,ht=Pe;if(Ue!==null&&(rn=J.get(Ue),ht=yt,ht.setIndex(rn)),O.isMesh)G.wireframe===!0?(pe.setLineWidth(G.wireframeLinewidth*ae()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(O.isLine){let ze=G.linewidth;ze===void 0&&(ze=1),pe.setLineWidth(ze*ae()),O.isLineSegments?ht.setMode(L.LINES):O.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else O.isPoints?ht.setMode(L.POINTS):O.isSprite&&ht.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let ze=O._multiDrawStarts,Zn=O._multiDrawCounts,vt=O._multiDrawCount,Un=Ue?J.get(Ue).bytesPerElement:1,oi=Ee.get(G).currentProgram.getUniforms();for(let xn=0;xn<vt;xn++)oi.setValue(L,"_gl_DrawID",xn),ht.render(ze[xn]/Un,Zn[xn])}else if(O.isInstancedMesh)ht.renderInstances(Ge,Ut,O.count);else if(H.isInstancedBufferGeometry){let ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Zn=Math.min(H.instanceCount,ze);ht.renderInstances(Ge,Ut,Zn)}else ht.render(Ge,Ut)};function bt(T,z,H){T.transparent===!0&&T.side===Dn&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,ar(T,z,H),T.side=Ai,T.needsUpdate=!0,ar(T,z,H),T.side=Dn):ar(T,z,H)}this.compile=function(T,z,H=null){H===null&&(H=T),p=ot.get(H),p.init(z),S.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==H&&T.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let G=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let he=O.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let De=he[ve];bt(De,H,O),G.add(De)}else bt(he,H,O),G.add(he)}),S.pop(),p=null,G},this.compileAsync=function(T,z,H=null){let G=this.compile(T,z,H);return new Promise(O=>{function he(){if(G.forEach(function(ve){Ee.get(ve).currentProgram.isReady()&&G.delete(ve)}),G.size===0){O(T);return}setTimeout(he,10)}oe.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Nn=null;function Xt(T){Nn&&Nn(T)}function vo(){Pi.stop()}function fa(){Pi.start()}let Pi=new Ff;Pi.setAnimationLoop(Xt),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(T){Nn=T,q.setAnimationLoop(T),T===null?Pi.stop():Pi.start()},q.addEventListener("sessionstart",vo),q.addEventListener("sessionend",fa),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,N),p=ot.get(T,S.length),p.init(z),S.push(p),ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Q.setFromProjectionMatrix(ke),Le=this.localClippingEnabled,ue=le.init(this.clippingPlanes,Le),m=Te.get(T,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){let he=v.xr.getDepthSensingMesh();he!==null&&Ls(he,z,-1/0,v.sortObjects)}Ls(T,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(me,we),ie=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ie&&He.addToRenderList(m,T),this.info.render.frame++,ue===!0&&le.beginShadows();let H=p.state.shadowsArray;Ie.render(H,T,z),ue===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){let he=z.cameras;if(O.length>0)for(let ve=0,De=he.length;ve<De;ve++){let Ue=he[ve];Ds(G,O,T,Ue)}ie&&He.render(T);for(let ve=0,De=he.length;ve<De;ve++){let Ue=he[ve];_o(m,T,Ue,Ue.viewport)}}else O.length>0&&Ds(G,O,T,z),ie&&He.render(T),_o(m,T,z);N!==null&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),T.isScene===!0&&T.onAfterRender(v,T,z),Rt.resetDefaultState(),w=-1,b=null,S.pop(),S.length>0?(p=S[S.length-1],ue===!0&&le.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ls(T,z,H,G){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Q.intersectsSprite(T)){G&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ke);let ve=j.update(T),De=T.material;De.visible&&m.push(T,ve,De,H,We.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Q.intersectsObject(T))){let ve=j.update(T),De=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),We.copy(ve.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(ke)),Array.isArray(De)){let Ue=ve.groups;for(let Ze=0,et=Ue.length;Ze<et;Ze++){let Fe=Ue[Ze],Ge=De[Fe.materialIndex];Ge&&Ge.visible&&m.push(T,ve,Ge,H,We.z,Fe)}}else De.visible&&m.push(T,ve,De,H,We.z,null)}}let he=T.children;for(let ve=0,De=he.length;ve<De;ve++)Ls(he[ve],z,H,G)}function _o(T,z,H,G){let O=T.opaque,he=T.transmissive,ve=T.transparent;p.setupLightsView(H),ue===!0&&le.setGlobalState(v.clippingPlanes,H),G&&pe.viewport(C.copy(G)),O.length>0&&Ns(O,z,H),he.length>0&&Ns(he,z,H),ve.length>0&&Ns(ve,z,H),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ds(T,z,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new on(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?vn:Wi,minFilter:On,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let he=p.state.transmissionRenderTarget[G.id],ve=G.viewport||C;he.setSize(ve.z,ve.w);let De=v.getRenderTarget();v.setRenderTarget(he),v.getClearColor(W),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),ie&&He.render(H);let Ue=v.toneMapping;v.toneMapping=Ti;let Ze=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),ue===!0&&le.setGlobalState(v.clippingPlanes,G),Ns(T,H,G),E.updateMultisampleRenderTarget(he),E.updateRenderTargetMipmap(he),oe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Fe=0,Ge=z.length;Fe<Ge;Fe++){let tt=z[Fe],Ut=tt.object,rn=tt.geometry,ht=tt.material,ze=tt.group;if(ht.side===Dn&&Ut.layers.test(G.layers)){let Zn=ht.side;ht.side=zn,ht.needsUpdate=!0,Mo(Ut,H,G,rn,ht,ze),ht.side=Zn,ht.needsUpdate=!0,et=!0}}et===!0&&(E.updateMultisampleRenderTarget(he),E.updateRenderTargetMipmap(he))}v.setRenderTarget(De),v.setClearColor(W,Z),Ze!==void 0&&(G.viewport=Ze),v.toneMapping=Ue}function Ns(T,z,H){let G=z.isScene===!0?z.overrideMaterial:null;for(let O=0,he=T.length;O<he;O++){let ve=T[O],De=ve.object,Ue=ve.geometry,Ze=G===null?ve.material:G,et=ve.group;De.layers.test(H.layers)&&Mo(De,z,H,Ue,Ze,et)}}function Mo(T,z,H,G,O,he){T.onBeforeRender(v,z,H,G,O,he),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(v,z,H,G,T,he),O.transparent===!0&&O.side===Dn&&O.forceSinglePass===!1?(O.side=zn,O.needsUpdate=!0,v.renderBufferDirect(H,z,G,O,T,he),O.side=Ai,O.needsUpdate=!0,v.renderBufferDirect(H,z,G,O,T,he),O.side=Dn):v.renderBufferDirect(H,z,G,O,T,he),T.onAfterRender(v,z,H,G,O,he)}function ar(T,z,H){z.isScene!==!0&&(z=xt);let G=Ee.get(T),O=p.state.lights,he=p.state.shadowsArray,ve=O.state.version,De=Ne.getParameters(T,O.state,he,z,H),Ue=Ne.getProgramCacheKey(De),Ze=G.programs;G.environment=T.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(T.isMeshStandardMaterial?V:_).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",Qe),Ze=new Map,G.programs=Ze);let et=Ze.get(Ue);if(et!==void 0){if(G.currentProgram===et&&G.lightsStateVersion===ve)return So(T,De),et}else De.uniforms=Ne.getUniforms(T),T.onBeforeCompile(De,v),et=Ne.acquireProgram(De,Ue),Ze.set(Ue,et),G.uniforms=De.uniforms;let Fe=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=le.uniform),So(T,De),G.needsLights=ns(T),G.lightsStateVersion=ve,G.needsLights&&(Fe.ambientLightColor.value=O.state.ambient,Fe.lightProbe.value=O.state.probe,Fe.directionalLights.value=O.state.directional,Fe.directionalLightShadows.value=O.state.directionalShadow,Fe.spotLights.value=O.state.spot,Fe.spotLightShadows.value=O.state.spotShadow,Fe.rectAreaLights.value=O.state.rectArea,Fe.ltc_1.value=O.state.rectAreaLTC1,Fe.ltc_2.value=O.state.rectAreaLTC2,Fe.pointLights.value=O.state.point,Fe.pointLightShadows.value=O.state.pointShadow,Fe.hemisphereLights.value=O.state.hemi,Fe.directionalShadowMap.value=O.state.directionalShadowMap,Fe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Fe.spotShadowMap.value=O.state.spotShadowMap,Fe.spotLightMatrix.value=O.state.spotLightMatrix,Fe.spotLightMap.value=O.state.spotLightMap,Fe.pointShadowMap.value=O.state.pointShadowMap,Fe.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=et,G.uniformsList=null,et}function bo(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function So(T,z){let H=Ee.get(T);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function yc(T,z,H,G,O){z.isScene!==!0&&(z=xt),E.resetTextureUnits();let he=z.fog,ve=G.isMeshStandardMaterial?z.environment:null,De=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:En,Ue=(G.isMeshStandardMaterial?V:_).get(G.envMap||ve),Ze=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,et=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!H.morphAttributes.position,Ge=!!H.morphAttributes.normal,tt=!!H.morphAttributes.color,Ut=Ti;G.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ut=v.toneMapping);let rn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=rn!==void 0?rn.length:0,ze=Ee.get(G),Zn=p.state.lights;if(ue===!0&&(Le===!0||T!==b)){let Jt=T===b&&G.id===w;le.setState(G,T,Jt)}let vt=!1;G.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Zn.state.version||ze.outputColorSpace!==De||O.isBatchedMesh&&ze.batching===!1||!O.isBatchedMesh&&ze.batching===!0||O.isBatchedMesh&&ze.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&ze.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&ze.instancing===!1||!O.isInstancedMesh&&ze.instancing===!0||O.isSkinnedMesh&&ze.skinning===!1||!O.isSkinnedMesh&&ze.skinning===!0||O.isInstancedMesh&&ze.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&ze.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&ze.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&ze.instancingMorph===!1&&O.morphTexture!==null||ze.envMap!==Ue||G.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==et||ze.morphTargets!==Fe||ze.morphNormals!==Ge||ze.morphColors!==tt||ze.toneMapping!==Ut||ze.morphTargetsCount!==ht)&&(vt=!0):(vt=!0,ze.__version=G.version);let Un=ze.currentProgram;vt===!0&&(Un=ar(G,z,O));let oi=!1,xn=!1,or=!1,St=Un.getUniforms(),Fn=ze.uniforms;if(pe.useProgram(Un.program)&&(oi=!0,xn=!0,or=!0),G.id!==w&&(w=G.id,xn=!0),oi||b!==T){pe.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),Vm(de),Hm(de),St.setValue(L,"projectionMatrix",de)):St.setValue(L,"projectionMatrix",T.projectionMatrix),St.setValue(L,"viewMatrix",T.matrixWorldInverse);let Sn=St.map.cameraPosition;Sn!==void 0&&Sn.setValue(L,Ke.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&St.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&St.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,xn=!0,or=!0)}if(O.isSkinnedMesh){St.setOptional(L,O,"bindMatrix"),St.setOptional(L,O,"bindMatrixInverse");let Jt=O.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),St.setValue(L,"boneTexture",Jt.boneTexture,E))}O.isBatchedMesh&&(St.setOptional(L,O,"batchingTexture"),St.setValue(L,"batchingTexture",O._matricesTexture,E),St.setOptional(L,O,"batchingIdTexture"),St.setValue(L,"batchingIdTexture",O._indirectTexture,E),St.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&St.setValue(L,"batchingColorTexture",O._colorsTexture,E));let yn=H.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&$e.update(O,H,Un),(xn||ze.receiveShadow!==O.receiveShadow)&&(ze.receiveShadow=O.receiveShadow,St.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Fn.envMap.value=Ue,Fn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null&&(Fn.envMapIntensity.value=z.environmentIntensity),xn&&(St.setValue(L,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Li(Fn,or),he&&G.fog===!0&&ge.refreshFogUniforms(Fn,he),ge.refreshMaterialUniforms(Fn,G,Y,ne,p.state.transmissionRenderTarget[T.id]),Ur.upload(L,bo(ze),Fn,E)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ur.upload(L,bo(ze),Fn,E),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&St.setValue(L,"center",O.center),St.setValue(L,"modelViewMatrix",O.modelViewMatrix),St.setValue(L,"normalMatrix",O.normalMatrix),St.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Jt=G.uniformsGroups;for(let Sn=0,Mi=Jt.length;Sn<Mi;Sn++){let is=Jt[Sn];F.update(is,Un),F.bind(is,Un)}}return Un}function Li(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function ns(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,z,H){Ee.get(T.texture).__webglTexture=z,Ee.get(T.depthTexture).__webglTexture=H;let G=Ee.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let H=Ee.get(T);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,H=0){N=T,I=z,D=H;let G=!0,O=null,he=!1,ve=!1;if(T){let Ue=Ee.get(T);if(Ue.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Ue.__webglFramebuffer===void 0)E.setupRenderTarget(T);else if(Ue.__hasExternalTextures)E.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Ue.__boundDepthTexture!==Fe){if(Fe!==null&&Ee.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(T)}}let Ze=T.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(ve=!0);let et=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[z])?O=et[z][H]:O=et[z],he=!0):T.samples>0&&E.useMultisampledRTT(T)===!1?O=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?O=et[H]:O=et,C.copy(T.viewport),$.copy(T.scissor),k=T.scissorTest}else C.copy(Re).multiplyScalar(Y).floor(),$.copy(Je).multiplyScalar(Y).floor(),k=_t;if(pe.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&pe.drawBuffers(T,O),pe.viewport(C),pe.scissor($),pe.setScissorTest(k),he){let Ue=Ee.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ue.__webglTexture,H)}else if(ve){let Ue=Ee.get(T.texture),Ze=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.__webglTexture,H||0,Ze)}w=-1},this.readRenderTargetPixels=function(T,z,H,G,O,he,ve){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(De=De[ve]),De){pe.bindFramebuffer(L.FRAMEBUFFER,De);try{let Ue=T.texture,Ze=Ue.format,et=Ue.type;if(!fe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-G&&H>=0&&H<=T.height-O&&L.readPixels(z,H,G,O,nt.convert(Ze),nt.convert(et),he)}finally{let Ue=N!==null?Ee.get(N).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,z,H,G,O,he,ve){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(De=De[ve]),De){let Ue=T.texture,Ze=Ue.format,et=Ue.type;if(!fe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-G&&H>=0&&H<=T.height-O){pe.bindFramebuffer(L.FRAMEBUFFER,De);let Fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(z,H,G,O,nt.convert(Ze),nt.convert(et),0);let Ge=N!==null?Ee.get(N).__webglFramebuffer:null;pe.bindFramebuffer(L.FRAMEBUFFER,Ge);let tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await km(L,tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(Fe),L.deleteSync(tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,H=0){T.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-H),O=Math.floor(T.image.width*G),he=Math.floor(T.image.height*G),ve=z!==null?z.x:0,De=z!==null?z.y:0;E.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ve,De,O,he),pe.unbindTexture()},this.copyTextureToTexture=function(T,z,H=null,G=null,O=0){T.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],z=arguments[2],O=arguments[3]||0,H=null);let he,ve,De,Ue,Ze,et,Fe,Ge,tt,Ut=T.isCompressedTexture?T.mipmaps[O]:T.image;H!==null?(he=H.max.x-H.min.x,ve=H.max.y-H.min.y,De=H.isBox3?H.max.z-H.min.z:1,Ue=H.min.x,Ze=H.min.y,et=H.isBox3?H.min.z:0):(he=Ut.width,ve=Ut.height,De=Ut.depth||1,Ue=0,Ze=0,et=0),G!==null?(Fe=G.x,Ge=G.y,tt=G.z):(Fe=0,Ge=0,tt=0);let rn=nt.convert(z.format),ht=nt.convert(z.type),ze;z.isData3DTexture?(E.setTexture3D(z,0),ze=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(E.setTexture2DArray(z,0),ze=L.TEXTURE_2D_ARRAY):(E.setTexture2D(z,0),ze=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let Zn=L.getParameter(L.UNPACK_ROW_LENGTH),vt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Un=L.getParameter(L.UNPACK_SKIP_PIXELS),oi=L.getParameter(L.UNPACK_SKIP_ROWS),xn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,et);let or=T.isDataArrayTexture||T.isData3DTexture,St=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Fn=Ee.get(T),yn=Ee.get(z),Jt=Ee.get(Fn.__renderTarget),Sn=Ee.get(yn.__renderTarget);pe.bindFramebuffer(L.READ_FRAMEBUFFER,Jt.__webglFramebuffer),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Mi=0;Mi<De;Mi++)or&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,O,et+Mi),T.isDepthTexture?(St&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(z).__webglTexture,O,tt+Mi),L.blitFramebuffer(Ue,Ze,he,ve,Fe,Ge,he,ve,L.DEPTH_BUFFER_BIT,L.NEAREST)):St?L.copyTexSubImage3D(ze,O,Fe,Ge,tt+Mi,Ue,Ze,he,ve):L.copyTexSubImage2D(ze,O,Fe,Ge,tt+Mi,Ue,Ze,he,ve);pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else St?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ze,O,Fe,Ge,tt,he,ve,De,rn,ht,Ut.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,O,Fe,Ge,tt,he,ve,De,rn,Ut.data):L.texSubImage3D(ze,O,Fe,Ge,tt,he,ve,De,rn,ht,Ut):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Fe,Ge,he,ve,rn,ht,Ut.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Fe,Ge,Ut.width,Ut.height,rn,Ut.data):L.texSubImage2D(L.TEXTURE_2D,O,Fe,Ge,he,ve,rn,ht,Ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Un),L.pixelStorei(L.UNPACK_SKIP_ROWS,oi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xn),O===0&&z.generateMipmaps&&L.generateMipmap(ze),pe.unbindTexture()},this.copyTextureToTexture3D=function(T,z,H=null,G=null,O=0){return T.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,T=arguments[2],z=arguments[3],O=arguments[4]||0),Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,H,G,O)},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&E.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){I=0,D=0,N=null,pe.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}},yl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wa=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=B0,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new P,Xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qa=class extends kn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,ba=new P,wr=new P,Er=new P,Rr=new ee,Sa=new ee,Vf=new Ye,Xo=new P,Ta=new P,$o=new P,Gd=new ee,$c=new ee,Wd=new ee,vl=class extends zt{constructor(e=new qa){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $r(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Xs(n,3,0,!1)),Ar.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),Vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yo(Xo.set(-.5,-.5,0),Er,a,wr,s,r),Yo(Ta.set(.5,-.5,0),Er,a,wr,s,r),Yo($o.set(.5,.5,0),Er,a,wr,s,r),Gd.set(0,0),$c.set(1,0),Wd.set(1,1);let o=e.ray.intersectTriangle(Xo,Ta,$o,!1,ba);if(o===null&&(Yo(Ta.set(-.5,.5,0),Er,a,wr,s,r),$c.set(0,1),o=e.ray.intersectTriangle(Xo,$o,Ta,!1,ba),o===null))return;let l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:fs.getInterpolation(ba,Xo,Ta,$o,Gd,$c,Wd,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yo(i,e,t,n,s,r){Rr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Sa.x=r*Rr.x-s*Rr.y,Sa.y=s*Rr.x+r*Rr.y):Sa.copy(Rr),i.copy(e),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(Vf)}var qd=new P,Xd=new Mt,$d=new Mt,Ux=new P,Yd=new Ye,Ko=new P,Yc=new qn,Kd=new Ye,Kc=new qs,_l=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(s),e.ray.intersectsSphere(Yc)!==!1&&(Kd.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(Kd),!(this.boundingBox!==null&&Kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xd.fromBufferAttribute(s.attributes.skinIndex,e),$d.fromBufferAttribute(s.attributes.skinWeight,e),qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=$d.getComponent(r);if(a!==0){let o=Xd.getComponent(r);Yd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Ux.copy(qd).applyMatrix4(Yd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Xa=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yr=class extends pn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wn,u=wn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new Ye,Fx=new Ye,Ml=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fx;Zd.multiplyMatrices(o,t[r]),Zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yr(t,e,e,jn,fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Xa),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},$s=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Ye,Jd=new Ye,Zo=[],jd=new Bn,Ox=new Ye,Aa=new it,wa=new qn,_s=class extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),jd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),wa.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Jd.multiplyMatrices(n,Cr),Aa.matrixWorld=Jd,Aa.raycast(e,Zo);for(let a=0,o=Zo.length;a<o;a++){let l=Zo[a];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,Iu,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ys=class extends kn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new P,Sl=new P,Qd=new Ye,Ea=new qs,Jo=new qn,Zc=new P,ef=new P,Kr=class extends zt{constructor(e=new Lt,t=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bl.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bl.distanceTo(Sl);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Qd.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=u.getX(x),M=u.getX(x+1),S=jo(this,e,Ea,l,p,M);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=jo(this,e,Ea,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=jo(this,e,Ea,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=jo(this,e,Ea,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jo(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(bl,Sl,Zc,ef)>n)return;Zc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zc);if(!(l<e.near||l>e.far))return{distance:l,point:ef.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var tf=new P,nf=new P,Zr=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)tf.fromBufferAttribute(t,s),nf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tf.distanceTo(nf);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tl=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$a=class extends kn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sf=new Ye,eu=new qs,Qo=new qn,el=new P,Al=class extends zt{constructor(e=new Lt,t=new $a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;sf.copy(s).invert(),eu.copy(e.ray).applyMatrix4(sf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);el.fromBufferAttribute(h,m),rf(el,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,x=f;g<x;g++)el.fromBufferAttribute(h,g),rf(el,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rf(i,e,t,n,s,r,a){let o=eu.distanceSqToPoint(i);if(o<t){let l=new P;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends pn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],a=[],o=new P,l=new Ye;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(an(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ya=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tu=class extends Ya{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var tl=new P,Jc=new Fu,jc=new Fu,Qc=new Fu,wl=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(tl.subVectors(s[0],s[1]).add(s[0]),c=tl);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Jc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),jc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),Qc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),jc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Qc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Jc.calc(l),jc.calc(l),Qc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function zx(i,e){let t=1-i;return t*t*e}function Bx(i,e){return 2*(1-i)*i*e}function kx(i,e){return i*i*e}function Ua(i,e,t,n){return zx(i,e)+Bx(i,t)+kx(i,n)}function Vx(i,e){let t=1-i;return t*t*t*e}function Hx(i,e){let t=1-i;return 3*t*t*i*e}function Gx(i,e){return 3*(1-i)*i*i*e}function Wx(i,e){return i*i*i*e}function Fa(i,e,t,n,s){return Vx(i,e)+Hx(i,t)+Gx(i,n)+Wx(i,s)}var El=class extends ti{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends ti{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fa(e,s.x,r.x,a.x,o.x),Fa(e,s.y,r.y,a.y,o.y),Fa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ti{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends ti{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ti{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},su=class extends ti{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ua(e,s.x,r.x,a.x),Ua(e,s.y,r.y,a.y),Ua(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(af(o,l.x,c.x,u.x,h.x),af(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:wl,CubicBezierCurve:El,CubicBezierCurve3:nu,EllipseCurve:Ya,LineCurve:Rl,LineCurve3:iu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:su,SplineCurve:Ka}),au=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ru[s.type]().fromJSON(s))}return this}},Ks=class extends au{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rl(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Cl(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new El(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ka(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ya(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jr=class i extends Lt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=an(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new P,d=new ee,f=new P,g=new P,x=new P,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=t;M++){let S=n+M*u*s,v=Math.sin(S),U=Math.cos(S);for(let I=0;I<=e.length-1;I++){h.x=e[I].x*v,h.y=e[I].y,h.z=e[I].x*U,a.push(h.x,h.y,h.z),d.x=M/t,d.y=I/(e.length-1),o.push(d.x,d.y);let D=l[3*I+0]*v,N=l[3*I+1],w=l[3*I+0]*U;c.push(D,N,w)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let v=S+M*e.length,U=v,I=v+e.length,D=v+e.length+1,N=v+1;r.push(U,I,N),r.push(D,N,I)}this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Il=class i extends jr{constructor(e=1,t=1,n=4,s=8){let r=new Ks;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var Ms=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function M(){let v=new P,U=new P,I=0,D=(t-e)/n;for(let N=0;N<=r;N++){let w=[],b=N/r,C=b*(t-e)+e;for(let $=0;$<=s;$++){let k=$/s,W=k*l+o,Z=Math.sin(W),X=Math.cos(W);U.x=C*Z,U.y=-b*n+m,U.z=C*X,h.push(U.x,U.y,U.z),v.set(Z,D,X).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-b),w.push(g++)}x.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let b=x[w][N],C=x[w+1][N],$=x[w+1][N+1],k=x[w][N+1];(e>0||w!==0)&&(u.push(b,C,k),I+=3),(t>0||w!==r-1)&&(u.push(C,$,k),I+=3)}c.addGroup(p,I,0),p+=I}function S(v){let U=g,I=new ee,D=new P,N=0,w=v===!0?e:t,b=v===!0?1:-1;for(let $=1;$<=s;$++)h.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let C=g;for(let $=0;$<=s;$++){let W=$/s*l+o,Z=Math.cos(W),X=Math.sin(W);D.x=w*X,D.y=m*b,D.z=w*Z,h.push(D.x,D.y,D.z),d.push(0,b,0),I.x=Z*.5+.5,I.y=X*.5*b+.5,f.push(I.x,I.y),g++}for(let $=0;$<s;$++){let k=U+$,W=C+$;v===!0?u.push(W,W+1,k):u.push(W+1,W,k),N+=3}c.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qr=class extends Ks{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ks().fromJSON(s))}return this}},qx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=Zx(i,e,r,t)),i.length>80*t){o=c=i[0],l=u=i[1];for(let g=t;g<s;g+=t)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return Za(r,a,t,o,l,f,0),a}};function Hf(i,e,t,n,s){let r,a;if(s===oy(i,e,t,n)>0)for(r=e;r<t;r+=n)a=of(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=of(r,i[r],i[r+1],a);return a&&$l(a,a.next)&&(ja(a),a=a.next),a}function Zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($l(t,t.next)||Kt(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ty(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?$x(i,n,s,r):Xx(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Yx(Zs(i),e,t),Za(i,e,t,n,s,r,2)):a===2&&Kx(i,e,t,n,s,r):Za(Zs(i),e,t,n,s,r,1);break}}}function Xx(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Lr(s,o,r,l,a,c,g.x,g.y)&&Kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $x(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,x=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=ou(f,g,e,t,n),M=ou(x,m,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=p&&v&&v.z<=M;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Lr(o,u,l,h,c,d,S.x,S.y)&&Kt(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Lr(o,u,l,h,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Lr(o,u,l,h,c,d,S.x,S.y)&&Kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Lr(o,u,l,h,c,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Yx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!$l(s,r)&&Gf(s,n,n.next,r)&&Ja(s,r)&&Ja(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ja(n),ja(n.next),n=i=r),n=n.next}while(n!==i);return Zs(n)}function Kx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sy(a,o)){let l=Wf(a,o);a=Zs(a,a.next),l=Zs(l,l.next),Za(a,e,t,n,s,r,0),Za(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zx(i,e,t,n){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Hf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(iy(c));for(s.sort(Jx),r=0;r<s.length;r++)t=jx(s[r],t);return t}function Jx(i,e){return i.x-e.x}function jx(i,e){let t=Qx(i,e);if(!t)return e;let n=Wf(t,i);return Zs(n,n.next),Zs(t,t.next)}function Qx(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Lr(a<c?r:n,a,l,c,a<c?n:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),Ja(t,i)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&ey(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function ey(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function ty(i,e,t,n){let s=i;do s.z===0&&(s.z=ou(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ny(s)}function ny(i){let e,t,n,s,r,a,o,l,c=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(a>1);return i}function ou(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function iy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ry(i,e)&&(Ja(i,e)&&Ja(e,i)&&ay(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||$l(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $l(i,e){return i.x===e.x&&i.y===e.y}function Gf(i,e,t,n){let s=il(Kt(i,e,t)),r=il(Kt(i,e,n)),a=il(Kt(t,n,i)),o=il(Kt(t,n,e));return!!(s!==r&&a!==o||s===0&&nl(i,t,e)||r===0&&nl(i,n,e)||a===0&&nl(t,i,n)||o===0&&nl(t,e,n))}function nl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function il(i){return i>0?1:i<0?-1:0}function ry(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ja(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function ay(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wf(i,e){let t=new lu(i.i,i.x,i.y),n=new lu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function of(i,e,t,n){let s=new lu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function oy(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var gs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];lf(e),cf(n,e);let a=e.length;t.forEach(lf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,cf(n,t[l]);let o=qx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Pl=class i extends Lt{constructor(e=new Qr([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ly,S,v=!1,U,I,D,N;p&&(S=p.getSpacedPoints(u),v=!0,d=!1,U=p.computeFrenetFrames(u,!1),I=new P,D=new P,N=new P),d||(m=0,f=0,g=0,x=0);let w=o.extractPoints(c),b=w.shape,C=w.holes;if(!gs.isClockWise(b)){b=b.reverse();for(let ie=0,ae=C.length;ie<ae;ie++){let L=C[ie];gs.isClockWise(L)&&(C[ie]=L.reverse())}}let k=gs.triangulateShape(b,C),W=b;for(let ie=0,ae=C.length;ie<ae;ie++){let L=C[ie];b=b.concat(L)}function Z(ie,ae,L){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ae,L)}let X=b.length,ne=k.length;function Y(ie,ae,L){let Oe,oe,fe,pe=ie.x-ae.x,qe=ie.y-ae.y,Ee=L.x-ie.x,E=L.y-ie.y,_=pe*pe+qe*qe,V=pe*E-qe*Ee;if(Math.abs(V)>Number.EPSILON){let J=Math.sqrt(_),se=Math.sqrt(Ee*Ee+E*E),j=ae.x-qe/J,Ne=ae.y+pe/J,ge=L.x-E/se,Te=L.y+Ee/se,ot=((ge-j)*E-(Te-Ne)*Ee)/(pe*E-qe*Ee);Oe=j+pe*ot-ie.x,oe=Ne+qe*ot-ie.y;let le=Oe*Oe+oe*oe;if(le<=2)return new ee(Oe,oe);fe=Math.sqrt(le/2)}else{let J=!1;pe>Number.EPSILON?Ee>Number.EPSILON&&(J=!0):pe<-Number.EPSILON?Ee<-Number.EPSILON&&(J=!0):Math.sign(qe)===Math.sign(E)&&(J=!0),J?(Oe=-qe,oe=pe,fe=Math.sqrt(_)):(Oe=pe,oe=qe,fe=Math.sqrt(_/2))}return new ee(Oe/fe,oe/fe)}let me=[];for(let ie=0,ae=W.length,L=ae-1,Oe=ie+1;ie<ae;ie++,L++,Oe++)L===ae&&(L=0),Oe===ae&&(Oe=0),me[ie]=Y(W[ie],W[L],W[Oe]);let we=[],Re,Je=me.concat();for(let ie=0,ae=C.length;ie<ae;ie++){let L=C[ie];Re=[];for(let Oe=0,oe=L.length,fe=oe-1,pe=Oe+1;Oe<oe;Oe++,fe++,pe++)fe===oe&&(fe=0),pe===oe&&(pe=0),Re[Oe]=Y(L[Oe],L[fe],L[pe]);we.push(Re),Je=Je.concat(Re)}for(let ie=0;ie<m;ie++){let ae=ie/m,L=f*Math.cos(ae*Math.PI/2),Oe=g*Math.sin(ae*Math.PI/2)+x;for(let oe=0,fe=W.length;oe<fe;oe++){let pe=Z(W[oe],me[oe],Oe);de(pe.x,pe.y,-L)}for(let oe=0,fe=C.length;oe<fe;oe++){let pe=C[oe];Re=we[oe];for(let qe=0,Ee=pe.length;qe<Ee;qe++){let E=Z(pe[qe],Re[qe],Oe);de(E.x,E.y,-L)}}}let _t=g+x;for(let ie=0;ie<X;ie++){let ae=d?Z(b[ie],Je[ie],_t):b[ie];v?(D.copy(U.normals[0]).multiplyScalar(ae.x),I.copy(U.binormals[0]).multiplyScalar(ae.y),N.copy(S[0]).add(D).add(I),de(N.x,N.y,N.z)):de(ae.x,ae.y,0)}for(let ie=1;ie<=u;ie++)for(let ae=0;ae<X;ae++){let L=d?Z(b[ae],Je[ae],_t):b[ae];v?(D.copy(U.normals[ie]).multiplyScalar(L.x),I.copy(U.binormals[ie]).multiplyScalar(L.y),N.copy(S[ie]).add(D).add(I),de(N.x,N.y,N.z)):de(L.x,L.y,h/u*ie)}for(let ie=m-1;ie>=0;ie--){let ae=ie/m,L=f*Math.cos(ae*Math.PI/2),Oe=g*Math.sin(ae*Math.PI/2)+x;for(let oe=0,fe=W.length;oe<fe;oe++){let pe=Z(W[oe],me[oe],Oe);de(pe.x,pe.y,h+L)}for(let oe=0,fe=C.length;oe<fe;oe++){let pe=C[oe];Re=we[oe];for(let qe=0,Ee=pe.length;qe<Ee;qe++){let E=Z(pe[qe],Re[qe],Oe);v?de(E.x,E.y+S[u-1].y,S[u-1].x+L):de(E.x,E.y,h+L)}}}Q(),ue();function Q(){let ie=s.length/3;if(d){let ae=0,L=X*ae;for(let Oe=0;Oe<ne;Oe++){let oe=k[Oe];ke(oe[2]+L,oe[1]+L,oe[0]+L)}ae=u+m*2,L=X*ae;for(let Oe=0;Oe<ne;Oe++){let oe=k[Oe];ke(oe[0]+L,oe[1]+L,oe[2]+L)}}else{for(let ae=0;ae<ne;ae++){let L=k[ae];ke(L[2],L[1],L[0])}for(let ae=0;ae<ne;ae++){let L=k[ae];ke(L[0]+X*u,L[1]+X*u,L[2]+X*u)}}n.addGroup(ie,s.length/3-ie,0)}function ue(){let ie=s.length/3,ae=0;Le(W,ae),ae+=W.length;for(let L=0,Oe=C.length;L<Oe;L++){let oe=C[L];Le(oe,ae),ae+=oe.length}n.addGroup(ie,s.length/3-ie,1)}function Le(ie,ae){let L=ie.length;for(;--L>=0;){let Oe=L,oe=L-1;oe<0&&(oe=ie.length-1);for(let fe=0,pe=u+m*2;fe<pe;fe++){let qe=X*fe,Ee=X*(fe+1),E=ae+Oe+qe,_=ae+oe+qe,V=ae+oe+Ee,J=ae+Oe+Ee;Ke(E,_,V,J)}}}function de(ie,ae,L){l.push(ie),l.push(ae),l.push(L)}function ke(ie,ae,L){We(ie),We(ae),We(L);let Oe=s.length/3,oe=M.generateTopUV(n,s,Oe-3,Oe-2,Oe-1);xt(oe[0]),xt(oe[1]),xt(oe[2])}function Ke(ie,ae,L,Oe){We(ie),We(ae),We(Oe),We(ae),We(L),We(Oe);let oe=s.length/3,fe=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);xt(fe[0]),xt(fe[1]),xt(fe[3]),xt(fe[1]),xt(fe[2]),xt(fe[3])}function We(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function xt(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ru[s.type]().fromJSON(s)),new i(n,e.options)}},ly={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-h),new ee(d,1-g),new ee(x,1-p)]:[new ee(o,1-l),new ee(u,1-h),new ee(f,1-g),new ee(m,1-p)]}};function cy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ll=class i extends Lt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new P,g=new ee;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,S=M,v=M+n+1,U=M+n+2,I=M+1;o.push(S,v,I),o.push(v,U,I)}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Dl=class i extends Lt{constructor(e=new Qr([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;gs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];gs.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=gs.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],S=M[0]+h,v=M[1]+h,U=M[2]+h;n.push(S,v,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return uy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function uy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qa=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let U=0;U<=t;U++){let I=U/t;h.x=-e*Math.cos(s+I*r)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(s+I*r)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(I+v,1-S),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=u[p][M+1],v=u[p][M],U=u[p+1][M],I=u[p+1][M+1];(p!==0||a>0)&&f.push(S,v,I),(p!==n-1||l<Math.PI)&&f.push(v,U,I)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(x,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xi=class i extends Lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(x,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nl=class extends $t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ni=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends ni{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function sl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function hy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function uf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function qf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cu=class extends bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,o=2*t-n;break;case Kh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=e,l=2*n-t;break;case Kh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let U=0;U!==o;++U)r[U]=p*a[u+U]+M*a[c+U]+S*a[l+U]+v*a[h+U];return r}},uu=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},hu=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sl(t,this.TimeBufferType),this.values=sl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sl(e.times,Array),values:sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hy(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Hr;var Ss=class extends ii{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Vr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends ii{};Ul.prototype.ValueTypeName="color";var qi=class extends ii{};qi.prototype.ValueTypeName="number";var du=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xi=class extends ii{InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ii{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Vr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends ii{};$i.prototype.ValueTypeName="vector";var Fl=class{constructor(e="",t=-1,n=[],s=dm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(py(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=dy(l);l=uf(l,1,u),c=uf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];qf(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let S=d[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}s.push(new qi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[h].name+"]";n($i,f+".position",d,"pos",s),n(Xi,f+".quaternion",d,"rot",s),n($i,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return Ul;case"quaternion":return Xi;case"bool":case"boolean":return Ss;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function py(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fy(i.type);if(i.times===void 0){let t=[],n=[];qf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ps={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fu=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},my=new fu,Yi=class{constructor(e){this.manager=e!==void 0?e:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends Yi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Bi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;let U=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let I=0,D=u.length;I<D;I++){let N=u[I];N.onProgress&&N.onProgress(U)}p.enqueue(v),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ps.add(e,c);let u=Bi[e];delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var mu=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ba("img");function l(){u(),ps.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Js=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,a=new mu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ea=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ol=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},e0=new Ye,hf=new P,df=new P,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),e0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(e0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(e0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=class extends to{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ta=class extends ea{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ff=new Ye,Ra=new P,t0=new P,xu=class extends to{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ra),t0.copy(n.position),t0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(t0),n.updateMatrixWorld(),s.makeTranslation(-Ra.x,-Ra.y,-Ra.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}},zl=class extends ea{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yu=class extends to{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bl=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var As=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var kl=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ps.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ps.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ps.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(e,l),r.manager.itemStart(e)}};var Vl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pf(){return performance.now()}var Ou="\\[\\]\\.:\\/",gy=new RegExp("["+Ou+"]","g"),zu="[^"+Ou+"]",xy="[^"+Ou.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",zu),vy=/(WCOD+)?/.source.replace("WCOD",xy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),by=new RegExp("^"+yy+vy+_y+My+"$"),Sy=["material","materials","bones","map"],vu=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(e){let t=by.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=vu;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var mf=new Ye,Hl=class{constructor(e,t,n=0,s=1/0){this.ray=new qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mf),this}intersectObject(e,t=!0,n=[]){return _u(e,this,n,t),n.sort(gf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_u(e[s],this,n,t);return n.sort(gf),n}};function gf(i,e){return i.distance-e.distance}function _u(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_u(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var io=class i extends it{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new jt;let n=this,s=t.color!==void 0?new Me(t.color):new Me(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new hi,h=new P,d=new P,f=new P,g=new Ye,x=new P(0,0,-1),m=new Mt,p=new P,M=new P,S=new Mt,v=new Ye,U=this.camera,I=new on(r,a,{samples:c,type:vn}),D=new $t({name:l.name!==void 0?l.name:"unspecified",uniforms:Ei.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});D.uniforms.tDiffuse.value=I.texture,D.uniforms.color.value=s,D.uniforms.textureMatrix.value=v,this.material=D,this.onBeforeRender=function(N,w,b){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(b.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0)return;p.reflect(h).negate(),p.add(d),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),M.subVectors(d,x),M.reflect(h).negate(),M.add(d),U.position.copy(p),U.up.set(0,1,0),U.up.applyMatrix4(g),U.up.reflect(h),U.lookAt(M),U.far=b.far,U.updateMatrixWorld(),U.projectionMatrix.copy(b.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(U.projectionMatrix),v.multiply(U.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(U.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=U.projectionMatrix;S.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],S.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],S.z=-1,S.w=(1+C.elements[10])/C.elements[14],m.multiplyScalar(2/m.dot(S)),C.elements[2]=m.x,C.elements[6]=m.y,C.elements[10]=m.z+1-o,C.elements[14]=m.w,n.visible=!1;let $=N.getRenderTarget(),k=N.xr.enabled,W=N.shadowMap.autoUpdate;N.xr.enabled=!1,N.shadowMap.autoUpdate=!1,N.setRenderTarget(I),N.state.buffers.depth.setMask(!0),N.autoClear===!1&&N.clear(),N.render(w,U),N.xr.enabled=k,N.shadowMap.autoUpdate=W,N.setRenderTarget($);let Z=b.viewport;Z!==void 0&&N.state.viewport(Z),n.visible=!0},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),n.material.dispose()}}};io.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Yl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var $n=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ty=new vs(-1,1,1,-1,0,1),ku=class extends Lt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},Ay=new ku,ws=class{constructor(e){this._mesh=new it(Ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kl=class extends $n{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $t?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ei.clone(e.uniforms),this.material=new $t({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ws(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var so=class extends $n{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zl=class extends $n{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kl(Yl),this.copyPass.material.blending=Si,this.clock=new Vl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}so!==void 0&&(a instanceof so?n=!0:a instanceof Zl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jl=class extends $n{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Xf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var sa=class i extends $n{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new on(r,a,{type:vn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new on(r,a,{type:vn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Xf;this.highPassUniforms=Ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $t({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Yl;this.copyUniforms=Ei.clone(u.uniforms),this.blendMaterial=new $t({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:xs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new Bt,this.fsQuad=new ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $t({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new $t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};sa.BlurDirectionX=new ee(1,0);sa.BlurDirectionY=new ee(0,1);function Yf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Lt,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=$f(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][d]);let g=$f(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function $f(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new Pt(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);o.setComponent(d+h,g,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Vu(i,e){if(e===Cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===no||e===Wl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===no)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ao=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new lh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=As.extractUrlBase(e);a=As.resolveURL(c,this.path)}else a=As.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new eo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qf){try{a[pt.KHR_BINARY_GLTF]=new ch(e)}catch(h){s&&s(h);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new gh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:a[h]=new Xu;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[h]=new uh(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[h]=new hh;break;case pt.KHR_MESH_QUANTIZATION:a[h]=new dh;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Me(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],En);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zl(u),c.distance=h;break;case"spot":c=new ta(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Xu=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Yu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(o,o)}return Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Ju=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],En)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ot)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},ju=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],En),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},th=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],En),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ot)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},sh=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},rh=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ah=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},oh=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},lh=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Ye,m=new P,p=new mi,M=new P(1,1,1),S=new _s(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(m,p,M));for(let v in l)if(v==="_COLOR_0"){let U=l[v];S.instanceColor=new $s(U.array,U.itemSize,U.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);zt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Qf="glTF",ro=12,Kf={JSON:1313821514,BIN:5130562},ch=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ro,r=new DataView(e,ro),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kf.JSON){let c=new Uint8Array(e,ro+a,o);this.content=n.decode(c)}else if(l===Kf.BIN){let c=ro+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=ph[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=ph[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ra[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},o,c,En,d)})})}},hh=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dh=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Ql=class extends bs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,M=1-m,S=p-d+h;for(let v=0;v!==o;v++){let U=a[x+v+o],I=a[x+v+l]*u,D=a[g+v+o],N=a[g+v]*u;r[v]=M*U+S*I+m*D+p*N}return r}},Ey=new mi,fh=class extends Ql{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ey.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ra={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zf={9728:wn,9729:fn,9984:wu,9985:Pa,9986:Ir,9987:On},Jf={33071:Vi,33648:Oa,10497:pi},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ph={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ry={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Vr},Gu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ni({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),i.DefaultMaterial}function js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Iy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Py(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ly(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wu(t.attributes):e=i.indices+":"+Wu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Wu(i.targets[n]);return e}function Wu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function mh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ny=new Ye,gh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new kl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return js(r,o,s),Ki(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(As.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Hu[s.type],o=ra[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Hu[s.type],c=ra[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(M);S||(x=new c(o,p*f,s.count*f/u),S=new $r(x,f/u),t.cache.add(M,S)),m=new Xs(S,l,d%f/u,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),m=new Pt(x,l,g);if(s.sparse!==void 0){let p=Hu.SCALAR,M=ra[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,U=new M(a[1],S,s.sparse.count*p),I=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let D=0,N=U.length;D<N;D++){let w=U[D];if(m.setX(w,I[D*l]),l>=2&&m.setY(w,I[D*l+1]),l>=3&&m.setZ(w,I[D*l+2]),l>=4&&m.setW(w,I[D*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Zf[d.magFilter]||fn,u.minFilter=Zf[d.minFilter]||On,u.wrapS=Jf[d.wrapS]||pi,u.wrapT=Jf[d.wrapT]||pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==wn&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new pn(x);m.needsUpdate=!0,d(m)}),t.load(As.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),Ki(h,a),h.userData.mimeType=a.mimeType||Dy(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $a,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ys,kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ni}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let h=s[pt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],En),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ot)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Dn);let u=r.alphaMode||Gu.OPAQUE;if(u===Gu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Gu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ee(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Bt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bt){let h=r.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],En)}return r.emissiveTexture!==void 0&&a!==Bt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ki(h,r),t.associations.set(h,{materials:e}),r.extensions&&js(s,h,r),h})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Ly(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=jf(new Lt,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Cy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=a[f],p,M=c[f];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new _l(x,M):new it(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?p.geometry=Vu(p.geometry,Wl):m.mode===si.TRIANGLE_FAN&&(p.geometry=Vu(p.geometry,no));else if(m.mode===si.LINES)p=new Zr(x,M);else if(m.mode===si.LINE_STRIP)p=new Kr(x,M);else if(m.mode===si.LINE_LOOP)p=new Tl(x,M);else if(m.mode===si.POINTS)p=new Al(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Py(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ki(p,r),m.extensions&&js(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&js(s,h[0],r),h[0];let d=new Zt;r.extensions&&js(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new jt(Lf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let d=new Ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ml(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let M=0,S=d.length;M<S;M++){let v=d[M],U=f[M],I=g[M],D=x[M],N=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,U,I,D,N);if(w)for(let b=0;b<w.length;b++)p.push(w[b])}return new Fl(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ny)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Xa:c.length>1?u=new Zt:c.length===1?u=c[0]:u=new zt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ki(u,r),r.extensions&&js(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Zt;n.name&&(r.name=s.createUniqueName(n.name)),Ki(r,n),n.extensions&&js(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof kn||d instanceof pn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Es[r.path]===Es.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Es[r.path]){case Es.weights:c=qi;break;case Es.rotation:c=Xi;break;case Es.position:case Es.scale:c=$i;break;default:n.itemSize===1?c=qi:c=$i;break}let u=s.interpolation!==void 0?Ry[s.interpolation]:Hr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Es[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=mh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?fh:Ql;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Uy(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){let u=mh(ra[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,l=new P;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=mh(ra[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=ph[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==En&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Ki(i,e),Uy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Iy(i,e.targets,t):i})}var ep={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ec=class extends $n{constructor(){super();let e=ep;this.uniforms=Ei.clone(e.uniforms),this.material=new Nl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===na&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var vh=[],Rn=[1.9,1.45,5],_n=[6.2,2.15,.5],Ri=[6.4,5.9,6.6],tc=[4.6,3.1,1.7],mt=(i,e)=>i.map(t=>t*e),Fy=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),re=(i,e,t,n,s,r,a,o,l={})=>{vh.push({r:i,m:e,a:[Math.min(t,r),Math.min(n,a),Math.min(s,o)],b:[Math.max(t,r),Math.max(n,a),Math.max(s,o)],d:14,vis:!0,...l})},Tt=(i,e,...t)=>re(i,"led",...t,{e}),Ji=(i,e,...t)=>re(i,"led",...t,{e,vis:!1}),Mn=0,mn=1,Yn=2,vi=3,en=4,Vn=5;re(0,"asfalt",-7,-.2,0,7,0,17,{f:[Yn],d:16});re(0,"fasad",-7,0,-.4,-1.3,7.4,0,{f:[en]});re(0,"fasad",1.3,0,-.4,7,7.4,0,{f:[en]});re(0,"fasad",-1.3,2.9,-.4,1.3,7.4,0,{f:[en,vi]});re(0,"kerpic",-7.4,0,0,-7,9,17,{f:[Mn],d:11});re(0,"kerpic",7,0,0,7.4,9,17,{f:[mn],d:11});re(0,"kerpic",-7.4,0,17,7.4,6,17.4,{f:[Vn],d:4});for(let i of[-1,1]){for(let e=0;e<9;e++)re(0,"fasad",i*(2.55+e*.5),.12,0,i*(2.67+e*.5),3.1,.16,{d:12});re(0,"beton",i*1.55,0,0,i*6.98,.12,.5,{d:16}),Tt(0,mt(Rn,1.6),i*6.72,.3,.02,i*6.78,6.6,.09),re(0,"metal",i*1.3,0,-.4,i*1.42,3,.12,{d:20}),Tt(0,mt(tc,1.1),i*1.44,.02,.08,i*1.47,3,.115),re(0,"beton",i*4.1,0,2.2,i*5.9,.55,2.85,{d:20}),Tt(0,mt(_n,.8),i*4.12,.05,2.86,i*5.88,.08,2.89)}re(0,"metal",-2.1,3.08,0,2.1,3.26,1.5,{d:20});Tt(0,mt(tc,1.5),-1.9,3.05,1.36,1.9,3.078,1.42);Tt(0,tc,-1.9,3.05,.3,1.9,3.078,.34);re(0,"led",-2.7,5.2,.3,-.1,6.5,.34,{e:mt(_n,.7),vis:!1});re(0,"led",.1,5.2,.3,2.9,6.5,.34,{e:[2.4,2.2,2.5],vis:!1});re(0,"led",-3.35,3.78,.3,3.35,4.88,.34,{e:[2.2,2,2.3],vis:!1});[[-7,4.4,5],[-7,6.6,9.5],[7,5.2,7.2],[7,3.4,12]].forEach(([i,e,t],n)=>{let s=i<0?1:-1;Tt(0,mt(n%2?Rn:tc,.22),i,e,t,i+s*.03,e+1.3,t+1),re(0,"metal",i,e-.08,t-.08,i+s*.1,e,t+1.08),re(0,"metal",i,e+1.3,t-.08,i+s*.1,e+1.38,t+1.08),re(0,"metal",i,e,t+.47,i+s*.06,e+1.3,t+.53)});Ji(0,[7,7.4,9.5],-5.6,7.6,11,-4.2,7.64,12.4);Ji(0,[5,4.6,5],3.6,7.8,5,5,7.84,6.4);var Qt=-13;re(1,"epoksi",-1.8,-.2,Qt,1.8,0,0,{f:[Yn],d:24});re(1,"tavan",-1.8,3,Qt,1.8,3.2,-.4,{f:[vi],d:12});re(1,"divar",-2.1,0,Qt,-1.8,3,-.4,{f:[Mn],d:18});re(1,"divar",1.8,0,-10.1,2.1,3.6,-.4,{f:[mn,Vn],d:18});re(1,"divar",1.8,2.65,-12.7,2.1,3.6,-10.1,{f:[mn,vi],d:18});re(1,"divar",1.8,0,Qt-.5,2.1,3.6,-12.7,{f:[mn,en],d:18});for(let i=0;i<5;i++){let e=-1.7-i*1.9,t=mt(Fy(Rn,_n,i/4),1.25);if(Tt(1,t,-1.8,0,e,-1.755,3,e+.05),Tt(1,t,1.755,0,e,1.8,3,e+.05),Tt(1,t,-1.755,2.955,e,1.755,3,e+.05),i<4)for(let n of[-1,1])re(1,"panel",n*1.8,.35,e-.22,n*1.75,1.28,e-1.66,{d:18}),re(1,"panel",n*1.8,1.36,e-.22,n*1.75,2.7,e-1.66,{d:18})}var nc=[[-.68,2.03],[.68,2.03],[-.68,.86],[.68,.86]];re(1,"divar",-1.8,0,Qt-.5,1.8,3.2,Qt-.46,{f:[en],d:30});re(1,"lovhe",-1.8,0,Qt-.46,-1.24,3,Qt,{f:[en,Mn],d:26});re(1,"lovhe",1.24,0,Qt-.46,1.8,3,Qt,{f:[en,mn],d:26});re(1,"lovhe",-.12,.3,Qt-.46,.12,2.6,Qt,{f:[en,Mn,mn],d:26});re(1,"lovhe",-1.24,0,Qt-.46,1.24,.42,Qt,{f:[en,Yn],d:26});re(1,"lovhe",-1.24,1.3,Qt-.46,1.24,1.59,Qt,{f:[en,Yn,vi],d:26});re(1,"lovhe",-1.24,2.47,Qt-.46,1.24,3,Qt,{f:[en,vi],d:26});nc.forEach(([i,e],t)=>{let n=t%3?_n:Rn;Tt(1,mt(n,2),i-.5,e+.4,Qt-.42,i+.5,e+.425,Qt-.39),Ji(1,mt(Ri,2.2),i-.5,e+.405,Qt-.1,i+.5,e+.43,Qt-.07)});var ji=2.1,gn=17,yi=-6.4,Zi=-19.4,ri=3.6;re(2,"xalca",1.8,-.2,Zi,gn,0,yi,{f:[Yn],d:17});re(2,"tavan",ji,ri,Zi,gn,ri+.2,yi,{f:[vi],d:9});re(2,"divar2",ji,0,yi,gn,ri,yi+.2,{f:[Vn],d:12});re(2,"divar2",ji,0,Zi-.2,gn,ri,Zi,{f:[en],d:12});re(2,"divar2",gn,0,Zi,gn+.2,ri,yi,{f:[mn],d:14});re(2,"divar2",1.95,0,-10.1,ji,ri,yi,{f:[Mn],d:12});re(2,"divar2",1.95,0,Zi,ji,ri,-12.7,{f:[Mn],d:12});re(2,"divar2",1.95,2.65,-12.7,ji,ri,-10.1,{f:[Mn],d:12});for(let[i,e,t]of[[-7.4,Rn,.75],[-9.7,Ri,1.1],[-13,Ri,1.1],[-15.8,_n,.6],[-18.4,Rn,.75]])Tt(2,mt(e,t),ji+.5,ri-.1,i,gn-.5,ri-.05,i+.06);for(let i=4;i<17;i+=2.4)re(2,"metal",i,ri-.34,Zi,i+.12,ri-.12,yi,{d:8});Tt(2,mt(Rn,1.1),ji,.1,yi-.03,gn,.13,yi);Tt(2,mt(Rn,1.1),ji,.1,Zi,gn,.13,Zi+.03);re(2,"led",gn-.06,.9,-13.7,gn-.03,3.05,-9.1,{e:[1.1,.55,1.5],vis:!1});re(2,"metal",gn-.1,.82,-13.78,gn,.9,-9.02,{d:12});re(2,"metal",gn-.1,3.05,-13.78,gn,3.13,-9.02,{d:12});var _h=[{z:-8.1,s:-1,n0:4},{z:-14.7,s:1},{z:-17.7,s:1}],aa=10,xh=4.75,yh=1.2,oo={row:1,i:5},ic=i=>xh+i*yh,sc=i=>i.z-i.s*.16;_h.forEach((i,e)=>{let t=i.n0||0,n=xh+yh*t-.62,s=xh+yh*(aa-1)+.62,r=e===1?_n:Rn;re(2,"masa",n,.715,i.z-.4,s,.755,i.z+.4,{d:26,f:[Yn,vi,i.s>0?en:Vn,Mn,mn]});for(let a=t;a<=aa;a+=2){let o=n+(s-n)*(a-t)/(aa-t);re(2,"masa",o-.025,0,i.z-.36,o+.025,.715,i.z+.34,{d:14,f:[Mn,mn,en,Vn]})}re(2,"masa",n,.3,i.z-i.s*.37,s,.715,i.z-i.s*.4,{d:12}),Tt(2,mt(r,.9),n,.69,i.z+i.s*.3,s,.712,i.z+i.s*.33),Tt(2,mt(r,.7),n,.757,i.z-i.s*.37,s,.775,i.z-i.s*.39);for(let a=t;a<aa;a++){let o=ic(a),l=e===oo.row&&a===oo.i,c=sc(i);re(2,"x",o-.36,.94,c-.012,o+.36,1.36,c+.02,{vis:!1,m:"metal",f:[]}),re(2,"led",o-.34,.96,c+i.s*.022,o+.34,1.34,c+i.s*.026,{e:[.75,.6,1.25],vis:!1}),re(2,"metal",o-.12,.755,c-.1,o+.12,.765,c+.1,{vis:!1,f:[]}),re(2,"metal",o+.42,.04,i.z-.28,o+.57,.5,i.z+.2,{vis:!1,f:[]});let u=o+(l?.72:0),h=i.z+i.s*(l?1.25:.85);re(2,"metal",u-.26,.42,h-.25,u+.26,.54,h+.25,{vis:!1,f:[]}),re(2,"metal",u-.24,.55,h+i.s*.2,u+.24,1.3,h+i.s*.3,{vis:!1,f:[]}),re(2,"metal",u-.28,.02,h-.28,u+.28,.08,h+.28,{vis:!1,f:[]})}});var It={x0:2.9,x1:8.3,z:yi-.34,ped:[[3.7,-7.75],[5.6,-7.45],[7.5,-7.75]]};re(2,"lovhe",It.x0,0,It.z,It.x1,2.9,yi,{f:[Vn,Mn,mn,Yn],d:20});re(2,"led",It.x0+.15,1.62,It.z-.03,It.x1-.15,2.72,It.z-.01,{e:[3,1.5,1.6],vis:!1});Tt(2,mt(_n,1.4),It.x0,2.9,It.z-.02,It.x1,2.93,It.z+.02);Tt(2,mt(_n,1.1),It.x0,.02,It.z-.03,It.x1,.05,It.z);re(2,"panel",It.x0-.3,-.01,-8.6,It.x1+.3,.06,It.z,{f:[Yn,Vn,Mn,mn],d:20});It.ped.forEach(([i,e])=>{re(2,"lovhe",i-.36,.06,e-.36,i+.36,.96,e+.36,{d:22}),Tt(2,mt(Ri,.9),i-.37,.9,e-.37,i+.37,.925,e-.355),Ji(2,mt(Ri,1.6),i-.3,2.5,e-.3,i+.3,2.54,e)});var Rs=38.85,Cs=41.15,oa=.86,la=2.15,Qs=41.35,er=43.1,Et={x0:36.6,x1:43.4,z0:-6,sofa:[39.75,-2.05]};re(3,"xalca",Et.x0,-.2,-6,Et.x1,0,0,{f:[Yn],d:19});re(3,"tavan",Et.x0,3,-6,Et.x1,3.2,0,{f:[vi],d:12});re(3,"divar2",Et.x0,0,-6.3,Rs,3,-6,{f:[en],d:14});re(3,"divar2",Cs,0,-6.3,Et.x1,3,-6,{f:[en],d:14});re(3,"divar2",Rs,0,-6.3,Cs,oa,-6,{f:[en],d:14});re(3,"divar2",Rs,la,-6.3,Cs,3,-6,{f:[en],d:14});re(3,"led",Rs,oa,-6.02,Cs,la,-6.01,{e:[3.7,3.8,4.6],vis:!1});for(let[i,e,t,n]of[[Rs-.05,oa-.05,Cs+.05,oa],[Rs-.05,la,Cs+.05,la+.05],[Rs-.05,oa,Rs,la],[Cs,oa,Cs+.05,la]])re(3,"metal",i,e,-6.32,t,n,-5.95,{d:14});re(3,"divar",Et.x0-.2,0,-6,Et.x0,3,0,{f:[Mn],d:15});re(3,"divar",Et.x1,0,-6,Et.x1+.2,3,0,{f:[mn],d:15});re(3,"divar",Et.x0,0,0,Qs,3,.15,{f:[Vn],d:18});re(3,"divar",er,0,0,Et.x1,3,.15,{f:[Vn,mn],d:14});re(3,"divar",Qs,2.6,0,er,3,.15,{f:[Vn,vi],d:14});re(3,"metal",Qs,0,-.03,Qs+.06,2.6,.5,{d:14});re(3,"metal",er-.06,0,-.03,er,2.6,.5,{d:14});Tt(3,mt(Ri,.8),Qs+.06,2.56,.02,er-.06,2.6,.06);for(let i=0;i<3;i++)for(let e of[0,1]){let t=-5.4+i*1.75,n=e?Et.x1:Et.x0,s=e?-1:1;re(3,"panel",n,.5,t,n+s*.07,2.5,t+1.25,{d:18}),Tt(3,mt(e?_n:Rn,1.3),n,.5,t+1.46,n+s*.04,2.5,t+1.5)}Tt(3,mt(Rn,1),Et.x0+.4,2.94,-5.6,Et.x0+.46,2.98,-.4);Tt(3,mt(_n,.7),Et.x1-.46,2.94,-5.6,Et.x1-.4,2.98,-.4);Ji(3,mt(Ri,.8),38.4,2.95,-3.6,41.2,2.98,-3.2);re(3,"led",37.05,1.92,-.1,41,2.52,-.06,{e:mt(_n,.9),vis:!1});{let[i,e]=Et.sofa;re(3,"metal",i-1.45,.06,e-.45,i+1.45,.44,e+.5,{vis:!1,f:[]}),re(3,"metal",i-1.45,.44,e+.28,i+1.45,.9,e+.55,{vis:!1,f:[]}),re(3,"masa",i-.75,.3,e-1.75,i+.75,.36,e-1.15,{d:30});for(let t of[-1,1])re(3,"metal",i+t*.62-.03,0,e-1.7,i+t*.62+.03,.3,e-1.2,{d:14})}re(3,"lovhe",Et.x0,0,-1.55,Et.x0+.42,1.05,-.2,{d:18});Tt(3,mt(Rn,.8),Et.x0+.42,.5,-1.5,Et.x0+.435,.52,-.25);var rt={x0:28,x1:52,z1:22,h:9,cup:[40,17],step:[7.4,.95,.38],stage:.8},tr=.3;re(4,"epoksi",rt.x0,-.2,tr,rt.x1,0,rt.z1,{f:[Yn],d:9});re(4,"tavan",rt.x0,rt.h,tr,rt.x1,rt.h+.2,rt.z1,{f:[vi],d:4});re(4,"divar2",rt.x0-.2,0,tr,rt.x0,rt.h,rt.z1,{f:[Mn],d:5});re(4,"divar2",rt.x1,0,tr,rt.x1+.2,rt.h,rt.z1,{f:[mn],d:5});re(4,"divar2",rt.x0,0,rt.z1,rt.x1,rt.h,rt.z1+.2,{f:[Vn],d:5});re(4,"divar2",rt.x0,0,.15,Qs,rt.h,tr,{f:[en,Mn],d:5});re(4,"divar2",er,0,.15,rt.x1,rt.h,tr,{f:[en,mn],d:5});re(4,"divar2",Qs,2.6,.15,er,rt.h,tr,{f:[en,vi],d:5});re(4,"lovhe",33.6,0,14.6,46.4,rt.stage,21.4,{f:[Yn,Vn,Mn,mn],d:13});Tt(4,mt(_n,1.5),33.6,.72,14.57,46.4,.78,14.6);Tt(4,mt(Rn,1.1),33.6,.06,14.57,46.4,.1,14.6);for(let i=0;i<3;i++)re(4,"metal",38.4,0,14.6-.32*(3-i),41.6,.2*(i+1),14.6-.32*(2-i),{f:[Yn,Vn,Mn,mn],d:14});{let[i,e]=rt.cup;re(4,"lovhe",i-.95,.8,e-.95,i+.95,.98,e+.95,{d:24}),Tt(4,mt(_n,1.6),i-.96,.84,e-.97,i+.96,.88,e-.95),re(4,"lovhe",i-.42,.98,e-.42,i+.42,1.62,e+.42,{d:26}),Tt(4,mt(Ri,1.2),i-.43,1.56,e-.43,i+.43,1.585,e-.42)}re(4,"led",33.9,2.3,21.86,46.1,7.7,21.9,{e:[2,1.3,3.4],vis:!1});for(let[i,e,t,n]of[[33.7,2.1,46.3,2.3],[33.7,7.7,46.3,7.9],[33.7,2.3,33.9,7.7],[46.1,2.3,46.3,7.7]])re(4,"metal",i,e,21.6,t,n,22,{d:6});for(let i of[-1,1]){for(let e=0;e<5;e++){let t=40+i*(rt.step[0]+e*rt.step[1]);re(4,"lovhe",t,rt.step[2]*e,3,40+i*12,rt.step[2]*(e+1),19,{f:[Yn,i>0?mn:Mn,Vn],d:7}),Tt(4,mt(e%2?_n:Rn,.55),t-i*.012,rt.step[2]*(e+1)-.06,3,t,rt.step[2]*(e+1)-.03,19)}Tt(4,mt(Rn,1.8),40+i*11.9,3.4,1.5,40+i*12,3.55,21),Tt(4,mt(_n,1.4),40+i*11.9,5.4,1.5,40+i*12,5.5,21),Tt(4,mt(_n,1.6),40+i*6.72,.8,21.3,40+i*6.6,8.4,21.42)}for(let i of[6,11,15.6,19.4]){re(4,"metal",31,7.9,i,49,8.02,i+.12,{d:4}),re(4,"metal",31,7.5,i,49,7.6,i+.12,{d:4});for(let e=31;e<49;e+=1.5)re(4,"metal",e,7.6,i+.03,e+.07,7.9,i+.09,{d:6})}Ji(4,mt(Ri,5),37.5,8.2,15.4,42.5,8.25,16.4);Ji(4,mt(Rn,3),31,8.2,9,34,8.25,11);Ji(4,mt(_n,2.4),46,8.2,9,49,8.25,11);Ji(4,mt(Ri,1.2),37,8.2,4,43,8.25,5);var Oy=[[2,1],[2,1],[0,2],[0,2],[0,1],[0,1]],tp=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],np=(i,e,t,n)=>{let s=e>>1,r=[0,0,0],[a,o]=Oy[e];return r[s]=e&1?i.a[s]:i.b[s],r[a]=i.a[a]+(i.b[a]-i.a[a])*t,r[o]=i.a[o]+(i.b[o]-i.a[o])*n,r},ip=i=>i.e||!i.vis?[]:i.f||[0,1,2,3,4,5];var lo={W:1024,H:952,max:16,f:{"2":[92,2,224,272],"10":[365,318,80,104],"16":[449,318,80,104],"21":[2,861,36,6],"22":[755,436,36,63],"24":[605,318,187,99],"31":[796,318,187,99],"41":[497,693,59,24],"42":[176,647,2,36],"43":[182,647,2,36],"44":[260,887,2,2],"45":[266,887,2,2],"46":[188,647,2,36],"47":[194,647,2,36],"48":[200,647,2,36],"49":[206,647,2,36],"50":[272,887,2,2],"51":[278,887,2,2],"52":[212,647,2,36],"53":[218,647,2,36],"54":[224,647,2,36],"55":[230,647,2,36],"56":[284,887,2,2],"57":[290,887,2,2],"58":[236,647,2,36],"59":[242,647,2,36],"60":[248,647,2,36],"61":[254,647,2,36],"62":[296,887,2,2],"63":[302,887,2,2],"64":[260,647,2,36],"65":[266,647,2,36],"66":[272,647,2,36],"67":[278,647,2,36],"68":[308,887,2,2],"69":[314,887,2,2],"70":[284,647,2,36],"71":[290,647,2,36],"72":[296,647,2,36],"73":[302,647,2,36],"74":[320,887,2,2],"75":[326,887,2,2],"76":[308,647,2,36],"77":[314,647,2,36],"78":[320,647,2,36],"79":[326,647,2,36],"80":[332,887,2,2],"81":[338,887,2,2],"82":[332,647,2,36],"83":[338,647,2,36],"84":[344,647,2,36],"85":[350,647,2,36],"86":[344,887,2,2],"87":[350,887,2,2],"88":[356,647,2,36],"89":[362,647,2,36],"90":[368,647,2,36],"91":[374,647,2,36],"92":[356,887,2,2],"93":[362,887,2,2],"94":[380,647,2,36],"95":[386,647,2,36],"96":[368,887,8,2],"97":[380,887,8,2],"98":[368,847,87,8],"99":[459,847,87,8],"100":[392,887,87,2],"101":[483,887,87,2],"108":[795,436,10,60],"109":[809,436,10,60],"110":[369,831,2,10],"111":[375,831,2,10],"112":[823,436,2,60],"113":[829,436,2,60],"120":[38,831,13,11],"121":[55,831,13,11],"122":[534,810,36,13],"123":[574,810,36,13],"124":[72,831,36,11],"125":[112,831,36,11],"132":[392,647,2,36],"133":[398,647,2,36],"134":[574,887,2,2],"135":[580,887,2,2],"136":[404,647,2,36],"137":[410,647,2,36],"138":[416,647,2,36],"139":[422,647,2,36],"140":[586,887,2,2],"141":[592,887,2,2],"142":[428,647,2,36],"143":[434,647,2,36],"144":[440,647,2,36],"145":[446,647,2,36],"146":[598,887,2,2],"147":[604,887,2,2],"148":[452,647,2,36],"149":[458,647,2,36],"150":[464,647,2,36],"151":[470,647,2,36],"152":[610,887,2,2],"153":[616,887,2,2],"154":[476,647,2,36],"155":[482,647,2,36],"156":[488,647,2,36],"157":[494,647,2,36],"158":[622,887,2,2],"159":[628,887,2,2],"160":[500,647,2,36],"161":[506,647,2,36],"162":[512,647,2,36],"163":[518,647,2,36],"164":[634,887,2,2],"165":[640,887,2,2],"166":[524,647,2,36],"167":[530,647,2,36],"168":[536,647,2,36],"169":[542,647,2,36],"170":[646,887,2,2],"171":[652,887,2,2],"172":[548,647,2,36],"173":[554,647,2,36],"174":[560,647,2,36],"175":[566,647,2,36],"176":[658,887,2,2],"177":[664,887,2,2],"178":[572,647,2,36],"179":[578,647,2,36],"180":[584,647,2,36],"181":[590,647,2,36],"182":[670,887,2,2],"183":[676,887,2,2],"184":[596,647,2,36],"185":[602,647,2,36],"186":[682,887,8,2],"187":[694,887,8,2],"188":[550,847,87,8],"189":[641,847,87,8],"190":[706,887,87,2],"191":[797,887,87,2],"198":[835,436,10,60],"199":[849,436,10,60],"200":[381,831,2,10],"201":[387,831,2,10],"202":[863,436,2,60],"203":[869,436,2,60],"210":[152,831,13,11],"211":[169,831,13,11],"212":[614,810,36,13],"213":[654,810,36,13],"214":[186,831,36,11],"215":[226,831,36,11],"222":[102,871,30,4],"223":[136,871,30,4],"224":[129,693,84,30],"225":[217,693,84,30],"226":[170,871,84,4],"227":[258,871,84,4],"264":[888,887,16,2],"265":[908,887,16,2],"266":[250,810,2,16],"267":[256,810,2,16],"268":[928,887,2,2],"269":[934,887,2,2],"270":[940,887,16,2],"271":[960,887,16,2],"272":[262,810,2,16],"273":[268,810,2,16],"274":[980,887,2,2],"275":[986,887,2,2],"276":[262,786,2,18],"277":[268,786,2,18],"278":[992,887,2,2],"279":[998,887,2,2],"280":[274,786,2,18],"281":[280,786,2,18],"288":[1004,887,16,2],"289":[2,894,16,2],"290":[274,810,2,16],"291":[280,810,2,16],"292":[22,894,2,2],"293":[28,894,2,2],"294":[34,894,16,2],"295":[54,894,16,2],"296":[286,810,2,16],"297":[292,810,2,16],"298":[74,894,2,2],"299":[80,894,2,2],"300":[286,786,2,18],"301":[292,786,2,18],"302":[86,894,2,2],"303":[92,894,2,2],"304":[298,786,2,18],"305":[304,786,2,18],"312":[98,894,16,2],"313":[118,894,16,2],"314":[298,810,2,16],"315":[304,810,2,16],"316":[138,894,2,2],"317":[144,894,2,2],"318":[150,894,16,2],"319":[170,894,16,2],"320":[310,810,2,16],"321":[316,810,2,16],"322":[190,894,2,2],"323":[196,894,2,2],"324":[310,786,2,18],"325":[316,786,2,18],"326":[202,894,2,2],"327":[208,894,2,2],"328":[322,786,2,18],"329":[328,786,2,18],"336":[214,894,16,2],"337":[234,894,16,2],"338":[322,810,2,16],"339":[328,810,2,16],"340":[254,894,2,2],"341":[260,894,2,2],"342":[266,894,16,2],"343":[286,894,16,2],"344":[334,810,2,16],"345":[340,810,2,16],"346":[306,894,2,2],"347":[312,894,2,2],"348":[334,786,2,18],"349":[340,786,2,18],"350":[318,894,2,2],"351":[324,894,2,2],"352":[346,786,2,18],"353":[352,786,2,18],"368":[2,2,86,312],"375":[802,2,43,151],"378":[160,536,227,54],"385":[540,436,175,65],"389":[719,436,5,65],"391":[516,786,47,17],"393":[667,536,5,47],"397":[728,436,14,65],"400":[746,436,5,65],"420":[567,786,26,17],"421":[597,786,26,17],"422":[305,693,2,26],"423":[311,693,2,26],"424":[627,786,2,17],"425":[633,786,2,17],"426":[560,693,26,24],"427":[590,693,26,24],"428":[317,693,2,26],"429":[323,693,2,26],"430":[620,693,2,24],"431":[626,693,2,24],"432":[639,786,26,17],"433":[669,786,26,17],"434":[329,693,2,26],"435":[335,693,2,26],"436":[699,786,2,17],"437":[705,786,2,17],"438":[632,693,26,24],"439":[662,693,26,24],"440":[341,693,2,26],"441":[347,693,2,26],"442":[692,693,2,24],"443":[698,693,2,24],"462":[711,786,26,17],"463":[741,786,26,17],"464":[353,693,2,26],"465":[359,693,2,26],"466":[771,786,2,17],"467":[777,786,2,17],"468":[704,693,26,24],"469":[734,693,26,24],"470":[365,693,2,26],"471":[371,693,2,26],"472":[764,693,2,24],"473":[770,693,2,24],"474":[783,786,26,17],"475":[813,786,26,17],"476":[377,693,2,26],"477":[383,693,2,26],"478":[843,786,2,17],"479":[849,786,2,17],"480":[776,693,26,24],"481":[806,693,26,24],"482":[389,693,2,26],"483":[395,693,2,26],"484":[836,693,2,24],"485":[842,693,2,24],"504":[855,786,26,17],"505":[885,786,26,17],"506":[401,693,2,26],"507":[407,693,2,26],"508":[915,786,2,17],"509":[921,786,2,17],"510":[848,693,26,24],"511":[878,693,26,24],"512":[413,693,2,26],"513":[419,693,2,26],"514":[908,693,2,24],"515":[914,693,2,24],"516":[927,786,26,17],"517":[957,786,26,17],"518":[425,693,2,26],"519":[431,693,2,26],"520":[987,786,2,17],"521":[993,786,2,17],"522":[920,693,26,24],"523":[950,693,26,24],"524":[437,693,2,26],"525":[443,693,2,26],"526":[980,693,2,24],"527":[986,693,2,24],"546":[2,810,26,17],"547":[32,810,26,17],"548":[449,693,2,26],"549":[455,693,2,26],"550":[62,810,2,17],"551":[68,810,2,17],"552":[992,693,26,24],"553":[2,733,26,24],"554":[461,693,2,26],"555":[467,693,2,26],"556":[32,733,2,24],"557":[38,733,2,24],"558":[74,810,26,17],"559":[104,810,26,17],"560":[473,693,2,26],"561":[479,693,2,26],"562":[134,810,2,17],"563":[140,810,2,17],"564":[44,733,26,24],"565":[74,733,26,24],"566":[485,693,2,26],"567":[491,693,2,26],"568":[104,733,2,24],"569":[110,733,2,24],"592":[2,436,108,96],"594":[403,436,12,78],"598":[384,436,15,78],"601":[438,436,12,78],"604":[419,436,15,78],"606":[885,436,12,60],"607":[901,436,12,60],"610":[875,436,6,60],"614":[694,810,64,12],"616":[266,831,64,11],"620":[762,810,64,12],"621":[830,810,64,12],"622":[732,847,64,8],"627":[898,810,64,12],"628":[466,810,64,14],"680":[320,2,258,221],"687":[849,2,134,117],"695":[483,598,179,43],"700":[666,598,179,43],"703":[481,536,182,50],"708":[849,598,44,43],"714":[897,598,80,43],"720":[334,831,31,11],"756":[330,894,104,2],"757":[438,894,104,2],"758":[533,318,2,104],"759":[539,318,2,104],"760":[546,894,2,2],"761":[552,894,2,2],"762":[558,894,104,2],"763":[666,894,104,2],"764":[545,318,2,104],"765":[551,318,2,104],"766":[774,894,2,2],"767":[780,894,2,2],"768":[786,894,104,2],"769":[894,894,104,2],"770":[557,318,2,104],"771":[563,318,2,104],"772":[1002,894,2,2],"773":[1008,894,2,2],"774":[2,900,104,2],"775":[110,900,104,2],"776":[569,318,2,104],"777":[575,318,2,104],"778":[218,900,2,2],"779":[224,900,2,2],"780":[230,900,104,2],"781":[338,900,104,2],"782":[581,318,2,104],"783":[587,318,2,104],"784":[446,900,2,2],"785":[452,900,2,2],"786":[458,900,104,2],"787":[566,900,104,2],"788":[593,318,2,104],"789":[599,318,2,104],"790":[674,900,2,2],"791":[680,900,2,2],"810":[686,900,57,2],"811":[747,900,57,2],"812":[136,536,2,57],"813":[142,536,2,57],"814":[808,900,2,2],"815":[814,900,2,2],"816":[820,900,57,2],"817":[881,900,57,2],"818":[148,536,2,57],"819":[154,536,2,57],"820":[942,900,2,2],"821":[948,900,2,2],"822":[194,906,21,2],"823":[219,906,21,2],"824":[264,733,188,21],"825":[456,733,188,21],"827":[2,906,188,2],"828":[393,831,10,10],"829":[407,831,10,10],"832":[421,831,2,10],"833":[427,831,2,10],"834":[433,831,10,10],"835":[447,831,10,10],"838":[461,831,2,10],"839":[467,831,2,10],"840":[473,831,10,10],"841":[487,831,10,10],"844":[501,831,2,10],"845":[507,831,2,10],"846":[513,831,10,10],"847":[527,831,10,10],"850":[541,831,2,10],"851":[547,831,2,10],"852":[136,861,2,5],"853":[142,861,2,5],"854":[244,906,87,2],"855":[335,906,87,2],"856":[148,861,87,5],"857":[239,861,87,5],"1122":[743,906,21,2],"1123":[768,906,21,2],"1124":[648,733,313,21],"1125":[2,761,313,21],"1126":[426,906,313,2],"1128":[553,831,10,10],"1129":[567,831,10,10],"1132":[581,831,2,10],"1133":[587,831,2,10],"1134":[593,831,10,10],"1135":[607,831,10,10],"1138":[621,831,2,10],"1139":[627,831,2,10],"1140":[633,831,10,10],"1141":[647,831,10,10],"1144":[661,831,2,10],"1145":[667,831,2,10],"1146":[673,831,10,10],"1147":[687,831,10,10],"1150":[701,831,2,10],"1151":[707,831,2,10],"1152":[713,831,10,10],"1153":[727,831,10,10],"1156":[741,831,2,10],"1157":[747,831,2,10],"1158":[753,831,10,10],"1159":[767,831,10,10],"1162":[781,831,2,10],"1163":[787,831,2,10],"1164":[330,861,2,5],"1165":[336,861,2,5],"1166":[793,906,144,2],"1167":[2,912,144,2],"1168":[342,861,144,5],"1169":[490,861,144,5],"1602":[467,912,21,2],"1603":[492,912,21,2],"1604":[319,761,313,21],"1605":[636,761,313,21],"1606":[150,912,313,2],"1608":[793,831,10,10],"1609":[807,831,10,10],"1612":[821,831,2,10],"1613":[827,831,2,10],"1614":[833,831,10,10],"1615":[847,831,10,10],"1618":[861,831,2,10],"1619":[867,831,2,10],"1620":[873,831,10,10],"1621":[887,831,10,10],"1624":[901,831,2,10],"1625":[907,831,2,10],"1626":[913,831,10,10],"1627":[927,831,10,10],"1630":[941,831,2,10],"1631":[947,831,2,10],"1632":[953,831,10,10],"1633":[967,831,10,10],"1636":[981,831,2,10],"1637":[987,831,2,10],"1638":[993,831,10,10],"1639":[1007,831,10,10],"1642":[2,847,2,10],"1643":[8,847,2,10],"1644":[638,861,2,5],"1645":[644,861,2,5],"1646":[517,912,144,2],"1647":[665,912,144,2],"1648":[650,861,144,5],"1649":[798,861,144,5],"2082":[114,536,7,58],"2083":[125,536,7,58],"2084":[865,847,108,7],"2087":[2,536,108,58],"2106":[937,912,37,2],"2107":[978,912,37,2],"2108":[52,647,120,37],"2111":[813,912,120,2],"2112":[953,761,16,20],"2113":[973,761,16,20],"2114":[346,810,16,16],"2115":[366,810,16,16],"2116":[993,761,16,20],"2117":[2,786,16,20],"2130":[22,786,16,20],"2131":[42,786,16,20],"2132":[386,810,16,16],"2133":[406,810,16,16],"2134":[62,786,16,20],"2135":[82,786,16,20],"2148":[102,786,16,20],"2149":[122,786,16,20],"2150":[426,810,16,16],"2151":[446,810,16,16],"2152":[142,786,16,20],"2153":[162,786,16,20],"2168":[2,318,129,114],"2175":[454,436,82,72],"2182":[981,598,32,42],"2188":[2,647,32,42],"2194":[966,810,32,12],"2200":[2,831,32,12],"2208":[2,918,5,2],"2209":[11,918,5,2],"2210":[946,861,34,5],"2211":[984,861,34,5],"2212":[20,918,34,2],"2213":[58,918,34,2],"2214":[96,918,5,2],"2215":[105,918,5,2],"2216":[2,871,34,5],"2217":[40,871,34,5],"2218":[114,918,34,2],"2219":[152,918,34,2],"2220":[358,786,5,18],"2221":[367,786,5,18],"2222":[78,871,2,5],"2223":[84,871,2,5],"2224":[376,786,2,18],"2225":[382,786,2,18],"2226":[388,786,5,18],"2227":[397,786,5,18],"2228":[90,871,2,5],"2229":[96,871,2,5],"2230":[406,786,2,18],"2231":[412,786,2,18],"2232":[776,536,90,45],"2239":[870,536,90,45],"2249":[391,536,86,54],"2251":[46,647,2,42],"2255":[38,647,4,42],"2259":[190,918,25,2],"2261":[42,861,25,6],"2262":[608,647,7,36],"2263":[619,647,7,36],"2264":[977,847,2,7],"2265":[983,847,2,7],"2266":[630,647,2,36],"2267":[636,647,2,36],"2268":[642,647,7,36],"2269":[653,647,7,36],"2270":[989,847,2,7],"2271":[995,847,2,7],"2272":[664,647,2,36],"2273":[670,647,2,36],"2280":[676,647,23,36],"2281":[703,647,23,36],"2282":[140,733,2,23],"2283":[146,733,2,23],"2284":[730,647,2,36],"2285":[736,647,2,36],"2292":[742,647,23,36],"2293":[769,647,23,36],"2294":[152,733,2,23],"2295":[158,733,2,23],"2296":[796,647,2,36],"2297":[802,647,2,36],"2304":[808,647,23,36],"2305":[835,647,23,36],"2306":[164,733,2,23],"2307":[170,733,2,23],"2308":[862,647,2,36],"2309":[868,647,2,36],"2316":[874,647,23,36],"2317":[901,647,23,36],"2318":[176,733,2,23],"2319":[182,733,2,23],"2320":[928,647,2,36],"2321":[934,647,2,36],"2328":[940,647,23,36],"2329":[967,647,23,36],"2330":[188,733,2,23],"2331":[194,733,2,23],"2332":[994,647,2,36],"2333":[1e3,647,2,36],"2340":[2,693,23,36],"2341":[29,693,23,36],"2342":[200,733,2,23],"2343":[206,733,2,23],"2344":[56,693,2,36],"2345":[62,693,2,36],"2388":[219,918,18,2],"2389":[241,918,18,2],"2390":[418,786,45,18],"2391":[467,786,45,18],"2392":[263,918,45,2],"2393":[312,918,45,2],"2394":[346,871,7,4],"2395":[357,871,7,4],"2396":[1001,847,2,7],"2397":[1007,847,2,7],"2398":[368,871,2,4],"2399":[374,871,2,4],"2400":[380,871,7,4],"2401":[391,871,7,4],"2402":[1013,847,2,7],"2403":[1019,847,2,7],"2404":[402,871,2,4],"2405":[408,871,2,4],"2406":[182,786,24,19],"2407":[210,786,24,19],"2408":[116,733,8,24],"2409":[128,733,8,24],"2410":[238,786,8,19],"2411":[250,786,8,19],"2420":[582,2,216,195],"2427":[284,436,96,87],"2430":[2,598,109,45],"2437":[115,598,109,45],"2447":[228,598,120,45],"2448":[423,598,2,45],"2452":[352,598,67,45],"2455":[477,598,2,45],"2458":[429,598,44,45],"2463":[361,918,9,2],"2464":[68,693,9,32],"2466":[184,847,88,10],"2467":[276,847,88,10],"2468":[114,436,166,88],"2471":[14,847,166,10],"2484":[810,871,4,3],"2485":[818,871,4,3],"2486":[414,871,45,4],"2489":[761,871,45,3],"2490":[120,861,4,6],"2491":[128,861,4,6],"2492":[463,871,45,4],"2495":[71,861,45,6],"2496":[849,847,4,8],"2497":[857,847,4,8],"2498":[512,871,45,4],"2501":[800,847,45,8],"2502":[561,871,46,4],"2503":[611,871,46,4],"2504":[676,536,46,46],"2505":[726,536,46,46],"2506":[661,871,46,4],"2507":[711,871,46,4],"2514":[146,810,22,17],"2515":[172,810,22,17],"2516":[212,733,22,22],"2517":[238,733,22,22],"2518":[198,810,22,17],"2519":[224,810,22,17],"2532":[374,918,2,2],"2533":[380,918,2,2],"2534":[386,918,76,2],"2535":[466,918,76,2],"2536":[546,918,76,2],"2537":[626,918,76,2],"2538":[706,918,2,2],"2539":[712,918,2,2],"2540":[718,918,76,2],"2541":[798,918,76,2],"2542":[878,918,76,2],"2543":[2,924,76,2],"2544":[81,693,2,32],"2545":[87,693,2,32],"2546":[82,924,2,2],"2547":[88,924,2,2],"2548":[93,693,2,32],"2549":[99,693,2,32],"2550":[105,693,2,32],"2551":[111,693,2,32],"2552":[94,924,2,2],"2553":[100,924,2,2],"2554":[117,693,2,32],"2555":[123,693,2,32],"2556":[826,871,112,3],"2558":[135,318,32,112],"2561":[942,871,32,3],"2568":[2,880,112,3],"2570":[171,318,26,112],"2573":[118,880,26,3],"2580":[148,880,112,3],"2582":[201,318,19,112],"2585":[264,880,19,3],"2592":[287,880,112,3],"2594":[224,318,12,112],"2597":[403,880,12,3],"2604":[419,880,112,3],"2606":[240,318,6,112],"2609":[535,880,6,3],"2635":[545,880,112,3],"2636":[250,318,32,112],"2639":[661,880,32,3],"2647":[697,880,112,3],"2648":[286,318,26,112],"2651":[813,880,26,3],"2659":[843,880,112,3],"2660":[316,318,19,112],"2663":[959,880,19,3],"2671":[2,887,112,3],"2672":[339,318,12,112],"2675":[118,887,12,3],"2683":[134,887,112,3],"2684":[355,318,6,112],"2687":[250,887,6,3],"2712":[106,924,2,2],"2713":[112,924,2,2],"2714":[118,924,72,2],"2715":[194,924,72,2],"2716":[270,924,72,2],"2717":[346,924,72,2],"2718":[422,924,2,2],"2719":[428,924,2,2],"2720":[434,924,72,2],"2721":[510,924,72,2],"2722":[586,924,72,2],"2723":[662,924,72,2],"2724":[738,924,2,2],"2725":[744,924,2,2],"2726":[750,924,2,2],"2727":[756,924,2,2],"2728":[762,924,2,2],"2729":[768,924,2,2],"2730":[774,924,2,2],"2731":[780,924,2,2],"2732":[786,924,2,2],"2733":[792,924,2,2],"2734":[798,924,2,2],"2735":[804,924,2,2],"2736":[810,924,2,2],"2737":[816,924,2,2],"2738":[822,924,2,2],"2739":[828,924,2,2],"2740":[834,924,2,2],"2741":[840,924,2,2],"2742":[846,924,2,2],"2743":[852,924,2,2],"2744":[858,924,2,2],"2745":[864,924,2,2],"2746":[870,924,2,2],"2747":[876,924,2,2],"2748":[882,924,2,2],"2749":[888,924,2,2],"2750":[894,924,2,2],"2751":[900,924,2,2],"2752":[906,924,2,2],"2753":[912,924,2,2],"2754":[918,924,2,2],"2755":[924,924,2,2],"2756":[930,924,2,2],"2757":[936,924,2,2],"2758":[942,924,2,2],"2759":[948,924,2,2],"2760":[954,924,2,2],"2761":[960,924,2,2],"2762":[966,924,2,2],"2763":[972,924,2,2],"2764":[978,924,2,2],"2765":[984,924,2,2],"2766":[990,924,2,2],"2767":[996,924,2,2],"2768":[1002,924,2,2],"2769":[1008,924,2,2],"2770":[1014,924,2,2],"2771":[1020,924,2,2],"2772":[2,930,2,2],"2773":[8,930,2,2],"2774":[14,930,2,2],"2775":[20,930,2,2],"2776":[26,930,2,2],"2777":[32,930,2,2],"2778":[38,930,2,2],"2779":[44,930,2,2],"2780":[50,930,2,2],"2781":[56,930,2,2],"2782":[62,930,2,2],"2783":[68,930,2,2],"2784":[74,930,2,2],"2785":[80,930,2,2],"2786":[86,930,2,2],"2787":[92,930,2,2],"2788":[98,930,2,2],"2789":[104,930,2,2],"2790":[110,930,2,2],"2791":[116,930,2,2],"2792":[122,930,2,2],"2793":[128,930,2,2],"2794":[134,930,2,2],"2795":[140,930,2,2],"2796":[146,930,2,2],"2797":[152,930,2,2],"2798":[158,930,72,2],"2799":[234,930,72,2],"2800":[310,930,72,2],"2801":[386,930,72,2],"2802":[462,930,2,2],"2803":[468,930,2,2],"2804":[474,930,72,2],"2805":[550,930,72,2],"2806":[626,930,72,2],"2807":[702,930,72,2],"2808":[778,930,2,2],"2809":[784,930,2,2],"2810":[790,930,2,2],"2811":[796,930,2,2],"2812":[802,930,2,2],"2813":[808,930,2,2],"2814":[814,930,2,2],"2815":[820,930,2,2],"2816":[826,930,2,2],"2817":[832,930,2,2],"2818":[838,930,2,2],"2819":[844,930,2,2],"2820":[850,930,2,2],"2821":[856,930,2,2],"2822":[862,930,2,2],"2823":[868,930,2,2],"2824":[874,930,2,2],"2825":[880,930,2,2],"2826":[886,930,2,2],"2827":[892,930,2,2],"2828":[898,930,2,2],"2829":[904,930,2,2],"2830":[910,930,2,2],"2831":[916,930,2,2],"2832":[922,930,2,2],"2833":[928,930,2,2],"2834":[934,930,2,2],"2835":[940,930,2,2],"2836":[946,930,2,2],"2837":[952,930,2,2],"2838":[958,930,2,2],"2839":[964,930,2,2],"2840":[970,930,2,2],"2841":[976,930,2,2],"2842":[982,930,2,2],"2843":[988,930,2,2],"2844":[994,930,2,2],"2845":[1e3,930,2,2],"2846":[1006,930,2,2],"2847":[1012,930,2,2],"2848":[1018,930,2,2],"2849":[2,936,2,2],"2850":[8,936,2,2],"2851":[14,936,2,2],"2852":[20,936,2,2],"2853":[26,936,2,2],"2854":[32,936,2,2],"2855":[38,936,2,2],"2856":[44,936,2,2],"2857":[50,936,2,2],"2858":[56,936,2,2],"2859":[62,936,2,2],"2860":[68,936,2,2],"2861":[74,936,2,2],"2862":[80,936,2,2],"2863":[86,936,2,2],"2864":[92,936,2,2],"2865":[98,936,2,2],"2866":[104,936,2,2],"2867":[110,936,2,2],"2868":[116,936,2,2],"2869":[122,936,2,2],"2870":[128,936,2,2],"2871":[134,936,2,2],"2872":[140,936,2,2],"2873":[146,936,2,2],"2874":[152,936,2,2],"2875":[158,936,2,2],"2876":[164,936,2,2],"2877":[170,936,2,2],"2878":[176,936,2,2],"2879":[182,936,2,2],"2880":[188,936,2,2],"2881":[194,936,2,2],"2882":[200,936,72,2],"2883":[276,936,72,2],"2884":[352,936,72,2],"2885":[428,936,72,2],"2886":[504,936,2,2],"2887":[510,936,2,2],"2888":[516,936,72,2],"2889":[592,936,72,2],"2890":[668,936,72,2],"2891":[744,936,72,2],"2892":[820,936,2,2],"2893":[826,936,2,2],"2894":[832,936,2,2],"2895":[838,936,2,2],"2896":[844,936,2,2],"2897":[850,936,2,2],"2898":[856,936,2,2],"2899":[862,936,2,2],"2900":[868,936,2,2],"2901":[874,936,2,2],"2902":[880,936,2,2],"2903":[886,936,2,2],"2904":[892,936,2,2],"2905":[898,936,2,2],"2906":[904,936,2,2],"2907":[910,936,2,2],"2908":[916,936,2,2],"2909":[922,936,2,2],"2910":[928,936,2,2],"2911":[934,936,2,2],"2912":[940,936,2,2],"2913":[946,936,2,2],"2914":[952,936,2,2],"2915":[958,936,2,2],"2916":[964,936,2,2],"2917":[970,936,2,2],"2918":[976,936,2,2],"2919":[982,936,2,2],"2920":[988,936,2,2],"2921":[994,936,2,2],"2922":[1e3,936,2,2],"2923":[1006,936,2,2],"2924":[1012,936,2,2],"2925":[1018,936,2,2],"2926":[2,942,2,2],"2927":[8,942,2,2],"2928":[14,942,2,2],"2929":[20,942,2,2],"2930":[26,942,2,2],"2931":[32,942,2,2],"2932":[38,942,2,2],"2933":[44,942,2,2],"2934":[50,942,2,2],"2935":[56,942,2,2],"2936":[62,942,2,2],"2937":[68,942,2,2],"2938":[74,942,2,2],"2939":[80,942,2,2],"2940":[86,942,2,2],"2941":[92,942,2,2],"2942":[98,942,2,2],"2943":[104,942,2,2],"2944":[110,942,2,2],"2945":[116,942,2,2],"2946":[122,942,2,2],"2947":[128,942,2,2],"2948":[134,942,2,2],"2949":[140,942,2,2],"2950":[146,942,2,2],"2951":[152,942,2,2],"2952":[158,942,2,2],"2953":[164,942,2,2],"2954":[170,942,2,2],"2955":[176,942,2,2],"2956":[182,942,2,2],"2957":[188,942,2,2],"2958":[194,942,2,2],"2959":[200,942,2,2],"2960":[206,942,2,2],"2961":[212,942,2,2],"2962":[218,942,2,2],"2963":[224,942,2,2],"2964":[230,942,2,2],"2965":[236,942,2,2],"2966":[242,942,72,2],"2967":[318,942,72,2],"2968":[394,942,72,2],"2969":[470,942,72,2],"2970":[546,942,2,2],"2971":[552,942,2,2],"2972":[558,942,72,2],"2973":[634,942,72,2],"2974":[710,942,72,2],"2975":[786,942,72,2],"2976":[862,942,2,2],"2977":[868,942,2,2],"2978":[874,942,2,2],"2979":[880,942,2,2],"2980":[886,942,2,2],"2981":[892,942,2,2],"2982":[898,942,2,2],"2983":[904,942,2,2],"2984":[910,942,2,2],"2985":[916,942,2,2],"2986":[922,942,2,2],"2987":[928,942,2,2],"2988":[934,942,2,2],"2989":[940,942,2,2],"2990":[946,942,2,2],"2991":[952,942,2,2],"2992":[958,942,2,2],"2993":[964,942,2,2],"2994":[970,942,2,2],"2995":[976,942,2,2],"2996":[982,942,2,2],"2997":[988,942,2,2],"2998":[994,942,2,2],"2999":[1e3,942,2,2],"3000":[1006,942,2,2],"3001":[1012,942,2,2],"3002":[1018,942,2,2],"3003":[2,948,2,2],"3004":[8,948,2,2],"3005":[14,948,2,2],"3006":[20,948,2,2],"3007":[26,948,2,2],"3008":[32,948,2,2],"3009":[38,948,2,2],"3010":[44,948,2,2],"3011":[50,948,2,2],"3012":[56,948,2,2],"3013":[62,948,2,2],"3014":[68,948,2,2],"3015":[74,948,2,2],"3016":[80,948,2,2],"3017":[86,948,2,2],"3018":[92,948,2,2],"3019":[98,948,2,2],"3020":[104,948,2,2],"3021":[110,948,2,2],"3022":[116,948,2,2],"3023":[122,948,2,2],"3024":[128,948,2,2],"3025":[134,948,2,2],"3026":[140,948,2,2],"3027":[146,948,2,2],"3028":[152,948,2,2],"3029":[158,948,2,2],"3030":[164,948,2,2],"3031":[170,948,2,2],"3032":[176,948,2,2],"3033":[182,948,2,2],"3034":[188,948,2,2],"3035":[194,948,2,2],"3036":[200,948,2,2],"3037":[206,948,2,2],"3038":[212,948,2,2],"3039":[218,948,2,2],"3040":[224,948,2,2],"3041":[230,948,2,2],"3042":[236,948,2,2],"3043":[242,948,2,2],"3044":[248,948,2,2],"3045":[254,948,2,2],"3046":[260,948,2,2],"3047":[266,948,2,2]}};var Mh={"4":{w:.9663,l:[[[.4556,1.0007],[.4574,1.0024],[.8012,1.0024],[.803,1.0007],[.803,.3714],[.8047,.3697],[.9147,.3697],[.9164,.368],[.9164,.1582],[.9147,.1565],[.8047,.1565],[.803,.1547],[.803,.0034],[.8012,.0017],[.5433,.0017],[.5416,.0034],[.5416,.0275],[.5416,.1547],[.5399,.1565],[.055,.1565],[.0533,.1582],[.0533,.368],[.0602,.3748],[.0636,.3851],[.0705,.392],[.0705,.3955],[.0843,.4127],[.0877,.423],[.1083,.4505],[.1118,.4608],[.1324,.4883],[.1358,.4986],[.1565,.5261],[.1599,.5365],[.1805,.564],[.184,.5743],[.2046,.6018],[.208,.6121],[.2287,.6396],[.2321,.6499],[.2528,.6774],[.2562,.6878],[.2768,.7153],[.2803,.7256],[.3009,.7531],[.3043,.7634],[.3181,.7806],[.3215,.7909],[.3422,.8184],[.3456,.8287],[.3662,.8563],[.3697,.8666],[.3903,.8941],[.3937,.9044],[.4144,.9319],[.4178,.9422],[.4384,.9697],[.4419,.9801],[.4488,.9869]],[[.5399,.7204],[.5347,.7153],[.5244,.6946],[.5175,.6878],[.5141,.6774],[.4935,.6499],[.49,.6396],[.4694,.6121],[.466,.6018],[.4522,.5846],[.4488,.5743],[.4281,.5468],[.4247,.5365],[.4109,.5193],[.4075,.5089],[.3869,.4814],[.3834,.4711],[.3628,.4436],[.3594,.4333],[.3456,.4161],[.3422,.4058],[.3215,.3783],[.3215,.3714],[.3301,.3697],[.5468,.3697],[.5485,.3714],[.5485,.7187]]]},"5":{w:.8803,l:[[[.1049,1.0007],[.1066,1.0024],[.7772,1.0024],[.7789,1.0007],[.7789,.7875],[.7772,.7858],[.3301,.7858],[.3284,.784],[.3284,.7634],[.325,.76],[.325,.7221],[.3215,.7187],[.3215,.6809],[.3181,.6774],[.3181,.6431],[.3146,.6396],[.3146,.6018],[.3112,.5983],[.3112,.5674],[.3129,.5657],[.3181,.5674],[.3181,.5708],[.3353,.5915],[.3353,.5949],[.368,.6241],[.4298,.6551],[.4402,.6551],[.4436,.6585],[.4505,.6585],[.4539,.662],[.4677,.662],[.4711,.6654],[.4883,.6654],[.4917,.6688],[.5674,.6688],[.5708,.6654],[.5915,.6654],[.5949,.662],[.6052,.662],[.6087,.6585],[.619,.6585],[.6224,.6551],[.6293,.6551],[.6327,.6517],[.6499,.6482],[.674,.6345],[.6809,.6345],[.6878,.6276],[.6981,.6241],[.7187,.6069],[.7221,.6069],[.7462,.5829],[.7497,.5829],[.7548,.5777],[.7548,.5743],[.7754,.5536],[.7754,.5502],[.7961,.5227],[.8133,.4883],[.8133,.4814],[.8202,.4711],[.8202,.4642],[.827,.4505],[.827,.4402],[.8305,.4367],[.8305,.4264],[.8339,.423],[.8339,.4092],[.8373,.4058],[.8373,.3817],[.8408,.3783],[.8408,.3129],[.8373,.3095],[.8373,.2854],[.8339,.282],[.8305,.251],[.827,.2476],[.827,.2407],[.8236,.2373],[.8236,.227],[.8167,.2166],[.8167,.2098],[.8064,.1926],[.8064,.1857],[.7961,.1719],[.7926,.1616],[.7789,.1444],[.7789,.141],[.7686,.1307],[.7686,.1272],[.7153,.0739],[.7118,.0739],[.7015,.0636],[.6981,.0636],[.6809,.0499],[.6706,.0464],[.6637,.0395],[.6293,.0224],[.6224,.0224],[.6155,.0189],[.6018,.012],[.5949,.012],[.5915,.0086],[.5812,.0086],[.5777,.0052],[.5708,.0052],[.5674,.0017],[.5536,.0017],[.5502,-.0017],[.5365,-.0017],[.533,-.0052],[.5158,-.0052],[.5124,-.0086],[.478,-.0086],[.4746,-.012],[.4092,-.012],[.4058,-.0086],[.368,-.0086],[.3645,-.0052],[.3439,-.0052],[.3404,-.0017],[.3267,-.0017],[.3232,.0017],[.3129,.0017],[.3095,.0052],[.2854,.0086],[.282,.012],[.2648,.0155],[.2545,.0224],[.2476,.0224],[.2373,.0292],[.2304,.0292],[.2235,.0361],[.1926,.0499],[.1857,.0567],[.1719,.0636],[.1616,.0739],[.1582,.0739],[.1152,.1135],[.1152,.1169],[.098,.1341],[.098,.1376],[.0774,.1651],[.0636,.1926],[.0636,.1994],[.0567,.2098],[.0567,.2166],[.0533,.2201],[.0533,.2304],[.0499,.2338],[.0499,.2442],[.0464,.2476],[.0464,.2613],[.043,.2648],[.043,.3061],[.0447,.3078],[.3026,.3078],[.3078,.3026],[.3078,.282],[.3112,.2785],[.3112,.2682],[.3181,.2545],[.325,.2476],[.325,.2442],[.3473,.2218],[.3508,.2218],[.3576,.2149],[.3851,.2012],[.3955,.2012],[.3989,.1977],[.4092,.1977],[.4127,.1943],[.4642,.1943],[.4677,.1977],[.4814,.1977],[.4849,.2012],[.4917,.2012],[.5124,.2115],[.5416,.2338],[.5416,.2373],[.5622,.2613],[.5622,.2682],[.5691,.2785],[.5691,.2854],[.576,.2992],[.576,.3198],[.5794,.3232],[.5794,.3508],[.576,.3542],[.576,.3748],[.5726,.3783],[.5726,.3886],[.5691,.392],[.5691,.3989],[.5588,.4195],[.5519,.4264],[.5519,.4298],[.5227,.4591],[.5193,.4591],[.5055,.4694],[.4986,.4694],[.478,.4797],[.4608,.4797],[.4574,.4831],[.4195,.4831],[.4161,.4797],[.4023,.4797],[.3989,.4763],[.3886,.4763],[.3851,.4728],[.3783,.4728],[.3645,.466],[.3473,.4522],[.3439,.4522],[.3181,.4264],[.3181,.423],[.3112,.4161],[.3061,.4041],[.2992,.4075],[.2854,.4075],[.282,.4109],[.2682,.4109],[.2648,.4144],[.251,.4144],[.2476,.4178],[.2338,.4178],[.2304,.4213],[.2132,.4213],[.2098,.4247],[.196,.4247],[.1926,.4281],[.1788,.4281],[.1754,.4316],[.1616,.4316],[.1582,.435],[.1272,.4384],[.1238,.4419],[.11,.4419],[.1066,.4453],[.0928,.4453],[.0894,.4488],[.0757,.4488],[.0671,.4539],[.0671,.478],[.0705,.4814],[.0705,.5261],[.0739,.5296],[.0739,.5743],[.0774,.5777],[.0774,.6259],[.0808,.6293],[.0808,.674],[.0843,.6774],[.0843,.7221],[.0877,.7256],[.0877,.7703],[.0911,.7737],[.0911,.8184],[.0946,.8219],[.0946,.8666],[.098,.87],[.098,.9147],[.1014,.9182],[.1014,.9663],[.1049,.9697]]]},S:{w:.925,l:[[[.4316,1.0144],[.4333,1.0162],[.5089,1.0162],[.5124,1.0127],[.5433,1.0127],[.5468,1.0093],[.5674,1.0093],[.5708,1.0058],[.5846,1.0058],[.588,1.0024],[.6018,1.0024],[.6052,.999],[.6155,.999],[.619,.9955],[.6259,.9955],[.6293,.9921],[.6362,.9921],[.6396,.9887],[.6568,.9852],[.674,.9749],[.6809,.9749],[.6946,.968],[.7015,.9611],[.7187,.9543],[.7393,.9371],[.7428,.9371],[.7531,.9268],[.7565,.9268],[.7926,.8906],[.7926,.8872],[.803,.8769],[.803,.8735],[.8133,.8631],[.8167,.8528],[.8236,.8459],[.8373,.8184],[.8373,.8116],[.8442,.8012],[.8442,.7944],[.8511,.7806],[.8511,.7703],[.8545,.7669],[.8545,.7531],[.858,.7497],[.858,.729],[.8614,.7256],[.8614,.6912],[.8597,.6895],[.6018,.6895],[.6001,.6912],[.6001,.7084],[.5966,.7118],[.5932,.729],[.5863,.7428],[.576,.7531],[.576,.7565],[.5674,.7651],[.564,.7651],[.5468,.7789],[.5399,.7789],[.5296,.7858],[.5193,.7858],[.5158,.7892],[.5021,.7892],[.4986,.7926],[.4367,.7926],[.4333,.7892],[.4161,.7892],[.4127,.7858],[.4023,.7858],[.392,.7789],[.3851,.7789],[.3783,.772],[.3748,.772],[.3559,.7531],[.349,.7393],[.349,.729],[.3456,.7256],[.3456,.705],[.349,.7015],[.3525,.6843],[.3594,.6774],[.3594,.674],[.3714,.662],[.3748,.662],[.3817,.6551],[.3851,.6551],[.3989,.6448],[.4058,.6448],[.4161,.6379],[.423,.6379],[.4264,.6345],[.4333,.6345],[.447,.6276],[.4574,.6276],[.4608,.6241],[.4711,.6241],[.4746,.6207],[.4883,.6207],[.4917,.6173],[.5055,.6173],[.5089,.6138],[.5193,.6138],[.5227,.6104],[.5365,.6104],[.5399,.6069],[.5536,.6069],[.5571,.6035],[.5674,.6035],[.5708,.6001],[.5812,.6001],[.5846,.5966],[.5983,.5966],[.6121,.5898],[.6224,.5898],[.6259,.5863],[.6327,.5863],[.6362,.5829],[.6431,.5829],[.6465,.5794],[.6637,.576],[.674,.5691],[.6809,.5691],[.7359,.5416],[.7428,.5347],[.7462,.5347],[.7531,.5279],[.7669,.521],[.7772,.5107],[.7806,.5107],[.8167,.4746],[.8167,.4711],[.8373,.447],[.8545,.4127],[.8545,.4058],[.8614,.3955],[.8614,.3851],[.8649,.3817],[.8649,.3748],[.8683,.3714],[.8683,.3576],[.8717,.3542],[.8717,.3336],[.8752,.3301],[.8752,.2613],[.8717,.2579],[.8717,.2373],[.8683,.2338],[.8683,.2201],[.8649,.2166],[.8649,.2063],[.8614,.2029],[.858,.1857],[.8373,.1444],[.8305,.1376],[.8236,.1238],[.8064,.1066],[.8064,.1032],[.7669,.0671],[.7634,.0671],[.7462,.0533],[.6912,.0258],[.6843,.0258],[.6809,.0224],[.674,.0224],[.6706,.0189],[.6637,.0189],[.6602,.0155],[.6534,.0155],[.6396,.0086],[.6293,.0086],[.6259,.0052],[.6121,.0052],[.6087,.0017],[.5949,.0017],[.5915,-.0017],[.5708,-.0017],[.5674,-.0052],[.5433,-.0052],[.5399,-.0086],[.4746,-.0086],[.4711,-.012],[.4642,-.0086],[.4264,-.0086],[.3989,-.0086],[.3955,-.0052],[.368,-.0052],[.3645,-.0017],[.3473,-.0017],[.3439,.0017],[.3267,.0017],[.3232,.0052],[.3129,.0052],[.3095,.0086],[.2854,.012],[.282,.0155],[.2751,.0155],[.2717,.0189],[.2545,.0224],[.2442,.0292],[.2373,.0292],[.1891,.0533],[.1823,.0602],[.1685,.0671],[.1582,.0774],[.1547,.0774],[.1049,.1272],[.098,.141],[.0877,.1513],[.0843,.1616],[.0774,.1685],[.0671,.1891],[.0671,.196],[.0602,.2063],[.0602,.2132],[.0533,.227],[.0533,.2373],[.0499,.2407],[.0499,.251],[.0464,.2545],[.0464,.2682],[.043,.2717],[.043,.2889],[.0395,.2923],[.0395,.3336],[.0361,.337],[.0361,.3508],[.0378,.3525],[.2923,.3525],[.2975,.3473],[.2975,.3267],[.3009,.3232],[.3009,.3129],[.3043,.3095],[.3043,.3026],[.3181,.2751],[.3284,.2648],[.3284,.2613],[.3611,.2356],[.3817,.2252],[.3886,.2252],[.392,.2218],[.4023,.2218],[.4058,.2184],[.4161,.2184],[.4195,.2149],[.4505,.2149],[.4539,.2115],[.4814,.2115],[.4849,.2149],[.5124,.2149],[.5158,.2184],[.5261,.2184],[.5296,.2218],[.5365,.2218],[.5399,.2252],[.5468,.2252],[.5605,.2321],[.5708,.2424],[.5743,.2424],[.5898,.2613],[.5966,.2751],[.5966,.2923],[.6001,.2957],[.5966,.3026],[.5966,.3164],[.5898,.3301],[.564,.3559],[.5365,.3697],[.5296,.3697],[.5193,.3765],[.5124,.3765],[.4986,.3834],[.4883,.3834],[.4849,.3869],[.4746,.3869],[.4711,.3903],[.4574,.3903],[.4539,.3937],[.4436,.3937],[.4402,.3972],[.4264,.3972],[.423,.4006],[.4092,.4006],[.4058,.4041],[.3955,.4041],[.392,.4075],[.3611,.4109],[.3576,.4144],[.3473,.4144],[.3439,.4178],[.3336,.4178],[.3301,.4213],[.3164,.4213],[.3129,.4247],[.3061,.4247],[.2923,.4316],[.282,.4316],[.2613,.4419],[.2545,.4419],[.2442,.4488],[.2373,.4488],[.196,.4694],[.1891,.4763],[.1857,.4763],[.1788,.4831],[.1651,.49],[.1547,.5003],[.1513,.5003],[.1118,.5399],[.1118,.5433],[.0946,.564],[.0808,.5915],[.0808,.5983],[.0774,.6018],[.0774,.6087],[.0705,.6224],[.0705,.6327],[.0671,.6362],[.0671,.6568],[.0636,.6602],[.0636,.7359],[.0671,.7393],[.0671,.7565],[.0705,.76],[.0705,.7737],[.0739,.7772],[.0739,.784],[.0774,.7875],[.0774,.7944],[.0808,.7978],[.0808,.8047],[.0877,.815],[.0877,.8219],[.0911,.8287],[.098,.8356],[.1014,.8459],[.1083,.8528],[.1152,.8666],[.1255,.8769],[.1255,.8803],[.1685,.9233],[.1719,.9233],[.1823,.9336],[.1857,.9336],[.2063,.9508],[.2235,.9577],[.2304,.9646],[.2442,.9715],[.251,.9715],[.2682,.9818],[.2751,.9818],[.2785,.9852],[.2854,.9852],[.2889,.9887],[.2957,.9887],[.3061,.9955],[.3164,.9955],[.3198,.999],[.3336,.999],[.337,1.0024],[.3473,1.0024],[.3508,1.0058],[.3645,1.0058],[.368,1.0093],[.3886,1.0093],[.392,1.0127],[.4298,1.0127]]]},\u018F:{w:1.0316,l:[[[.4591,1.0144],[.4608,1.0162],[.5365,1.0162],[.5399,1.0127],[.5708,1.0127],[.5743,1.0093],[.5949,1.0093],[.5983,1.0058],[.6121,1.0058],[.6155,1.0024],[.6293,1.0024],[.6431,.9955],[.6534,.9955],[.6568,.9921],[.6637,.9921],[.6671,.9887],[.6843,.9852],[.6946,.9783],[.7015,.9783],[.7634,.9474],[.7703,.9405],[.7737,.9405],[.7806,.9336],[.7944,.9268],[.8047,.9164],[.8081,.9164],[.8219,.9027],[.8253,.9027],[.8683,.8597],[.8683,.8563],[.882,.8425],[.882,.8391],[.8924,.8287],[.8924,.8253],[.9096,.8047],[.913,.7944],[.9199,.7875],[.9268,.7703],[.9336,.7634],[.9405,.7497],[.9405,.7428],[.9508,.7256],[.9508,.7187],[.9543,.7153],[.9577,.6981],[.9646,.6878],[.9646,.6774],[.968,.674],[.968,.6637],[.9715,.6602],[.9715,.6499],[.9749,.6465],[.9749,.6327],[.9783,.6293],[.9783,.6155],[.9818,.6121],[.9818,.5915],[.9852,.588],[.9852,.5536],[.9887,.5502],[.9887,.4505],[.9852,.447],[.9852,.4127],[.9818,.4092],[.9818,.3886],[.9783,.3851],[.9783,.3714],[.9749,.368],[.9749,.3508],[.968,.337],[.9646,.3129],[.9611,.3095],[.9611,.3026],[.9577,.2992],[.9543,.282],[.9474,.2717],[.9474,.2648],[.9199,.2098],[.913,.2029],[.9096,.1926],[.9027,.1857],[.8958,.1719],[.8649,.1376],[.8649,.1341],[.8322,.1014],[.8287,.1014],[.7978,.0739],[.7944,.0739],[.7772,.0602],[.7669,.0567],[.76,.0499],[.7118,.0258],[.705,.0258],[.6946,.0189],[.6878,.0189],[.6843,.0155],[.6774,.0155],[.6637,.0086],[.6534,.0086],[.6499,.0052],[.6259,.0017],[.6224,-.0017],[.6052,-.0017],[.6018,-.0052],[.5846,-.0052],[.5812,-.0086],[.5468,-.0086],[.5433,-.012],[.4677,-.012],[.4642,-.0086],[.4333,-.0086],[.4298,-.0052],[.4058,-.0052],[.4023,-.0017],[.3886,-.0017],[.3851,.0017],[.3748,.0017],[.3714,.0052],[.3473,.0086],[.3439,.012],[.337,.012],[.3336,.0155],[.3164,.0189],[.3061,.0258],[.2992,.0258],[.2889,.0327],[.282,.0327],[.2682,.0395],[.2613,.0464],[.2373,.0567],[.2304,.0636],[.2166,.0705],[.2063,.0808],[.2029,.0808],[.1891,.0946],[.1857,.0946],[.1427,.1376],[.1427,.141],[.1324,.1513],[.1324,.1547],[.1152,.1754],[.1118,.1857],[.1049,.1926],[.0808,.2407],[.0774,.2579],[.0671,.2785],[.0671,.2889],[.0636,.2923],[.0602,.3164],[.0567,.3198],[.0567,.337],[.0533,.3404],[.0533,.3645],[.0499,.368],[.0499,.5571],[.0516,.5588],[.705,.5588],[.7067,.5605],[.7067,.5708],[.7032,.5743],[.7032,.5915],[.6998,.5949],[.6998,.6087],[.6964,.6121],[.6964,.6224],[.6929,.6259],[.6929,.6327],[.6895,.6362],[.686,.6534],[.6757,.6706],[.6757,.6774],[.6688,.6843],[.6585,.705],[.6413,.7221],[.6413,.7256],[.6362,.7307],[.6327,.7307],[.6155,.7479],[.6052,.7514],[.5983,.7583],[.5915,.7617],[.5846,.7617],[.564,.772],[.5536,.772],[.5502,.7754],[.5365,.7754],[.533,.7789],[.4677,.7789],[.4642,.7754],[.4505,.7754],[.447,.772],[.4367,.772],[.4333,.7686],[.4161,.7651],[.3955,.7548],[.3886,.7479],[.3851,.7479],[.3525,.7153],[.3336,.6723],[.0619,.6723],[.0602,.674],[.0636,.6809],[.0636,.7015],[.0671,.705],[.0671,.7153],[.0705,.7187],[.0739,.7428],[.0843,.7634],[.0843,.7703],[.1049,.8116],[.1118,.8184],[.1221,.8391],[.1461,.8666],[.1461,.87],[.1788,.9027],[.1823,.9027],[.1994,.9199],[.2029,.9199],[.2132,.9302],[.2166,.9302],[.2442,.9508],[.2992,.9783],[.3061,.9783],[.3164,.9852],[.3232,.9852],[.3267,.9887],[.3336,.9887],[.3473,.9955],[.3576,.9955],[.3714,1.0024],[.3851,1.0024],[.3886,1.0058],[.4023,1.0058],[.4058,1.0093],[.4264,1.0093],[.4298,1.0127],[.4574,1.0127]],[[.3129,.3662],[.3112,.3645],[.3112,.3473],[.3146,.3439],[.3146,.3301],[.3353,.2889],[.3645,.2596],[.368,.2596],[.3748,.2528],[.3955,.2424],[.4023,.2424],[.4058,.239],[.4127,.239],[.4264,.2321],[.4367,.2321],[.4402,.2287],[.4608,.2287],[.4642,.2252],[.533,.2252],[.5365,.2287],[.5674,.2321],[.5777,.239],[.5846,.239],[.6121,.2528],[.6379,.2751],[.6517,.2889],[.6517,.2923],[.6688,.3129],[.6826,.3404],[.6826,.3473],[.6895,.3576],[.6878,.3662]]]},N:{w:1.0523,l:[[[.0636,1.0007],[.0653,1.0024],[.3576,1.0024],[.3628,.9972],[.3662,.9869],[.3731,.9801],[.3765,.9697],[.3834,.9629],[.3869,.9525],[.4006,.9354],[.4041,.925],[.4109,.9182],[.4144,.9078],[.4213,.901],[.4247,.8906],[.4316,.8838],[.4453,.8563],[.4591,.8391],[.4625,.8287],[.4694,.8219],[.4728,.8116],[.4797,.8047],[.4831,.7944],[.49,.7875],[.5038,.76],[.5175,.7428],[.521,.7325],[.5279,.7256],[.5313,.7153],[.5382,.7084],[.5416,.6981],[.5485,.6912],[.5622,.6637],[.576,.6465],[.5794,.6362],[.5863,.6293],[.5898,.619],[.5966,.6121],[.6035,.5949],[.6104,.588],[.6138,.5777],[.6207,.5708],[.6276,.5536],[.6345,.5468],[.6482,.5158],[.6551,.5089],[.6792,.4608],[.6792,.4539],[.6929,.4298],[.6929,.423],[.7032,.4058],[.7032,.3989],[.7101,.3886],[.7101,.3817],[.717,.3714],[.717,.3645],[.7239,.3542],[.7256,.3456],[.7273,.3473],[.7273,.3817],[.7239,.3851],[.7239,.4333],[.7204,.4367],[.7204,.4883],[.717,.4917],[.717,.5468],[.7135,.5502],[.7135,1.0007],[.7153,1.0024],[.9904,1.0024],[.9921,1.0007],[.9921,.0103],[.9904,.0017],[.6981,.0017],[.686,.0172],[.6723,.0447],[.6585,.0619],[.6551,.0722],[.6482,.0791],[.6448,.0894],[.6379,.0963],[.6241,.1238],[.6104,.141],[.6069,.1513],[.6001,.1582],[.5966,.1685],[.5898,.1754],[.576,.2029],[.5622,.2201],[.5588,.2304],[.5519,.2373],[.5485,.2476],[.5416,.2545],[.5279,.282],[.5141,.2992],[.5107,.3095],[.5038,.3164],[.5003,.3267],[.4935,.3336],[.49,.3439],[.4831,.3508],[.4797,.3611],[.4728,.368],[.4694,.3783],[.4625,.3851],[.4591,.3955],[.4522,.4023],[.4316,.4436],[.4247,.4505],[.3972,.5089],[.3903,.5158],[.38,.5365],[.38,.5433],[.3594,.5812],[.3594,.588],[.3456,.6121],[.3456,.619],[.3318,.6431],[.3301,.6517],[.3284,.6499],[.3284,.6121],[.3318,.6087],[.3318,.5605],[.3353,.5571],[.3353,.5055],[.3387,.5021],[.3387,.4402],[.3422,.4367],[.3422,.0034],[.3404,.0017],[.0653,.0017],[.0636,.0034]]]},\u00C7:{w:1.0316,l:[[[.4866,1.0144],[.4883,1.0162],[.5674,1.0162],[.5708,1.0127],[.6018,1.0127],[.6052,1.0093],[.6259,1.0093],[.6293,1.0058],[.6465,1.0058],[.6499,1.0024],[.6602,1.0024],[.6637,.999],[.6878,.9955],[.6912,.9921],[.6981,.9921],[.7015,.9887],[.7187,.9852],[.729,.9783],[.7359,.9783],[.7531,.968],[.76,.968],[.7737,.9611],[.7806,.9543],[.7909,.9508],[.7978,.9439],[.8081,.9405],[.8184,.9302],[.8322,.9233],[.8528,.9027],[.8563,.9027],[.8992,.8563],[.9061,.8425],[.9164,.8322],[.9302,.8047],[.9371,.7978],[.9371,.7909],[.9508,.7669],[.9508,.76],[.9577,.7497],[.9577,.7428],[.9646,.729],[.9646,.7187],[.968,.7153],[.968,.705],[.9715,.7015],[.9715,.6912],[.9749,.6878],[.9749,.674],[.9783,.6706],[.9783,.6499],[.9818,.6465],[.9818,.6396],[.9801,.6379],[.7084,.6379],[.7032,.6431],[.7032,.6568],[.6998,.6602],[.6998,.6706],[.6964,.674],[.6964,.6809],[.6826,.7084],[.6757,.7153],[.6757,.7187],[.6465,.7479],[.6431,.7479],[.6362,.7548],[.6087,.7686],[.6018,.7686],[.588,.7754],[.5708,.7754],[.5674,.7789],[.5021,.7789],[.4986,.7754],[.4883,.7754],[.4849,.772],[.4711,.772],[.4608,.7651],[.4539,.7651],[.4264,.7514],[.4161,.7411],[.4127,.7411],[.3765,.705],[.3731,.6946],[.3662,.6878],[.349,.6534],[.349,.6465],[.3456,.6431],[.3456,.6362],[.3422,.6327],[.3422,.6259],[.3353,.6121],[.3353,.5983],[.3318,.5949],[.3318,.5777],[.3284,.5743],[.3284,.5502],[.325,.5468],[.325,.4539],[.3284,.4505],[.3284,.4264],[.3318,.423],[.3318,.4058],[.3353,.4023],[.3353,.3886],[.3387,.3851],[.3387,.3783],[.3422,.3748],[.3422,.368],[.3456,.3645],[.349,.3473],[.3662,.3129],[.3731,.3061],[.38,.2923],[.4058,.2665],[.4092,.2665],[.4298,.2493],[.4505,.239],[.4574,.239],[.4711,.2321],[.4814,.2321],[.4849,.2287],[.4986,.2287],[.5021,.2252],[.564,.2252],[.5674,.2287],[.5846,.2287],[.588,.2321],[.6052,.2356],[.6155,.2424],[.6224,.2424],[.6362,.2528],[.6396,.2528],[.6499,.2631],[.6534,.2631],[.6723,.282],[.6723,.2854],[.686,.3026],[.6964,.3232],[.6964,.3301],[.6998,.3336],[.6998,.3404],[.7032,.3439],[.7032,.3542],[.7067,.3576],[.7084,.3662],[.9801,.3662],[.9818,.3645],[.9818,.3473],[.9783,.3439],[.9783,.3267],[.9749,.3232],[.9715,.2992],[.9646,.2854],[.9646,.2751],[.9577,.2648],[.9577,.2579],[.9508,.2476],[.9508,.2407],[.9405,.2201],[.9336,.2132],[.9268,.196],[.9199,.1891],[.913,.1754],[.9027,.1651],[.9027,.1616],[.8924,.1513],[.8924,.1479],[.8614,.1169],[.8597,.1118],[.8563,.1118],[.8322,.0877],[.8287,.0877],[.8236,.0825],[.8047,.0671],[.784,.0567],[.7772,.0499],[.7221,.0224],[.7153,.0224],[.7118,.0189],[.6946,.0155],[.6843,.0086],[.674,.0086],[.6706,.0052],[.6602,.0052],[.6568,.0017],[.6465,.0017],[.6431,-.0017],[.6293,-.0017],[.6259,-.0052],[.6018,-.0052],[.5983,-.0086],[.5674,-.0086],[.5657,-.0103],[.5657,-.0172],[.5622,-.0206],[.5622,-.0481],[.5588,-.0516],[.5605,-.0533],[.6087,-.0533],[.6121,-.0567],[.6224,-.0567],[.6259,-.0602],[.6327,-.0602],[.6534,-.0705],[.6826,-.0997],[.6895,-.1135],[.6895,-.1204],[.6964,-.1341],[.6964,-.1857],[.6929,-.1891],[.6929,-.1994],[.6895,-.2029],[.6895,-.2098],[.6826,-.2235],[.6671,-.2424],[.6637,-.2424],[.6534,-.2528],[.6396,-.2596],[.6327,-.2596],[.619,-.2665],[.6087,-.2665],[.6052,-.2699],[.588,-.2699],[.5846,-.2734],[.4264,-.2734],[.4247,-.2717],[.4247,-.1891],[.4264,-.1874],[.533,-.1874],[.5365,-.184],[.5468,-.184],[.5536,-.1805],[.5657,-.1685],[.5691,-.1616],[.5691,-.1341],[.5657,-.1272],[.5536,-.1152],[.5468,-.1152],[.5433,-.1118],[.5261,-.1118],[.5227,-.1083],[.4505,-.1083],[.4488,-.1066],[.4522,-.1032],[.4522,-.0894],[.4556,-.086],[.4556,-.0722],[.4591,-.0688],[.4591,-.055],[.4625,-.0516],[.4625,-.0378],[.466,-.0344],[.466,-.0206],[.4694,-.0172],[.4694,-.0103],[.4539,-.0086],[.4505,-.0052],[.4298,-.0052],[.4264,-.0017],[.4127,-.0017],[.4092,.0017],[.3989,.0017],[.3955,.0052],[.3851,.0052],[.3817,.0086],[.3714,.0086],[.368,.012],[.3611,.012],[.3576,.0155],[.3404,.0189],[.3232,.0292],[.3164,.0292],[.2751,.0499],[.2682,.0567],[.2579,.0602],[.251,.0671],[.2373,.0739],[.2098,.098],[.2063,.098],[.1599,.1444],[.1599,.1479],[.1461,.1616],[.1461,.1651],[.129,.1857],[.1186,.2063],[.1118,.2132],[.0877,.2613],[.0877,.2682],[.0808,.2785],[.0808,.2854],[.0774,.2889],[.0774,.2957],[.0739,.2992],[.0739,.3061],[.0671,.3198],[.0636,.3439],[.0602,.3473],[.0602,.3611],[.0567,.3645],[.0567,.3783],[.0533,.3817],[.0533,.4023],[.0499,.4058],[.0499,.4333],[.0464,.4367],[.0464,.564],[.0499,.5674],[.0499,.5983],[.0533,.6018],[.0533,.6224],[.0567,.6259],[.0567,.6396],[.0602,.6431],[.0602,.6568],[.0636,.6602],[.0636,.6706],[.0705,.6843],[.0705,.6946],[.0739,.6981],[.0774,.7153],[.0843,.7256],[.0843,.7325],[.0911,.7428],[.0911,.7497],[.1049,.7772],[.1118,.784],[.1152,.7944],[.1221,.8012],[.1324,.8219],[.1427,.8322],[.1427,.8356],[.153,.8459],[.153,.8494],[.1737,.87],[.1737,.8735],[.2201,.9164],[.2235,.9164],[.2338,.9268],[.2373,.9268],[.2648,.9474],[.2751,.9508],[.282,.9577],[.3095,.9715],[.3164,.9715],[.3336,.9818],[.3404,.9818],[.3439,.9852],[.3508,.9852],[.3542,.9887],[.3611,.9887],[.3645,.9921],[.3714,.9921],[.3851,.999],[.3955,.999],[.3989,1.0024],[.4127,1.0024],[.4161,1.0058],[.4264,1.0058],[.4298,1.0093],[.4505,1.0093],[.4539,1.0127],[.4849,1.0127]]]},A:{w:1.097,l:[[[.3525,1.0007],[.3542,1.0024],[.7221,1.0024],[.7273,.9972],[.7273,.9904],[.7307,.9869],[.7307,.9801],[.7342,.9766],[.7342,.9697],[.7376,.9663],[.7376,.9594],[.7411,.956],[.7411,.9491],[.7445,.9457],[.7445,.9388],[.7479,.9354],[.7479,.9285],[.7514,.925],[.7514,.9182],[.7548,.9147],[.7548,.9078],[.7583,.9044],[.7583,.8975],[.7617,.8941],[.7617,.8872],[.7651,.8838],[.7651,.8769],[.7686,.8735],[.7686,.8666],[.772,.8631],[.772,.8563],[.7754,.8528],[.7754,.8459],[.7789,.8425],[.7789,.8356],[.7823,.8322],[.7823,.8253],[.7858,.8219],[.7858,.815],[.7892,.8116],[.7892,.8047],[.7926,.8012],[.7926,.7944],[.7961,.7909],[.7961,.784],[.7995,.7806],[.803,.7634],[.8098,.7531],[.8098,.7462],[.8133,.7428],[.8133,.7359],[.8167,.7325],[.8167,.7256],[.8202,.7221],[.8202,.7153],[.8236,.7118],[.8236,.705],[.827,.7015],[.827,.6946],[.8305,.6912],[.8305,.6843],[.8339,.6809],[.8339,.674],[.8373,.6706],[.8373,.6637],[.8408,.6602],[.8408,.6534],[.8442,.6499],[.8442,.6431],[.8477,.6396],[.8477,.6327],[.8511,.6293],[.8511,.6224],[.8545,.619],[.8545,.6121],[.858,.6087],[.858,.6018],[.8614,.5983],[.8614,.5915],[.8649,.588],[.8649,.5812],[.8683,.5777],[.8683,.5708],[.8717,.5674],[.8717,.5605],[.8752,.5571],[.8752,.5502],[.8786,.5468],[.8786,.5399],[.882,.5365],[.882,.5296],[.8855,.5261],[.8855,.5193],[.8889,.5158],[.8889,.5089],[.8924,.5055],[.8924,.4986],[.8958,.4952],[.8958,.4883],[.8992,.4849],[.8992,.478],[.9027,.4746],[.9027,.4677],[.9061,.4642],[.9061,.4574],[.9096,.4539],[.9096,.447],[.913,.4436],[.913,.4367],[.9164,.4333],[.9164,.4264],[.9199,.423],[.9199,.4161],[.9233,.4127],[.9233,.4058],[.9268,.4023],[.9268,.3955],[.9302,.392],[.9336,.3748],[.9405,.3645],[.9405,.3576],[.9439,.3542],[.9439,.3473],[.9474,.3439],[.9474,.337],[.9508,.3336],[.9508,.3267],[.9543,.3232],[.9543,.3164],[.9577,.3129],[.9577,.3061],[.9611,.3026],[.9611,.2957],[.9646,.2923],[.9646,.2854],[.968,.282],[.968,.2751],[.9715,.2717],[.9715,.2648],[.9749,.2613],[.9749,.2545],[.9783,.251],[.9783,.2442],[.9818,.2407],[.9818,.2338],[.9852,.2304],[.9852,.2235],[.9887,.2201],[.9887,.2132],[.9921,.2098],[.9921,.2029],[.9955,.1994],[.9955,.1926],[.999,.1891],[.999,.1823],[1.0024,.1788],[1.0024,.1719],[1.0058,.1685],[1.0058,.1616],[1.0093,.1582],[1.0093,.1513],[1.0127,.1479],[1.0127,.141],[1.0162,.1376],[1.0162,.1307],[1.0196,.1272],[1.0196,.1204],[1.023,.1169],[1.023,.11],[1.0265,.1066],[1.0265,.0997],[1.0299,.0963],[1.0299,.0894],[1.0334,.086],[1.0334,.0791],[1.0368,.0757],[1.0368,.0688],[1.0402,.0653],[1.0402,.0585],[1.0437,.055],[1.0437,.0481],[1.0471,.0447],[1.0471,.0378],[1.0506,.0344],[1.0506,.0275],[1.054,.0241],[1.054,.0172],[1.0609,.0034],[1.0591,.0017],[.7531,.0017],[.7514,.0103],[.7479,.0138],[.7479,.0241],[.7445,.0275],[.7445,.0344],[.7376,.0481],[.7376,.0585],[.7342,.0619],[.7342,.0688],[.7273,.0825],[.7273,.0928],[.7239,.0963],[.7239,.1032],[.717,.1169],[.717,.1272],[.7135,.1307],[.7135,.1376],[.7067,.1513],[.7067,.1616],[.7032,.1651],[.7032,.1719],[.6998,.1754],[.6998,.1857],[.6946,.1943],[.3886,.1943],[.3869,.1857],[.3834,.1823],[.3834,.1754],[.38,.1719],[.38,.1616],[.3731,.1479],[.3731,.1376],[.3662,.1238],[.3662,.1135],[.3594,.0997],[.3594,.0894],[.3525,.0757],[.3525,.0653],[.3456,.0516],[.3456,.0413],[.3387,.0275],[.3387,.0172],[.3353,.0138],[.3353,.0069],[.3301,.0017],[.0309,.0017],[.0292,.0034],[.0327,.0103],[.0327,.0172],[.0361,.0206],[.0361,.0275],[.0395,.0309],[.0395,.0378],[.043,.0413],[.043,.0481],[.0464,.0516],[.0464,.0585],[.0499,.0619],[.0499,.0688],[.0533,.0722],[.0533,.0791],[.0567,.0825],[.0567,.0894],[.0602,.0928],[.0602,.0997],[.0636,.1032],[.0636,.11],[.0671,.1135],[.0671,.1238],[.0705,.1272],[.0705,.1341],[.0739,.1376],[.0739,.1444],[.0774,.1479],[.0774,.1547],[.0808,.1582],[.0808,.1651],[.0843,.1685],[.0843,.1754],[.0877,.1788],[.0877,.1857],[.0911,.1891],[.0911,.196],[.0946,.1994],[.0946,.2063],[.098,.2098],[.098,.2166],[.1014,.2201],[.1014,.227],[.1083,.2407],[.1083,.251],[.1118,.2545],[.1118,.2613],[.1152,.2648],[.1152,.2717],[.1186,.2751],[.1186,.282],[.1221,.2854],[.1221,.2923],[.1255,.2957],[.1255,.3026],[.129,.3061],[.129,.3129],[.1324,.3164],[.1324,.3232],[.1358,.3267],[.1358,.3336],[.1393,.337],[.1393,.3439],[.1427,.3473],[.1427,.3542],[.1496,.368],[.1496,.3783],[.153,.3817],[.153,.3886],[.1565,.392],[.1565,.3989],[.1599,.4023],[.1599,.4092],[.1633,.4127],[.1633,.4195],[.1668,.423],[.1668,.4298],[.1702,.4333],[.1702,.4402],[.1737,.4436],[.1737,.4505],[.1771,.4539],[.1771,.4608],[.1805,.4642],[.1805,.4711],[.1874,.4849],[.1874,.4952],[.1909,.4986],[.1909,.5055],[.1943,.5089],[.1943,.5158],[.1977,.5193],[.1977,.5261],[.2012,.5296],[.2012,.5365],[.2046,.5399],[.2046,.5468],[.208,.5502],[.208,.5571],[.2115,.5605],[.2115,.5674],[.2149,.5708],[.2149,.5777],[.2184,.5812],[.2184,.588],[.2218,.5915],[.2218,.5983],[.2287,.6121],[.2287,.6224],[.2321,.6259],[.2321,.6327],[.2356,.6362],[.2356,.6431],[.239,.6465],[.239,.6534],[.2424,.6568],[.2424,.6637],[.2459,.6671],[.2459,.674],[.2493,.6774],[.2493,.6843],[.2528,.6878],[.2528,.6946],[.2562,.6981],[.2562,.705],[.2596,.7084],[.2596,.7153],[.2631,.7187],[.2631,.7256],[.2699,.7393],[.2699,.7497],[.2734,.7531],[.2734,.76],[.2768,.7634],[.2768,.7703],[.2803,.7737],[.2803,.7806],[.2837,.784],[.2837,.7909],[.2871,.7944],[.2871,.8012],[.2906,.8047],[.2906,.8116],[.294,.815],[.294,.8219],[.2975,.8253],[.2975,.8322],[.3009,.8356],[.3009,.8425],[.3078,.8563],[.3078,.8666],[.3112,.87],[.3112,.8769],[.3146,.8803],[.3146,.8872],[.3181,.8906],[.3181,.8975],[.3215,.901],[.3215,.9078],[.325,.9113],[.325,.9182],[.3284,.9216],[.3284,.9285],[.3318,.9319],[.3318,.9388],[.3353,.9422],[.3353,.9491],[.3387,.9525],[.3387,.9594],[.3422,.9629],[.3422,.9697],[.3456,.9732],[.3456,.9801],[.349,.9835],[.349,.9938]],[[.5365,.7789],[.5347,.7703],[.5313,.7669],[.5313,.7531],[.5279,.7497],[.5244,.7187],[.521,.7153],[.521,.705],[.5175,.7015],[.5141,.6706],[.5107,.6671],[.5107,.6568],[.5072,.6534],[.5038,.6224],[.5003,.619],[.5003,.6087],[.4969,.6052],[.4969,.5915],[.4935,.588],[.4935,.5777],[.49,.5743],[.49,.564],[.4866,.5605],[.4866,.5502],[.4831,.5468],[.4831,.5365],[.4797,.533],[.4797,.5193],[.4728,.5055],[.4728,.4952],[.4694,.4917],[.4694,.4814],[.466,.478],[.466,.4677],[.4625,.4642],[.4591,.4402],[.4556,.4367],[.4556,.4298],[.4522,.4264],[.4522,.4161],[.4488,.4127],[.4488,.4058],[.4453,.3989],[.447,.3972],[.5433,.3972],[.6327,.3972],[.6345,.4023],[.631,.4058],[.631,.4161],[.6276,.4195],[.6276,.4264],[.6241,.4298],[.6241,.4402],[.6173,.4539],[.6173,.4642],[.6104,.478],[.6104,.4883],[.6035,.5021],[.6035,.5124],[.6001,.5158],[.6001,.5261],[.5966,.5296],[.5966,.5399],[.5932,.5433],[.5898,.5674],[.5829,.5812],[.5829,.5915],[.5794,.5949],[.5794,.6052],[.576,.6087],[.576,.619],[.5726,.6224],[.5726,.6327],[.5691,.6362],[.5691,.6465],[.5657,.6499],[.5657,.6602],[.5622,.6637],[.5622,.674],[.5588,.6774],[.5588,.6912],[.5554,.6946],[.5554,.705],[.5519,.7084],[.5519,.7187],[.5485,.7221],[.5485,.7325],[.545,.7359],[.545,.7497],[.5416,.7531],[.5416,.7634],[.5382,.7669]]]},T:{w:.9457,l:[[[.0361,1.0007],[.0378,1.0024],[.9044,1.0024],[.9061,1.0007],[.9061,.784],[.9044,.7823],[.6087,.7823],[.6069,.7806],[.6069,.3026],[.6069,.0034],[.6052,.0017],[.337,.0017],[.3353,.0034],[.3353,.7806],[.3336,.7823],[.0378,.7823],[.0361,.784]]]},M:{w:1.3102,l:[[[.0636,1.0007],[.0653,1.0024],[.4917,1.0024],[.4935,1.0007],[.4935,.9904],[.5003,.9766],[.5003,.9663],[.5072,.9525],[.5072,.9422],[.5141,.9285],[.5141,.9182],[.521,.9044],[.521,.8941],[.5279,.8803],[.5279,.87],[.5347,.8563],[.5347,.8459],[.5416,.8322],[.5416,.8219],[.5485,.8081],[.5485,.7978],[.5554,.784],[.5554,.7737],[.5622,.76],[.5622,.7497],[.5657,.7462],[.5657,.7393],[.5726,.7256],[.5726,.7153],[.5794,.7015],[.5829,.6774],[.5863,.674],[.5863,.6671],[.5898,.6637],[.5898,.6534],[.5932,.6499],[.5932,.6396],[.5966,.6362],[.5966,.6224],[.6001,.619],[.6001,.6087],[.6035,.6052],[.6035,.5949],[.6069,.5915],[.6069,.5777],[.6104,.5743],[.6104,.564],[.6138,.5605],[.6138,.5468],[.6173,.5433],[.6173,.5296],[.6207,.5261],[.6207,.5124],[.6241,.5089],[.6241,.4952],[.6276,.4917],[.6276,.478],[.631,.4746],[.631,.4608],[.6345,.4574],[.6345,.4436],[.6379,.4402],[.6379,.4264],[.6413,.423],[.6413,.4058],[.6448,.4023],[.6448,.3886],[.6482,.3851],[.6482,.3714],[.6517,.368],[.6517,.3508],[.6551,.3473],[.6568,.3318],[.6585,.3336],[.6585,.3508],[.662,.3542],[.662,.3714],[.6654,.3748],[.6654,.3886],[.6688,.392],[.6688,.4092],[.6723,.4127],[.6723,.4264],[.6757,.4298],[.6757,.4436],[.6792,.447],[.6792,.4608],[.6826,.4642],[.6826,.478],[.686,.4814],[.686,.4986],[.6895,.5021],[.6895,.5158],[.6929,.5193],[.6929,.5296],[.6964,.533],[.6964,.5468],[.6998,.5502],[.7032,.5812],[.7067,.5846],[.7067,.5949],[.7101,.5983],[.7101,.6121],[.7135,.6155],[.7135,.6259],[.717,.6293],[.717,.6396],[.7204,.6431],[.7204,.6534],[.7239,.6568],[.7239,.6671],[.7273,.6706],[.7307,.6946],[.7376,.7084],[.7376,.7187],[.7445,.7325],[.7445,.7428],[.7514,.7565],[.7514,.7669],[.7583,.7806],[.7583,.7909],[.7651,.8047],[.7651,.815],[.7686,.8184],[.7686,.8253],[.772,.8287],[.772,.8391],[.7789,.8528],[.7789,.8631],[.7858,.8769],[.7892,.901],[.7961,.9147],[.7961,.925],[.7995,.9285],[.7995,.9354],[.803,.9388],[.803,.9491],[.8098,.9629],[.8098,.9732],[.8167,.9869],[.8167,.9972],[.8219,1.0024],[1.2483,1.0024],[1.25,1.0007],[1.25,.0034],[1.2483,.0017],[.9766,.0017],[.9749,.0034],[.9749,.4814],[.9783,.4849],[.9783,.5983],[.9801,.6001],[.9818,.6018],[.9818,.7256],[.9852,.729],[.9852,.7806],[.9835,.7823],[.9818,.7806],[.9818,.7669],[.9783,.7634],[.9783,.7497],[.9749,.7462],[.9749,.7359],[.9715,.7325],[.9715,.7187],[.968,.7153],[.968,.705],[.9646,.7015],[.9646,.6912],[.9611,.6878],[.9611,.674],[.9577,.6706],[.9577,.6602],[.9543,.6568],[.9543,.6465],[.9508,.6431],[.9508,.6327],[.9474,.6293],[.9474,.619],[.9439,.6155],[.9439,.6018],[.9405,.5983],[.9405,.588],[.9371,.5846],[.9371,.5743],[.9336,.5708],[.9336,.5605],[.9302,.5571],[.9268,.533],[.9199,.5193],[.9199,.5089],[.9164,.5055],[.913,.4814],[.9061,.4677],[.9061,.4574],[.9027,.4539],[.9027,.4436],[.8992,.4402],[.8992,.4333],[.8958,.4298],[.8958,.4195],[.8889,.4058],[.8889,.3955],[.8855,.392],[.8855,.3851],[.8786,.3714],[.8786,.3611],[.8752,.3576],[.8752,.3508],[.8683,.337],[.8683,.3267],[.8649,.3232],[.8649,.3164],[.858,.3026],[.858,.2923],[.8545,.2889],[.8545,.282],[.8477,.2682],[.8477,.2579],[.8442,.2545],[.8442,.2476],[.8373,.2338],[.8373,.2235],[.8339,.2201],[.8339,.2132],[.827,.1994],[.827,.1891],[.8236,.1857],[.8236,.1788],[.8167,.1651],[.8167,.1547],[.8133,.1513],[.8133,.1444],[.8064,.1307],[.8064,.1204],[.803,.1169],[.803,.11],[.7961,.0963],[.7961,.086],[.7926,.0825],[.7926,.0757],[.7858,.0619],[.7858,.0516],[.7823,.0481],[.7823,.0413],[.7754,.0275],[.7754,.0172],[.772,.0138],[.772,.0069],[.7669,.0017],[.5433,.0017],[.5416,.0138],[.5382,.0172],[.5382,.0241],[.5347,.0275],[.5347,.0344],[.5279,.0481],[.5279,.0585],[.5244,.0619],[.5244,.0688],[.521,.0722],[.521,.0791],[.5141,.0928],[.5141,.1032],[.5107,.1066],[.5107,.1135],[.5038,.1272],[.5038,.1376],[.5003,.141],[.5003,.1479],[.4969,.1513],[.4969,.1582],[.49,.1719],[.49,.1823],[.4866,.1857],[.4866,.1926],[.4831,.196],[.4831,.2029],[.4763,.2166],[.4763,.227],[.4728,.2304],[.4728,.2373],[.466,.251],[.466,.2613],[.4625,.2648],[.4625,.2717],[.4591,.2751],[.4591,.282],[.4522,.2957],[.4522,.3061],[.4488,.3095],[.4488,.3164],[.4453,.3198],[.4453,.3267],[.4384,.3404],[.4384,.3508],[.435,.3542],[.435,.3611],[.4281,.3748],[.4281,.3851],[.4247,.3886],[.4247,.3955],[.4178,.4092],[.4178,.4195],[.4109,.4333],[.4109,.4436],[.4041,.4574],[.4041,.4677],[.4006,.4711],[.4006,.4814],[.3937,.4952],[.3903,.5193],[.3834,.533],[.3834,.5433],[.38,.5468],[.38,.5571],[.3765,.5605],[.3765,.5708],[.3731,.5743],[.3731,.5846],[.3697,.588],[.3697,.5983],[.3662,.6018],[.3662,.6121],[.3628,.6155],[.3628,.6259],[.3594,.6293],[.3594,.6396],[.3559,.6431],[.3559,.6534],[.3525,.6568],[.3525,.6671],[.349,.6706],[.349,.6809],[.3456,.6843],[.3456,.6946],[.3422,.6981],[.3422,.7084],[.3387,.7118],[.3387,.7256],[.3353,.729],[.3353,.7393],[.3318,.7428],[.3301,.7548],[.3284,.7531],[.3284,.6499],[.3318,.6465],[.3318,.5296],[.3353,.5261],[.3353,.0034],[.3336,.0017],[.0653,.0017],[.0636,.0034]]]},I:{w:.4092,l:[[[.0636,1.0007],[.0653,1.0024],[.3336,1.0024],[.3353,1.0007],[.3353,.0034],[.3336,.0017],[.0653,.0017],[.0636,.0034]]]},R:{w:.925,l:[[[.0636,1.0007],[.0653,1.0024],[.5365,1.0024],[.5399,.999],[.5674,.999],[.5708,.9955],[.588,.9955],[.5915,.9921],[.6052,.9921],[.6087,.9887],[.619,.9887],[.6327,.9818],[.6431,.9818],[.6465,.9783],[.6534,.9783],[.6637,.9715],[.6706,.9715],[.7118,.9508],[.7187,.9439],[.729,.9405],[.7393,.9302],[.7428,.9302],[.7565,.9164],[.76,.9164],[.7926,.8838],[.7926,.8803],[.8064,.8666],[.8064,.8631],[.8202,.8459],[.8408,.8047],[.8408,.7978],[.8511,.7772],[.8511,.7669],[.8545,.7634],[.858,.7393],[.8614,.7359],[.8614,.7153],[.8649,.7118],[.8649,.6155],[.8614,.6121],[.8614,.5915],[.858,.588],[.858,.5743],[.8545,.5708],[.8545,.5605],[.8511,.5571],[.8511,.5502],[.8477,.5468],[.8442,.5296],[.8236,.4883],[.8167,.4814],[.8098,.4677],[.7995,.4574],[.7995,.4539],[.76,.4144],[.7565,.4144],[.7462,.4041],[.7428,.4041],[.7256,.3903],[.6981,.3765],[.6964,.3714],[.7067,.3576],[.7204,.3267],[.7273,.3198],[.7411,.2889],[.7479,.282],[.7617,.251],[.7686,.2442],[.7823,.2132],[.7892,.2063],[.803,.1754],[.8098,.1685],[.8202,.1444],[.827,.1376],[.8408,.1066],[.8477,.0997],[.8614,.0688],[.8683,.0619],[.882,.0309],[.8889,.0241],[.8992,.0034],[.8975,.0017],[.7393,.0017],[.6052,.0017],[.6001,.0069],[.5554,.0963],[.5485,.1032],[.5279,.1479],[.521,.1547],[.4969,.2063],[.49,.2132],[.4694,.2579],[.4625,.2648],[.4419,.3095],[.435,.3164],[.4316,.3267],[.4264,.3318],[.337,.3318],[.3353,.3301],[.3353,.0034],[.3336,.0017],[.0653,.0017],[.0636,.0034]],[[.337,.7858],[.3353,.784],[.3353,.5433],[.337,.5416],[.4367,.5416],[.4402,.545],[.4746,.545],[.478,.5485],[.4917,.5485],[.4952,.5519],[.5055,.5519],[.5089,.5554],[.5158,.5554],[.5365,.5657],[.5468,.576],[.5502,.576],[.5554,.5812],[.5554,.5846],[.5726,.6052],[.5726,.6121],[.5794,.6259],[.5794,.6396],[.5829,.6431],[.5829,.6843],[.5794,.6878],[.5794,.7015],[.576,.705],[.576,.7118],[.5657,.7325],[.5399,.7583],[.5365,.7583],[.5296,.7651],[.5158,.772],[.4986,.7754],[.4952,.7789],[.4814,.7789],[.478,.7823],[.4539,.7823],[.4505,.7858]]]},E:{w:.8391,l:[[[.0636,1.0007],[.0653,1.0024],[.784,1.0024],[.7858,1.0007],[.7858,.784],[.784,.7823],[.337,.7823],[.3353,.7806],[.3353,.6155],[.337,.6138],[.7462,.6138],[.7479,.6121],[.7479,.4023],[.7462,.4006],[.3542,.4006],[.337,.4006],[.3353,.3989],[.3353,.2235],[.337,.2218],[.7806,.2218],[.7823,.2201],[.7823,.0034],[.7806,.0017],[.0653,.0017],[.0636,.0034]]]},V:{w:1.097,l:[[[.0292,1.0007],[.0309,1.0024],[.337,1.0024],[.3387,1.0007],[.3387,.9904],[.3422,.9869],[.3422,.9801],[.349,.9663],[.349,.956],[.3525,.9525],[.3525,.9457],[.3594,.9319],[.3594,.9216],[.3628,.9182],[.3628,.9113],[.3697,.8975],[.3697,.8872],[.3731,.8838],[.3731,.8769],[.38,.8631],[.38,.8528],[.3834,.8494],[.3834,.8425],[.3903,.8287],[.3903,.8184],[.3937,.815],[.3937,.8081],[.4006,.7944],[.4006,.784],[.4041,.7806],[.4041,.7737],[.4109,.76],[.4109,.7497],[.4144,.7462],[.4144,.7393],[.4213,.7256],[.4213,.7153],[.4247,.7118],[.4247,.705],[.4316,.6912],[.4316,.6809],[.435,.6774],[.435,.6706],[.4419,.6568],[.4419,.6465],[.4488,.6327],[.4488,.6224],[.4522,.619],[.4522,.6121],[.4591,.5983],[.4591,.588],[.466,.5743],[.4694,.5502],[.4728,.5468],[.4728,.5399],[.4763,.5365],[.4763,.5261],[.4831,.5124],[.4831,.5021],[.49,.4883],[.49,.478],[.4935,.4746],[.4935,.4642],[.4969,.4608],[.4969,.4505],[.5003,.447],[.5003,.4367],[.5038,.4333],[.5072,.4092],[.5141,.3955],[.5141,.3851],[.5175,.3817],[.5175,.3714],[.521,.368],[.521,.3576],[.5244,.3542],[.5244,.3404],[.5279,.337],[.5279,.3267],[.5313,.3232],[.5313,.3129],[.5347,.3095],[.5347,.2992],[.5382,.2957],[.5382,.282],[.5416,.2785],[.5416,.2682],[.545,.2648],[.5485,.2407],[.5536,.2356],[.5554,.251],[.5588,.2545],[.5588,.2648],[.5622,.2682],[.5622,.282],[.5657,.2854],[.5657,.2957],[.5691,.2992],[.5691,.3129],[.5726,.3164],[.5726,.3267],[.576,.3301],[.576,.3439],[.5794,.3473],[.5794,.3576],[.5829,.3611],[.5829,.3714],[.5863,.3748],[.5863,.3851],[.5898,.3886],[.5898,.4023],[.5932,.4058],[.5932,.4161],[.5966,.4195],[.5966,.4298],[.6001,.4333],[.6001,.4436],[.6035,.447],[.6035,.4574],[.6069,.4608],[.6069,.4711],[.6104,.4746],[.6104,.4849],[.6138,.4883],[.6173,.5124],[.6241,.5261],[.6241,.5365],[.6276,.5399],[.631,.564],[.6379,.5777],[.6413,.6018],[.6482,.6155],[.6482,.6259],[.6551,.6396],[.6551,.6499],[.662,.6637],[.662,.674],[.6688,.6878],[.6688,.6981],[.6757,.7118],[.6757,.7221],[.6826,.7359],[.6826,.7462],[.6895,.76],[.6895,.7703],[.6964,.784],[.6964,.7944],[.7032,.8081],[.7032,.8184],[.7101,.8322],[.7101,.8425],[.717,.8563],[.717,.8666],[.7239,.8803],[.7239,.8906],[.7307,.9044],[.7307,.9147],[.7376,.9285],[.7376,.9388],[.7445,.9525],[.7445,.9629],[.7514,.9766],[.7514,.9869],[.7548,.9904],[.7548,.9972],[.76,1.0024],[1.0591,1.0024],[1.0609,1.0007],[1.0574,.9972],[1.0574,.9869],[1.054,.9835],[1.054,.9766],[1.0506,.9732],[1.0506,.9663],[1.0471,.9629],[1.0471,.956],[1.0437,.9525],[1.0437,.9457],[1.0402,.9422],[1.0402,.9354],[1.0368,.9319],[1.0368,.925],[1.0334,.9216],[1.0334,.9147],[1.0299,.9113],[1.0299,.9044],[1.0265,.901],[1.0265,.8941],[1.023,.8906],[1.023,.8838],[1.0196,.8803],[1.0196,.8735],[1.0127,.8597],[1.0127,.8494],[1.0093,.8459],[1.0093,.8391],[1.0058,.8356],[1.0041,.827],[1.0024,.8184],[.999,.815],[.999,.8081],[.9955,.8047],[.9955,.7978],[.9921,.7944],[.9921,.7875],[.9887,.784],[.9887,.7772],[.9852,.7737],[.9852,.7669],[.9818,.7634],[.9818,.7565],[.9783,.7531],[.9783,.7462],[.9749,.7428],[.9749,.7359],[.9715,.7325],[.9715,.7221],[.968,.7187],[.968,.7118],[.9646,.7084],[.9646,.7015],[.9611,.6981],[.9611,.6912],[.9577,.6878],[.9577,.6809],[.9543,.6774],[.9543,.6706],[.9508,.6671],[.9508,.6602],[.9474,.6568],[.9474,.6499],[.9439,.6465],[.9439,.6396],[.9405,.6362],[.9405,.6293],[.9371,.6259],[.9371,.619],[.9336,.6155],[.9336,.6087],[.9268,.5949],[.9268,.5846],[.9233,.5812],[.9233,.5743],[.9199,.5708],[.9199,.564],[.9164,.5605],[.9164,.5536],[.913,.5502],[.913,.5433],[.9096,.5399],[.9096,.533],[.9061,.5296],[.9061,.5227],[.9027,.5193],[.9027,.5124],[.8992,.5089],[.8992,.5021],[.8958,.4986],[.8958,.4917],[.8924,.4883],[.8924,.4814],[.8889,.478],[.8889,.4711],[.882,.4574],[.882,.447],[.8786,.4436],[.8786,.4367],[.8752,.4333],[.8752,.4264],[.8717,.423],[.8717,.4161],[.8683,.4127],[.8683,.4058],[.8649,.4023],[.8649,.3955],[.8614,.392],[.8614,.3851],[.858,.3817],[.858,.3748],[.8545,.3714],[.8545,.3645],[.8511,.3611],[.8511,.3542],[.8477,.3508],[.8477,.3439],[.8442,.3404],[.8442,.3336],[.8373,.3198],[.8373,.3095],[.8339,.3061],[.8339,.2992],[.8305,.2957],[.8305,.2889],[.827,.2854],[.827,.2785],[.8236,.2751],[.8236,.2682],[.8202,.2648],[.8202,.2579],[.8167,.2545],[.8167,.2476],[.8133,.2442],[.8133,.2373],[.8098,.2338],[.8098,.227],[.8064,.2235],[.8064,.2166],[.803,.2132],[.803,.2063],[.7961,.1926],[.7961,.1823],[.7926,.1788],[.7926,.1719],[.7892,.1685],[.7892,.1616],[.7858,.1582],[.7858,.1513],[.7823,.1479],[.7823,.141],[.7789,.1376],[.7789,.1307],[.7754,.1272],[.7754,.1204],[.772,.1169],[.772,.11],[.7686,.1066],[.7686,.0997],[.7651,.0963],[.7651,.0894],[.7617,.086],[.7617,.0791],[.7583,.0757],[.7583,.0688],[.7514,.055],[.7514,.0447],[.7479,.0413],[.7479,.0344],[.7445,.0309],[.7445,.0241],[.7411,.0206],[.7376,.0034],[.7359,.0017],[.3645,.0017],[.3628,.0103],[.3594,.0138],[.3594,.0206],[.3559,.0241],[.3559,.0309],[.3525,.0344],[.3525,.0413],[.349,.0447],[.349,.0516],[.3456,.055],[.3456,.0619],[.3422,.0653],[.3422,.0722],[.3387,.0757],[.3387,.0825],[.3353,.086],[.3353,.0928],[.3318,.0963],[.3318,.1032],[.3284,.1066],[.3284,.1135],[.325,.1169],[.325,.1238],[.3215,.1272],[.3215,.1341],[.3181,.1376],[.3181,.1444],[.3146,.1479],[.3146,.1547],[.3112,.1582],[.3112,.1651],[.3078,.1685],[.3078,.1754],[.3043,.1788],[.3043,.1857],[.3009,.1891],[.3009,.196],[.2975,.1994],[.2975,.2063],[.294,.2098],[.294,.2166],[.2906,.2201],[.2906,.227],[.2871,.2304],[.2871,.2373],[.2837,.2407],[.2837,.2476],[.2803,.251],[.2803,.2579],[.2768,.2613],[.2768,.2682],[.2734,.2717],[.2734,.2785],[.2699,.282],[.2699,.2889],[.2665,.2923],[.2665,.2992],[.2631,.3026],[.2631,.3095],[.2596,.3129],[.2596,.3198],[.2562,.3232],[.2562,.3301],[.2528,.3336],[.2528,.3404],[.2493,.3439],[.2493,.3508],[.2459,.3542],[.2459,.3611],[.2424,.3645],[.2424,.3714],[.239,.3748],[.239,.3817],[.2356,.3851],[.2356,.392],[.2321,.3955],[.2321,.4023],[.2287,.4058],[.2287,.4127],[.2252,.4161],[.2252,.423],[.2218,.4264],[.2218,.4333],[.2184,.4367],[.2184,.4436],[.2149,.447],[.2149,.4539],[.2115,.4574],[.2115,.4642],[.2046,.4746],[.2046,.4814],[.2012,.4849],[.2012,.4917],[.1977,.4952],[.1977,.5021],[.1943,.5055],[.1943,.5124],[.1909,.5158],[.1909,.5227],[.1874,.5261],[.1874,.533],[.184,.5365],[.184,.5433],[.1805,.5468],[.1805,.5536],[.1771,.5571],[.1771,.564],[.1737,.5674],[.1737,.5743],[.1702,.5777],[.1702,.5846],[.1668,.588],[.1668,.5949],[.1633,.5983],[.1633,.6052],[.1599,.6087],[.1599,.6155],[.1565,.619],[.1565,.6259],[.153,.6293],[.153,.6362],[.1496,.6396],[.1496,.6465],[.1461,.6499],[.1461,.6568],[.1427,.6602],[.1427,.6671],[.1393,.6706],[.1393,.6774],[.1358,.6809],[.1358,.6878],[.1324,.6912],[.1324,.6981],[.129,.7015],[.129,.7084],[.1255,.7118],[.1255,.7187],[.1221,.7221],[.1221,.729],[.1186,.7325],[.1186,.7393],[.1152,.7428],[.1152,.7497],[.1118,.7531],[.1118,.76],[.1083,.7634],[.1083,.7703],[.1049,.7737],[.1049,.7806],[.1014,.784],[.1014,.7909],[.098,.7944],[.098,.8012],[.0946,.8047],[.0946,.8116],[.0911,.815],[.0911,.8219],[.0877,.8253],[.0877,.8322],[.0843,.8356],[.0843,.8425],[.0808,.8459],[.0808,.8528],[.0774,.8563],[.0774,.8631],[.0739,.8666],[.0739,.8735],[.0705,.8769],[.0705,.8838],[.0671,.8872],[.0671,.8941],[.0636,.8975],[.0636,.9044],[.0602,.9078],[.0602,.9147],[.0567,.9182],[.0567,.925],[.0533,.9285],[.0533,.9354],[.0499,.9388],[.0499,.9457],[.0464,.9491],[.0464,.956],[.043,.9594],[.0395,.9766],[.0327,.9869],[.0327,.9938]]]},\u015E:{w:.925,l:[[[.4316,1.0144],[.4333,1.0162],[.5089,1.0162],[.5124,1.0127],[.5433,1.0127],[.5468,1.0093],[.5674,1.0093],[.5708,1.0058],[.5846,1.0058],[.588,1.0024],[.6018,1.0024],[.6052,.999],[.6155,.999],[.619,.9955],[.6259,.9955],[.6293,.9921],[.6362,.9921],[.6396,.9887],[.6568,.9852],[.674,.9749],[.6809,.9749],[.6946,.968],[.7015,.9611],[.7187,.9543],[.7393,.9371],[.7428,.9371],[.7531,.9268],[.7565,.9268],[.7926,.8906],[.7926,.8872],[.803,.8769],[.803,.8735],[.8133,.8631],[.8167,.8528],[.8236,.8459],[.8373,.8184],[.8373,.8116],[.8442,.8012],[.8442,.7944],[.8511,.7806],[.8511,.7703],[.8545,.7669],[.8545,.7531],[.858,.7497],[.858,.729],[.8614,.7256],[.8614,.6912],[.8597,.6895],[.6018,.6895],[.6001,.6912],[.6001,.7084],[.5966,.7118],[.5932,.729],[.5863,.7428],[.576,.7531],[.576,.7565],[.5674,.7651],[.564,.7651],[.5468,.7789],[.5399,.7789],[.5296,.7858],[.5193,.7858],[.5158,.7892],[.5021,.7892],[.4986,.7926],[.4367,.7926],[.4333,.7892],[.4161,.7892],[.4127,.7858],[.4023,.7858],[.392,.7789],[.3851,.7789],[.3783,.772],[.3748,.772],[.3559,.7531],[.349,.7393],[.349,.729],[.3456,.7256],[.3456,.705],[.349,.7015],[.3525,.6843],[.3594,.6774],[.3594,.674],[.3714,.662],[.3748,.662],[.3817,.6551],[.3851,.6551],[.3989,.6448],[.4058,.6448],[.4161,.6379],[.423,.6379],[.4264,.6345],[.4333,.6345],[.447,.6276],[.4574,.6276],[.4608,.6241],[.4711,.6241],[.4746,.6207],[.4883,.6207],[.4917,.6173],[.5055,.6173],[.5089,.6138],[.5193,.6138],[.5227,.6104],[.5365,.6104],[.5399,.6069],[.5536,.6069],[.5571,.6035],[.5674,.6035],[.5708,.6001],[.5812,.6001],[.5846,.5966],[.5983,.5966],[.6121,.5898],[.6224,.5898],[.6259,.5863],[.6327,.5863],[.6362,.5829],[.6431,.5829],[.6465,.5794],[.6637,.576],[.674,.5691],[.6809,.5691],[.7359,.5416],[.7428,.5347],[.7462,.5347],[.7531,.5279],[.7669,.521],[.7772,.5107],[.7806,.5107],[.8167,.4746],[.8167,.4711],[.8373,.447],[.8545,.4127],[.8545,.4058],[.8614,.3955],[.8614,.3851],[.8649,.3817],[.8649,.3748],[.8683,.3714],[.8683,.3576],[.8717,.3542],[.8717,.3336],[.8752,.3301],[.8752,.2613],[.8717,.2579],[.8717,.2373],[.8683,.2338],[.8683,.2201],[.8649,.2166],[.8649,.2063],[.8614,.2029],[.858,.1857],[.8373,.1444],[.8305,.1376],[.8236,.1238],[.8064,.1066],[.8064,.1032],[.7669,.0671],[.7634,.0671],[.7462,.0533],[.7359,.0499],[.729,.043],[.7084,.0327],[.7015,.0327],[.6912,.0258],[.6843,.0258],[.6809,.0224],[.674,.0224],[.6706,.0189],[.6637,.0189],[.6602,.0155],[.6534,.0155],[.6396,.0086],[.6293,.0086],[.6259,.0052],[.6121,.0052],[.6087,.0017],[.5949,.0017],[.5915,-.0017],[.5708,-.0017],[.5674,-.0052],[.5433,-.0052],[.5399,-.0086],[.5055,-.0086],[.5038,-.0103],[.5003,-.0172],[.5003,-.0413],[.4969,-.0447],[.4986,-.0602],[.5021,-.0567],[.5433,-.0567],[.5468,-.0602],[.5571,-.0602],[.5605,-.0636],[.5674,-.0636],[.5708,-.0671],[.5777,-.0671],[.5846,-.0705],[.5915,-.0774],[.5949,-.0774],[.6173,-.0997],[.6276,-.1204],[.6276,-.1272],[.631,-.1307],[.631,-.1444],[.6345,-.1479],[.6345,-.1823],[.631,-.1857],[.631,-.1994],[.6276,-.2029],[.6276,-.2098],[.6173,-.2304],[.5949,-.2528],[.5915,-.2528],[.5846,-.2596],[.5777,-.2631],[.5708,-.2631],[.5674,-.2665],[.5605,-.2665],[.5571,-.2699],[.5502,-.2699],[.5468,-.2734],[.5296,-.2734],[.5261,-.2768],[.4917,-.2768],[.4883,-.2803],[.3989,-.2803],[.3645,-.2803],[.3628,-.2785],[.3628,-.1926],[.3645,-.1909],[.4746,-.1909],[.478,-.1874],[.4849,-.1874],[.4917,-.184],[.5038,-.1719],[.5038,-.1651],[.5072,-.1616],[.5072,-.141],[.5003,-.1272],[.4952,-.1221],[.4883,-.1186],[.4814,-.1186],[.478,-.1152],[.3886,-.1152],[.3869,-.1066],[.3903,-.1032],[.3903,-.086],[.3937,-.0825],[.3937,-.0688],[.3972,-.0653],[.3972,-.0516],[.4006,-.0481],[.4006,-.0344],[.4041,-.0309],[.4041,-.0172],[.4075,-.0138],[.4058,-.0086],[.3989,-.0086],[.3955,-.0052],[.368,-.0052],[.3645,-.0017],[.3473,-.0017],[.3439,.0017],[.3267,.0017],[.3232,.0052],[.3129,.0052],[.3095,.0086],[.2854,.012],[.282,.0155],[.2751,.0155],[.2717,.0189],[.2545,.0224],[.2442,.0292],[.2373,.0292],[.1891,.0533],[.1823,.0602],[.1685,.0671],[.1582,.0774],[.1547,.0774],[.1049,.1272],[.1049,.1307],[.0877,.1513],[.0843,.1616],[.0774,.1685],[.0671,.1891],[.0671,.196],[.0602,.2063],[.0567,.2235],[.0533,.227],[.0533,.2373],[.0499,.2407],[.0499,.251],[.0464,.2545],[.0464,.2682],[.043,.2717],[.043,.2889],[.0395,.2923],[.0395,.3336],[.0361,.337],[.0361,.3508],[.0378,.3525],[.2923,.3525],[.2975,.3473],[.2975,.3267],[.3009,.3232],[.3009,.3129],[.3043,.3095],[.3043,.3026],[.3181,.2751],[.3284,.2648],[.3284,.2613],[.3611,.2356],[.3817,.2252],[.3886,.2252],[.392,.2218],[.4023,.2218],[.4058,.2184],[.4161,.2184],[.4195,.2149],[.4505,.2149],[.4539,.2115],[.4814,.2115],[.4849,.2149],[.5124,.2149],[.5158,.2184],[.5261,.2184],[.5296,.2218],[.5365,.2218],[.5399,.2252],[.5468,.2252],[.5605,.2321],[.5708,.2424],[.5743,.2424],[.5898,.2613],[.5966,.2751],[.5966,.2923],[.6001,.2957],[.5966,.3026],[.5966,.3164],[.5898,.3301],[.564,.3559],[.5365,.3697],[.5296,.3697],[.5193,.3765],[.5124,.3765],[.4986,.3834],[.4883,.3834],[.4849,.3869],[.4746,.3869],[.4711,.3903],[.4574,.3903],[.4539,.3937],[.4436,.3937],[.4402,.3972],[.4264,.3972],[.423,.4006],[.4092,.4006],[.4058,.4041],[.3955,.4041],[.392,.4075],[.3611,.4109],[.3576,.4144],[.3473,.4144],[.3439,.4178],[.3336,.4178],[.3301,.4213],[.3164,.4213],[.3129,.4247],[.3061,.4247],[.2923,.4316],[.282,.4316],[.2613,.4419],[.2545,.4419],[.2442,.4488],[.2373,.4488],[.196,.4694],[.1891,.4763],[.1857,.4763],[.1788,.4831],[.1651,.49],[.1547,.5003],[.1513,.5003],[.1118,.5399],[.1118,.5433],[.0946,.564],[.0808,.5915],[.0808,.5983],[.0774,.6018],[.0774,.6087],[.0705,.6224],[.0705,.6327],[.0671,.6362],[.0671,.6568],[.0636,.6602],[.0636,.7359],[.0671,.7393],[.0671,.7565],[.0705,.76],[.0705,.7737],[.0739,.7772],[.0739,.784],[.0774,.7875],[.0774,.7944],[.0808,.7978],[.0808,.8047],[.0877,.815],[.0877,.8219],[.0911,.8287],[.098,.8356],[.1014,.8459],[.1083,.8528],[.1152,.8666],[.1255,.8769],[.1255,.8803],[.1685,.9233],[.1719,.9233],[.1823,.9336],[.1857,.9336],[.2063,.9508],[.2235,.9577],[.2304,.9646],[.2442,.9715],[.251,.9715],[.2682,.9818],[.2751,.9818],[.2785,.9852],[.2854,.9852],[.2889,.9887],[.2957,.9887],[.3061,.9955],[.3164,.9955],[.3198,.999],[.3336,.999],[.337,1.0024],[.3473,1.0024],[.3508,1.0058],[.3645,1.0058],[.368,1.0093],[.3886,1.0093],[.392,1.0127],[.4298,1.0127]]]},F:{w:.7944,l:[[[.0636,1.0007],[.0653,1.0024],[.7634,1.0024],[.7651,1.0007],[.7651,.784],[.7634,.7823],[.337,.7823],[.3353,.7806],[.3353,.5605],[.337,.5588],[.7221,.5588],[.7239,.5571],[.7239,.4333],[.7239,.3473],[.7221,.3456],[.337,.3456],[.3353,.3439],[.3353,.0034],[.3336,.0017],[.0653,.0017],[.0636,.0034]]]},\u0130:{w:.4092,l:[[[.1737,1.3239],[.1754,1.3257],[.2235,1.3257],[.227,1.3222],[.251,1.3188],[.2717,1.3085],[.282,1.2981],[.2854,1.2981],[.3112,1.2724],[.3146,1.262],[.325,1.2483],[.325,1.2414],[.3318,1.2276],[.3318,1.1795],[.3284,1.1761],[.325,1.1589],[.3146,1.1382],[.2975,1.121],[.2975,1.1176],[.2923,1.1124],[.2889,1.1124],[.2682,1.0953],[.2545,1.0884],[.2476,1.0884],[.2442,1.0849],[.2338,1.0849],[.2304,1.0815],[.2235,1.0815],[.2098,1.0815],[.2063,1.0781],[.1926,1.0781],[.1891,1.0815],[.1685,1.0815],[.1651,1.0849],[.1547,1.0849],[.1272,1.0987],[.1204,1.1056],[.1169,1.1056],[.0877,1.1348],[.0877,1.1382],[.0808,1.1451],[.0739,1.1589],[.0739,1.1657],[.0705,1.1692],[.0705,1.1795],[.0671,1.1829],[.0671,1.2208],[.0705,1.2242],[.0705,1.2345],[.0911,1.2758],[.1238,1.305],[.1513,1.3188]],[[.0636,1.0007],[.0653,1.0024],[.3336,1.0024],[.3353,1.0007],[.3353,.0034],[.3336,.0017],[.0653,.0017],[.0636,.0034]]]},L:{w:.7737,l:[[[.0636,1.0007],[.0653,1.0024],[.3336,1.0024],[.3353,1.0007],[.3353,.2235],[.337,.2218],[.7359,.2218],[.7376,.2201],[.7376,.0034],[.7359,.0017],[.0653,.0017],[.0636,.0034]]]},"/":{w:.5605,l:[[[.3284,1.0488],[.3301,1.0506],[.5536,1.0506],[.5554,1.0385],[.5519,1.0351],[.5519,1.0248],[.545,1.011],[.545,1.0007],[.5416,.9972],[.5382,.9732],[.5347,.9697],[.5347,.9629],[.5313,.9594],[.5313,.9491],[.5279,.9457],[.5279,.9354],[.521,.9216],[.521,.9113],[.5175,.9078],[.5141,.8838],[.5107,.8803],[.5107,.8735],[.5072,.87],[.5072,.8597],[.5038,.8563],[.5038,.8459],[.4969,.8322],[.4969,.8219],[.4935,.8184],[.49,.7944],[.4866,.7909],[.4866,.784],[.4831,.7806],[.4831,.7703],[.4797,.7669],[.4797,.7565],[.4728,.7428],[.4728,.7325],[.4694,.729],[.466,.705],[.4625,.7015],[.4625,.6946],[.4591,.6912],[.4591,.6809],[.4556,.6774],[.4556,.6671],[.4488,.6534],[.4488,.6431],[.4453,.6396],[.4419,.6155],[.435,.6018],[.435,.5915],[.4316,.588],[.4281,.564],[.4247,.5605],[.4247,.5536],[.4213,.5502],[.4213,.5399],[.4178,.5365],[.4178,.5261],[.4109,.5124],[.4109,.5021],[.4075,.4986],[.4041,.4746],[.3972,.4608],[.3972,.4505],[.3937,.447],[.3937,.4367],[.3869,.423],[.3869,.4127],[.3834,.4092],[.38,.3851],[.3731,.3714],[.3731,.3611],[.3697,.3576],[.3697,.3473],[.3628,.3336],[.3628,.3232],[.3594,.3198],[.3559,.2957],[.349,.282],[.349,.2717],[.3456,.2682],[.3456,.2579],[.3387,.2442],[.3387,.2338],[.3353,.2304],[.3318,.2063],[.325,.1926],[.3215,.1685],[.3146,.1547],[.3146,.1444],[.3112,.141],[.3078,.1169],[.3009,.1032],[.2975,.0791],[.2906,.0653],[.2906,.055],[.2871,.0516],[.2837,.0275],[.2768,.0138],[.2734,-.0103],[.2665,-.0241],[.2665,-.0344],[.2631,-.0378],[.2596,-.0619],[.2528,-.0757],[.2493,-.0997],[.2424,-.1135],[.2424,-.1238],[.239,-.1272],[.239,-.1376],[.2356,-.141],[.2338,-.1496],[.0069,-.1496],[.0052,-.1479],[.0086,-.1444],[.0086,-.1341],[.0155,-.1204],[.0189,-.0963],[.0258,-.0825],[.0258,-.0722],[.0292,-.0688],[.0327,-.0447],[.0361,-.0413],[.0361,-.0344],[.0395,-.0309],[.0395,-.0206],[.043,-.0172],[.043,-.0069],[.0499,.0069],[.0499,.0172],[.0533,.0206],[.0567,.0447],[.0602,.0481],[.0602,.055],[.0636,.0585],[.0636,.0688],[.0671,.0722],[.0671,.0825],[.0739,.0963],[.0739,.1066],[.0774,.11],[.0808,.1341],[.0877,.1479],[.0877,.1582],[.0911,.1616],[.0946,.1857],[.098,.1891],[.098,.196],[.1014,.1994],[.1014,.2098],[.1049,.2132],[.1049,.2235],[.1118,.2373],[.1118,.2476],[.1152,.251],[.1186,.2751],[.1221,.2785],[.1221,.2854],[.1255,.2889],[.1255,.2992],[.129,.3026],[.129,.3129],[.1358,.3267],[.1358,.337],[.1393,.3404],[.1427,.3645],[.1461,.368],[.1461,.3748],[.1496,.3783],[.1496,.3886],[.153,.392],[.153,.4023],[.1599,.4161],[.1599,.4264],[.1633,.4298],[.1668,.4539],[.1702,.4574],[.1702,.4642],[.1737,.4677],[.1737,.478],[.1771,.4814],[.1771,.4917],[.184,.5055],[.184,.5158],[.1874,.5193],[.1909,.5433],[.1943,.5468],[.1943,.5536],[.1977,.5571],[.1977,.5674],[.2012,.5708],[.2012,.5812],[.208,.5949],[.208,.6052],[.2115,.6087],[.2149,.6327],[.2218,.6465],[.2252,.6706],[.2321,.6843],[.2321,.6946],[.2356,.6981],[.239,.7221],[.2459,.7359],[.2493,.76],[.2562,.7737],[.2562,.784],[.2596,.7875],[.2631,.8116],[.2699,.8253],[.2734,.8494],[.2803,.8631],[.2803,.8735],[.2837,.8769],[.2871,.901],[.294,.9147],[.294,.925],[.2975,.9285],[.3009,.9525],[.3078,.9663],[.3078,.9766],[.3112,.9801],[.3112,.9904],[.3181,1.0041],[.3181,1.0144],[.3215,1.0179],[.3215,1.0282],[.325,1.0316],[.325,1.042]]]}};var co=new P;function ai(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;co.copy(e),co[n]=0,co.normalize();let c=.5*a/(a+o),u=1-co.angleTo(i)/l;return Math.sign(co[t])===1?u*c:o/(a+o)+c+c*(1-u)}var rc=class extends ei{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,l=new P,c=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new P,x=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(o.fromArray(u,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=c.x*Math.sign(o.x)+l.x*r,u[m+1]=c.y*Math.sign(o.y)+l.y*r,u[m+2]=c.z*Math.sign(o.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=ai(g,l,"z","y",r,n),d[p+1]=1-ai(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-ai(g,l,"z","y",r,n),d[p+1]=1-ai(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-ai(g,l,"x","z",r,e),d[p+1]=ai(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-ai(g,l,"x","z",r,e),d[p+1]=1-ai(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-ai(g,l,"x","y",r,e),d[p+1]=1-ai(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=ai(g,l,"x","y",r,e),d[p+1]=1-ai(g,l,"y","x",r,t);break}}};function sp(i,e=512){let t=new Float32Array(e*e),n={asfalt:1,beton:2,xalca:3,divar:4,kerpic:5,metal:6}[i],s=(u,h,d)=>{let f=Math.sin(u*127.1+h*311.7+d*74.7+n*19.3)*43758.5453;return f-Math.floor(f)},r=(u,h,d,f)=>{let g=u*d,x=h*d,m=Math.floor(g),p=Math.floor(x),M=D=>(D%d+d)%d,S=g-m,v=x-p,U=S*S*(3-2*S),I=v*v*(3-2*v);return(s(M(m),M(p),f)*(1-U)+s(M(m+1),M(p),f)*U)*(1-I)+(s(M(m),M(p+1),f)*(1-U)+s(M(m+1),M(p+1),f)*U)*I};for(let u=0;u<e;u++)for(let h=0;h<e;h++){let d=h/e,f=u/e,g=0;if(i==="asfalt")g=r(d,f,128,1)*.5+r(d,f,256,2)*.5+r(d,f,8,3)*.3;else if(i==="xalca")g=r(d,f,256,1)*.7+r(d,f,128,2)*.3;else if(i==="metal")g=r(d,f,4,1)*.2+s(0,u,5)*.25;else if(i==="kerpic"){let x=Math.floor(f*16),m=(d*6+x%2*.5)%1,p=f*16%1,M=Math.min(m*3.4,(1-m)*3.4,p*1.2,(1-p)*1.2);g=Math.min(1,M*9)*(.75+s(Math.floor(d*6+x%2*.5)%6,x,9)*.25)+r(d,f,128,1)*.22}else g=r(d,f,6,1)*.5+r(d,f,24,2)*.3+r(d,f,128,3)*(i==="beton"?.3:.12);t[u*e+h]=g}let a={asfalt:5,xalca:3,metal:.6,kerpic:7,beton:3,divar:1.4}[i],o=new Uint8Array(e*e*4),l=new Uint8Array(e*e*4);for(let u=0;u<e;u++)for(let h=0;h<e;h++){let d=u*e+h,f=(t[u*e+(h+1)%e]-t[u*e+(h+e-1)%e])*a,g=(t[(u+1)%e*e+h]-t[(u+e-1)%e*e+h])*a,x=Math.hypot(f,g,1),m=Math.max(0,Math.min(255,i==="divar"||i==="beton"?205+t[d]*30:150+t[d]*90));o.set([127.5-f/x*127,127.5-g/x*127,127.5+127/x,255],d*4),l.set([m,m,m,255],d*4)}let c=(u,h)=>{let d=new Yr(u,e,e);return d.wrapS=d.wrapT=pi,d.generateMipmaps=!0,d.minFilter=On,d.magFilter=fn,d.anisotropy=8,h&&(d.colorSpace=Ot),d.needsUpdate=!0,d};return{normalMap:c(o),map:c(l,!0),roughnessMap:c(l)}}var at=(i,e=0,t=0,n=0,s=0,r=0,a=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),a&&i.rotateZ(a),i.translate(e,t,n),i),Dt=(i,e,t,n=.02,s=3)=>new rc(i,e,t,s,Math.min(n,i/2-.001,e/2-.001,t/2-.001)),bh=(i,e,t,n=20)=>new Ms(i,e,t,n),Qi=i=>i.setAttribute("color",new dt(new Float32Array(i.attributes.position.count*3).fill(1),3)),Hn=i=>Qi(Yf(i.map(e=>{let t=e.index?e.toNonIndexed():e;for(let n of Object.keys(t.attributes))["position","normal","uv"].includes(n)||t.deleteAttribute(n);return t})));function rp(){return[["plastik",Hn([at(Dt(.735,.435,.028,.008),0,1.15,-.006),at(Dt(.3,.2,.04,.02),0,1.13,-.03),at(Dt(.05,.32,.03,.01),0,.92,-.06),at(Dt(.26,.012,.19,.005),0,.763,-.02)])]]}function ap(){let i=[];for(let e=0;e<5;e++)for(let t=0;t<15;t++){if(e===4&&t>3&&t<9){t===4&&i.push(at(Dt(.108,.011,.0165,.003,1),-.147+6*.021,.775,.195));continue}i.push(at(Dt(.0185,.011,.0175,.003,1),-.147+t*.021,.775,.111+e*.021))}return[["plastik",Hn([at(Dt(.345,.016,.13,.006),0,.764,.153),at(new Qa(.05,24,14).scale(.62,.55,1.1),.32,.76,.17),at(Dt(.18,.47,.46,.012),.495,.27,-.04)])],["duyme",Hn(i)],["xalca",Qi(at(Dt(.82,.004,.32,.002,1),.08,.757,.16))],["isiqli",Hn([at(Dt(.35,.004,.135,.002,1),0,.757,.153),at(new xi(.05,.005,8,32),.495,.39,.192),at(new xi(.05,.005,8,32),.495,.26,.192),at(new xi(.05,.005,8,32),.495,.13,.192),at(Dt(.006,.004,.05,.001,1),.32,.787,.16)])]]}function op(){return[["qizil",Hn([at(new xi(.3,.085,22,60),0,.5,0),at(bh(.07,.07,.95,28),0,-.27,0),at(new xi(.085,.035,12,30),0,.13,0,Math.PI/2),at(Dt(.26,.1,.1,.02),.15,-.66,0),at(Dt(.2,.09,.1,.02),.12,-.47,0),at(Dt(.09,.17,.1,.02),.25,-.6,0)])],["isiqli",at(new xi(.3,.016,10,60),0,.5,.083)]]}function ac(){return[["plastik",Hn([at(Dt(.15,.032,.075,.015,4)),...[-1,1].flatMap(i=>[at(new Il(.021,.055,6,14),i*.068,-.012,.035,Math.PI/2-.35,i*.22),at(bh(.012,.012,.02),i*.03,.02,.018),at(new Qa(.0135,14,8).scale(1,.45,1),i*.03,.03,.018)])])],["isiqli",Hn([at(Dt(.05,.004,.02,.001,1),0,.0165,-.016)])]]}function lp(){let i=[],e=[];i.push(at(Dt(2.9,.2,.98,.05,4),0,.17,.02));for(let t of[-1,1])i.push(at(Dt(.24,.56,1,.08,5),t*1.36,.36,.02));i.push(at(Dt(2.9,.62,.24,.09,5),0,.58,.43,.1));for(let t of[-1,0,1])i.push(at(Dt(.79,.19,.74,.07,5),t*.8,.355,-.1)),i.push(at(Dt(.79,.44,.2,.085,5),t*.8,.66,.27,.16));for(let t of[-1,1])e.push(at(Dt(.4,.4,.13,.06,5),t*1,.62,.1,.3,0,t*.16));return[["parca",Hn(i)],["vurgu",Hn(e)],["xrom",Hn([-1,1].flatMap(t=>[-1,1].map(n=>at(bh(.022,.016,.1),t*1.3,.04,n*.38))))]]}function cp(){return[["ag",Hn([at(Dt(.09,.38,.25,.03,5),0,.21,0),at(Dt(.012,.4,.27,.006,2),.052,.215,0),at(Dt(.012,.4,.27,.006,2),-.052,.215,0)])],["plastik",at(Dt(.16,.02,.16,.008),0,.01,0)],["isiqli",Hn([at(Dt(.004,.34,.006,.001,1),.038,.215,-.13),at(Dt(.004,.34,.006,.001,1),-.038,.215,-.13)])]].map(([i,e])=>[i,i==="ag"||i==="isiqli"?e:Qi(e)])}function Sh(i,e,t,n,s=0){let r=0,a=[],o=[],l=[...i].reduce((c,u)=>c+(e[u].w-.045)*t,0);for(let c of i){let u=p=>p.reduce((M,S,v)=>{let U=p[(v+1)%p.length];return M+S[0]*U[1]-U[0]*S[1]},0)/2,h=[...e[c].l].sort((p,M)=>Math.abs(u(M))-Math.abs(u(p))),d=p=>p.map(M=>new ee((M[0]+M[1]*s)*t,M[1]*t)),f=Math.sign(u(h[0])),g=h.filter(p=>Math.sign(u(p))===f).map(p=>new Qr(d(p)));g[0].holes=h.filter(p=>Math.sign(u(p))!==f).map(p=>new Ks(d(p)));let x=new Pl(g,{depth:n,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2,curveSegments:1}),m=r-l/2;o.push(at(x,m,0,0)),a.push(at(new Dl(g),m,0,n+.014)),r+=(e[c].w-.045)*t}return{face:Hn(a),side:Hn(o),w:l}}function up(i){let e=[];return i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=n.attributes.position,r=n.attributes.normal,a=new Float32Array(s.count*2);for(let o=0;o<s.count;o++){let l=Math.abs(r.getX(o)),c=Math.abs(r.getY(o)),u=Math.abs(r.getZ(o)),h=l>c&&l>u?[s.getZ(o),s.getY(o)]:c>u?[s.getX(o),s.getZ(o)]:[s.getX(o),s.getY(o)];a.set([h[0]*3,h[1]*3],o*2)}n.setAttribute("uv",new Pt(a,2)),e.push([t.material.name,n])}),e}function hp(i){let e={};return i.scene.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=n.attributes.position,r=n.attributes.color,a=t.scale.x,o=new Float32Array(s.count*3),l=new Float32Array(s.count*4);for(let d=0;d<s.count;d++)o[d*3]=s.getX(d)*a,o[d*3+1]=s.getY(d)*a,o[d*3+2]=s.getZ(d)*a,l[d*4]=r.getX(d)**2,l[d*4+1]=r.getY(d)**2,l[d*4+2]=r.getZ(d)**2,l[d*4+3]=r.getW(d);let c=new Lt;c.setAttribute("position",new Pt(o,3));let u=n.attributes.normal,h=new Float32Array(s.count*3);for(let d=0;d<s.count;d++){let f=u.getX(d),g=u.getY(d),x=u.getZ(d),m=Math.hypot(f,g,x);h.set(m>.2?[f/m,g/m,x/m]:[0,1,0],d*3)}c.setAttribute("normal",new Pt(h,3)),c.setAttribute("color",new Pt(l,4)),c.setIndex(n.index),c.computeBoundingSphere(),e[t.name]={g:c,p:t.position.clone()}}),e}var Vy=[["#ffd9b8",1.15,[-.2,.55,.8],"#ff7a24",1.5,[.1,.5,-1]],["#e9dcff",.9,[0,.7,.7],"#8f7bff",1.4,[0,.3,-1]],["#fff0e2",.8,[-.7,.6,.1],"#8a74ff",1.5,[.8,.2,.2]],["#f3f1ff",1,[0,.25,-1],"#ff7a24",1.5,[.2,.4,1]],["#fff1e2",1.25,[0,.7,-.7],"#8a74ff",1.9,[0,.3,1]]],dp={value:0},Hy=`uniform vec3 kc,kd,rc,rd;uniform float uK;varying vec3 vOP,vON;
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float hexd(vec2 p){p=abs(p);return max(dot(p,vec2(.5,.8660254)),p.x);}
float hexe(vec2 p){vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;return smoothstep(.5,.4,hexd(g));}
int mid;float mh,mt,mr,mm;vec3 me;
void mk(inout vec3 dc,float va){vec3 p=vOP,a=abs(normalize(vON));vec2 u=a.x>a.y&&a.x>a.z?p.zy:a.y>a.z?p.xz:p.xy;float px=max(length(fwidth(p)),1e-5);mid=int(floor(va*31.875+.5));mh=0.;mt=1.;mr=.5;mm=0.;me=vec3(0.);
#define FD(s) (1.-smoothstep(.25,.7,px/(s)))
if(mid==0){mr=.36;mh=(ns(p*420.)-.5)*.0002*FD(.003);mt=.97+.06*ns(p*30.);}
else if(mid==1){float f=FD(.0045);vec2 q=u/.0045;float w=sin(q.x*3.1416)*sin(q.y*3.1416);vec2 rp=abs(fract(u/.019)-.5);float l=smoothstep(.455,.495,max(rp.x,rp.y));mh=(w*.0006*f+l*.0003*FD(.006)+(ns(p*55.)-.5)*.0016);mt=(1.+w*.3*f)*(1.+l*.12*FD(.006))*(.8+.4*ns(p*vec3(26.,9.,26.)));mr=.86;}
else if(mid==3){vec2 q=floor(u/.0075);float t=mod(q.x+q.y,4.)<2.?1.:0.;vec2 e=fract(u/.0075);float f=FD(.0075);mt=mix(1.,mix(.55,1.75,t)*(.8+.4*(t>.5?e.x:e.y)),f);mh=(t>.5?sin(e.y*3.14):sin(e.x*3.14))*.0004*f;mr=.28;mm=.35;}
else if(mid==4){float sc=smoothstep(.74,.8,ns(vec3(u*vec2(26.,190.),3.)))*smoothstep(.45,.7,ns(p*13.));float gr=ns(p*38.);mt=mix(.88+.2*gr,1.7,sc*.55);mr=mix(.27+.16*gr,.5,sc);mm=.5;mh=(-sc*.0004+(ns(p*900.)-.5)*.00012*FD(.002));}
else if(mid==5){mt=.85+.3*ns(vec3(u*vec2(12.,500.),1.));mr=.24;mm=1.;}
else if(mid==6){float an=atan(p.x,-p.z);float st=ns(vec3(an*34.,p.y*7.,1.))*.6+ns(vec3(an*95.,p.y*11.,5.))*.4;float hf=FD(.006);mh=st*.0014*hf;mt=mix(1.,.45+st*1.15,.35+.65*hf);mr=.42;}
else if(mid==7){me=dc*(1.05+.35*sin(uK*2.6-p.y*8.));mt=.3;mr=.4;}
else if(mid==8){float hx=hexe(u/.009);float f=FD(.009);mh=hx*.0002*f;mt=mix(1.,.75+.4*hx,f);mr=.5;}
else if(mid==9){float sl=.5+.5*sin((p.y*900.)-uK*5.);float hx=1.-hexe(u/.016);mt=.8;mr=.06;mm=.6;me=dc*(.35+.35*sl*FD(.007)+1.3*hx*FD(.012));}
else{mr=.42;mh=(ns(p*330.)-.5)*.0009*FD(.004);}
dc*=mt;}`;function ho(i,e=1){let t=Vy[i],n=new ni({vertexColors:!0,metalness:0,envMapIntensity:1.25}),s=r=>new P(...r).normalize();return n.userData={r:i,mas:1},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{kc:{value:new Me(t[0]).multiplyScalar(t[1]*e)},kd:{value:s(t[2])},rc:{value:new Me(t[3]).multiplyScalar(t[4])},rd:{value:s(t[5])},uK:dp}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP,vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position;vON=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Hy).replace("#include <color_fragment>",`#include <color_fragment>
mk(diffuseColor.rgb,vColor.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mr;").replace("#include <metalnessmap_fragment>","float metalnessFactor=mm;").replace("#include <normal_fragment_maps>","{vec3 sp=-vViewPosition,sx=dFdx(sp),sy=dFdy(sp),R1=cross(sy,normal),R2=cross(normal,sx);float dt=dot(sx,R1);vec3 gr=sign(dt)*(dFdx(mh)*R1+dFdy(mh)*R2);vec3 nn=abs(dt)*normal-gr;if(dot(nn,nn)>1e-20)normal=normalize(mix(normal,normalize(nn),.85));}").replace("#include <opaque_fragment>",`{vec3 wn=inverseTransformDirection(normal,viewMatrix),ve=normalize(vViewPosition);float w=max(0.,dot(wn,kd)*.72+.28);outgoingLight+=diffuseColor.rgb*kc*w*w;
float fr=pow(clamp(1.-dot(normal,ve),.0001,1.),2.6);outgoingLight+=rc*fr*smoothstep(-.35,.9,dot(wn,rd))*(.25+diffuseColor.rgb);
vec3 hv=normalize((viewMatrix*vec4(kd,0.)).xyz+ve);outgoingLight+=kc*pow(clamp(dot(normal,hv),.0001,1.),mix(160.,8.,mr))*(1.-mr)*.6;outgoingLight+=me;if(!(outgoingLight.r>=0.&&outgoingLight.r<60.))outgoingLight=vec3(.02);}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"mas",n}function Th(i,e,t,n){let s=new Zt,r=new Zt,a=new Zt,o=(x,m)=>{let p=i[e+"-"+x],M=new it(p.g,t);return M.position.copy(p.p),(m||r).add(M),M},l=n.arms||"AA";s.add(r),o("govde");let c=o(n.sit?"otur":"dur",s),u=o("sol"+l[0]),h=o("sag"+l[1]);a.position.copy(i[e+"-bas"].p),r.add(a);let d=o("bas",a),f=o("goz",a);d.position.set(0,0,0),f.position.set(0,0,0),s.position.set(n.x,n.y||0,n.z),s.rotation.y=n.ry||0,s.scale.setScalar((n.s||1)*(n.sit?1:1.08));let g=Math.abs(n.x*7.3+n.z*3.1)%6.28;return{root:s,up:r,hd:a,eye:f,L:u,R:h,legs:c,o:n,f:g,act:n.act||"dur",yaw:0}}var uo=(i,e,t)=>i+(e-i)*t,oc=new P;function Ah(i,e,t,n,s){dp.value=s?1.2:e;let{o:r,f:a,up:o,hd:l,eye:c,L:u,R:h,root:d}=i,f=s?0:1,g=e+a,x=s?1:1-Math.exp(-n*6),m=0,p=-.06,M=.06,S=0,v=0,U=0,I=i.act;I==="salam"?M=2.45+Math.sin(g*7)*.22*f:I==="sevinc"?(p=-2.5+Math.sin(g*8)*.16*f,M=2.5+Math.sin(g*8+1)*.16*f,m=Math.abs(Math.sin(g*4))*.13*f):I==="yaz"?(p=0,M=0,S=Math.sin(g*19)*.05*f,v=Math.sin(g*23+1)*.05*f):I==="oyna"?(p=.1,M=-.1,S=Math.sin(g*6)*.06*f,v=Math.sin(g*7)*.06*f,U=Math.sin(g*1.7)*.09*f):I==="danis"?(M=Math.sin(g*2.6)*.14*f,v=-.15+Math.sin(g*3.1)*.2*f,p=-.05):(p-=Math.sin(g*1.3)*.03*f,M+=Math.sin(g*1.3)*.03*f),u.rotation.z=uo(u.rotation.z,p,x),h.rotation.z=uo(h.rotation.z,M,x),u.rotation.x=uo(u.rotation.x,S,x),h.rotation.x=uo(h.rotation.x,v,x),o.scale.y=1+Math.sin(g*1.9)*.006*f,o.rotation.z=Math.sin(g*.9)*.014*f+U,d.position.y=(r.y||0)+m,oc.copy(t.position).sub(d.position);let D=Math.atan2(oc.x,oc.z)-d.rotation.y;D=Math.atan2(Math.sin(D),Math.cos(D));let N=r.look??.95,b=oc.length()<(r.far||9)&&Math.abs(D)<2.5?Math.max(-N,Math.min(N,D)):Math.sin(g*.35)*.22*f;i.yaw=uo(i.yaw,b,s?1:1-Math.exp(-n*3.2)),l.rotation.y=i.yaw,l.rotation.x=Math.sin(g*1.1)*.025*f+(r.nod||0)*(1-Math.min(1,Math.abs(i.yaw))),l.rotation.z=Math.sin(g*.7)*.035*f;let C=g*.31%1;c.scale.y=!s&&C<.03?.12:1}var Ch={};kp(Ch,{fx:()=>Eh,isOn:()=>Yy,play:()=>Kn,set:()=>Rh,zone:()=>hc});var cc=.17045454545454544,Xe=null,Ci,ir,ua,uc,Ii={},sr=!1,fo=0,po=0,es=[0,0,0,0],fp=0,pp=-1,_i=i=>440*2**((i-69)/12);function Wy(){Xe=new(window.AudioContext||window.webkitAudioContext);let i=Xe.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,Ci=Xe.createGain(),Ci.gain.value=0,Ci.connect(i),i.connect(Xe.destination),uc=Xe.createBuffer(1,Xe.sampleRate*3,Xe.sampleRate);let e=uc.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let t=(l,c,u,h,d)=>{let f=Xe.createBufferSource(),g=Xe.createBiquadFilter(),x=Xe.createGain();f.buffer=uc,f.loop=!0,f.playbackRate.value=d||1,g.type=c,g.frequency.value=u,g.Q.value=h,x.gain.value=0,f.connect(g),g.connect(x),x.connect(Ci),f.start(0,Math.random()*2),Ii[l]={g:x,b:g}};t("tribuna","bandpass",760,.55,.8),t("sur","bandpass",900,1.4,.7);let n=Xe.createOscillator(),s=Xe.createGain();n.frequency.value=.23,s.gain.value=260,n.connect(s),s.connect(Ii.tribuna.b.frequency),n.start(),ir=Xe.createGain(),ir.gain.value=0;let r=Xe.createBiquadFilter();r.type="lowpass",r.frequency.value=3400,ir.connect(r),r.connect(Ci),ua=Xe.createDelay(1),ua.delayTime.value=cc*3;let a=Xe.createGain(),o=Xe.createGain();a.gain.value=.34,o.gain.value=.3,ua.connect(a),a.connect(ua),ua.connect(o),o.connect(ir),Ii.qizil={g:Xe.createGain()},Ii.qizil.g.gain.value=0,Ii.qizil.g.connect(Ci);for(let[l,c]of[[57,0],[64,4],[69,-5],[73,6],[76,-3]]){let u=Xe.createOscillator(),h=Xe.createGain();u.type="triangle",u.frequency.value=_i(l),u.detune.value=c,h.gain.value=.22,u.connect(h),h.connect(Ii.qizil.g),u.start()}}var gp=(i,e,t,n,s)=>{i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)};function Cn(i,e,t,n,s="sine",r,a){let o=Xe.createOscillator(),l=Xe.createGain();if(o.type=s,o.frequency.setValueAtTime(i,e),r&&o.frequency.exponentialRampToValueAtTime(r,e+t),gp(l,e,.006,n,t),a){let c=Xe.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(a,e),c.frequency.exponentialRampToValueAtTime(a*.3,e+t),o.connect(c),c.connect(l)}else o.connect(l);l.connect(Ci),o.start(e),o.stop(e+t+.1)}function nr(i,e,t,n,s,r,a=.005,o=.8){let l=Xe.createBufferSource(),c=Xe.createBiquadFilter(),u=Xe.createGain();l.buffer=uc,c.type=n,c.Q.value=o,c.frequency.setValueAtTime(s,i),r&&c.frequency.exponentialRampToValueAtTime(r,i+a+e),gp(u,i,a,t,e),l.connect(c),c.connect(u),u.connect(Ci),l.start(i,Math.random()*2),l.stop(i+a+e+.1)}var qy=[[57,60,64,71],[53,57,60,64],[48,55,64,67],[55,59,62,69]],Xy=[33,29,36,31],mp=[2,0,0,3,0,0,1,0,0,2,0,0,3,0,1,0];function ca(i,e,t,n,s,r,a,o){let l=Xe.createOscillator(),c=Xe.createGain(),u=Xe.createBiquadFilter();return l.type=r,l.frequency.value=i,u.type="lowpass",u.frequency.value=a,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+t),c.gain.setTargetAtTime(0,e+t+n*.4,n*.3),l.connect(u),u.connect(c),c.connect(ir),o&&c.connect(ua),l.start(e),l.stop(e+t+n*2.2),l}function $y(){if(!(!Xe||!sr||Xe.state!=="running"))for(po<Xe.currentTime&&(po=Xe.currentTime+.05);po<Xe.currentTime+.28;){let i=fo%16,e=(fo>>5)%4,t=po,n=qy[e];fo%32===0&&n.forEach((s,r)=>{ca(_i(s),t,1.3,cc*32,.085,"triangle",900).detune.value=r%2?5:-5,ca(_i(s),t,1.6,cc*32,.022,"sawtooth",620).detune.value=r%2?-8:8}),es[2]>.02&&[0,6,10].includes(i)&&ca(_i(Xy[e]),t,.02,i?.3:.6,.2*es[2],"triangle",300),es[0]>.02&&i%8===0&&ca(92,t,.006,.16,.26*es[0],"sine",400).frequency.exponentialRampToValueAtTime(44,t+.16),es[1]>.02&&i%4===2&&ca(6200,t,.002,.025,.006*es[1],"triangle",9e3),es[3]>.02&&mp[i]&&(fo>>4)%2===0&&ca(_i(n[mp[i]]+12),t,.012,.32,.075*es[3],"triangle",2200,!0),po+=cc,fo++}}var Eh={tik:i=>Cn(1900,i,.04,.05,"square",1500),bas:i=>{Cn(420,i,.09,.16,"square",840,2400),nr(i,.04,.08,"highpass",5e3)},bagla:i=>Cn(620,i,.12,.12,"square",260,1800),qapi:i=>{nr(i,.6,.08,"bandpass",300,2600,.12),Cn(70,i,.5,.35,"sine",38),Cn(1200,i+.55,.1,.06,"sine")},bes:i=>{for(let[e,t]of[[57,0],[64,.07],[69,.14],[76,.21]])Cn(_i(e),i+t,.5,.16,"sawtooth",0,3200);Cn(90,i+.21,.9,.6,"sine",32),nr(i+.21,.5,.07,"lowpass",5e3,200)},kecid:i=>{nr(i,.6,.1,"bandpass",200,5200,.35,1.2),Cn(52,i+.4,.8,.5,"sine",30)},zerbe:i=>{Cn(110,i,.6,.6,"sine",34),nr(i,.3,.2,"lowpass",2600,150),Cn(_i(45),i,.5,.16,"sawtooth",0,1500)},qalib:i=>{[57,61,64,69,73,76,81].forEach((e,t)=>Cn(_i(e),i+t*.075,.55,.13,"triangle")),nr(i+.2,1.2,.07,"bandpass",900,1300,.5)},sehv:i=>{Cn(180,i,.16,.18,"square",120,900),Cn(140,i+.14,.2,.18,"square",90,900)},oldu:i=>{Cn(_i(69),i,.14,.14,"triangle"),Cn(_i(76),i+.09,.3,.16,"triangle")},mentor:i=>{[64,71,68].forEach((e,t)=>Cn(_i(e),i+t*.08,.12,.1,"triangle"))},duyme:i=>nr(i,.02,.05+Math.random()*.04,"bandpass",2300+Math.random()*1800,0,.002,3)},Kn=i=>{if(!Xe||!sr||Xe.state!=="running")return;let e=Xe.currentTime+.005;i==="tik"&&e-pp<.05||(pp=e,Eh[i]?.(e))},Yy=()=>sr;function Rh(i){sr=i,i&&!Xe&&Wy(),Xe&&(i&&(Xe.resume(),ir.gain.cancelScheduledValues(Xe.currentTime),ir.gain.setTargetAtTime(.5,Xe.currentTime+.2,1.1)),Ci.gain.cancelScheduledValues(Xe.currentTime),Ci.gain.setTargetAtTime(i?.85:0,Xe.currentTime,.12),clearInterval(fp),i?fp=setInterval($y,90):setTimeout(()=>{sr||Xe.suspend()},600))}document.addEventListener("visibilitychange",()=>{Xe&&sr&&(document.hidden?Xe.suspend():Xe.resume())});var lc=[[0,0,0,0,0,0,[.35,.2,.7,.7]],[.16,0,0,0,0,0,[.5,.3,.75,.7]],[.3,0,0,0,0,0,[.55,.5,.8,.6]],[.6,0,.05,.13,0,0,[.6,.7,.7,.5]],[1,0,0,.1,0,0,[.35,.4,.4,.6]],[1.2,0,0,.1,.06,0,[.6,.6,.6,.8]],[1.45,0,.05,.02,.24,0,[.85,.8,.9,.6]],[1.9,0,.05,0,.34,0,[1,1,1,.9]],[2.1,0,0,0,.12,.12,[.2,0,.2,.3]],[2.3,0,0,0,.05,.2,[0,0,0,.5]]],wh=0;function hc(i,e,t,n){if(!Xe||!sr||(wh+=t,wh<.1))return;let s=0;for(;s<lc.length-2&&i>lc[s+1][0];)s++;let r=lc[s],a=lc[s+1],o=Math.max(0,Math.min(1,(i-r[0])/(a[0]-r[0]))),l=d=>r[d]+(a[d]-r[d])*o,c=n?.3:1,u=Xe.currentTime;Ii.tribuna.g.gain.setTargetAtTime(l(4)*.22*c,u,.4),Ii.qizil.g.gain.setTargetAtTime(l(5)*.5*c,u,.4),es=r[6].map((d,f)=>(d+(a[6][f]-d)*o)*(n?.45:.8));let h=Math.min(1,e*2.2);Ii.sur.g.gain.setTargetAtTime(h*.035*c,u,.1),Ii.sur.b.frequency.setTargetAtTime(400+h*2200,u,.12),i>.55&&i<1&&Math.random()<.75&&Eh.duyme(u+Math.random()*.1),wh=0}var Se=i=>document.getElementById(i),Nt=i=>String(i).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Ih="Elan olunacaq",dc="ilk turnird\u0259n \u0259vv\u0259l yaz\u0131lacaq",xp="birlikd\u0259 raz\u0131la\u015Fd\u0131r\u0131l\u0131r",Uh=i=>"https://wa.me/994552338404?text="+encodeURIComponent(i),kt,go={},Ep="rima-gaming-1",Wt={paused:()=>!Se("sehife").hidden,onPage(){},onCard(){},skip(){},card:Dh,faces(i){go={...i,partnyor:"partnyor.webp"},Se("mimg").src=Se("mimg2").src=i.mentor,Se("sehife").hidden||ha()},sound(i){Se("ses").innerHTML=i?'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M3 9v6h4l6 5V4L7 9zM17 8c2 2 2 6 0 8"/></svg>':'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M3 9v6h4l6 5V4L7 9zM17 9l5 6M22 9l-5 6"/></svg>',Se("ses").setAttribute("aria-label",i?"S\u0259si s\xF6nd\xFCr":"S\u0259si yand\u0131r"),Se("ses").setAttribute("aria-pressed",i)},toast(i,e){let t=Se("tost");t.innerHTML=`<b>${Nt(i)}</b><span>${Nt(e)}</span>`,t.classList.add("ac"),clearTimeout(yp),yp=setTimeout(()=>t.classList.remove("ac"),2600)},mentor:()=>da(!0)},yp,pc=[{id:"bes",n:"5v5",ad:"Gec\u0259 Kuboku",nov:"Komanda at\u0131\u015Fmas\u0131",say:5,yer:"PC zal\u0131",cedvel:"8 komanda, t\u0259k m\u0259\u011Flubiyy\u0259t"},{id:"iki",n:"2v2",ad:"Qo\u015Fa Z\u0259rb\u0259",nov:"Futbol, iki n\u0259f\u0259rlik",say:2,yer:"PlayStation ota\u011F\u0131",cedvel:"16 c\xFCtl\xFCk, qrup v\u0259 pley-off"},{id:"tek",n:"1v1",ad:"Revan\u015F",nov:"Futbol v\u0259 ya d\xF6y\xFC\u015F, t\u0259k",say:1,yer:"PlayStation ota\u011F\u0131",cedvel:"16 oyun\xE7u, iki m\u0259\u011Flubiyy\u0259t haqq\u0131"}],ts=i=>pc.find(e=>e.id===i)||pc[0],vp=["kapitan","sniper","rasher","taktik","joker"],Lh=()=>({me:null,kart:null,team:[{id:"t1",ad:"Son Raund",t:"bes",kap:"Raund",uzv:["Raund","K\xF6lg\u0259","T\u0131q","Mavi","Sakit"].map(i=>({ad:i,ok:1})),st:"yoxlama",q:""},{id:"t2",ad:"\u0130kinci Can",t:"bes",kap:"Respawn",uzv:["Respawn","A\u011Fac","K\xFCl\u0259k","Ley"].map(i=>({ad:i,ok:1})).concat({ad:"Boz",ok:0}),st:"yoxlama",q:""},{id:"t3",ad:"Qo\u015Fa Pas",t:"iki",kap:"Onluq",uzv:[{ad:"Onluq",ok:1},{ad:"Qap\u0131\xE7\u0131",ok:1}],st:"netice",hs:"3-2",q:""},{id:"t4",ad:"Lag Yoxdur",t:"bes",kap:"Ping",uzv:["Ping","Kabel","Router","Fiber","Modem"].map(i=>({ad:i,ok:1})),st:"mubahise",hs:"13-11",q:"R\u0259qib komanda alt\u0131nc\u0131 oyun\xE7unu d\u0259yi\u015Fib, hey\u0259td\u0259 ad\u0131 yoxdur."}],par:[{id:"p1",ad:"N\xFCmun\u0259 klub",nov:"Klub",tk:"H\u0259ft\u0259i\xE7i 14.00\u201318.00 bo\u015F yerl\u0259r",st:"yeni"}],sor:[{id:"s1",m:"Komandam\u0131z 4 n\u0259f\u0259rdir, be\u015Finci tapma\u011Fa k\xF6m\u0259k edirsiniz?",st:"yeni"}]}),Vt;try{Vt=JSON.parse(localStorage.getItem(Ep))||Lh()}catch{Vt=Lh()}var mo=()=>{try{localStorage.setItem(Ep,JSON.stringify(Vt))}catch{}},_p=i=>i+Math.random().toString(36).slice(2,7),Ky=()=>"RGH-"+Array.from({length:4},()=>"ACDEFHJKLMNPRTUVXY3479"[Math.random()*22|0]).join("");function Dh(){let i=Vt.kart;return i?{ad:i.ad,rol:i.rol,oyun:i.oyun,uz:i.uz}:{}}var Is=(i,e,t,n,s="")=>`<section class="bl hero ${s}"><div class="en"><h2>${i} <em>${e}</em></h2><p class="lid">${t}</p>${go[n]?`<img class="fiq" src="${go[n]}" width="720" height="720" style="height:auto" alt="">`:""}</div></section>`,Zy='<footer class="ayaq"><div class="en"><img src="rima-gaming-hub-aciq-yazi.svg" alt="R\u0130MA Gaming Hub"><p><a href="#turnirler">Turnirl\u0259r</a><a href="#qaydalar">Qaydalar</a><a href="#ustunluk">\xDCst\xFCnl\xFCkl\u0259r</a><a href="#biznes">Biznes \xFC\xE7\xFCn</a></p><p><a href="https://wa.me/994552338404">WhatsApp +994 55 233 84 04</a><a href="https://rima.az">rima.az \u2197</a></p></div></footer>',Rp=(i,e)=>`<div class="lobi" style="grid-template-columns:repeat(${Math.max(i,3)},1fr)">${Array.from({length:i},(t,n)=>{let s=e[n],r=go[vp[n]]?`<img src="${go[vp[n]]}" alt="">`:"";return s?.ad?`<div class="${s.ok?"ok":""}">${r}<b>${Nt(s.ad)}</b><small>${n?s.ok?"Haz\u0131r":"G\xF6zl\u0259nir":"Kapitan"}</small></div>`:`<div class="bos">${r}<b>Bo\u015F yer</b><small>${n+1}-ci</small></div>`}).join("")}</div>`,mc={turnirler:()=>Is("C\u0259dv\u0259ld\u0259","yerini tut.","Turnirini se\xE7, siyah\u0131ya yaz\u0131l. Tarix v\u0259 klub t\u0259sdiql\u0259n\u0259nd\u0259 s\u0259n\u0259 yazaca\u011F\u0131q.","kapitan","bn")+`
<section class="bl"><div class="en"><div class="kartlar">${pc.map(i=>`<article class="tk"><p class="boy">${i.n}</p><h4>${i.ad}</h4><dl><dt>Oyun</dt><dd>${i.nov}</dd><dt>Otaq</dt><dd>${i.yer}</dd><dt>Format</dt><dd>${i.cedvel}</dd><dt>Tarix</dt><dd>${Ih}</dd><dt>\u0130\u015Ftirak haqq\u0131</dt><dd>${Ih}</dd><dt>M\xFCkafat</dt><dd>${Ih}</dd></dl><a class="dy" href="#qeydiyyat" data-t="${i.id}">${i.say>1?"Komandan\u0131 yaz":"Yerini tut"} \u2192</a></article>`).join("")}</div><p class="qeyd">Format plan\u0131 bel\u0259dir. Tarix, klub, haqq v\u0259 m\xFCkafat h\u0259l\u0259 t\u0259sdiql\u0259nm\u0259yib, t\u0259sdiql\u0259n\u0259nd\u0259 burada yaz\u0131lacaq.</p></div></section>
<section class="bl kg"><div class="en"><h3>Alt\u0131 add\u0131m, <em>bir kubok</em></h3><ol class="yol">${[["Yaz","Kapitan komandan\u0131 a\xE7\u0131r, turniri se\xE7ir."],["Y\u0131\u011F","H\u0259r oyun\xE7u i\u015Ftirak\u0131n\u0131 \xF6z\xFC t\u0259sdiql\u0259yir."],["T\u0259sdiq al","Admin hey\u0259ti yoxlay\u0131r, cavab\u0131 kapitana yaz\u0131r."],["G\u0259l","Oyun g\xFCn\xFC yerind\u0259 qeyd olunursan."],["Oyna","N\u0259tic\u0259ni h\u0259r iki kapitan t\u0259sdiql\u0259yir."],["Qazan","Qalibin ad\u0131 kuboka v\u0259 reytinq\u0259 yaz\u0131l\u0131r."]].map(([i,e])=>`<li><b>${i}</b>${e}</li>`).join("")}</ol></div></section>
`,qeydiyyat:()=>{if(Nh)return Is("Siyah\u0131dasan,",Nt(Nh)+".","M\xFCraci\u0259tin biz\u0259 \xE7atd\u0131.","joker","nr")+`<section class="bl"><div class="en"><div class="msj yax"><b>N\xF6vb\u0259ti add\u0131m bizd\u0259dir</b>Tarix v\u0259 klub t\u0259sdiql\u0259n\u0259nd\u0259 yazd\u0131\u011F\u0131n n\xF6mr\u0259y\u0259 yazaca\u011F\u0131q. D\u0259v\u0259ti dostlar\u0131na indid\u0259n g\xF6nd\u0259r\u0259 bil\u0259rs\u0259n.<div class="dyler" style="margin-top:16px"><a class="dy qr" target="_blank" rel="noopener" href="${"https://wa.me/?text="+encodeURIComponent("R\u0130MA Gaming Hub-da turnir siyah\u0131s\u0131na yaz\u0131ld\u0131m, s\u0259n d\u0259 qo\u015Ful. https://rima.az/gaming/")}">Dostunu \xE7a\u011F\u0131r \u2197</a><a class="dy ag" href="#giris-sehifesi">Arenaya qay\u0131t</a></div></div></div></section>`;let i=In,e=ts(i.t),t=i.y==="tek";return Is("Lobbi","a\xE7\u0131qd\u0131r.","Bu, ilk turnirin siyah\u0131s\u0131d\u0131r. Yaz\u0131lmaq pulsuzdur, tarix t\u0259sdiql\u0259n\u0259nd\u0259 s\u0259n\u0259 yazaca\u011F\u0131q.","joker","nr")+`
<section class="bl"><div class="en iki"><form class="ank" id="qf" novalidate>
<fieldset><legend>Nec\u0259 g\u0259lirs\u0259n?</legend><div class="sec">${[["komanda","Komandam var","M\u0259n kapitanam"],["tek","T\u0259k g\u0259lir\u0259m","M\u0259n\u0259 komanda tap\u0131n"]].map(([n,s,r])=>`<label><input type="radio" name="y" value="${n}" ${i.y===n?"checked":""}><span>${s}<small>${r}</small></span></label>`).join("")}</div></fieldset>
<fieldset><legend>Turnir</legend><div class="sec">${pc.map(n=>`<label><input type="radio" name="t" value="${n.id}" ${i.t===n.id?"checked":""}><span>${n.ad}<small>${n.n}, ${n.nov.toLocaleLowerCase("az")}</small></span></label>`).join("")}</div></fieldset>
${t||e.say===1?"":`<div><label class="ad" for="q-ad">Komandan\u0131n ad\u0131</label><input id="q-ad" name="ad" maxlength="18" value="${Nt(i.ad)}" autocomplete="off"></div>`}
<div class="cut"><div><label class="ad" for="q-kap">${t||e.say===1?"L\u0259q\u0259bin":"Kapitan\u0131n l\u0259q\u0259bi"}</label><input id="q-kap" name="kap" maxlength="14" value="${Nt(i.kap)}" autocomplete="off"></div><div><label class="ad" for="q-tel">\u018Flaq\u0259 n\xF6mr\u0259si</label><input id="q-tel" name="tel" type="tel" inputmode="tel" maxlength="20" value="${Nt(i.tel)}" placeholder="+994" autocomplete="off"></div></div>
${t||e.say===1?`<fieldset><legend>Rolun</legend><div class="sec">${["H\xFCcum\xE7u","M\xFCdafi\u0259\xE7i","Strateq","F\u0259rqi yoxdur"].map(n=>`<label><input type="radio" name="rol" value="${n}" ${i.rol===n?"checked":""}><span>${n}</span></label>`).join("")}</div></fieldset>`:`<fieldset><legend>Hey\u0259t, kapitandan ba\u015Fqa ${e.say-1} n\u0259f\u0259r</legend><div class="cut">${Array.from({length:e.say-1},(n,s)=>`<input name="u${s}" id="q-u${s}" maxlength="14" value="${Nt(i.u[s]||"")}" placeholder="${s+2}-ci oyun\xE7unun l\u0259q\u0259bi" aria-label="${s+2}-ci oyun\xE7unun l\u0259q\u0259bi" autocomplete="off">`).join("")}</div><p class="qeyd" style="margin-top:8px">Ham\u0131s\u0131 b\u0259lli deyils\u0259, bo\u015F burax.</p></fieldset>`}
<fieldset><legend>Ya\u015F\u0131n</legend><div class="sec">${[["18","18 v\u0259 yuxar\u0131",""],["16","16\u201317","M\xFCraci\u0259ti valideyn yaz\u0131r"],["0","16-dan ki\xE7ik",""]].map(([n,s,r])=>`<label><input type="radio" name="yas" value="${n}" ${i.yas===n?"checked":""}><span>${s}${r?`<small>${r}</small>`:""}</span></label>`).join("")}</div></fieldset>
<label class="raz"><input type="checkbox" name="qay" ${i.qay?"checked":""}><span>N\xF6mr\u0259min turnir bar\u0259d\u0259 \u0259laq\u0259 \xFC\xE7\xFCn i\u015Fl\u0259nm\u0259sin\u0259 raz\u0131yam. <a href="https://rima.az/mexfilik-siyaseti" target="_blank" rel="noopener">M\u0259xfilik siyas\u0259ti</a></span></label>
<p class="xeta" id="qx" role="alert"></p><button class="dy" type="submit">Siyah\u0131ya yaz\u0131l \u2192</button>${Mp}
<p class="qeyd" style="margin:0">Yazd\u0131qlar\u0131n yaln\u0131z R\u0130MA komandas\u0131na gedir, partnyora verilmir.</p></form>
<div class="yan" id="qlob"></div></div></section>`},kabinet:()=>{let i=Vt.team.find(a=>a.id===Vt.me);if(!i)return Is("Komandan","h\u0259l\u0259 yoxdur.","Komanda a\xE7anda d\u0259v\u0259t kodu, hey\u0259t, t\u0259sdiq v\u0259 n\u0259tic\u0259 burada g\xF6r\xFCn\u0259c\u0259k.","sniper","bn")+'<section class="bl"><div class="en dyler"><a class="dy" href="#qeydiyyat">Komanda a\xE7 \u2192</a><a class="dy ag" href="#turnirler">Turnirl\u0259r\u0259 bax</a></div></section>';let e=ts(i.t),t=i.uzv.filter(a=>a.ok).length,n=i.uzv.length>=e.say&&t>=e.say,s={yigilir:0,duzelis:0,redd:1,yoxlama:1,tesdiq:2,oyun:3,netice:4,mubahise:4,bitdi:5}[i.st],r={yigilir:["",n?"Hey\u0259t tamd\u0131r":`${t}/${e.say} haz\u0131rd\u0131r`,n?"M\xFCraci\u0259ti admin\u0259 g\xF6nd\u0259r.":"Kodu oyun\xE7ulara g\xF6nd\u0259r. H\u0259r k\u0259s \xF6z\xFC t\u0259sdiql\u0259m\u0259lidir.",`<button class="dy" data-a="gonder" ${n?"":"disabled"}>T\u0259sdiq\u0259 g\xF6nd\u0259r \u2192</button>`],yoxlama:["","Admin yoxlay\u0131r","Hey\u0259t kilidlidir. Cavab bura d\xFC\u015F\u0259c\u0259k.",'<a class="dy ag" href="#admin">Admin g\xF6z\xFC il\u0259 bax</a>'],duzelis:["pis","D\xFCz\u0259li\u015F laz\u0131md\u0131r",Nt(i.q),`<button class="dy" data-a="gonder" ${n?"":"disabled"}>Yenid\u0259n g\xF6nd\u0259r \u2192</button>`],redd:["pis","M\xFCraci\u0259t q\u0259bul olunmad\u0131",Nt(i.q),'<a class="dy" href="#qeydiyyat">Yeni m\xFCraci\u0259t \u2192</a>'],tesdiq:["yax","T\u0259sdiql\u0259ndi, yerin s\u0259nindir","Oyun g\xFCn\xFC ham\u0131 g\u0259l\u0259nd\u0259 kapitan qeydiyyat\u0131 a\xE7\u0131r.",'<button class="dy qr" data-a="checkin">Komanda yerind\u0259dir \u2713</button>'],oyun:["yax","Oyun gedir","Mat\xE7 bit\u0259nd\u0259 hesab\u0131 yaz.",'<form id="hf" class="dyler"><label class="gizli" for="hs">Hesab</label><input id="hs" placeholder="13-9" maxlength="7" style="min-height:54px;width:120px;border:2px solid #151515;background:#fff;color:#151515;padding:0 12px"><button class="dy qr">N\u0259tic\u0259ni g\xF6nd\u0259r</button></form>'],netice:["",`Hesab ${Nt(i.hs)}, t\u0259sdiq g\xF6zl\u0259yir`,"R\u0259qib kapitan v\u0259 ya admin t\u0259sdiql\u0259y\u0259nd\u0259 c\u0259dv\u0259l\u0259 yaz\u0131l\u0131r.",'<button class="dy ag" data-a="mubahise">M\xFCbahis\u0259 a\xE7</button><a class="dy" href="#admin">Admin g\xF6z\xFC il\u0259 bax</a>'],mubahise:["pis","M\xFCbahis\u0259 bax\u0131l\u0131r","Admin s\xFCbuta bax\u0131r, q\u0259rar\u0131 burada yaz\u0131r.",'<a class="dy ag" href="#admin">Admin g\xF6z\xFC il\u0259 bax</a>'],bitdi:["yax",`Mat\xE7 ba\u011Fland\u0131, ${Nt(i.hs||"")}`,Nt(i.q||"N\u0259tic\u0259 c\u0259dv\u0259l\u0259 yaz\u0131ld\u0131."),'<a class="dy qr" href="#turnirler">N\xF6vb\u0259ti turnir \u2192</a>']}[i.st];return Is(Nt(i.ad),i.st==="bitdi"?"oynad\u0131.":"y\u0131\u011F\u0131l\u0131r.",`${e.ad}, ${e.n}. Kapitan ${Nt(i.kap)}.`,"kapitan","bn")+`<section class="bl"><div class="en" style="display:grid;gap:26px"><ol class="hal">${["Hey\u0259t","T\u0259sdiq","G\u0259li\u015F","Oyun","N\u0259tic\u0259"].map((a,o)=>`<li class="${o<s?"ke":o===s?"in":""}">${a}</li>`).join("")}</ol><div class="msj ${r[0]}"><b>${r[1]}</b>${r[2]}<div class="dyler" style="margin-top:16px">${r[3]}</div></div>
<div class="iki"><div><h3>Hey\u0259t</h3><ul class="uz">${i.uzv.map((a,o)=>`<li><b>${Nt(a.ad)}</b>${o?a.ok?"<span>T\u0259sdiql\u0259yib \u2713</span>":`<button data-ok="${o}">N\xFCmun\u0259, oyun\xE7u t\u0259sdiql\u0259sin</button>`:"<span>Kapitan</span>"}</li>`).join("")}${i.uzv.length<e.say&&["yigilir","duzelis"].includes(i.st)?`<li><span>${e.say-i.uzv.length} yer bo\u015Fdur</span><button data-ok="+">N\xFCmun\u0259, kodla qo\u015Fulsun</button></li>`:""}</ul></div><div class="yan">${Rp(e.say,i.uzv)}<p style="margin:22px 0 6px;font-weight:700">D\u0259v\u0259t kodu</p><p class="kod">${i.kod||"RGH-DEMO"}</p><button class="kc" data-a="kopya" style="margin-top:12px">Kodu kopyala</button></div></div></div></section>`},qaydalar:()=>Is("Qayda","ham\u0131ya eynidir.","Q\u0131sa, ayd\u0131n, \u0259vv\u0259lc\u0259d\u0259n yaz\u0131lm\u0131\u015F. Kapitan komanda ad\u0131ndan q\u0259bul edir.","mentor","nr")+`<section class="bl kg"><div class="en"><p class="lid" style="margin-bottom:30px">Qaralama m\u0259tndir. Son variant ilk turnird\u0259n \u0259vv\u0259l tarixi il\u0259 burada yerl\u0259\u015Fdiril\u0259c\u0259k.</p><div class="md">${Jy.map(([i,e])=>`<section><h4>${i}</h4><ul>${e.map(t=>`<li>${t}</li>`).join("")}</ul></section>`).join("")}</div></div></section>
<section class="bl"><div class="en"><h3>Tez-tez <em>soru\u015Fulur</em></h3>${jy.map(([i,e])=>`<details><summary>${i}</summary><p>${e}</p></details>`).join("")}<div class="dyler" style="margin-top:28px"><a class="dy" href="#qeydiyyat">Turnir\u0259 qo\u015Ful \u2192</a><button class="dy ag" data-m="1">Mentora sual ver</button></div></div></section>`,ustunluk:()=>Is("Oyna,","\xFCst\xFCnl\xFCk qazan.","Haz\u0131rlad\u0131\u011F\u0131m\u0131z \xFCst\xFCnl\xFCkl\u0259r bunlard\u0131r. H\u0259l\u0259 he\xE7 biri aktiv deyil, partnyor axtar\u0131r\u0131q.","taktik","bn")+`<section class="bl"><div class="en"><div class="kartlar">${[["Klub","Sakit saatda oyun","Klubun bo\u015F saatlar\u0131nda \xFCzv qiym\u0259ti.","Komandan t\u0259sdiql\u0259nib"],["Ma\u011Faza","Al, \u0259vv\u0259l s\u0131na","Qulaql\u0131q v\u0259 kreslonu gu\u015F\u0259d\u0259 yoxla.","Oyun\xE7u kart\u0131n var"],["Liqa","N\xF6vb\u0259ti turnird\u0259 yer","Final oynayan komanda ilk yaz\u0131l\u0131r.","Finala \xE7\u0131xm\u0131san"],["T\u0259miz oyun","Reytinqd\u0259 ni\u015Fan","M\xFCbahis\u0259siz \xFC\xE7 mat\xE7, bir ni\u015Fan.","\xDC\xE7 t\u0259miz mat\xE7"]].map(([i,e,t,n])=>`<article class="tk"><h4 style="color:var(--orange)">${i}</h4><p class="bas" style="font-size:32px">${e}</p><p>${t}</p><dl><dt>\u015E\u0259rt</dt><dd>${n}</dd><dt>Partnyor</dt><dd>Axtar\u0131l\u0131r</dd></dl></article>`).join("")}</div><p class="qeyd">Aktiv t\u0259klif h\u0259l\u0259 yoxdur. Partnyorun ad\u0131 v\u0259 \u015F\u0259rti raz\u0131la\u015Fmadan sonra burada yaz\u0131lacaq.</p></div></section><section class="bl kg"><div class="en iki"><div><h3>\xDCst\xFCnl\xFCk nec\u0259 <em>a\xE7\u0131l\u0131r</em></h3><ol style="padding-left:22px;display:grid;gap:12px;font-size:18px"><li>Oyun\xE7u kart\u0131n\u0131 y\u0131\u011F\u0131rsan.</li><li>\u015E\u0259rti tamamlayanda kod al\u0131rsan.</li><li>Kodu partnyorun kassas\u0131nda g\xF6st\u0259rirs\u0259n.</li><li>Partnyor kodu ba\u011Flay\u0131r, kod ikinci d\u0259f\u0259 i\u015Fl\u0259mir.</li></ol></div><div><h3>Bizd\u0259 <em>yoxdur</em></h3><ul style="padding-left:22px;display:grid;gap:12px;font-size:18px"><li>M\u0259rc, kazino v\u0259 onlar\u0131n sponsorlu\u011Fu.</li><li>Pulla sat\u0131lan xal v\u0259 s\xFCrpriz qutu.</li><li>Gizli \u015F\u0259rt. H\u0259r t\u0259klifin m\xFCdd\u0259ti \xFCst\xFCnd\u0259 yaz\u0131l\u0131r.</li></ul></div></div></section>`,biznes:()=>Is("Oyun\xE7unu zal\u0131n\u0131za","g\u0259tir\u0259k.","Klubunuzun bo\u015F saat\u0131n\u0131, ma\u011Fazan\u0131z\u0131n m\u0259hsulunu, brendinizin ad\u0131n\u0131 oyun\xE7unun oldu\u011Fu yer\u0259 g\u0259tirin.","partnyor","nr")+`<section class="bl"><div class="en"><div class="kartlar">${[["Klub","Bo\u015F saatlar\u0131n\u0131z\u0131 turnir\u0259 a\xE7\u0131n, komandalar sizin zalda oynas\u0131n.","Yer, saat v\u0259 zal administratoru"],["Ma\u011Faza","M\u0259hsulunuz gu\u015F\u0259d\u0259 durur, oyun\xE7u \u0259lin\u0259 al\u0131b s\u0131nay\u0131r.","S\u0131naq n\xFCmun\u0259si v\u0259 \xFCzv t\u0259klifi"],["Brend","Otaq, c\u0259dv\u0259l ekran\u0131 v\u0259 ya turnir sizin ad\u0131n\u0131zla a\xE7\u0131l\u0131r.","Ayd\u0131n h\u0259d\u0259f v\u0259 ya\u015Fa uy\u011Fun mesaj"]].map(([i,e,t])=>`<article class="tk"><p class="boy">${i}</p><p style="font-size:19px;font-weight:500">${e}</p><dl><dt>Sizd\u0259n</dt><dd>${t}</dd><dt>Qiym\u0259t</dt><dd>F\u0259rdi t\u0259klif</dd></dl><button class="dy" data-n="${i}">${i} kimi m\xFCraci\u0259t \u2192</button></article>`).join("")}</div></div></section>
<section class="bl nr"><div class="en iki"><div><h3>Bo\u015F stul <em>ne\xE7\u0259y\u0259 ba\u015Fa g\u0259lir?</em></h3><div class="hes" id="hes">${[["yer","Zalda yer",5,60,1,30],["saat","H\u0259r yerin g\xFCnd\u0259 bo\u015F saat\u0131",1,12,1,5],["qiy","Bir saat\u0131n qiym\u0259ti, AZN",.5,8,.5,1.5]].map(([i,e,t,n,s,r])=>`<label for="h-${i}">${e}<output id="o-${i}">${r}</output></label><input type="range" id="h-${i}" min="${t}" max="${n}" step="${s}" value="${r}">`).join("")}</div></div><div class="yan"><p style="font-weight:700">Ayda bo\u015F qalan saatlar\u0131n d\u0259y\u0259ri</p><p class="cem" id="cem"></p><p class="qeyd">30 g\xFCnl\xFCk hesabd\u0131r, g\u0259lir v\u0259di deyil. R\u0259q\u0259ml\u0259ri \xF6z klubunuza g\xF6r\u0259 d\u0259yi\u015Fin.</p></div></div></section>
<section class="bl kg"><div class="en"><h3>Partnyor \u015F\u0259rtl\u0259ri</h3><div class="md">${[["Uy\u011Funluq",["Qeydiyyatdan ke\xE7mi\u015F biznes, ayd\u0131n \xFCnvan v\u0259 m\u0259sul \u015F\u0259xs.","M\u0259rc, kazino, t\xFCt\xFCn v\u0259 alkoqol sponsorlu\u011Fu q\u0259bul edilmir.","16\u201317 ya\u015Fl\u0131 i\u015Ftirak\xE7\u0131lara uy\u011Fun olmayan reklam yerl\u0259\u015Fdirilmir."]],["T\u0259klif",["H\u0259r \xFCst\xFCnl\xFCy\xFCn \u015F\u0259rti, m\xFCdd\u0259ti v\u0259 say\u0131 \u0259vv\u0259lc\u0259d\u0259n yaz\u0131l\u0131r.","Oyun\xE7uya g\xF6st\u0259ril\u0259n qiym\u0259t kassadak\u0131 qiym\u0259tl\u0259 eyni olmal\u0131d\u0131r.","T\u0259klif dayan\u0131rsa, aktiv kodlar m\xFCdd\u0259tinin sonunad\u0259k i\u015Fl\u0259yir."]],["Hesabat",["Ne\xE7\u0259 komanda g\u0259ldi, ne\xE7\u0259 kod istifad\u0259 olundu, hesabatda g\xF6r\xFCn\xFCr.","Oyun\xE7ular\u0131n telefon n\xF6mr\u0259si partnyora verilmir."]],["Raz\u0131la\u015Fma",[`\u018Fvv\u0259l ki\xE7ik pilot, sonra m\xFCqavil\u0259. Pilotun m\xFCdd\u0259ti ${xp}.`,`Komissiya, sponsorluq haqq\u0131 v\u0259 \xF6d\u0259ni\u015F vaxt\u0131 ${xp}.`]]].map(([i,e])=>`<section><h4>${i}</h4><ul>${e.map(t=>`<li>${t}</li>`).join("")}</ul></section>`).join("")}</div></div></section>
<section class="bl" id="pmur"><div class="en iki"><div><h3>M\xFCraci\u0259t <em>edin</em></h3><p class="lid">M\xFCraci\u0259tinizi yoxlay\u0131r\u0131q, z\u0259ng edirik, \u015F\u0259rti birlikd\u0259 yaz\u0131r\u0131q.</p></div><form class="ank" id="pf" novalidate><fieldset><legend>Kimsiniz?</legend><div class="sec">${["Klub","Ma\u011Faza","Brend"].map((i,e)=>`<label><input type="radio" name="nov" value="${i}" ${e?"":"checked"}><span>${i}</span></label>`).join("")}</div></fieldset><div><label class="ad" for="p-ad">Biznesin ad\u0131</label><input id="p-ad" maxlength="40" autocomplete="off"></div><div class="cut"><div><label class="ad" for="p-sx">\u018Flaq\u0259dar \u015F\u0259xs</label><input id="p-sx" maxlength="60" autocomplete="name"></div><div><label class="ad" for="p-tel">\u018Flaq\u0259 n\xF6mr\u0259si</label><input id="p-tel" type="tel" inputmode="tel" maxlength="20" placeholder="+994" autocomplete="tel"></div></div><div><label class="ad" for="p-tk">N\u0259 t\u0259klif edirsiniz?</label><textarea id="p-tk" rows="3" maxlength="200"></textarea></div><label class="raz"><input type="checkbox" id="p-raz"><span>M\u0259lumat\u0131m\u0131n m\xFCraci\u0259t\u0259 cavab \xFC\xE7\xFCn i\u015Fl\u0259nm\u0259sin\u0259 raz\u0131yam. <a href="https://rima.az/mexfilik-siyaseti" target="_blank" rel="noopener">M\u0259xfilik siyas\u0259ti</a></span></label><p class="xeta" id="px" role="alert"></p><button class="dy" type="submit">M\xFCraci\u0259ti g\xF6nd\u0259r \u2192</button>${Mp}</form></div></section>`,admin:()=>{let i=(r,a)=>r.filter(o=>a.includes(o.st)).length,e=[["mur","M\xFCraci\u0259tl\u0259r",i(Vt.team,["yoxlama"])],["net","N\u0259tic\u0259 v\u0259 m\xFCbahis\u0259",i(Vt.team,["netice","mubahise"])],["par","Partnyorlar",i(Vt.par,["yeni"])],["sor","Mentor sor\u011Fular\u0131",i(Vt.sor,["yeni"])]],t=r=>`<label class="gizli">S\u0259b\u0259b</label><select aria-label="S\u0259b\u0259b">${r.map(a=>`<option>${a}</option>`).join("")}</select>`,n=r=>`<div class="is"><h4>${r}</h4></div>`,s={mur:()=>Vt.team.filter(r=>r.st==="yoxlama").map(r=>{let a=ts(r.t).say,o=r.uzv.filter(l=>l.ok).length>=a;return`<div class="is" data-id="${r.id}"><div><h4>${Nt(r.ad)}</h4><p>${ts(r.t).ad}, ${ts(r.t).n}. Kapitan ${Nt(r.kap)}</p><p>${r.uzv.map(l=>Nt(l.ad)).join(", ")}</p></div><ul><li>${o?"\u2713":"\u2715"} Hey\u0259t ${r.uzv.filter(l=>l.ok).length}/${a} t\u0259sdiql\u0259yib</li><li>${r.uzv.length>=a?"\u2713":"\u2715"} Yerl\u0259r doludur</li><li>\u2713 Ad t\u0259krarlanm\u0131r</li><li>\u2713 Qayda q\u0259bul edilib</li></ul><div class="dyler"><button class="dy kic" data-d="tesdiq" ${o?"":"disabled"}>T\u0259sdiql\u0259</button>${t(["Hey\u0259t tam deyil","Oyun\xE7u iki komandadad\u0131r","Ad qaydaya uy\u011Fun deyil","Valideyn raz\u0131l\u0131\u011F\u0131 yoxdur"])}<button class="kc" data-d="duzelis">D\xFCz\u0259li\u015F\u0259 qaytar</button><button class="kc" data-d="redd">R\u0259dd et</button></div></div>`}).join("")||n("G\xF6zl\u0259y\u0259n m\xFCraci\u0259t yoxdur"),net:()=>Vt.team.filter(r=>["netice","mubahise"].includes(r.st)).map(r=>`<div class="is" data-id="${r.id}"><div><h4>${Nt(r.ad)}, ${Nt(r.hs)}</h4><p>${ts(r.t).ad}</p></div><p>${r.st==="mubahise"?"<b>M\xFCbahis\u0259.</b> "+Nt(r.q||"Kapitan n\u0259tic\u0259 il\u0259 raz\u0131 deyil."):"R\u0259qibin t\u0259sdiqi g\xF6zl\u0259nir."}</p><div class="dyler"><button class="dy kic" data-d="bitdi">Hesab\u0131 t\u0259sdiql\u0259</button>${r.st==="mubahise"?'<button class="kc" data-d="tekrar">T\u0259krar oyun</button><button class="kc" data-d="legv">N\u0259tic\u0259ni l\u0259\u011Fv et</button>':""}</div></div>`).join("")||n("A\xE7\u0131q n\u0259tic\u0259 yoxdur"),par:()=>Vt.par.map(r=>`<div class="is" data-p="${r.id}"><div><h4>${Nt(r.ad)}</h4><p>${Nt(r.nov)}</p></div><p>${Nt(r.tk)}</p><div class="dyler">${r.st==="yeni"?'<button class="dy kic" data-d="danis">Dan\u0131\u015F\u0131\u011Fa ke\xE7</button><button class="kc" data-d="imtina">\u0130mtina</button>':r.st==="danis"?'<button class="dy kic" data-d="aktiv">\u015E\u0259rt yaz\u0131ld\u0131, aktiv et</button>':`<b>${r.st==="aktiv"?"Aktiv partnyor \u2713":"\u0130mtina edildi"}</b>`}</div></div>`).join("")||n("M\xFCraci\u0259t yoxdur"),sor:()=>Vt.sor.map(r=>`<div class="is" data-s="${r.id}"><div><h4>${Nt(r.m)}</h4></div><p>Mentor cavab tapmad\u0131, komandaya \xF6t\xFCrd\xFC.</p><div class="dyler">${r.st==="yeni"?'<button class="dy kic" data-d="ok">Cavabland\u0131</button>':"<b>Ba\u011Flan\u0131b \u2713</b>"}</div></div>`).join("")||n("A\xE7\u0131q sor\u011Fu yoxdur")};return`<section class="bl kg"><div class="en"><h3 style="font-size:clamp(38px,6vw,84px)">Admin <em>paneli</em></h3><p class="lid" style="margin:-10px 0 26px">N\xFCmun\u0259 paneldir. Kabinetd\u0259n g\u0259l\u0259n m\xFCraci\u0259t bura d\xFC\u015F\xFCr, q\u0259rar\u0131n kabinetd\u0259 g\xF6r\xFCn\xFCr.</p><div class="sayg">${e.map(([,r,a])=>`<div><b>${a}</b>${r}</div>`).join("")}</div><div class="tab" role="tablist">${e.map(([r,a])=>`<button role="tab" data-tab="${r}" aria-selected="${r===gc}">${a}</button>`).join("")}</div><div class="adm">${s[gc]()}</div><div class="dyler" style="margin-top:26px"><button class="kc" data-a="sifir">N\xFCmun\u0259ni s\u0131f\u0131rla</button></div></div></section>`}},Jy=[["Kim oynaya bil\u0259r",["16 ya\u015F\u0131ndan. 16\u201317 ya\u015Fda valideyn v\u0259 ya qanuni n\xFCmay\u0259nd\u0259nin yaz\u0131l\u0131 raz\u0131l\u0131\u011F\u0131 laz\u0131md\u0131r.","Bir oyun\xE7u eyni turnird\u0259 yaln\u0131z bir komandada oynay\u0131r.","Oyun hesab\u0131 oyun\xE7unun \xF6z\xFCn\u0259 m\u0259xsus olmal\u0131d\u0131r. Ba\u015Fqas\u0131n\u0131n hesab\u0131 il\u0259 oynamaq olmaz."]],["Komanda v\u0259 kapitan",["Hey\u0259td\u0259 \u0259sas oyun\xE7ular v\u0259 \u0259n \xE7oxu bir ehtiyat oyun\xE7u olur.","Kapitan m\xFCraci\u0259ti g\xF6nd\u0259rir, g\u0259li\u015Fi qeyd edir, n\u0259tic\u0259ni yaz\u0131r, m\xFCbahis\u0259 a\xE7\u0131r.","H\u0259r oyun\xE7u i\u015Ftirak\u0131n\u0131 \xF6z\xFC t\u0259sdiql\u0259yir. Kapitan ba\u015Fqas\u0131n\u0131n yerin\u0259 t\u0259sdiql\u0259y\u0259 bilm\u0259z.","Kapitan d\u0259yi\u015Firs\u0259, yeni kapitan\u0131 komandan\u0131n yar\u0131dan \xE7oxu se\xE7ir."]],["M\xFCraci\u0259t v\u0259 t\u0259sdiq",["Admin hey\u0259ti, ya\u015F raz\u0131l\u0131\u011F\u0131n\u0131, ad v\u0259 t\u0259krar oyun\xE7unu yoxlay\u0131r.",`Cavab m\xFCdd\u0259ti ${dc}. Q\u0259rar kapitana s\u0259b\u0259bi il\u0259 yaz\u0131l\u0131r.`,"D\xFCz\u0259li\u015F\u0259 qaytar\u0131lan m\xFCraci\u0259t yerini itirmir, son qeydiyyat saat\u0131na q\u0259d\u0259r yenil\u0259nir.","Yerl\u0259r dolubsa, komanda g\xF6zl\u0259m\u0259 siyah\u0131s\u0131na d\xFC\u015F\xFCr. Bo\u015Falan yer s\u0131ra il\u0259 verilir."]],["Oyun g\xFCn\xFC",[`Komanda oyundan 30 d\u0259qiq\u0259 \u0259vv\u0259l g\u0259lir. Saat v\u0259 \xFCnvan ${dc}.`,"Gecikm\u0259 h\u0259ddi 15 d\u0259qiq\u0259dir. Sonra texniki m\u0259\u011Flubiyy\u0259t yaz\u0131l\u0131r.","Hey\u0259t d\u0259yi\u015Fikliyi yaln\u0131z ehtiyat oyun\xE7u il\u0259 v\u0259 mat\xE7 ba\u015Flamazdan \u0259vv\u0259l olur.","Texniki nasazl\u0131qda mat\xE7 dayan\u0131r, admin eyni hesabdan davam etdirir."]],["N\u0259tic\u0259 v\u0259 m\xFCbahis\u0259",["H\u0259r iki kapitan hesab\u0131 t\u0259sdiql\u0259yir. Biri yaz\u0131b o biri susarsa, 15 d\u0259qiq\u0259d\u0259n sonra admin bax\u0131r.","M\xFCbahis\u0259 mat\xE7dan sonra 30 d\u0259qiq\u0259 \u0259rzind\u0259, ekran \u015F\u0259kli v\u0259 ya qeydl\u0259 a\xE7\u0131l\u0131r.","Admin hesab\u0131 t\u0259sdiql\u0259yir, t\u0259krar oyun t\u0259yin edir v\u0259 ya n\u0259tic\u0259ni l\u0259\u011Fv edir. S\u0259b\u0259b yaz\u0131l\u0131 olur.","Bir d\u0259f\u0259 yenid\u0259n bax\u0131\u015F ist\u0259m\u0259k olar. Ona ba\u015Fqa admin bax\u0131r."]],["T\u0259miz oyun",["Hiyl\u0259 proqram\u0131, raz\u0131la\u015Fd\u0131r\u0131lm\u0131\u015F n\u0259tic\u0259 v\u0259 ba\u015Fqas\u0131n\u0131n yerin\u0259 oynamaq komandan\u0131 turnird\u0259n \xE7\u0131xar\u0131r.","T\u0259hqir, t\u0259hdid v\u0259 ayr\u0131-se\xE7kilik birinci d\u0259f\u0259 x\u0259b\u0259rdarl\u0131q, ikinci d\u0259f\u0259 k\u0259narla\u015Fd\u0131rmad\u0131r.","M\u0259rc qoymaq v\u0259 m\u0259rc\u0259 \xE7a\u011F\u0131rmaq qada\u011Fand\u0131r."]],["Haqq, geri qaytarma, m\xFCkafat",[`\u0130\u015Ftirak haqq\u0131 v\u0259 m\xFCkafat ${dc}.`,"Turnir l\u0259\u011Fv olunarsa, \xF6d\u0259nilmi\u015F haqq tam qaytar\u0131l\u0131r.",`Komandan\u0131n \xF6z ist\u0259yi il\u0259 \xE7\u0131xmas\u0131 \xFC\xE7\xFCn geri qaytarma h\u0259ddi ${dc}.`]],["M\u0259lumat v\u0259 \xE7\u0259kili\u015F",["N\xF6mr\u0259 yaln\u0131z turnir \u0259laq\u0259si \xFC\xE7\xFCnd\xFCr, partnyora verilmir.","\xC7\u0259kili\u015F bar\u0259d\u0259 giri\u015Fd\u0259 x\u0259b\u0259r verilir. 16\u201317 ya\u015Fda valideyn raz\u0131l\u0131\u011F\u0131 olmadan yax\u0131n plan payla\u015F\u0131lm\u0131r.","Oyun\xE7u ist\u0259nil\u0259n vaxt m\u0259lumat\u0131n\u0131n silinm\u0259sini ist\u0259y\u0259 bil\u0259r."]]],jy=[["Komandam yoxdur, n\u0259 edim?",'Qeydiyyatda "T\u0259k g\u0259lir\u0259m" se\xE7. Oyun, rol v\u0259 saata uy\u011Fun komanda axtar\u0131l\u0131r, s\u0259n raz\u0131 olanda hey\u0259t\u0259 d\xFC\u015F\xFCrs\u0259n.'],["M\xFCraci\u0259tim n\u0259 vaxt t\u0259sdiql\u0259nir?","Tarix t\u0259sdiql\u0259n\u0259nd\u0259n sonra hey\u0259t yoxlan\u0131r, cavab kapitana yaz\u0131l\u0131r. D\u0259qiq m\xFCdd\u0259t h\u0259l\u0259 t\u0259yin olunmay\u0131b."],["Kapitan kim olmal\u0131d\u0131r?","Komandan\u0131 a\xE7an kapitand\u0131r. O, hey\u0259t\u0259, g\u0259li\u015F\u0259 v\u0259 n\u0259tic\u0259y\u0259 cavabdehdir."],["16 ya\u015F\u0131m yoxdur, qo\u015Fula bil\u0259r\u0259m?","Yox. 16\u201317 ya\u015Fda is\u0259 valideyn raz\u0131l\u0131\u011F\u0131 il\u0259 oynamaq olar."],["\u0130lk turnir n\u0259 vaxtd\u0131r?","Tarix v\u0259 klub h\u0259l\u0259 t\u0259sdiql\u0259nm\u0259yib. T\u0259sdiql\u0259n\u0259nd\u0259 turnir kart\u0131nda g\xF6r\xFCn\u0259c\u0259k."]],Nh="",Mp='<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">';async function bp(i,e,t,n){let s=i.querySelector("[type=submit]"),r=s.textContent;s.disabled=!0,s.textContent="G\xF6nd\u0259rilir",e.textContent="";let a=!1,o={menbe:"sayt",istiqamet:"diger",sehife:location.href.split(/[?#]/)[0],utm:Object.fromEntries([...new URLSearchParams(location.search)].filter(([c])=>/^utm_(source|medium|campaign|content|term)$/.test(c))),...t};if(/^(localhost|127\.0\.0\.1|)$/.test(location.hostname))(window.__sinaq||=[]).push(o),a=!window.__yix;else try{let c=await fetch("https://awmbxktektjeaqlmfhzh.supabase.co/rest/v1/rpc/crm_giris",{method:"POST",keepalive:!0,headers:{apikey:"sb_publishable_o7Jwp5awZztFXMF0EbkH4A_c7yzgxEM","content-type":"application/json"},body:JSON.stringify({d:o})});a=c.ok&&await c.json()===!0}catch{}if(a)return n();s.disabled=!1,s.textContent=r,kt.play("sehv"),e.textContent="G\xF6nd\u0259rilm\u0259di. Yenid\u0259n yoxla v\u0259 ya ";let l=document.createElement("a");l.href=Uh("Salam. "+t.metn),l.target="_blank",l.rel="noopener",l.textContent="WhatsApp-da yaz \u2197",e.append(l)}delete mc.kabinet,delete mc.admin;var In={y:"komanda",t:"bes",ad:"",kap:"",tel:"",u:[],rol:"F\u0259rqi yoxdur",yas:"",qay:!1},gc="mur";function Ph(i){let e=new FormData(i),t=n=>(e.get(n)||"").toString().trim();for(let n of["ad","kap","tel"])e.has(n)&&(In[n]=t(n));for(let n of["y","t","yas","rol"])e.has(n)&&(In[n]=t(n));In.qay=e.has("qay");for(let n=0;n<4;n++)e.has("u"+n)&&(In.u[n]=t("u"+n))}function Sp(){let i=ts(In.t),e=In.y==="tek"||i.say===1,t=e?[{ad:In.kap}]:[{ad:In.kap,ok:1},...In.u.slice(0,i.say-1).map(r=>({ad:r}))],n=e?1:i.say,s=t.filter(r=>r.ad).length;return Se("qlob").innerHTML=`<h3 style="margin-bottom:16px">${Nt(e?In.kap||"S\u0259n":In.ad||"Komandan")} <em>${s}/${n}</em></h3>${Rp(e?1:n,t)}`,Wt.onCard({ad:In.kap||"L\u0259q\u0259bin",rol:In.y==="tek"?"Komanda axtar\u0131r":"Kapitan",oyun:`${i.ad}, ${i.n}`,uz:"kapitan"}),s}var Qy={qeydiyyat(){let i=Se("qf");if(!i)return;let e=Sp();i.oninput=()=>{Ph(i);let t=Sp();t>e&&kt.play("oldu"),e=t},i.onchange=t=>{if(Ph(i),["y","t"].includes(t.target.name)){let n=t.target.value,s=t.target.name;kt.play("bas");let r=Se("sehife").scrollTop;ha(),Se("sehife").scrollTop=r,document.querySelector(`#qf [name=${s}][value=${n}]`)?.focus({preventScroll:!0})}},i.onsubmit=t=>{t.preventDefault(),Ph(i);let n=In,s=ts(n.t),r=n.y==="tek",a=s.say===1;i.querySelectorAll("[aria-invalid]").forEach(u=>u.removeAttribute("aria-invalid"));let o=(u,h)=>{Se("qx").textContent=u;let d=i.querySelector(h);d?.setAttribute("aria-invalid","true"),d?.focus(),kt.play("sehv")};if(!r&&!a&&n.ad.length<3)return o("Komandan\u0131n ad\u0131n\u0131 yaz, \u0259n az\u0131 3 h\u0259rf.","#q-ad");if(!r&&!a&&Vt.team.some(u=>u.ad.toLocaleLowerCase("az")===n.ad.toLocaleLowerCase("az")))return o("Bu ad tutulub, ba\u015Fqa ad se\xE7.","#q-ad");if(n.kap.length<2)return o("L\u0259q\u0259bini yaz.","#q-kap");if((n.tel.match(/\d/g)||[]).length<9)return o("\u018Flaq\u0259 n\xF6mr\u0259sini tam yaz.","#q-tel");if(n.tel.replace(/\D/g,"").length>15)return o("N\xF6mr\u0259d\u0259 art\u0131q r\u0259q\u0259m var.","#q-tel");let l=[n.kap,...r||a?[]:n.u.slice(0,s.say-1).filter(Boolean)].map(u=>u.toLocaleLowerCase("az"));if(new Set(l).size<l.length)return o("Eyni l\u0259q\u0259b iki d\u0259f\u0259 yaz\u0131l\u0131b.","#q-u0");if(!n.yas)return o("Ya\u015F\u0131n\u0131 se\xE7.","[name=yas]");if(n.yas==="0")return o("Qo\u015Fulmaq \xFC\xE7\xFCn \u0259n az\u0131 16 ya\u015F laz\u0131md\u0131r.","[name=yas]");if(n.yas==="16"){o("16\u201317 ya\u015Fda m\xFCraci\u0259ti valideyn yaz\u0131r. ","[name=yas]");let u=document.createElement("a");u.href=Uh("Salam. \xD6vlad\u0131m R\u0130MA Gaming Hub turnirin\u0259 yaz\u0131lmaq ist\u0259yir."),u.target="_blank",u.rel="noopener",u.textContent="Valideyn \xFC\xE7\xFCn WhatsApp \u2197",Se("qx").append(u);return}if(!n.qay)return o("Raz\u0131l\u0131q olmadan n\xF6mr\u0259ni saxlaya bilmirik.","[name=qay]");{let u=l.length>1?" Hey\u0259t "+[n.kap,...n.u.slice(0,s.say-1).filter(Boolean)].join(", ")+".":"";bp(i,Se("qx"),{website:i.website.value,ad:n.kap,telefon:n.tel,maraq:`Gaming Hub, ${s.ad} ${s.n}`,metn:`Gaming Hub siyah\u0131s\u0131. ${s.ad}, ${s.n}. ${r||a?(a?"T\u0259k oyun":"T\u0259k g\u0259lir, komanda axtar\u0131r")+". Rol "+n.rol:"Komanda "+n.ad}.${u} Ya\u015F 18 v\u0259 yuxar\u0131.`},()=>{Vt.kart={ad:n.kap,rol:r||a?n.rol:"Kapitan",oyun:`${s.ad}, ${s.n}`,uz:"kapitan"},mo(),Nh=n.kap,ha(),Se("sehife").scrollTop=0,Wt.onCard(Dh()),kt.play("bes"),Wt.toast("\u2713","Siyah\u0131dasan")});return}Vt.kart={ad:n.kap,rol:r?n.rol:"Kapitan",oyun:`${s.ad}, ${s.n}`,uz:"kapitan"};let c={id:_p("t"),ad:r||a?n.kap:n.ad,t:n.t,kap:n.kap,uzv:[{ad:n.kap,ok:1},...r||a?[]:n.u.slice(0,s.say-1).filter(Boolean).map(u=>({ad:u,ok:0}))],st:"yigilir",kod:Ky(),q:""};Vt.team.push(c),Vt.me=c.id,mo(),Wt.onCard(Dh()),kt.play("bes"),Wt.toast(`1/${s.say}`,r?"S\u0259ni siyah\u0131ya yazd\u0131q":"Komanda a\xE7\u0131ld\u0131"),location.hash="#kabinet"}},kabinet(){let i=Vt.team.find(n=>n.id===Vt.me);if(!i)return;let e=ts(i.t),t=n=>{mo();let s=Se("sehife").scrollTop;ha(),Se("sehife").scrollTop=s,kt.play(n)};Se("sehife").querySelectorAll("[data-ok]").forEach(n=>{n.onclick=()=>{n.dataset.ok==="+"?i.uzv.push({ad:["K\xF6lg\u0259","T\u0131q","Mavi","Sakit","Ley"].find(r=>!i.uzv.some(a=>a.ad===r)),ok:1}):i.uzv[n.dataset.ok].ok=1;let s=i.uzv.filter(r=>r.ok).length;t(s>=e.say?"bes":"oldu"),Wt.toast(`${s}/${e.say}`,s>=e.say?"Komanda tamd\u0131r":"Oyun\xE7u t\u0259sdiql\u0259di")}}),Tp({gonder:()=>{i.st="yoxlama",i.q="",t("oldu")},checkin:()=>{i.st="oyun",t("zerbe")},mubahise:()=>{i.st="mubahise",i.q="Kapitan hesabla raz\u0131 deyil, ekran \u015F\u0259kli g\xF6nd\u0259rib.",t("sehv")},kopya:async n=>{try{await navigator.clipboard.writeText(i.kod),n.textContent="Kopyaland\u0131 \u2713"}catch{n.textContent="Kodu \u0259l il\u0259 k\xF6\xE7\xFCr"}kt.play("oldu")}}),Se("hf")&&(Se("hf").onsubmit=n=>{n.preventDefault();let s=Se("hs").value.trim();if(!/^\d{1,2}\s*[-–]\s*\d{1,2}$/.test(s)){Wt.toast("!","Hesab\u0131 13-9 kimi yaz"),kt.play("sehv");return}i.hs=s,i.st="netice",t("zerbe")})},biznes(){let i=()=>{let e=t=>+Se("h-"+t).value;for(let t of["yer","saat","qiy"])Se("o-"+t).textContent=String(e(t)).replace(".",",");Se("cem").textContent=String(Math.round(e("yer")*e("saat")*e("qiy")*30)).replace(/\B(?=(\d{3})+$)/g,"\xA0")+" AZN"};Se("hes").oninput=()=>{i(),kt.play("tik")},i(),Se("sehife").querySelectorAll("[data-n]").forEach(e=>{e.onclick=()=>{kt.play("bas"),document.querySelector(`#pf [value="${e.dataset.n}"]`).checked=!0,Se("pmur").scrollIntoView({behavior:"smooth"}),setTimeout(()=>Se("p-ad").focus({preventScroll:!0}),500)}}),Se("pf").onsubmit=e=>{e.preventDefault();let t=Se("p-ad").value.trim(),n=Se("p-tk").value.trim();if(!t||!n){Se("px").textContent=t?"T\u0259klifinizi bir c\xFCml\u0259 il\u0259 yaz\u0131n.":"Biznesin ad\u0131n\u0131 yaz\u0131n.",Se(t?"p-tk":"p-ad").focus(),kt.play("sehv");return}{let s=Se("p-sx").value.trim(),r=Se("p-tel").value.trim(),a=r.replace(/\D/g,"").length,o=(u,h)=>{Se("px").textContent=u,Se(h).focus(),kt.play("sehv")};if(s.length<2)return o("\u018Flaq\u0259dar \u015F\u0259xsin ad\u0131n\u0131 yaz\u0131n.","p-sx");if(a<9||a>15)return o("\u018Flaq\u0259 n\xF6mr\u0259sini tam yaz\u0131n.","p-tel");if(!Se("p-raz").checked)return o("G\xF6nd\u0259rm\u0259k \xFC\xE7\xFCn raz\u0131l\u0131q laz\u0131md\u0131r.","p-raz");let l=new FormData(e.target).get("nov"),c=e.target;bp(c,Se("px"),{website:c.website.value,ad:s,sirket:t,telefon:r,maraq:"Gaming Hub partnyorlu\u011Fu, "+l,metn:`Gaming Hub partnyorlu\u011Fu. ${l}, ${t}. T\u0259klif ${n}`},()=>{kt.play("oldu"),c.innerHTML='<div class="msj yax" tabindex="-1"><b>M\xFCraci\u0259tiniz biz\u0259 \xE7atd\u0131</b>Yoxlay\u0131b yazd\u0131\u011F\u0131n\u0131z n\xF6mr\u0259 il\u0259 \u0259laq\u0259 saxlayaca\u011F\u0131q.</div>',c.firstChild.focus()});return}Vt.par.unshift({id:_p("p"),ad:t,nov:new FormData(e.target).get("nov"),tk:n,st:"yeni"}),mo(),kt.play("oldu"),e.target.innerHTML='<div class="msj yax"><b>M\xFCraci\u0259t yaz\u0131ld\u0131</b>N\xFCmun\u0259 admin panelind\u0259 g\xF6r\xFCn\xFCr.<div class="dyler" style="margin-top:16px"><a class="dy qr" href="#admin" id="pgo">Admin g\xF6z\xFC il\u0259 bax \u2192</a></div></div>',gc="par"}},admin(){let i=e=>{mo();let t=Se("sehife").scrollTop;ha(),Se("sehife").scrollTop=t,kt.play(e)};Se("sehife").querySelectorAll("[data-tab]").forEach(e=>{e.onclick=()=>{gc=e.dataset.tab,i("bas")}}),Tp({sifir:()=>{Vt=Lh(),i("bagla")}}),Se("sehife").querySelectorAll(".is").forEach(e=>{let{id:t,p:n,s}=e.dataset;e.querySelectorAll("[data-d]").forEach(r=>{r.onclick=()=>{let a=r.dataset.d;if(t){let o=Vt.team.find(l=>l.id===t);a==="tekrar"?(o.st="oyun",o.q=""):a==="legv"?(o.st="bitdi",o.q="Admin n\u0259tic\u0259ni l\u0259\u011Fv etdi."):(o.st=a,o.q=["duzelis","redd"].includes(a)?e.querySelector("select").value+".":a==="bitdi"?"Admin hesab\u0131 t\u0259sdiql\u0259di.":""),Wt.toast("\u2713",`${o.ad}, q\u0259rar yaz\u0131ld\u0131`)}else n?Vt.par.find(o=>o.id===n).st=a:Vt.sor.find(o=>o.id===s).st=a;i(["redd","legv","imtina"].includes(a)?"bagla":"oldu")}})})}},Tp=i=>Se("sehife").querySelectorAll("[data-a]").forEach(e=>{i[e.dataset.a]&&(e.onclick=()=>i[e.dataset.a](e))}),Cp=()=>{let i=location.hash.slice(1);return mc[i]?i:""};function ha(){let i=Cp();i&&(Se("sehife").innerHTML=mc[i]()+Zy,Qy[i]?.(),Se("sehife").querySelectorAll("[data-t]").forEach(e=>e.addEventListener("click",()=>{In.t=e.dataset.t})),Se("sehife").querySelectorAll("[data-m]").forEach(e=>{e.onclick=()=>da(!0)}))}function Ap(i){let e=Cp(),t=!Se("sehife").hidden;document.documentElement.classList.toggle("sehifede",!!e),Se("sehife").hidden=!e,Se("nav").classList.remove("ac"),Se("men").setAttribute("aria-expanded",!1),document.querySelectorAll("#nav a").forEach(n=>{n.hash.slice(1)===e?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")}),e?(ha(),Se("sehife").scrollTop=0,i!==!0&&(kt.play("zerbe"),Se("sehife").focus({preventScroll:!0})),Wt.skip()):(Se("sehife").innerHTML="",t&&kt.play("kecid")),Wt.onPage(!!e)}var ev=[[/tək|komandam yox|adam çat|oyunçu tap|beşinci/,'T\u0259k g\u0259lm\u0259k olar. Qeydiyyatda "T\u0259k g\u0259lir\u0259m" se\xE7, oyununa v\u0259 roluna uy\u011Fun komanda axtar\u0131r\u0131q.',["Qeydiyyat","#qeydiyyat"]],[/təsdiq|yoxlan|qəbul|admin/,"\u018Fvv\u0259l h\u0259r oyun\xE7u i\u015Ftirak\u0131n\u0131 \xF6z\xFC t\u0259sdiql\u0259yir. Sonra kapitan g\xF6nd\u0259rir, admin yoxlay\u0131r. Cavab s\u0259b\u0259bi il\u0259 kapitana yaz\u0131l\u0131r.",["Qaydalar","#qaydalar"]],[/kapitan/,"Kapitan komandan\u0131 a\xE7\u0131r, m\xFCraci\u0259ti g\xF6nd\u0259rir, oyun g\xFCn\xFC g\u0259li\u015Fi qeyd edir, n\u0259tic\u0259ni yaz\u0131r.",["Qaydalar","#qaydalar"]],[/qeydiyyat|yazıl|qoşul|necə başla/,"Turniri se\xE7, l\u0259q\u0259bini, n\xF6mr\u0259ni v\u0259 komandan\u0131 yaz. Tarix t\u0259sdiql\u0259n\u0259nd\u0259 s\u0259n\u0259 yazaca\u011F\u0131q.",["Turnir\u0259 qo\u015Ful","#qeydiyyat"]],[/yaş|valideyn|16|17/,"16 ya\u015F\u0131ndan qo\u015Fulmaq olar. 16\u201317 ya\u015Fda valideyn raz\u0131l\u0131\u011F\u0131 laz\u0131md\u0131r, m\xFCraci\u0259ti valideyn yaz\u0131r.",["Qaydalar","#qaydalar"]],[/partnyor|klub|mağaza|sponsor|biznes|reklam/,"Klub, ma\u011Faza v\u0259 brend \xFC\xE7\xFCn ayr\u0131ca s\u0259hif\u0259 var. Orada \u015F\u0259rtl\u0259r v\u0259 m\xFCraci\u0259t formas\u0131 g\xF6r\xFCn\xFCr.",["Biznes \xFC\xE7\xFCn","#biznes"]],[/qayda|qadağa|hiylə|cheat|gecik|mübahisə|nəticə/,"Gecikm\u0259 h\u0259ddi 15 d\u0259qiq\u0259dir, m\xFCbahis\u0259 mat\xE7dan sonra 30 d\u0259qiq\u0259 \u0259rzind\u0259 a\xE7\u0131l\u0131r. Tam qayda bir s\u0259hif\u0259d\u0259dir. H\u0259l\u0259 qaralamad\u0131r.",["Qaydalar","#qaydalar"]],[/üstünlük|endirim|kod|kupon/,"Aktiv \xFCst\xFCnl\xFCk h\u0259l\u0259 yoxdur. Partnyorla raz\u0131la\u015Fanda \u015F\u0259rti s\u0259hif\u0259d\u0259 yaz\u0131lacaq.",["\xDCst\xFCnl\xFCkl\u0259r","#ustunluk"]],[/qiymət|pul|haqq|neçəyə|mükafat|tarix|nə vaxt|harada|ünvan/,"Tarix, \xFCnvan, haqq v\u0259 m\xFCkafat h\u0259l\u0259 t\u0259sdiql\u0259nm\u0259yib, ona g\xF6r\u0259 r\u0259q\u0259m demir\u0259m. T\u0259sdiql\u0259n\u0259nd\u0259 turnir kart\u0131nda yaz\u0131lacaq.",["Turnirl\u0259r","#turnirler"]],[/salam|hey|hello/,"Salam. Turnir, komanda, qayda v\u0259 partnyorluq bar\u0259d\u0259 soru\u015F.",null]];function fc(i,e,t){let n=document.createElement("p");if(n.textContent=i,e&&(n.className="men"),t){let s=document.createElement("a");s.href=t[1],s.textContent=t[0]+" \u2192",t[1][0]==="#"?s.onclick=()=>{innerWidth<860&&da(!1)}:(s.target="_blank",s.rel="noopener"),n.append(document.createElement("br"),s)}Se("mlog").append(n),Se("mlog").scrollTop=1e6}function wp(i){fc(i,!0);let e=i.toLocaleLowerCase("az"),t=ev.find(([n])=>n.test(e));setTimeout(()=>{t?fc(t[1],!1,t[2]):fc("Bunu d\u0259qiq bilmir\u0259m. Komandaya WhatsApp-da yaz, adam cavab versin.",!1,["WhatsApp +994 55 233 84 04",Uh("Salam. R\u0130MA Gaming Hub il\u0259 ba\u011Fl\u0131 sual\u0131m var. "+i)]),kt.play("mentor")},350)}function da(i){Se("mentor").hidden=!i,Se("mbtn").hidden=i,kt.play(i?"mentor":"bagla"),i?(Se("mlog").children.length||fc("Salam, m\u0259n Mentoram, avtomatik k\xF6m\u0259k\xE7i. Sor\u011Funu m\u0259n\u0259 ver."),Se(innerWidth<860?"mbag":"msual").focus({preventScroll:!0})):Se("mbtn").focus({preventScroll:!0})}function Ip(i){kt=i,Wt.sound(!1),Se("ses").onclick=()=>{let e=!kt.isOn();kt.set(e),Wt.sound(e),e&&kt.play("oldu")},Se("men").onclick=()=>{let e=Se("nav").classList.toggle("ac");Se("men").setAttribute("aria-expanded",e),kt.play("bas")},Se("mbtn").onclick=()=>da(!0),Se("mbag").onclick=()=>da(!1),addEventListener("keydown",e=>{e.key==="Escape"&&!Se("mentor").hidden&&da(!1)}),Se("mform").onsubmit=e=>{e.preventDefault();let t=Se("msual").value.trim();t&&(Se("msual").value="",wp(t))};for(let e of["Komandam yoxdur","T\u0259sdiq nec\u0259 olur?","Kapitan n\u0259 edir?","Klubum var"]){let t=document.createElement("button");t.type="button",t.textContent=e,t.onclick=()=>wp(e),Se("mcip").append(t)}document.addEventListener("pointerover",e=>{e.pointerType==="mouse"&&e.target.closest?.("a,button,.sec label")&&kt.play("tik")}),addEventListener("hashchange",Ap),Ap(!0)}var gt=i=>document.getElementById(i),tn=(...i)=>new P(...i),rr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),sn=(i,e,t)=>(t=rr((t-i)/(e-i)),t*t*(3-2*t)),yo=document.documentElement,Ps=matchMedia("(pointer:coarse)").matches||innerWidth<760,xo="#151515",bn="#FFFDF7",Yt="#FF6500",un="#5845C7",xc="#C7EF1E",qt=!1;try{qt=localStorage.getItem("gaming-hereket")==="off"}catch{}async function tv(){let i=y=>{document.querySelectorAll("#yuva i").forEach((A,R)=>A.classList.toggle("dolu",y*4.01>=R+1))};i(.1);let e=new Ga({canvas:gt("sehne"),antialias:!1,powerPreference:"high-performance"});e.toneMapping=na,e.toneMappingExposure=1;let t=new Wa,n=new jt(50,1,.03,60);t.background=new Me("#07060d"),t.fog=new yl("#0b0817",.018),await Promise.all(["900 80px Inter","700 40px Inter","500 30px Inter"].map(y=>document.fonts.load(y,"\u018F\u0130\u015F\u011F").catch(()=>0))),i(.3);let s=await new Js().loadAsync("isiq.png");s.colorSpace=Ot,s.channel=1,s.flipY=!1,s.generateMipmaps=!1,s.minFilter=fn,i(.6);let r=new Js,a={},o=async(y,A)=>{let R=await r.loadAsync(y+".webp");return R.wrapS=R.wrapT=pi,R.anisotropy=8,A&&(R.colorSpace=Ot),R},[l,c,u]=await Promise.all([new ao().loadAsync("esya.glb"),new ao().loadAsync("maskot.glb"),o("deri-n"),...["kerpic","asfalt","beton"].map(async y=>{let[A,R]=await Promise.all([o(y,1),o(y+"-n")]);a[y]={map:A,normalMap:R}})]),h=y=>up(l.scene.getObjectByName(y)),d=hp(c);i(.76);let f=new io(new gi(1,1),{textureWidth:512,textureHeight:512,multisample:Ps?0:4,clipBias:.002});f.rotation.x=-Math.PI/2,f.updateMatrixWorld(!0);let g=f.getRenderTarget();g.texture.generateMipmaps=!0,g.texture.minFilter=On;let x={tR:{value:g.texture},mR:{value:new Ye}},m=f.matrixWorld.clone().invert(),p={},M=y=>p[y]||=a[y]||sp(y,Ps?256:512),S={asfalt:["#6d6b75",.9,0,"asfalt",.27,1],fasad:["#6a6872",.5,.1,"metal",.8,.3],kerpic:["#77747c",.92,0,"kerpic",.36,1.2],beton:["#a5a3a8",.85,0,"beton",.4,.8],metal:["#45434d",.35,.85,"metal",1,.3],epoksi:["#4e4a5a",.35,0,"beton",.3,.15],tavan:["#3a3843",.85,0,"beton",.4,.5],divar:["#85828c",.55,0,"beton",.34,.8],panel:["#95929c",.4,.1,"divar",.9,.3],lovhe:["#55525c",.6,0,"divar",.8,.4],xalca:["#5b5962",.95,0,"xalca",1.6,1],divar2:["#85828c",.75,0,"beton",.34,.9],masa:["#4b4854",.38,.1,"metal",.7,.2]},v={asfalt:1,epoksi:.85,xalca:0},U=Array(5).fill(null),I=[],D={},N=[];function w(y,A){let R=y+A;if(D[R])return D[R];let[B,K,ce,Ce,Be,At]=S[y],lt=M(Ce),je=D[R]=new ni({color:B,roughness:K,metalness:ce,normalMap:lt.normalMap,map:lt.map,normalScale:new ee(At,At),lightMap:s,lightMapIntensity:lo.max*[6.5,2.1,5.2,4.4,2.3][A]});return je.userData={r:A,rep:Be,floor:v[y],bake:!0},N.push(je),je.onBeforeCompile=ut=>{if(ut.fragmentShader=ut.fragmentShader.replace("#include <lights_fragment_maps>",st.lights_fragment_maps.replace("iblIrradiance += getIBLIrradiance( geometryNormal );","")),!v[y])return;Object.assign(ut.uniforms,x),ut.vertexShader=ut.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <project_vertex>",`#include <project_vertex>
wP=(modelMatrix*vec4(transformed,1.)).xyz;`);let Ae=y==="asfalt";ut.fragmentShader=ut.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tR;uniform mat4 mR;varying vec3 wP;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h2(i),h2(i+vec2(1,0)),q.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),q.x),q.y);}
float pud(vec2 p){return ${Ae?"smoothstep(.31,.5,n2(p*.55)*.62+n2(p*1.7+4.)*.28+n2(p*6.)*.1)":".55+.2*n2(p*1.3)"};}`).replace("#include <map_fragment>",`#include <map_fragment>
float pw=pud(wP.xz);${Ae?"diffuseColor.rgb*=mix(1.,.38,pw);":""}`).replace("#include <opaque_fragment>",`{vec4 rc=mR*vec4(wP,1.);vec2 uv=rc.xy/rc.w;vec3 vd=normalize(cameraPosition-wP);float fr=${Ae?".2":".13"}+.95*pow(1.-clamp(vd.y,0.,1.),4.);
vec2 nd=(normal.xy-normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz).xy)*${Ae?".11*(1.-pw*.93)":".02"};vec3 a=vec3(0.);float rr=${Ae?"mix(.035,.0035,pw)":"mix(.022,.009,pw)"},j=h2(gl_FragCoord.xy)*6.283;
for(int i=0;i<8;i++){float f=float(i),q=sqrt((f+.5)/8.)*rr,g=f*2.4+j;a+=texture2D(tR,uv+nd+vec2(cos(g),sin(g)*2.2)*q,${Ae?"mix(3.2,.6,pw)":"1.8"}).rgb;}
outgoingLight+=min(a/8.,vec3(14.))*fr*${Ae?"mix(.55,1.,pw)":".8"};}
#include <opaque_fragment>`)},je.customProgramCacheKey=()=>y==="asfalt"?"a":v[y]?"f":"w",je}let b={},C=Array.from({length:6},()=>new Zt);t.add(...C),vh.forEach((y,A)=>{if(y.vis===!1)return;if(y.e){let B=b["led"+y.r]||={led:1,r:y.r,p:[],n:[],c:[],ix:[]};for(let K=0;K<6;K++)$(B,y,K,null,y.e);return}let R=b[y.m+y.r]||={m:y.m,r:y.r,p:[],n:[],u:[],l:[],ix:[]};ip(y).forEach(B=>$(R,y,B,lo.f[A*6+B]))});function $(y,A,R,B,K){let ce=y.p.length/3,Ce=[[0,0],[1,0],[1,1],[0,1]].map(([je,ut])=>np(A,R,je,ut)),Be=tp[R],At=tn(...Ce[0]),lt=tn().crossVectors(tn(...Ce[1]).sub(At),tn(...Ce[2]).sub(At)).dot(tn(...Be))>0;Ce.forEach((je,ut)=>{if(y.p.push(...je),y.n.push(...Be),K)y.c.push(...K);else{let Ae=R>>1,Ve=Ae===0?[je[2],je[1]]:Ae===1?[je[0],je[2]]:[je[0],je[1]],Gt=S[A.m][4];y.u.push(Ve[0]*Gt,Ve[1]*Gt),y.l.push((B[0]+(ut===1||ut===2?B[2]:0))/lo.W,(B[1]+(ut>1?B[3]:0))/lo.H)}}),y.ix.push(...(lt?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(je=>je+ce))}for(let y of Object.values(b)){let A=new Lt,R=(K,ce,Ce)=>A.setAttribute(K,new dt(ce,Ce));R("position",y.p,3),R("normal",y.n,3),A.setIndex(y.ix),y.led?R("color",y.c,3):(R("uv",y.u,2),R("uv1",y.l,2));let B=new it(A,y.led?new Bt({vertexColors:!0}):w(y.m,y.r));y.led&&B.material.color.setScalar([.5,.4,.42,.42,.42][y.r]),C[y.r].add(B),v[y.m]&&I.push(B)}let k=[0,1,2,3,4].map(y=>{let A=(B,K,ce,Ce={})=>{let Be=new ni({color:B,roughness:K,metalness:ce,vertexColors:!0,...Ce});return Be.userData={r:y},N.push(Be),Be},R={normalMap:u,normalScale:new ee(.7,.7)};return{deri:A("#26232d",.4,0,R),vurgu:A(un,.46,0,R),vurguN:A(Yt,.46,0,R),xrom:A("#c9c8d2",.18,1),qizil:A("#ffb765",.19,1),plastik:A("#1d1b23",.38,.1),duyme:A("#24222b",.5,0),xalca:A("#1b1922",.95,0),parca:A("#2c2838",.92,0),ag:A("#f1eef0",.3,0),isiqli:new Bt({color:new Me(un).multiplyScalar(2.6)}),isiqliN:new Bt({color:new Me(Yt).multiplyScalar(1.7)})}}),W=(y,A,R={})=>{let B=new Zt;return y.forEach(([K,ce])=>B.add(new it(ce,k[A][R[K]||K]))),B},Z=(y,A,R)=>{let B=document.createElement("canvas");B.width=y,B.height=A,R(B.getContext("2d"),y,A);let K=new Jr(B);return K.colorSpace=Ot,K.anisotropy=8,K},X=(y,A,R,B,K={})=>new it(new gi(y,A),new Bt({map:R,color:new Me(B,B,B),...K})),ne=(y,A,R=900)=>{y.font=`${R} ${A}px Inter, sans-serif`,"letterSpacing"in y&&(y.letterSpacing=R===900?-A*.045+"px":"0px")},Y={value:0},me={value:0},we=(y,A)=>{let R=new Bt({color:new Me(y).multiplyScalar(A)});return R.onBeforeCompile=B=>{B.uniforms.uT=Y,B.uniforms.uP=me,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp;`).replace("#include <project_vertex>",`#include <project_vertex>
lp=(modelMatrix*vec4(transformed,1.)).xyz;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp;uniform float uT,uP;`).replace("#include <opaque_fragment>",`float sl=lp.y-(lp.y>5.05?5.78:4.27)-lp.x*.035;if(abs(sl)<.021)discard;float sh=fract((lp.x+lp.y*.6)*.05-uT*.16);outgoingLight*=.86+1.1*smoothstep(.06,0.,abs(sh-.5)*.9);outgoingLight*=mix(1.,step(.35,fract(sin(floor(uT*22.)*7.1)*91.)),uP);
#include <opaque_fragment>`)},R},Re=(y,A,R,B,K,ce,Ce=0,Be=.1)=>{let At=Sh(y,Mh,A,.2,.2),lt=new Zt;return lt.add(new it(At.face,we(B,K)),new it(At.side,k[Ce].plastik)),lt.position.set(ce,R,Be),C[Ce].add(lt),{g:lt,w:At.w}},Je=Re("4/5",1.28,5.2,Yt,1.4,0),_t=Re("5/5",1.28,5.2,xc,1.05,0),Q=Re("S\u018FN",1.28,5.2,bn,1.15,0);{let y=Je.w+.5+Q.w;Je.g.position.x=_t.g.position.x=-y/2+Je.w/2-.12,Q.g.position.x=y/2-Q.w/2-.12,_t.g.visible=!1}Re("\xC7ATMIRSAN",1.06,3.78,bn,1.15,-.1);let ue=new ni({color:"#0c0b14",roughness:.06,metalness:.2,transparent:!0,opacity:.34});ue.userData={r:0},N.push(ue);let Le=[-1,1].map(y=>{let A=new Zt,R=new it(new ei(1.24,2.84,.02),ue);R.position.set(0,1.44,0),A.add(R);for(let[K,ce,Ce,Be]of[[.05,2.86,-.62,1.44],[.05,2.86,.62,1.44],[1.28,.06,0,.04],[1.28,.06,0,2.86]]){let At=new it(Qi(new ei(K,ce,.05)),k[0].plastik);At.position.set(Ce,Be,0),A.add(At)}let B=new it(Qi(new Ms(.015,.015,.9,14)),k[0].xrom);return B.position.set(-y*.5,1.15,.06),A.add(B),A.position.set(y*.65,0,-.2),A.userData.s=y,t.add(A),A}),de=Ps?260:700,ke=new Float32Array(de*6);for(let y=0;y<de;y++){let A=(Math.random()-.5)*13,R=Math.random()*9,B=.6+Math.random()*14;ke.set([A,R,B,A+.012,R+.24,B],y*6)}let Ke=new Lt;Ke.setAttribute("position",new Pt(ke,3));let We=new Zr(Ke,new Ys({color:"#a9a2e8",transparent:!0,opacity:.2,depthWrite:!1}));We.frustumCulled=!1,C[0].add(We);let xt=Z(128,128,y=>{let A=y.createRadialGradient(64,64,0,64,64,64);A.addColorStop(0,"rgba(255,255,255,1)"),A.addColorStop(.4,"rgba(255,255,255,.28)"),A.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=A,y.fillRect(0,0,128,128)}),ie=(y,A,R,B,K,ce,Ce)=>{let Be=new vl(new qa({map:xt,color:ce,opacity:Ce,transparent:!0,blending:xs,depthWrite:!1,fog:!1}));return Be.position.set(y,A,R),Be.scale.set(B,K,1),t.add(Be),Be},ae=(y,...A)=>{let R=ie(...A);return C[y].add(R),R};ae(0,0,4.4,.9,11,6.5,Yt,.11),ae(0,0,1.4,.5,6,5,"#ffcf9a",.12),ae(1,0,1.6,-12,5,4,un,.18);let L=[["Arenalar",()=>h("chair"),"chair"],["Turnirl\u0259r",()=>h("cup")],["\xDCst\xFCnl\xFCkl\u0259r",()=>h("headset")],["Biznes \xFC\xE7\xFCn",op]],Oe=L.map(([y,A,R],B)=>{let[K,ce]=nc[B],Ce=W(A(),1,B%3?{vurgu:"vurguN",isiqli:"isiqliN"}:{}),Be=new Zt;Ce.scale.setScalar(R?.47:B===1?.33:.42),Ce.position.y=R?-.33:.03,Be.add(Ce),Be.position.set(K,ce+.03,-13.21),C[1].add(Be);let At=X(1.06,.2,Z(1060,200,(je,ut,Ae)=>{ne(je,128),je.textAlign="center",je.textBaseline="middle",je.fillStyle=bn,je.fillText(y.toLocaleUpperCase("az"),ut/2,Ae/2+6,ut-30)}),1,{transparent:!0});At.position.set(K,ce-.575,-12.992),C[1].add(At);let lt=new it(new gi(1.24,1.12),new Bt({visible:!1}));return lt.position.set(K,ce-.06,-12.96),lt.userData.i=B,t.add(lt),{w:Be,hit:lt,k:0}});for(let[y,A,R,B,K,ce,Ce]of[[-.5,2.85,-10.7,"#fff1e0",34,0,1.6],[.9,.6,-10.6,"#cfc4ff",14,.2,1.4]]){let Be=new ta(B,K,6,.52,.9,2);Be.position.set(y,A,R),Be.target.position.set(ce,Ce,-13.3),t.add(Be,Be.target)}let oe=_h.flatMap((y,A)=>Array.from({length:aa},(R,B)=>({x:ic(B),z:y.z,s:y.s,k:A,i:B,hero:A===oo.row&&B===oo.i,mas:A===1&&[1,3,7].includes(B)})).slice(y.n0||0)),fe=new zt;function pe(y,A,R){y.forEach(([B,K])=>{for(let ce of R[B]?[0,1]:[0]){let Ce=oe.filter(At=>!R[B]||At.k===1==!!ce),Be=new _s(K,k[2][ce?R[B]:B],Ce.length);Ce.forEach((At,lt)=>{A(At),fe.updateMatrix(),Be.setMatrixAt(lt,fe.matrix)}),Be.frustumCulled=!1,C[2].add(Be)}})}let qe=y=>{let A=Math.sin(y.x*91.7+y.z*37.1)*4375.5;return A-Math.floor(A)};pe(h("chair"),y=>{fe.position.set(y.x+(y.hero?.72:y.mas?0:(qe(y)-.5)*.08),0,y.z+y.s*(y.hero?1.25:.85)),fe.rotation.set(0,(y.s>0?Math.PI:0)+(y.hero?.9:y.mas?0:(qe(y)-.5)*.7),0)},{vurgu:"vurguN"});let Ee=y=>{fe.position.set(y.x,0,y.z),fe.rotation.set(0,y.s>0?0:Math.PI,0)};pe(rp(),y=>{Ee(y),fe.position.z=sc(y)},{}),pe(ap(),Ee,{isiqli:"isiqliN"});let E=[Z(640,360,(y,A,R)=>{for(let B=0;B<9;B++)y.fillStyle=B%2?"#1f8a45":"#2aa254",y.fillRect(B*A/9,0,A/9+1,R);y.strokeStyle="#eafff0",y.lineWidth=4,y.strokeRect(24,40,A-48,R-60),y.beginPath(),y.moveTo(A/2,40),y.lineTo(A/2,R-20),y.moveTo(A/2+56,R/2+10),y.arc(A/2,R/2+10,56,0,7),y.stroke(),y.strokeRect(24,120,90,150),y.strokeRect(A-114,120,90,150);for(let B=0;B<20;B++)y.fillStyle=B%2?Yt:un,y.beginPath(),y.arc(60+B*97%520,70+B*61%250,9,0,7),y.fill();y.fillStyle=xo,y.fillRect(230,0,180,34),y.fillStyle=bn,ne(y,24),y.textAlign="center",y.fillText("2   1",A/2,26)}),Z(640,360,(y,A,R)=>{let B=y.createLinearGradient(0,0,0,190);B.addColorStop(0,"#1b1147"),B.addColorStop(1,"#ff7a2b"),y.fillStyle=B,y.fillRect(0,0,A,190),y.fillStyle="#140d2c";for(let K=0;K<18;K++)y.fillRect(K*38,160-K*53%90,34,130);y.fillStyle="#17131f",y.fillRect(0,190,A,170),y.fillStyle="#39324a",y.beginPath(),y.moveTo(300,190),y.lineTo(340,190),y.lineTo(760,360),y.lineTo(-120,360),y.fill(),y.fillStyle=bn;for(let K=0;K<6;K++){let ce=196+K*K*6;y.fillRect(A/2-1-K,ce,2+K*2,4+K*4)}y.fillStyle=un,y.beginPath(),y.roundRect(250,270,140,56,16),y.fill(),y.fillStyle="#ff3b2f",y.fillRect(262,292,26,10),y.fillRect(352,292,26,10)}),Z(640,360,(y,A,R)=>{y.fillStyle="#1a2536",y.fillRect(0,0,A,R),y.fillStyle="#27405a";for(let B=0;B<7;B++)y.fillRect(B*100-20,60+B*47%70,80,220);y.fillStyle="#56442f",y.fillRect(0,260,A,100),y.fillStyle="#7b5d3a",y.fillRect(80,200,110,90),y.fillRect(430,180,130,110),y.strokeStyle=xc,y.lineWidth=3;for(let[B,K]of[[-22,-8],[8,22]])y.beginPath(),y.moveTo(A/2+B,R/2),y.lineTo(A/2+K,R/2),y.moveTo(A/2,R/2+B),y.lineTo(A/2,R/2+K),y.stroke();y.fillStyle="rgba(0,0,0,.5)",y.fillRect(16,312,150,32),y.fillStyle=bn,ne(y,22),y.fillText("100",28,336),y.fillStyle=Yt,y.fillRect(80,322,76,12)}),Z(640,360,(y,A,R)=>{let B=y.createLinearGradient(0,0,A,R);B.addColorStop(0,un),B.addColorStop(1,Yt),y.fillStyle=B,y.fillRect(0,0,A,R),y.fillStyle=bn,ne(y,92),y.textAlign="center",y.fillText("MASA 3/5",A/2,180,560),ne(y,28,700),y.fillText("\u0130ki n\u0259f\u0259r laz\u0131md\u0131r",A/2,236)})],_=Z(1280,720,(y,A,R)=>{let B=gt("ekran").dataset;y.fillStyle=xo,y.fillRect(0,0,A,R),y.fillStyle=bn,ne(y,104),y.fillText(B.ad.toLocaleUpperCase("az"),70,180),ne(y,34,500),y.fillText(B.alt,74,240);for(let K=0;K<20;K++)y.fillStyle=Lp.includes(K)?"#3a363f":un,y.beginPath(),y.roundRect(74+K%10*112,310+(K/10|0)*126,96,96,12),y.fill();y.fillStyle=Yt,y.fillRect(74,588,330,78),y.fillStyle=xo,ne(y,34,700),y.fillText("Yer tut",170,639)});oe.forEach(y=>{let A=X(.7,.394,y.hero?_:E[(y.i*3+y.k)%4],(y.hero,.95));A.position.set(y.x,1.152,sc(y)+y.s*.0105),y.s<0&&(A.rotation.y=Math.PI),C[2].add(A)});let V=await new Promise(y=>{let A=new Image;A.onload=()=>y(A),A.onerror=()=>y(null),A.src="rima-gaming-hub-aciq-yazi.svg"}),J=X(4.6,2.15,Z(1840,860,(y,A,R)=>{let B=y.createLinearGradient(0,0,A,R);B.addColorStop(0,"#2b1f78"),B.addColorStop(.6,"#5845C7"),B.addColorStop(1,"#8a3a4f"),y.fillStyle=B,y.fillRect(0,0,A,R),V&&y.drawImage(V,90,70,620,620*140/751),y.fillStyle=bn,ne(y,330),y.fillText("PC ZALI",78,560,A-160),ne(y,64,700),y.fillText("Masan haz\u0131rd\u0131r, komandan g\u0259lir",92,720),y.fillStyle="rgba(0,0,0,.16)";for(let K=0;K<R;K+=6)y.fillRect(0,K,A,2)}),1.05);J.rotation.y=-Math.PI/2,J.position.set(gn-.055,1.975,-11.4),C[2].add(J),ae(2,gn-.8,2,-11.4,7,5,un,.1),i(.8);let se=It.x1-It.x0-.3,j=X(se,1.1,Z(2048,440,(y,A,R)=>{let B=y.createLinearGradient(0,0,A,0);B.addColorStop(0,un),B.addColorStop(.55,"#B95D50"),B.addColorStop(1,Yt),y.fillStyle=B,y.fillRect(0,0,A,R),y.fillStyle=bn,ne(y,190),y.fillText("PARTNYOR GU\u015E\u018FS\u0130",70,235,A-140),ne(y,74,700),y.fillText("Klub, ma\u011Faza v\u0259 brend \xFC\xE7\xFCn ayr\u0131lm\u0131\u015F yer",78,355)}),1);j.rotation.y=Math.PI,j.position.set((It.x0+It.x1)/2,2.17,It.z-.032),C[2].add(j);let Ne=[],ge=(y,A,R,B,K)=>{let ce=W(y,2,K),Ce=new Zt;ce.scale.setScalar(R),ce.position.y=B,Ce.add(ce),Ce.position.set(It.ped[A][0],.96,It.ped[A][1]),C[2].add(Ce),Ne.push(Ce)};ge(h("headset"),0,.4,.36,{}),ge(h("chair"),1,.62,.02,{vurgu:"vurguN"}),ge(ac(),2,3.1,.3,{isiqli:"isiqliN"}),["Ma\u011Faza","Klub","Brend"].forEach((y,A)=>{let R=X(.62,.2,Z(620,200,(B,K,ce)=>{ne(B,118),B.textAlign="center",B.textBaseline="middle",B.fillStyle=bn,B.fillText(y.toLocaleUpperCase("az"),K/2,ce/2+5)}),.95,{transparent:!0});R.rotation.y=Math.PI,R.position.set(It.ped[A][0],.55,It.ped[A][1]-.364),C[2].add(R)});{let y=W(lp(),3);y.position.set(Et.sofa[0],0,Et.sofa[1]),C[3].add(y);let A=W(cp(),3);A.position.set(Et.x0+.24,1.05,-.85),A.rotation.y=-Math.PI/2,C[3].add(A);let R=W(ac(),3);R.position.set(Et.sofa[0]+.35,.385,Et.sofa[1]-1.45),R.rotation.y=.6,C[3].add(R);let B=Sh("REVAN\u015E",Mh,.5,.05,.2),K=new Zt;K.add(new it(B.face,new Bt({color:new Me(Yt).multiplyScalar(1.7)})),new it(B.side,k[3].plastik)),K.rotation.y=Math.PI,K.position.set(39.1,1.98,-.03),C[3].add(K),ae(3,39.1,2.2,-.4,5.4,2.4,Yt,.16),ae(3,40,1.5,-5.5,4,3,"#cfd4ff",.1)}let Te=W(h("cup"),4);Te.scale.setScalar(.62);{let y=new Bn().setFromObject(Te);Te.position.set(rt.cup[0],1.62-y.min.y,rt.cup[1]),C[4].add(Te),ae(4,rt.cup[0],2.3,rt.cup[1]+.6,4.2,4.2,"#ffb765",.3)}let ot=document.createElement("canvas");ot.width=1830,ot.height=810;let le=new Jr(ot);le.colorSpace=Ot,le.anisotropy=8;let Ie=-1,He=["Komanda 1","Komanda 2","S\u0259nin komandan","Komanda 4","Komanda 5","Komanda 6","Komanda 7","Komanda 8"],$e=[[0,2,4,7],[2,4],[2]];function Pe(y){if(y===Ie)return;Ie=y;let A=ot.getContext("2d"),R=1830,B=810,K=A.createLinearGradient(0,0,R,B);K.addColorStop(0,"#1d1550"),K.addColorStop(.6,"#3b2c93"),K.addColorStop(1,"#5c2a45"),A.fillStyle=K,A.fillRect(0,0,R,B);let ce=(je,ut,Ae,Ve,Gt,Di)=>{A.fillStyle=Gt?Yt:Di?"rgba(255,253,247,.16)":"rgba(255,253,247,.06)",A.beginPath(),A.moveTo(je+14,ut),A.lineTo(je+Ve,ut),A.lineTo(je+Ve-14,ut+64),A.lineTo(je,ut+64),A.fill(),A.fillStyle=Gt?xo:Di?bn:"rgba(255,253,247,.3)",ne(A,31,700),A.textAlign="center",A.fillText(Di?Ae:"",je+Ve/2,ut+43,Ve-44)},Ce=[120,210,370,460],Be=(je,ut,Ae,Ve,Gt)=>{A.strokeStyle=Gt?Yt:"rgba(255,253,247,.22)",A.lineWidth=Gt?7:4,A.beginPath(),A.moveTo(je,ut),A.lineTo((je+Ae)/2,ut),A.lineTo((je+Ae)/2,Ve),A.lineTo(Ae,Ve),A.stroke()};ne(A,50),A.fillStyle=bn,A.textAlign="center",A.fillText(["C\u018FDV\u018FL QURULDU","YARIMF\u0130NAL","F\u0130NAL","QAL\u0130B"][y],R/2,70);for(let je of[0,1]){let ut=(Ve,Gt)=>je?R-Ve-Gt:Ve,Ae=Ve=>je?R-Ve:Ve;for(let Ve=0;Ve<4;Ve++){let Gt=je*4+Ve,Di=y>0&&$e[0].includes(Gt);Be(Ae(340),Ce[Ve]+32+90,Ae(420),(Ve<2?257:507)+0,Di),ce(ut(40,300),Ce[Ve]+90,He[Gt],300,Di,1)}for(let Ve=0;Ve<2;Ve++){let Gt=$e[0][je*2+Ve],Di=y>1&&$e[1].includes(Gt),Hh=Ve?507:257;Be(Ae(700),Hh,Ae(730),382,Di),ce(ut(420,280),Hh-32,He[Gt],280,Di,y>0)}}let At=He[2],lt=He[4];ce(745,312,At,340,y>2,y>1),ce(745,392,lt,340,0,y>1),y>2&&(ne(A,108),A.fillStyle=bn,A.fillText(At.toLocaleUpperCase("az"),R/2,640,900)),ne(A,30,500),A.fillStyle="rgba(255,253,247,.75)",A.fillText("C\u0259dv\u0259l n\xFCmun\u0259dir",R/2,770),le.needsUpdate=!0}Pe(0);{let y=X(12.2,5.4,le,1.05);y.rotation.y=Math.PI,y.position.set(40,5,21.84),C[4].add(y),ae(4,40,5,21,20,12,un,.16)}let yt=y=>new $t({transparent:!0,depthWrite:!1,blending:xs,side:Dn,uniforms:{c:{value:new Me(y)}},vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;varying vec2 u;varying vec3 n,v;void main(){float a=pow(clamp(abs(dot(normalize(n),normalize(v))),.0001,1.),1.7)*pow(clamp(u.y,.0001,1.),1.6)*.4;gl_FragColor=vec4(c*a,1.);}"}),nt=[];{let y=new Ms(.07,1.15,9.4,36,1,!0).translate(0,-4.7,0);[[33,11,un],[36,11,Yt],[44,11,un],[47,11,Yt],[34,19.4,Yt],[38,19.4,un],[42,19.4,Yt],[46,19.4,un]].forEach(([A,R,B],K)=>{let ce=new it(y,yt(B));ce.position.set(A,7.5,R),ce.userData={i:K,b:R>15},C[4].add(ce),nt.push(ce);let Ce=new it(Qi(new Ms(.13,.17,.36,18)),k[4].plastik);Ce.position.set(A,7.5,R),C[4].add(Ce),ae(4,A,7.35,R,.9,.9,B,.7)})}{let y=[];for(let ce of[-1,1])for(let Ce=0;Ce<5;Ce++)for(let Be=3.5;Be<18.8;Be+=.68)y.push([40+ce*(rt.step[0]+Ce*rt.step[1]+.48),rt.step[2]*(Ce+1)-.32,Be+(Ce*7+Be*13)%1*.3,ce]);let A=ho(4,.55),R=A.onBeforeCompile;A.color.set("#a79fc4"),A.onBeforeCompile=ce=>{R(ce),ce.uniforms.uT=Y,ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*3.1+instanceMatrix[3].z*5.7;transformed.y+=pow(abs(sin(uT*3.4+ph)),2.)*.13;transformed.x+=sin(uT*1.7+ph)*.03*transformed.y;`)},A.customProgramCacheKey=()=>"tri",N.push(A);let B=new _s(d.seyirci.g,A,y.length),K=[un,Yt,"#d9d4e6","#6b5fc0","#8d8399"].map(ce=>new Me(ce));y.forEach(([ce,Ce,Be,At],lt)=>{fe.position.set(ce,Ce,Be),fe.rotation.set(0,Math.atan2(40-ce,16-Be),0),fe.scale.setScalar(.92+lt*37%10*.016),fe.updateMatrix(),B.setMatrixAt(lt,fe.matrix),B.setColorAt(lt,K[lt*7%5].clone().lerp(new Me("#fff"),.45))}),fe.scale.setScalar(1),B.frustumCulled=!1,C[4].add(B)}let Rt=Ps?130:260,F=new _s(new gi(.075,.045),new Bt({side:Dn}),Rt),xe=Array.from({length:Rt},(y,A)=>[34+Math.random()*12,Math.random()*8,9+Math.random()*11,Math.random()*6]);xe.forEach((y,A)=>F.setColorAt(A,new Me([Yt,un,bn,"#F19AB0"][A%4]))),F.frustumCulled=!1,C[4].add(F);let q=80;{let y=[];for(let B=0;B<=40;B++){let K=B/40;y.push(new ee(.001+10.4*Math.sin(K*1.5)**.8,-1.5+9*K**2.6))}let A=k[4].qizil.clone();A.side=Dn,A.roughness=.26,A.color.set("#ffae5c"),A.userData={r:4,dim:1},N.push(A);let R=new it(Qi(new jr(y,96)),A);R.position.x=q,C[5].add(R);for(let[B,K,ce]of[[-1.42,2.1,Yt],[1.4,8.9,un],[4.2,9.9,Yt]]){let Ce=new it(new xi(K,.018,8,120),new Bt({color:new Me(ce).multiplyScalar(2.2)}));Ce.rotation.x=Math.PI/2,Ce.position.set(q,B,0),C[5].add(Ce)}ae(5,q+.4,.6,-1.6,8,7,"#ffb765",.3)}let te=document.createElement("canvas");te.width=720,te.height=1020;let be=new Jr(te);be.colorSpace=Ot,be.anisotropy=8;let ye=new Zt;{let y=new Bt({map:be}),A=new it(Qi(new ei(1.94,2.74,.06)),k[4].qizil),R=new it(new gi(1.86,2.635),y),B=R.clone();R.position.z=.034,B.position.z=-.034,B.rotation.y=Math.PI,ye.add(A,R,B),ye.position.set(q+1.05,.42,.3),C[5].add(ye)}let Qe={};function Ht(y={}){let A=te.getContext("2d"),R=720,B=1020,K=A.createLinearGradient(0,0,R,B);K.addColorStop(0,un),K.addColorStop(.55,"#B95D50"),K.addColorStop(1,Yt),A.fillStyle=K,A.fillRect(0,0,R,B),A.fillStyle="rgba(21,21,21,.2)",A.beginPath(),A.moveTo(0,610),A.lineTo(R,470),A.lineTo(R,B),A.lineTo(0,B),A.fill();let ce=Qe[y.uz||"kapitan"];ce&&A.drawImage(ce,60,90,600,600),A.fillStyle=xo,A.beginPath(),A.moveTo(0,690),A.lineTo(R,640),A.lineTo(R,B),A.lineTo(0,B),A.fill(),A.fillStyle=bn,A.textAlign="left",ne(A,104),A.fillText((y.ad||"L\u0259q\u0259bin").toLocaleUpperCase("az"),44,810,R-88),ne(A,36,700),A.fillStyle=xc,A.fillText(y.rol||"Be\u015Finci oyun\xE7u",48,872),A.fillStyle=bn,ne(A,32,500),A.fillText(y.oyun||"Oyununu se\xE7, masan\u0131 tap",48,930,R-96),V&&A.drawImage(V,44,34,300,300*140/751),ne(A,34,700),A.textAlign="right",A.fillText("16+",R-44,76),be.needsUpdate=!0}let hn=[0,1,2,3,4].map(y=>{let A=ho(y);return N.push(A),A}),bt=[],Nn=new Bt({map:xt,color:"#000",transparent:!0,opacity:.62,depthWrite:!1});Nn.blending=ms;let Xt=(y,A,R,B=A)=>{let K=Th(d,y,R.mat||R.mk||hn[A],R);if(K.g=B,C[B].add(K.root),bt.push(K),!R.sit&&!R.mat){let ce=new it(new gi(1.05,.8),Nn);ce.rotation.x=-Math.PI/2,ce.position.set(R.x,(R.y||0)+.012,R.z),C[B].add(ce)}return K},vo=[Xt("kapitan",0,{x:-2.75,z:4.5,ry:.32,act:"salam",far:14}),Xt("sniper",0,{x:-1.62,z:3.7,ry:.14,far:14}),Xt("rasher",0,{x:1.62,z:3.7,ry:-.14,far:14}),Xt("joker",0,{x:2.75,z:4.5,ry:-.32,act:"danis",far:14})],fa=new $t({transparent:!0,depthWrite:!1,blending:xs,uniforms:{uT:Y,k:{value:1}},vertexShader:"varying vec3 n,v,p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform float uT,k;varying vec3 n,v,p;void main(){float f=pow(clamp(1.-abs(dot(normalize(n),normalize(v))),.0001,1.),1.6),l=.55+.45*sin(p.y*95.-uT*9.),g=step(.06,fract(sin(floor(uT*13.))*43.));gl_FragColor=vec4(vec3(1.,.42,.08)*(f*1.7+.16)*l*k*mix(.5,1.,g),1.);}"}),Pi=Xt("tesisci",0,{x:0,z:4.1,mat:fa,far:14}),Ls=[Yt,un].map(y=>new Bt({color:new Me(y).multiplyScalar(1.6),transparent:!0,depthWrite:!1})),_o=[[0,4.1,0],...vo.map(y=>[y.o.x,y.o.z,1])].map(([y,A,R])=>{let B=new it(new Ll(.52,.56,64),Ls[R]);return B.rotation.x=-Math.PI/2,B.position.set(y,.02,A),C[0].add(B),B});Xt("mentor",2,{x:8.5,z:-9.75,ry:-2.45,act:"danis",arms:"AB",far:7}),Xt("taktik",2,{x:2.98,z:-8.05,y:.06,ry:Math.PI-.1,act:"salam",far:8});for(let[y,A]of[["joker",1],["sniper",3],["rasher",7]])Xt(y,2,{x:ic(A),y:-.06,z:-14.7+.83,ry:Math.PI,sit:1,arms:"BB",act:"yaz",far:2.6,look:1.5});for(let[y,A,R]of[["rasher",39.25,"oyna"],["kapitan",40.4,"oyna"]]){let B=Xt(y,3,{x:A,y:-.07,z:Et.sofa[1]-.1,ry:Math.PI,sit:1,arms:"BB",act:R,far:3.2,nod:.06}),K=W(ac(),3);K.scale.setScalar(1.35),K.position.set(0,.865,.3),K.rotation.x=.5,B.up.add(K)}Xt("taktik",3,{x:38,z:-1,ry:Math.PI-.5,act:"sevinc",far:5}),Xt("tesisci",3,{x:42.75,z:-1,ry:Math.PI+.55,act:"danis",far:7});for(let[y,A,R,B,K]of[["kapitan",38.75,16.5,Math.PI+.25,"sevinc"],["sniper",37.75,17.5,Math.PI+.4,"salam"],["rasher",41.25,16.5,Math.PI-.25,"sevinc"],["joker",42.25,17.5,Math.PI-.4,"salam"],["taktik",40,18.7,Math.PI,"sevinc"],["mentor",36.2,15.7,Math.PI+.5,"danis"]])Xt(y,4,{x:A,z:R,y:.8,ry:B,act:K,far:11});let Ds=ho(1,1.5);Ds.userData.r=4,N.push(Ds),Xt("kapitan",4,{x:q-.75,y:-1.42,z:-.5,ry:.3,act:"sevinc",s:1.12,mk:Ds},5),Xt("taktik",4,{x:q+2.85,y:-1.42,z:-.5,ry:-.35,act:"salam",s:1.12,mk:Ds},5);{let y=document.createElement("canvas"),A=new Ga({canvas:y,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});A.setSize(300,300,!1),A.toneMapping=na;let R=new Wa,B=new jt(24,1,.1,10);B.position.set(.2,1.42,2.15),B.lookAt(0,1.31,0),R.add(new Ol("#fff","#6a5a90",1.5));let K=ho(1,1.25);for(let ce of["mentor","kapitan","sniper","rasher","taktik","joker","tesisci"]){let Ce=Th(d,ce,K,{x:0,z:0,ry:-.12});R.add(Ce.root),A.render(R,B);let Be=new Image;Be.src=y.toDataURL("image/webp",.9),await Be.decode().catch(()=>0),Qe[ce]=Be,R.remove(Ce.root)}A.dispose(),A.forceContextLoss(),Wt.faces(Object.fromEntries(Object.entries(Qe).map(([ce,Ce])=>[ce,Ce.src])))}Ht(Wt.card()),Wt.onCard=Ht,i(.9);let Ns=new Xr(e),Mo=[tn(0,2.2,6.4),tn(0,1.5,-10.2),tn(9.4,1.75,-11.4),tn(39.9,1.5,-4),tn(40,3.6,13.2)],ar=e.toneMapping;e.toneMapping=Ti,We.visible=!1;{let y=new qr(256,{type:vn});e.setRenderTarget(y,0),e.clear();let A=Ns.fromCubemap(y.texture).texture;N.forEach(R=>{R.envMap=A,R.envMapIntensity=0,R.needsUpdate=!0}),e.setRenderTarget(y,0),await e.compileAsync(t,n),e.setRenderTarget(null),y.dispose()}for(let y=0;y<2;y++){C[5].visible=!1;let A=Mo.map(R=>{let B=new qr(256,{type:vn}),K=new Va(.05,60,B);K.position.copy(R),K.update(e,t);let ce=Ns.fromCubemap(B.texture).texture;return B.dispose(),ce});C[5].visible=!0,A.forEach((R,B)=>{U[B]=R}),N.forEach(R=>{R.envMap=U[R.userData.r],R.envMapIntensity=R.userData.floor?0:R.userData.bake?1:(R.userData.mas?[1.5,1.5,2.2,1.6,1.3]:[3.4,3.4,7.5,4.6,3])[R.userData.r]*(R.userData.dim?2.6:1),R.needsUpdate=!0})}e.toneMapping=ar,We.visible=!0,i(.92);let bo=[[0,0,.95,12.6,0,2.75,0],[.1,0,1.3,8.6,0,2.5,0],[.17,0,1.5,4.2,0,2.1,-2],[.24,0,1.55,1.8,0,1.6,-6],[.33,0,1.55,-3.4,0,1.52,-13],[.45,0,1.52,-9.1,0,1.47,-13],[.54,0,1.5,-9.5,0,1.47,-13],[.61,.5,1.52,-10.9,4.6,1.45,-9.6],[.68,2.7,1.55,-11.5,5.5,1.42,-7.2],[.74,3.7,1.55,-11.9,6,1.42,-7.4],[.81,5.6,1.5,-12.1,8.2,1.3,-9.6],[.88,8.6,1.5,-12.2,11.4,1.3,-13.6],[.93,10.3,1.4,-12.9,10.72,1.15,-14.86],[1,10.75,1.152,-14.53,10.75,1.152,-14.86]],So=[[1.03,40,1.5,-6.32,40,1.4,-2],[1.12,40,1.45,-5.5,39.95,1.25,-2],[1.24,39.9,1.42,-4.75,39.95,1.2,-2],[1.34,41.3,1.5,-3.9,41.6,1.4,0],[1.43,42.2,1.6,-.9,42,1.9,8],[1.52,41.5,1.75,2.6,40,3.3,18],[1.7,40,2.2,7.2,40,3.7,20],[1.86,40,2.35,11.6,40,2.4,17],[1.98,40,3.55,15.2,40,2.4,17],[2.06,40,3.75,16.7,40,2.2,17.02],[2.12,40,2.62,16.98,40,1,17.03]],yc=[[2.12,q,6.4,1.2,q,0,0],[2.2,q,1.6,6.2,q,.3,0],[2.3,q,.5,5.6,q,.35,0]],Li=2.3,ns=(y,A)=>{let R=y<1.03?bo:y<2.12?So:yc,B=0;for(;B<R.length-2&&y>R[B+1][0];)B++;let K=R[B],ce=R[B+1],Ce=ce[0]-K[0],Be=rr((y-K[0])/Ce),At=ut=>{if(ut<=0||ut>=R.length-1)return 0;let Ae=(R[ut][A]-R[ut-1][A])/(R[ut][0]-R[ut-1][0]),Ve=(R[ut+1][A]-R[ut][A])/(R[ut+1][0]-R[ut][0]);return Ae*Ve<=0?0:2*Ae*Ve/(Ae+Ve)},lt=Be*Be,je=lt*Be;return(2*je-3*lt+1)*K[A]+(je-2*lt+Be)*Ce*At(B)+(3*lt-2*je)*ce[A]+(je-lt)*Ce*At(B+1)},T=1,z=1,H,G,O=1;function he(){T=innerWidth,z=gt("sehne").clientHeight||innerHeight,O=T/z;let y=Math.min(devicePixelRatio||1,Ps?1.4:1.5)*ve;e.setPixelRatio(y),e.setSize(T,z,!1),n.aspect=O,n.fov=O<1?70:O<1.4?58:50,n.updateProjectionMatrix(),g.setSize(Math.round(T*y*(Ps?.4:.5)),Math.round(z*y*(Ps?.4:.5))),H||(H=new Jl(e,new on(T,z,{type:vn,samples:Ps?2:4})),H.addPass(new jl(t,n)),G=new sa(new ee(T/2,z/2),.3,.6,.95),H.addPass(G),H.addPass(new ec)),H.setPixelRatio(y),H.setSize(T,z)}let ve=1,De=0,Ue=0,Ze=0,et=0,Fe=0,Ge=vt(),tt=0,Ut=!0,rn=-1,ht=tn(),ze=new Hl,Zn=new ee(2,2);function vt(){let y=gt("yol").offsetHeight-innerHeight;return rr(scrollY/y)*Li}let Un=[[tn(2.75,2.12,4.5),"Bir n\u0259f\u0259r \xE7atm\u0131r",0,.07,null],[tn(0,2.02,4.1),"Bu yer s\u0259nindir",0,.1,"#qeydiyyat"],[tn(8.5,1.98,-9.75),"Sor\u011Funu m\u0259n\u0259 ver",.765,.86,"mentor"],[tn(5.6,.1,-8.6),"Partnyor olun \u2197",.64,.79,"#biznes"],[tn(39.8,1.98,-2.15),"Kim uduzsa, revan\u015F ist\u0259yir",1.1,1.3,null],[tn(40,1.2,15.6),"Turnirl\u0259r\u0259 bax \u2192",1.76,1.95,"#turnirler"]].map(([y,A,R,B,K])=>{let ce=document.createElement(K?"button":"span");return ce.className="lb"+(K?" ac":""),ce.textContent=A,K&&(ce.type="button",ce.onclick=()=>K==="mentor"?Wt.mentor():location.hash=K),ce.hidden=!0,gt("lbl").append(ce),{p:y,e:ce,a:R,b:B}}),oi=tn(),xn=null,or=-1,St=0,Fn=0,yn=!1,Jt=!1,Sn=0;function Mi(y,A){xn!==y&&(xn=y,Je.g.visible=!y,_t.g.visible=y,Ls[0].color.set(y?xc:Yt).multiplyScalar(y?1:1.6),!A&&y&&(Kn("bes"),Wt.toast("5/5","Komanda tamd\u0131r")))}function is(y){Jt&&!yn&&(Sn=Math.min(Li,Sn+y*(Sn>.93&&Sn<1.06?.035:.058)),scrollTo(0,Sn/Li*(gt("yol").offsetHeight-innerHeight)),Sn>=Li&&(Jt=!1));let A=vt();Ge+=(A-Ge)*(qt?1:1-Math.exp(-y*6)),Math.abs(A-Ge)<1e-5&&(Ge=A),qt||(tt+=y),Y.value=tt,Ue+=(et-Ue)*.06,Ze+=(Fe-Ze)*.06,Fn+=(Math.abs(Ge-St)/Math.max(y,.001)-Fn)*.15,St=Ge;let R=Ge,B=qt?0:R>1.03?1-sn(1.95,2.05,R)+sn(2.16,2.24,R):1-sn(.88,.97,R),K=sn(.38,.46,R)*(1-sn(.55,.6,R)),ce=rr((.75-O)*4,0,1);n.position.set(ns(R,1),ns(R,2),ns(R,3)),ht.set(ns(R,4),ns(R,5),ns(R,6)),O<1&&R<1&&(ht.y-=(1-sn(.1,.2,R))*.2),O<1&&(n.position.z+=(1-sn(0,.16,R))*3*ce+K*.55*rr((.62-O)*6,0,1),R>1.03&&R<1.9&&(n.position.z-=sn(1.6,1.7,R)*(1-sn(1.74,1.86,R))*4*ce),R>1.03&&R<1.4&&(n.position.z-=sn(1.12,1.2,R)*(1-sn(1.28,1.36,R))*1.05*ce)),R<1.03&&(n.position.z-=sn(.93,1,R)*(O<1?.1:O<1.4?.07:0)),R>2.12&&(O<1?(ht.x+=1.05,n.position.x+=1.05,ht.y-=1.05,n.position.z+=1.9*ce):ht.x-=.35*sn(2.14,2.24,R));let Ce=ht.clone().sub(n.position),Be=tn(-Ce.z,0,Ce.x).normalize();if(n.position.addScaledVector(Be,(Ue*.22+Math.sin(tt*.5)*.035)*B),n.position.y+=(-Ze*.1+Math.sin(tt*.8)*.018)*B,rn>=0){vc+=((rs?1:0)-vc)*(qt?1:.1);let[Ae,Ve]=nc[rn],Gt=vc;n.position.lerp(tn(Ae*.8,Ve+.02,-11.75),Gt),ht.lerp(tn(Ae,Ve,-13),Gt),!rs&&Gt<.01&&(rn=-1)}n.lookAt(ht);let At=sn(.14,.23,R);Le.forEach(Ae=>{Ae.position.x=Ae.userData.s*(.65+At*1.24)});let lt=[R<.4,R<1.03,R>.28&&R<1.03,R>=1.03&&R<1.64,R>1.26&&R<2.12,R>=2.12];if(C.forEach((Ae,Ve)=>{Ae.visible=lt[Ve]}),Le.forEach(Ae=>{Ae.visible=lt[0]}),Mi(R>.155,!lr),me.value=R<.15&&tt%5.2<.35&&!qt?1:0,fa.uniforms.k.value=1-sn(.11,.16,R),Pi.root.visible=R<.16,_o[0].scale.setScalar(1+(qt?0:Math.sin(tt*4)*.06)),Ls[0].opacity=qt?1:.65+Math.sin(tt*4)*.35,!qt&&lt[0]){for(let Ae=0;Ae<de;Ae++){let Ve=ke[Ae*6+1]-y*9;Ve<0&&(Ve+=9),ke[Ae*6+1]=Ve,ke[Ae*6+4]=Ve+.24}Ke.attributes.position.needsUpdate=!0}Oe.forEach((Ae,Ve)=>{let Gt=ss===Ve?1:0;Ae.k+=(Gt-Ae.k)*.12,Ae.w.rotation.y=(qt?.45:Math.sin(tt*.6+Ve*1.3)*.75)+(Ve===0?.3:0),Ae.w.scale.setScalar(1+Ae.k*.12)}),Ne.forEach((Ae,Ve)=>{Ae.rotation.y=qt?2.6:tt*.5+Ve*2}),bt.forEach(Ae=>{lt[Ae.g]&&Ah(Ae,tt,n,y,qt)}),lt[4]&&(Pe(R<1.6?0:R<1.68?1:R<1.76?2:3),nt.forEach(Ae=>{let Ve=Ae.userData,Gt=qt?Ve.i:tt*.55+Ve.i*1.7;Ae.rotation.set((Ve.b?.35:-.45)+Math.sin(Gt)*.28,0,Math.cos(Gt*.8)*.42)}),Te.rotation.y=qt?.4:tt*.35,F.visible=R>1.74,F.visible&&(xe.forEach((Ae,Ve)=>{qt||(Ae[1]-=y*(.7+Ve%5*.12),Ae[1]<.05&&(Ae[1]=8)),fe.position.set(Ae[0]+Math.sin(tt+Ae[3])*.25,Ae[1],Ae[2]),fe.rotation.set(tt*2+Ae[3],Ae[3],tt*1.4+Ve),fe.updateMatrix(),F.setMatrixAt(Ve,fe.matrix)}),F.instanceMatrix.needsUpdate=!0)),lt[5]&&(ye.rotation.y=qt?-.2:-.18+Math.sin(tt*.7)*.32);let je=sn(.955,.995,R)*(1-sn(1.07,1.11,R));if(gt("ekran").style.opacity=je,gt("ekran").classList.toggle("ac",je>.6),gt("parilti").style.opacity=Math.max(0,1-Math.abs(R-2.12)/.035),Up(R),hc(R,Fn,y,yn),je>=1)return;(R<.72||R>1.26&&R<2.1)&&(I.forEach(Ae=>{Ae.visible=!1}),f.onBeforeRender(e,t,n),I.forEach(Ae=>{Ae.visible=!0}),x.mR.value.multiplyMatrices(f.material.uniforms.textureMatrix.value,m)),H.render(y)}let Dp=[0,.48,.73,1.22,1.72,2.3],To=[...document.querySelectorAll(".addim button")],Np=[["zal",.6,.66,.86,.9],["psy",1.12,1.17,1.3,1.35],["shn",1.5,1.56,1.84,1.9],["kbk",2.17,2.23,9,10]],Ao=-1;function Up(y){gt("giris").style.opacity=1-sn(.03,.09,y),gt("giris").inert=y>.09;for(let[R,B,K,ce,Ce]of Np){let Be=sn(B,K,y)*(1-sn(ce,Ce,y));gt(R).style.opacity=Be,gt(R).inert=Be<.5,gt(R).style.visibility=Be<.02?"hidden":"visible"}let A=y<.2?0:y<.6?1:y<1.05?2:y<1.44?3:y<2.12?4:5;A!==Ao&&(Ao>=0&&lr&&!yn&&Kn([null,"qapi","zerbe","kecid","zerbe","qalib"][A>Ao?A:9]||"kecid"),Ao=A,To.forEach((R,B)=>R.setAttribute("aria-current",B===A)),To[A].parentNode.scrollTo({left:To[A].offsetLeft-60,behavior:"smooth"})),rs&&(y<.4||y>.58)&&ur(),Un.forEach(R=>{if(y>=R.a&&y<=R.b&&!rs&&!yn&&!(O<1&&R===Un[0])){oi.copy(R.p).project(n);let K=R.e.offsetWidth/2||70,ce=(oi.x+1)/2*T,Ce=(1-oi.y)/2*z;R.e.hidden=!1,R.e.style.transform=`translate(-50%,-100%) translate(${rr(ce,K+10,T-K-10)}px,${rr(Ce,130,z-(T<861?330:190))}px)`,R.e.style.visibility=oi.z>1?"hidden":"visible"}else R.e.hidden=!0})}let lr=!1,cr=y=>{Jt=!1;let A=gt("yol").offsetHeight-innerHeight;Math.abs(y-Ge)>.9&&!qt?(gt("parilti").classList.add("qara"),gt("parilti").animate([{opacity:0},{opacity:1,offset:.4},{opacity:1,offset:.55},{opacity:0}],900),Kn("kecid"),setTimeout(()=>{scrollTo(0,y/Li*A),Ge=vt(),gt("parilti").classList.remove("qara")},420)):scrollTo({top:y/Li*A,behavior:qt?"auto":"smooth"})};To.forEach((y,A)=>{y.onclick=()=>{Kn("bas"),ur(),cr(Dp[A])}}),gt("gir").onclick=()=>{Kn("bas"),Sn=Math.max(Ge,.001),Jt=!0,qt&&(Jt=!1,cr(.48))};let Fp=()=>{Jt=!1};for(let y of["wheel","touchstart","keydown"])addEventListener(y,Fp,{passive:!0});document.querySelectorAll("[data-get]").forEach(y=>{y.addEventListener("click",()=>cr(+y.dataset.get))});let ss=-1,vc=0,rs=!1,Op=[null,"#turnirler","#ustunluk","#biznes"];function pa(y){if(Kn("bas"),y===0){ur(),cr(.73);return}y<0||(rn=y,rs=!0,setTimeout(()=>{location.hash=Op[y]},qt?0:620))}function ur(){rs=!1}document.querySelectorAll("#menyu button").forEach((y,A)=>{y.onclick=()=>{A?Math.abs(Ge-.48)>.08?(cr(.48),setTimeout(()=>pa(A),qt?0:1e3)):pa(A):pa(0)},y.onfocus=()=>{ss=A},y.onblur=()=>{ss=-1}});let ma=(y,A,R,B,K,ce,Ce,Be,At)=>{let lt=new it(new ei(B,K,ce),new Bt({visible:!1}));return lt.position.set(y,A,R),lt.userData={act:At,a:Ce,b:Be},t.add(lt),lt},zp=[ma(8.5,.95,-9.75,.8,1.9,.7,.66,.9,()=>Wt.mentor()),ma(5.6,1.4,-7.4,5.2,2.6,1.6,.62,.82,()=>{location.hash="#biznes"}),ma(10.75,1.15,-14.86,.75,.5,.1,.84,.96,()=>cr(1)),ma(40,2.3,17,1.2,1.8,1.2,1.7,2.02,()=>{location.hash="#turnirler"}),ma(q+1.05,.42,.3,1.95,2.75,.3,2.2,3,()=>{location.hash="#qeydiyyat"})],Fh=y=>{Zn.set(y.clientX/innerWidth*2-1,-(y.clientY/z)*2+1),ze.setFromCamera(Zn,n)},Oh=y=>{if(Ge<.4||Ge>.58||rs)return-1;Fh(y);let A=ze.intersectObjects(Oe.map(R=>R.hit))[0];return A?A.object.userData.i:-1},zh=y=>{let A=zp.filter(R=>Ge>R.userData.a&&Ge<R.userData.b);return A.length?(Fh(y),ze.intersectObjects(A)[0]?.object||null):null},ga=null;addEventListener("pointermove",y=>{if(y.pointerType==="mouse"&&!yn){et=y.clientX/innerWidth*2-1,Fe=y.clientY/innerHeight*2-1;let A=ss,R=ga;ss=Oh(y),ga=zh(y),(ss>=0&&ss!==A||ga&&ga!==R)&&Kn("tik"),yo.style.cursor=ss>=0||ga?"pointer":""}},{passive:!0}),addEventListener("click",y=>{if(!lr||yn||y.target.closest("button,a,input,.ust,#ekran.ac,#mentor"))return;if(rs){ur();return}let A=Oh(y);if(A>=0){pa(A);return}let R=zh(y);R&&(Kn("bas"),R.userData.act())}),addEventListener("keydown",y=>{y.key==="Escape"&&ur()}),Wt.onPage=y=>{yn=y,ur(),y&&(Jt=!1)},yn=Wt.paused();let Bh=y=>{qt=y,gt("dur").textContent=y?"\u25B6":"\u275A\u275A",y&&(Jt=!1),gt("dur").setAttribute("aria-label",y?"H\u0259r\u0259k\u0259ti ba\u015Flat":"H\u0259r\u0259k\u0259ti dayand\u0131r");try{localStorage.setItem("gaming-hereket",y?"off":"on")}catch{}};Bh(qt),gt("dur").onclick=()=>Bh(!qt),addEventListener("resize",he),he(),e.compile(t,n),C.forEach(y=>{y.visible=!0});for(let y of[0,.3,.48,.75,.9,1.2,1.5,1.75,2.25]){St=Ge=y;let A=gt("yol").offsetHeight;is(1e-4)}Ge=St=vt(),is(.001),xn=null;let xa=0,kh=y=>{if(requestAnimationFrame(kh),document.hidden||yn){xa=y,yn&&hc(Ge,0,.02,!0);return}let A=Math.min(.06,(y-xa)/1e3);y-xa<15&&xa||(xa=y,is(A),A>.042?++De>45&&ve>.55&&(ve-=.15,De=0,he()):De=Math.max(0,De-.5))};window.__gez={go:y=>{scrollTo(0,y/Li*(gt("yol").offsetHeight-innerHeight)),Ge=St=y;for(let A=0;A<40;A++)bt.forEach(R=>Ah(R,tt,n,.05,qt));is(.016)},open:pa,info:()=>(e.info.autoReset=!1,e.info.reset(),is(.016),e.info.autoReset=!0,{...e.info.render}),q:()=>ve,cur:()=>Ge,tour:()=>Jt},i(1);let Vh=y=>{Rh(y),Wt.sound(y),lr=!0,gt("yukle").classList.add("hazir"),yo.classList.remove("bagli"),setTimeout(()=>gt("yukle").remove(),700),y&&Kn("bes")};gt("sesle").onclick=()=>Vh(!0),gt("sessiz").onclick=()=>Vh(!1),gt("yukle").classList.add("ac"),document.querySelector(".yuk").textContent="D\xF6rd n\u0259f\u0259r haz\u0131rd\u0131r, s\u0259ni g\xF6zl\u0259yirl\u0259r",gt("sesle").focus({preventScroll:!0}),Wt.skip=()=>{lr||(lr=!0,gt("yukle").remove(),yo.classList.remove("bagli"))},yn&&Wt.skip(),requestAnimationFrame(kh)}var Lp=[1,2,5,9,10,13,14,18],Pp=6;{let i=gt("yerler"),e=Array.from({length:20},(n,s)=>{let r=document.createElement("button");return r.type="button",r.textContent=s+1,r.disabled=Lp.includes(s),r.setAttribute("aria-label",`${s+1}-ci yer${r.disabled?", tutulub":""}`),r.onclick=()=>{Pp=s,Kn("bas"),t()},i.append(r),r}),t=()=>{e.forEach((n,s)=>n.setAttribute("aria-pressed",s===Pp)),gt("tut").textContent="Siyah\u0131ya yaz\u0131l \u2192",gt("cavab").textContent=""};t(),gt("tut").onclick=()=>{Kn("oldu"),location.hash="#qeydiyyat"}}Ip(Ch);tv().catch(i=>{console.error(i),yo.classList.remove("bagli"),yo.classList.add("sade"),gt("yukle").remove(),Wt.paused()||(location.hash="#turnirler")});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
